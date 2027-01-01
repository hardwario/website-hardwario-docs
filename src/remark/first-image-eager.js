/**
 * Loads the first picture of a page at once.
 *
 * Every picture in the text is lazy (theme-classic for Markdown images, src/theme/IdealImage for
 * <Image> with a WebP or AVIF source), which is right below the fold. A picture at the top of the page is
 * usually the largest element the reader sees first, and lazy loading makes it wait for the layout.
 * So the first picture gets loading="eager" and fetchpriority="high" when it stands on the first
 * screen: after the page's heading and no more than a few short blocks of text. Every other picture
 * stays as it is, and the space reserved for the picture does not change.
 *
 * <Image> with a PNG or JPEG source is left alone: that component picks a size in the browser and
 * loads it with a script, it has no <img> in the page's HTML to mark.
 */

// The text above the picture, in characters; each paragraph and heading adds BLOCK for its margins.
// 1000 is about 550 px of a phone's screen (45 characters a line) and 300 px of a desktop's: with the
// navbar and the page's heading above it, the picture still starts on the first screen.
const LIMIT = 1000;
const BLOCK = 45;

const isJsx = (node) => node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement';
const isPicture = (node) => isJsx(node) && (node.name === 'img' || node.name === 'Image');
// Blocks that show no text of their own: imports, comments, and the HTML around a picture.
const isSilent = (node) => node.type === 'mdxjsEsm' || node.type === 'mdxFlowExpression' || node.type === 'mdxTextExpression';
// A block that fills the screen or hides its content: no picture after it is the first thing seen.
const isStop = (node) =>
  node.type === 'code' || node.type === 'mermaid' || node.type === 'table' ||
  (isJsx(node) && (node.name === 'details' || node.name === 'iframe' || /^[A-Z]/.test(node.name || '')));

function sourceOf(node) {
  const attribute = (node.attributes || []).find((a) => a.name === (node.name === 'Image' ? 'img' : 'src'));
  const value = attribute && attribute.value;
  return typeof value === 'string' ? value : (value && value.value) || '';
}

function setAttribute(node, name, value) {
  node.attributes = (node.attributes || []).filter((a) => a.name !== name);
  node.attributes.push({ type: 'mdxJsxAttribute', name, value });
}

module.exports = function firstImageEager() {
  return (tree) => {
    let height = 0;
    // Returns true when the search is over, with or without a picture.
    const visit = (node) => {
      if (isPicture(node)) {
        if (node.name === 'img' || /\.(webp|avif)\b/i.test(sourceOf(node))) {
          setAttribute(node, 'loading', 'eager');
          setAttribute(node, 'fetchPriority', 'high');
        }
        return true;
      }
      if (isSilent(node)) return false;
      if (isStop(node)) return true;
      if (typeof node.value === 'string') height += node.value.length;
      if (/^(paragraph|heading)$/.test(node.type) && node.depth !== 1) height += BLOCK;
      if (height > LIMIT) return true;
      return (node.children || []).some(visit);
    };
    visit(tree);
  };
};
