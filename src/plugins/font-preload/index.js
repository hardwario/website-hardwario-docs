// Preloads the Inter faces, so the first layout of a page already uses them.
//
// src/css/custom.css self-hosts Inter and Roboto Mono with font-display: block (the owner's rule R3
// for every HARDWARIO site: block, never swap or optional). Without a preload the browser finds
// the fonts only after it has parsed the stylesheet, lays the page out in the fallback, and moves
// every line when Inter arrives: with swap that was a layout shift of 0.10 to 0.24 on 28 desktop
// pages (health check 2026-11-28).
//
// The bundler gives each font file a content hash in its name, known only after the build, so this
// runs in postBuild: it finds the hashed names in <outDir>/assets/fonts and adds a preload to the
// <head> of every page Docusaurus rendered. Latin on every page; Latin Extended (Czech letters)
// on the Czech pages only. Roboto Mono (code) is not preloaded. The build fails when a font file
// or a page head is missing, so a change in the naming scheme cannot silently drop the preloads.
const fs = require('fs');
const path = require('path');

const FACES = { all: ['inter-latin-wght-normal'], cs: ['inter-latin-ext-wght-normal'] };

module.exports = function fontPreload(context) {
  const { currentLocale, defaultLocale, locales } = context.i18n;
  return {
    name: 'font-preload',
    async postBuild({ outDir, baseUrl }) {
      const fontsDir = path.join(outDir, 'assets', 'fonts');
      const files = fs.readdirSync(fontsDir);
      const stems = [...FACES.all, ...(FACES[currentLocale] ?? [])];
      const links = stems.map((stem) => {
        const file = files.find((name) => name.startsWith(`${stem}-`) && name.endsWith('.woff2'));
        if (!file) throw new Error(`font-preload: no ${stem}-<hash>.woff2 in ${fontsDir}`);
        return `<link rel="preload" href="${baseUrl}assets/fonts/${file}" as="font" type="font/woff2" crossorigin="anonymous">`;
      });
      const tags = links.join('');

      // The default locale's outDir holds the other locales' builds; each locale rewrites its own pages.
      const skip = currentLocale === defaultLocale
        ? new Set(locales.filter((l) => l !== defaultLocale).map((l) => path.join(outDir, l)))
        : new Set();
      let pages = 0;
      const walk = (dir) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            if (!skip.has(full)) walk(full);
          } else if (entry.name.endsWith('.html')) {
            const html = fs.readFileSync(full, 'utf8');
            // Only pages Docusaurus rendered (static HTML such as the board viewers is left alone).
            if (!html.includes('<meta name="generator" content="Docusaurus')) continue;
            if (html.includes('as="font"')) continue;
            const out = html.replace(/<meta charset="[^"]*">/i, (meta) => meta + tags);
            if (out === html) throw new Error(`font-preload: no <meta charset> in ${full}`);
            fs.writeFileSync(full, out);
            pages += 1;
          }
        }
      };
      walk(outDir);
      if (pages === 0) throw new Error(`font-preload: no Docusaurus page found in ${outDir}`);
      console.log(`[font-preload] ${currentLocale}: ${stems.join(', ')} preloaded on ${pages} pages`);
    },
  };
};
