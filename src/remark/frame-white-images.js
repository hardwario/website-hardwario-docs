/**
 * Frames images whose edge is white, so a white screenshot does not run into
 * the white page (Hynek, 2026-12-18).
 *
 * Runs after Docusaurus has turned Markdown images into <img> elements. For
 * each <img> without a className it reads the image file (a require() of a
 * local file, or a /img/... path in static/), and when at least 60 % of the
 * pixels in its outer 3 px ring are opaque white or very light grey (so a
 * screenshot with a dark side bar counts too) it adds className="framed-image"
 * (a thin rounded border, src/css/custom.css). Left alone: images with a
 * transparent edge (cut-out photos, pinouts: they are meant to sit on the
 * page) and images that draw their own frame near the edge (schematics,
 * technical drawings), which would otherwise get a second one.
 * <img> written by hand with a className (e.g. app-screenshot) keeps it, and
 * device photos (inside <div className="device-photo">) get no frame.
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
      const px = (x, y) => (y * w + x) * 4;
      const minRgb = (i) => Math.min(data[i], data[i + 1], data[i + 2]);
      // Outer ring: mostly light (white or very light grey) and opaque.
      let total = 0;
      let light = 0;
      let transparent = 0;
      const check = (x, y) => {
        const i = px(x, y);
        total += 1;
        if (data[i + 3] <= 245) transparent += 1;
        else if (minRgb(i) >= 235) light += 1;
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
      if (transparent / total >= 0.1 || light / total < 0.6) return false;
      // Its own frame: a line close to the edge (within 6 %) that is at least
      // half dark, on three or four sides. Such images (schematics, drawings)
      // get no second frame.
      const dark = (x, y) => {
        const i = px(x, y);
        return data[i + 3] > 128 && minRgb(i) < 200;
      };
      const bh = Math.max(4, Math.floor(h * 0.06));
      const bw = Math.max(4, Math.floor(w * 0.06));
      const rowLine = (ys) => ys.some((y) => {
        let n = 0;
        for (let x = 0; x < w; x += 1) if (dark(x, y)) n += 1;
        return n / w >= 0.5;
      });
      const colLine = (xs) => xs.some((x) => {
        let n = 0;
        for (let y = 0; y < h; y += 1) if (dark(x, y)) n += 1;
        return n / h >= 0.5;
      });
      const range = (from, to) => Array.from({length: to - from}, (_, k) => from + k);
      const sides = [
        rowLine(range(0, bh)),
        rowLine(range(h - bh, h)),
        colLine(range(0, bw)),
        colLine(range(w - bw, w)),
      ].filter(Boolean).length;
      return sides < 3;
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

const isJsx = (node) => node.type === 'mdxJsxTextElement' || node.type === 'mdxJsxFlowElement';
const hasClass = (node, name) => (node.attributes || []).some(
  (a) => (a.name === 'className' || a.name === 'class') && typeof a.value === 'string' && a.value.split(/\s+/).includes(name),
);

// <img> elements, except those inside a device photo (<div className="device-photo">):
// a photo of a device stands on the page without a frame.
function collect(node, out) {
  if (isJsx(node) && hasClass(node, 'device-photo')) return;
  if (isJsx(node) && node.name === 'img') out.push(node);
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
