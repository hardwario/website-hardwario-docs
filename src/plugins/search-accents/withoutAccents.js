// Used by both sides, in Node (index.js) and in the browser (tokenize.js).
exports.withoutAccents = (text) => text.normalize('NFD').replace(/\p{M}/gu, '');
