/**
 * Turns links to https://docs.hardwario.com/<page> into root-relative ones.
 *
 * A full URL is taken as an external link, so Docusaurus leaves it alone: it
 * does not check it for breakage, and on the Czech site it does not add the
 * /cs/ prefix, which sends a Czech reader to the English page. A root-relative
 * link gets both. This covers bare URLs too, which remark-gfm turns into links
 * before this runs; the visible text of those is left as written.
 *
 * Links into the /cs/ tree and to files (anything with an extension) are kept.
 *
 * A link to a file in static/ is written pathname:///download/x.pdf. Docusaurus adds the /cs/ prefix to it on
 * the Czech site, where the address only redirects to the one file (static/_redirects). Such a link becomes
 * an <a> with autoAddBaseUrl off, so both languages link the file itself.
 */
const ORIGIN = /^https:\/\/docs\.hardwario\.com(?=\/|$)/;

function rewrite(url) {
  if (typeof url !== 'string' || !ORIGIN.test(url)) return url;
  const rest = url.replace(ORIGIN, '').replace(/^\/+/, '/') || '/';
  const pathname = rest.split(/[?#]/)[0];
  if (/^\/cs(\/|$)/.test(pathname) || /\.[a-z0-9]{2,5}$/i.test(pathname)) return url;
  return rest;
}

const NO_BASE_URL = {
  type: 'mdxJsxAttribute',
  name: 'autoAddBaseUrl',
  value: {
    type: 'mdxJsxAttributeValueExpression',
    value: 'false',
    data: {
      estree: {
        type: 'Program',
        sourceType: 'module',
        comments: [],
        body: [{ type: 'ExpressionStatement', expression: { type: 'Literal', value: false, raw: 'false' } }],
      },
    },
  },
};

// The MDX component map turns this <a> into the theme's link, like the ones Docusaurus makes itself.
function toFileLink(node) {
  const attributes = [{ type: 'mdxJsxAttribute', name: 'href', value: node.url }];
  if (node.title) attributes.push({ type: 'mdxJsxAttribute', name: 'title', value: node.title });
  attributes.push(NO_BASE_URL);
  node.type = 'mdxJsxTextElement';
  node.name = 'a';
  node.attributes = attributes;
  delete node.url;
  delete node.title;
}

function visit(node) {
  if (node.type === 'link' && /^pathname:\/\/\//.test(node.url)) toFileLink(node);
  else if (node.type === 'link' || node.type === 'definition') node.url = rewrite(node.url);
  if (node.children) node.children.forEach(visit);
}

module.exports = function absoluteDocsLinks() {
  return (tree) => visit(tree);
};
module.exports.rewrite = rewrite;
