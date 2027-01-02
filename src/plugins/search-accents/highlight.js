// Takes the place of the search's utils/highlight.js (see index.js): marks the words of the question in a title or a
// text, whatever accents either has. One letter stays one letter without its accent, so the positions fit.
const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const plain = (text) => Array.from(text.normalize('NFC'), (letter) => letter.normalize('NFD')[0] + letter.slice(1)).join('').toLowerCase();

export function highlight(content, tokens, forceMatched) {
  const text = content.normalize('NFC');
  for (const token of tokens) {
    const start = plain(text).indexOf(token);
    if (token && start >= 0) {
      const end = start + token.length;
      return `${start ? highlight(text.slice(0, start), tokens) : ''}<mark>${escapeHtml(text.slice(start, end))}</mark>${
        end < text.length ? highlight(text.slice(end), tokens) : ''}`;
    }
  }
  return forceMatched ? `<mark>${escapeHtml(text)}</mark>` : escapeHtml(text);
}
