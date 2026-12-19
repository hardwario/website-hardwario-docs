/**
 * Frames images whose edge is white, so a white screenshot does not run into
 * the white page (Hynek, 2026-12-18).
 *
 * Runs after Docusaurus has turned Markdown images into <img> elements. For
 * each <img> without a className it reads the image file (a require() of a
 * local file, or a /img/... path in static/), and when at least 90 % of the
 * pixels in its outer 3 px ring are opaque near-white it adds
 * className="framed-image" (a thin rounded border, src/css/custom.css).
 * Transparent images are left alone: they are meant to sit on the page.
 * <img> written by hand with a className (e.g. app-screenshot) keeps it.
 * If sharp cannot be loaded or a file cannot be read, the image stays as is.
 */
const path = require('path');

let sharp = null;
try {
  sharp = require('sharp');
} catch {
  sharp = null;
}

const CLASS = 'framed-image';
const RING = 3;
const cache = new Map();

async function hasWhiteEdge(file) {
  if (cache.has(file)) return cache.get(file);
  const result = (async () => {
    try {
      const {data, info} = await sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject: true});
      const {width: w, height: h} = info;
      if (w < 40 || h < 40) return false;
      let total = 0;
      let white = 0;
      const check = (x, y) => {
        const i = (y * w + x) * 4;
        total += 1;
        if (data[i + 3] > 245 && data[i] >= 245 && data[i + 1] >= 245 && data[i + 2] >= 245) white += 1;
      };
      for (let y = 0; y < h; y += 1) {
        if (y < RING || y >= h - RING) {
          for (let x = 0; x < w; x += 1) check(x, y);
        } else {
          for (let k = 0; k < RING; k += 1) {
            check(k, y);
            check(w - 1 - k, y);
          }
        }
      }
      return total > 0 && white / total >= 0.9;
    } catch {
      return false;
    }
  })();
  cache.set(file, result);
  return result;
}

// The image file behind an <img> src attribute, or null.
function imageFile(src, docFile, siteDir) {
  if (typeof src === 'string') {
    return src.startsWith('/') ? path.join(siteDir, 'static', src.split(/[?#]/)[0]) : null;
  }
  const expr = src && src.type === 'mdxJsxAttributeValueExpression' ? src.value : '';
  const m = /require\("(?:[^"!]*!)*([^"!]+)"\)/.exec(expr || '');
  if (!m || !docFile) return null;
  return path.resolve(path.dirname(docFile), m[1].split(/[?#]/)[0]);
}

function collect(node, out) {
  if ((node.type === 'mdxJsxTextElement' || node.type === 'mdxJsxFlowElement') && node.name === 'img') out.push(node);
  if (node.children) node.children.forEach((child) => collect(child, out));
}

module.exports = function frameWhiteImages() {
  return async (tree, vfile) => {
    if (!sharp) return;
    const siteDir = process.cwd();
    const imgs = [];
    collect(tree, imgs);
    await Promise.all(
      imgs.map(async (node) => {
        const attrs = node.attributes || [];
        if (attrs.some((a) => a.name === 'className' || a.name === 'class')) return;
        const src = attrs.find((a) => a.name === 'src');
        const file = src && imageFile(src.value, vfile.path, siteDir);
        if (!file || !/\.(png|jpe?g|webp)$/i.test(file)) return;
        if (await hasWhiteEdge(file)) attrs.push({type: 'mdxJsxAttribute', name: 'className', value: CLASS});
      }),
    );
  };
};
module.exports.hasWhiteEdge = hasWhiteEdge;
