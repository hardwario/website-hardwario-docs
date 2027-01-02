// Czech words in the search: accents are taken off in the index and in the question, so "číslo", "cislo" and
// "Číslo" are one word.
//
// Without this the search lost Czech words. lunr (the engine of @easyops-cn/docusaurus-search-local) cuts every
// character that is not \w from both ends of a word before it stores it, and č, ř, í are not \w: "číslo" was stored
// as "slo", "šířka" as "ka", while the question kept its letters. "sériové číslo" or "životnost baterie" found
// nothing, and neither did anything typed without accents (found 2027-01-02).
//
// Two sides: the tokenizer that builds the index (in Node, here), and the two browser modules of the search that split
// the question (tokenize) and mark the words found (highlight), replaced by ours. The search has no option for either.
// The build fails when one side is no longer reached, so an update of the search cannot bring the fault back in silence.
const fs = require('fs');
const path = require('path');
const { createRequire } = require('module');
const { withoutAccents } = require('./withoutAccents');

const SEARCH = '@easyops-cn/docusaurus-search-local';

function foldIndex() {
  const lunr = createRequire(require.resolve(SEARCH))('lunr');
  if (!lunr.tokenizer.withoutAccents) {
    const original = lunr.tokenizer;
    lunr.tokenizer = Object.assign(
      // Positions stay those of the text as written: they mark the word in the results.
      (text, metadata) => original(text, metadata).map((token) => token.update(withoutAccents)),
      original,
      { withoutAccents: true },
    );
  }
  if (!new lunr.Builder().tokenizer.withoutAccents) throw new Error('search-accents: lunr does not use our tokenizer');
}

module.exports = function searchAccents() {
  foldIndex();
  return {
    name: 'search-accents',
    configureWebpack(config, isServer, { currentBundler }) {
      const { NormalModuleReplacementPlugin } = currentBundler.instance;
      return {
        plugins: ['tokenize', 'highlight'].map(
          (name) =>
            new NormalModuleReplacementPlugin(
              new RegExp(`docusaurus-search-local[\\\\/]dist[\\\\/]client[\\\\/]client[\\\\/]utils[\\\\/]${name}\\.js$`),
              path.join(__dirname, `${name}.js`),
            ),
        ),
      };
    },
    async postBuild({ outDir }) {
      // Every script that splits a question into words (the search's worker) has to take the accents off first.
      const dir = path.join(outDir, 'assets', 'js');
      const scripts = fs.readdirSync(dir).filter((name) => name.endsWith('.js')).map((name) => fs.readFileSync(path.join(dir, name), 'utf8'));
      const splitting = scripts.filter((code) => code.includes('/[^-\\s]+/g'));
      if (!splitting.length || splitting.some((code) => !code.includes('/\\p{M}/gu'))) {
        throw new Error('search-accents: the search in the browser does not use our tokenize.js');
      }
    },
  };
};
