// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const { themes: prismThemes } = require('prism-react-renderer');
// Code colours at WCAG AA (4.5:1 on the block background): the github and dracula themes with
// each failing token colour darkened (light) or lightened (dark) along its own hue.
const withColours = (theme, map) => ({
  ...theme,
  styles: theme.styles.map((s) => (map[s.style.color] ? { ...s, style: { ...s.style, color: map[s.style.color] } } : s)),
});
const lightCodeTheme = withColours(prismThemes.github, {
  '#999988': '#717161', // comment, 2.7 → 4.7
  '#e3116c': '#da1067', // string, 4.3 → 4.6
  '#36acaa': '#277b7a', // number, constant, property, 2.6 → 4.7
  '#00a4db': '#0078a0', // atrule, attr-name, 2.7 → 4.7
  '#d73a49': '#d42d3d', // function, 4.3 → 4.7
});
const darkCodeTheme = withColours(prismThemes.dracula, {
  'rgb(98, 114, 164)': '#8692b9', // comment, 3.0 → 4.6
});
const absoluteDocsLinks = require('./src/remark/absolute-docs-links');
// Every YouTube embed becomes a click-to-play poster (no Google request before
// the click); see the file.
const youtubeFacade = require('./src/remark/youtube-facade');
const frameWhiteImages = require('./src/remark/frame-white-images');

// The site title ends every <title> and og:title, and code.json cannot reach
// it, so it is picked per locale below. Docusaurus sets the variable for each
// locale it builds (and for `start --locale`). It is the short name "HARDWARIO
// Docs" in both languages (owner 2026-11-08), so page titles fit the 65
// characters search results show; the homepage heading keeps the full name
// (`home.heading` in src/pages/index.js).
const SITE_TEXT = {
  en: {
    title: 'HARDWARIO Docs',
    tagline: 'Technical resources for products and services',
  },
  cs: {
    title: 'HARDWARIO Docs',
    tagline: 'Technické podklady k produktům a službám',
  },
};

// The Legal footer column points at www.hardwario.com in the visitor's
// language, always at a document's own address /<lang>/legal/<name>/ (a PDF
// document redirects to its current file). Labels stay English here; the cs
// footer.json translates them.
function legalLinks(locale) {
  const www = locale === 'cs' ? 'https://www.hardwario.com/cs' : 'https://www.hardwario.com';
  return [
    { label: 'Privacy notice', href: `${www}/legal/privacy/` },
    { label: 'Terms of sale', href: `${www}/legal/terms-of-sale/` },
    { label: 'Cookie policy', href: `${www}/legal/cookies/` },
    { label: 'Recycling', href: `${www}/legal/take-back/` },
    { label: 'All legal documents', href: `${www}/legal/` },
  ];
}

// The footer's copyright line per locale, with the year of the build. The Czech one lives here, not in
// i18n/cs/docusaurus-theme-classic/footer.json: a translation file cannot compute the year, and its 2026
// would have stayed in the Czech footer after New Year.
const COPYRIGHT_YEAR = new Date().getFullYear();
const COPYRIGHT = {
  en: `<nav aria-label="Other HARDWARIO websites" style="margin-bottom:8px"><span class="footer-sites-label">Other HARDWARIO websites:</span> <a href="https://www.hardwario.com/" target="_blank" rel="noopener noreferrer">Homepage</a> <span class="footer-sites-dot" aria-hidden="true">·</span> <a href="https://hardwario.engineering/" target="_blank" rel="noopener noreferrer">Engineering</a> <span class="footer-sites-dot" aria-hidden="true">·</span> <a href="https://hardwario.studio/" target="_blank" rel="noopener noreferrer">Studio</a> <span class="footer-sites-dot" aria-hidden="true">·</span> <a href="https://hardwario.academy/" target="_blank" rel="noopener noreferrer">Academy</a></nav>Copyright © ${COPYRIGHT_YEAR} HARDWARIO a.s.`,
  cs: `<nav aria-label="Další weby HARDWARIO" style="margin-bottom:8px"><span class="footer-sites-label">Další weby HARDWARIO:</span> <a href="https://www.hardwario.com/cs/" target="_blank" rel="noopener noreferrer">Hlavní stránka</a> <span class="footer-sites-dot" aria-hidden="true">·</span> <a href="https://hardwario.engineering/cs/" target="_blank" rel="noopener noreferrer">Engineering</a> <span class="footer-sites-dot" aria-hidden="true">·</span> <a href="https://hardwario.studio/cs/" target="_blank" rel="noopener noreferrer">Studio</a> <span class="footer-sites-dot" aria-hidden="true">·</span> <a href="https://hardwario.academy/cs/" target="_blank" rel="noopener noreferrer">Academy</a></nav>Copyright © ${COPYRIGHT_YEAR} HARDWARIO a.s.`,
};

/** @type {import('@docusaurus/types').Config} */
const config = {
  ...SITE_TEXT.en,
  url: 'https://docs.hardwario.com',
  baseUrl: '/',
  // Workers static assets serve `x/index.html` at `/x/` and 307 `/x` to it, so
  // emit trailing-slash URLs everywhere (links, canonical, hreflang, sitemap)
  // to avoid a redirect hop on every first navigation and sitemap entry.
  trailingSlash: true,
  onBrokenLinks: 'throw',
  favicon: 'img/favicon.ico',

  // Docusaurus Faster (@docusaurus/faster): Rspack bundler, SWC JS loader and
  // minifier, Lightning CSS, SSG worker threads. The worker threads need the v4
  // flag that drops the legacy postBuild({head}) API, which no plugin here uses;
  // the other v4 flags (CSS cascade layers, storage namespacing) would change
  // the site and stay off. Three faster options stay off on purpose:
  // - swcHtmlMinimizer: some pages put a raw <p> inside the <b> of a <details>
  //   summary or around a code block (invalid HTML). The SWC HTML minifier then
  //   omits a </p> the browser parser needs, which changed the DOM of 72 built
  //   pages; the default minifier leaves the markup as written.
  // - gitEagerVcs: in a submodule checkout it lost <lastmod> for 481 of 497
  //   sitemap URLs. The default per-file git strategy keeps them.
  // - rspackPersistentCache: Workers Builds caps the build at 8 GB of RAM and
  //   killed a cold build (cache not restored) without an error message. With
  //   the cache on, a cold build of both locales peaks at about 6.6 GB; off,
  //   about 4.7 GB, in the same build time.
  future: {
    v4: { removeLegacyPostBuildHeadAttribute: true },
    faster: {
      swcJsLoader: true,
      swcJsMinimizer: true,
      swcHtmlMinimizer: false,
      lightningCssMinimizer: true,
      mdxCrossCompilerCache: true,
      rspackBundler: true,
      rspackPersistentCache: false,
      ssgWorkerThreads: true,
      gitEagerVcs: false,
    },
  },

  customFields: {
    // Backend for the docs chat widget. Cross-origin: the backend is a Vercel
    // function (it retrieves passages from a shipped snapshot of the corpus),
    // not part of this deployment — so /api/chat here would hit the docs site's
    // own static assets and 404. Override with CHAT_API_URL to point a local
    // build at a preview deployment.
    chatApiUrl: process.env.CHAT_API_URL || 'https://docs-chatbot-beta.vercel.app/api/chat',
  },

  // Organization structured data (schema.org JSON-LD) — consistent across HARDWARIO sites
  headTags: [
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        // The same entity as the Organization on www.hardwario.com (same @id and description).
        '@id': 'https://www.hardwario.com/#organization',
        name: 'HARDWARIO',
        legalName: 'HARDWARIO a.s.',
        url: 'https://www.hardwario.com',
        logo: 'https://docs.hardwario.com/img/logo.svg',
        description:
          'HARDWARIO designs and manufactures the devices that bring industrial assets online: more than 40 people in Liberec and 7 000+ devices in 30+ countries.',
        address: { '@type': 'PostalAddress', addressCountry: 'CZ' },
        areaServed: 'Europe',
        sameAs: [
          'https://www.linkedin.com/company/hardwario/',
          'https://x.com/hardwario_en',
          'https://x.com/hardwario_cz',
          'https://www.instagram.com/hardwario/',
          'https://www.youtube.com/c/hardwario',
          'https://github.com/hardwario',
        ],
      }),
    },
  ],

  // ✅ Přesunuto z kořene: onBrokenMarkdownLinks → markdown.hooks.onBrokenMarkdownLinks
  clientModules: [require.resolve('./src/clientModules/sidebarFooterOverlap.js')],

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'cs'],
    localeConfigs: {
      en: { label: 'English', htmlLang: 'en-US' },
      cs: { label: 'Čeština', htmlLang: 'cs-CZ' },
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: 'chester',
          path: 'chester',
          sidebarPath: require.resolve('./sidebars-chester.js'),
          editUrl: 'https://github.com/hardwario/website-hardwario-docs/edit/main',
          remarkPlugins: [absoluteDocsLinks, youtubeFacade, frameWhiteImages],
        },
        // This property has no blog content. Disabling the preset's default
        // blog prevents an empty /blog page from being built and indexed.
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
        sitemap: {
          // Emit <lastmod> so crawlers can prioritize fresh pages, and keep the
          // visitor-only /search UI out of the sitemap.
          lastmod: 'date',
          changefreq: 'weekly',
          priority: 0.5,
          // Both spellings: the site emits trailing-slash URLs, so the crawlable path is /search/.
          ignorePatterns: [
            '/search', '/search/', '/search/**', '/cs/search', '/cs/search/', '/cs/search/**',
          ],
          filename: 'sitemap.xml',
        },
      }),
    ],
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en'],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        indexBlog: false,
        docsDir: ['chester', 'ember', 'fiber', 'tapper', 'tower', 'cloud', 'gauger', 'glider', 'apps', 'sticker', 'smart-devices'],
        docsRouteBasePath: ['chester', 'ember', 'fiber', 'tapper', 'tower', 'cloud', 'gauger', 'glider', 'apps', 'sticker', 'smart-devices'],
      },
    ],
    '@docusaurus/theme-mermaid',
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      ({
        id: 'ember',
        path: 'ember',
        routeBasePath: 'ember',
        sidebarPath: require.resolve('./sidebars-ember.js'),
        editUrl: 'https://github.com/hardwario/website-hardwario-docs/edit/main',
        remarkPlugins: [absoluteDocsLinks, youtubeFacade, frameWhiteImages],
      }),
    ],
    [
      '@docusaurus/plugin-content-docs',
      ({
        id: 'fiber',
        path: 'fiber',
        routeBasePath: 'fiber',
        sidebarPath: require.resolve('./sidebars-fiber.js'),
        editUrl: 'https://github.com/hardwario/website-hardwario-docs/edit/main',
        remarkPlugins: [absoluteDocsLinks, youtubeFacade, frameWhiteImages],
      }),
    ],
    [
      '@docusaurus/plugin-content-docs',
      ({
        id: 'tapper',
        path: 'tapper',
        routeBasePath: 'tapper',
        sidebarPath: require.resolve('./sidebars-tapper.js'),
        editUrl: 'https://github.com/hardwario/website-hardwario-docs/edit/main',
        remarkPlugins: [absoluteDocsLinks, youtubeFacade, frameWhiteImages],
      }),
    ],
    [
      '@docusaurus/plugin-content-docs',
      ({
        id: 'tower',
        path: 'tower',
        routeBasePath: 'tower',
        sidebarPath: require.resolve('./sidebars-tower.js'),
        editUrl: 'https://github.com/hardwario/website-hardwario-docs/edit/main',
        remarkPlugins: [absoluteDocsLinks, youtubeFacade, frameWhiteImages],
      }),
    ],
    [
      '@docusaurus/plugin-content-docs',
      ({
        id: 'cloud',
        path: 'cloud',
        routeBasePath: 'cloud',
        sidebarPath: require.resolve('./sidebars-cloud.js'),
        editUrl: 'https://github.com/hardwario/website-hardwario-docs/edit/main',
        remarkPlugins: [absoluteDocsLinks, youtubeFacade, frameWhiteImages],
      }),
    ],
    [
      '@docusaurus/plugin-content-docs',
      ({
        id: 'gauger',
        path: 'gauger',
        routeBasePath: 'gauger',
        sidebarPath: require.resolve('./sidebars-gauger.js'),
        editUrl: 'https://github.com/hardwario/website-hardwario-docs/edit/main',
        remarkPlugins: [absoluteDocsLinks, youtubeFacade, frameWhiteImages],
      }),
    ],
    [
      '@docusaurus/plugin-content-docs',
      ({
        id: 'glider',
        path: 'glider',
        routeBasePath: 'glider',
        sidebarPath: require.resolve('./sidebars-glider.js'),
        editUrl: 'https://github.com/hardwario/website-hardwario-docs/edit/main',
        remarkPlugins: [absoluteDocsLinks, youtubeFacade, frameWhiteImages],
      }),
    ],
    [
      '@docusaurus/plugin-content-docs',
      ({
        id: 'apps',
        path: 'apps',
        routeBasePath: 'apps',
        sidebarPath: require.resolve('./sidebars-apps.js'),
        editUrl: 'https://github.com/hardwario/website-hardwario-docs/edit/main',
        remarkPlugins: [absoluteDocsLinks, youtubeFacade, frameWhiteImages],
      }),
    ],
    [
      '@docusaurus/plugin-content-docs',
      ({
        id: 'sticker',
        path: 'sticker',
        routeBasePath: 'sticker',
        sidebarPath: require.resolve('./sidebars-sticker.js'),
        editUrl: 'https://github.com/hardwario/website-hardwario-docs/edit/main',
        remarkPlugins: [absoluteDocsLinks, youtubeFacade, frameWhiteImages],
      }),
    ],
    // ➜ Smart Devices (Milesight, RAKwireless, OnLogic, RPi, MikroTik, Carlo Gavazzi, Nexelec)
    [
      '@docusaurus/plugin-content-docs',
      ({
        id: 'smart-devices',
        path: 'smart-devices',
        routeBasePath: 'smart-devices',
        sidebarPath: require.resolve('./sidebars-smart-devices.js'),
        editUrl: 'https://github.com/hardwario/website-hardwario-docs/edit/main',
        remarkPlugins: [absoluteDocsLinks, youtubeFacade, frameWhiteImages],
      }),
    ],
    [
      '@docusaurus/plugin-ideal-image',
      {
        quality: 70,
        max: 1200,
        min: 640,
        steps: 2,
        disableInDev: false,
      },
    ],
    // WebP sources for <Image img={require('x.webp')} />: the plugin above resizes PNG and
    // JPEG only. See the file, and scripts/optimize-images.mjs for which format to use.
    require.resolve('./src/plugins/webp-image-size'),
    // Preloads the Inter files on every page after the build (font-display: block, owner rule R3).
    require.resolve('./src/plugins/font-preload'),
    require.resolve('docusaurus-plugin-image-zoom'),
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/social-card.jpg',
      mermaid: {
        theme: { light: 'base', dark: 'base' },
        options: {
          // Mermaid 13 measures the labels in the font named here, so it has to be the real family:
          // with `inherit` it measured another font and the text ran out of the boxes.
          fontFamily: 'Inter, Arial, sans-serif',
          // Mermaid wraps labels at 120 px and makes every node at least 120 px wide unless told otherwise;
          // the diagrams were written for 200 px and nodes as wide as their text. Its default wires, right-angled
          // with rounded corners, are the guidelines' orthogonal ones, so `curve` is left alone.
          flowchart: { wrappingWidth: 200, minNodeWidth: 0 },
          // Brand block-diagram style (HBG.261028.01, chapter 06): White nodes with a
          // Hairline frame, Ink type, Gray wires, Panel zones (subgraphs) and notes.
          // The part HARDWARIO provides takes `class X hero`: the gradient frame,
          // drawn by src/theme/Mermaid (one per diagram, never more than two); a part HARDWARIO does not make
          // takes `class X ext` (a dashed Gray frame). Values follow company/docs templates/mermaid.json:
          // Panel #f7f7f7 (guidelines revision 4 and later), notes without a frame.
          themeVariables: {
            fontFamily: 'Inter, Arial, sans-serif',
            primaryColor: '#ffffff',
            primaryBorderColor: '#dcdcdc',
            primaryTextColor: '#252532',
            secondaryColor: '#f7f7f7',
            tertiaryColor: '#ffffff',
            lineColor: '#6b6a6a',
            textColor: '#252532',
            edgeLabelBackground: '#ffffff',
            clusterBkg: '#f7f7f7',
            clusterBorder: '#f7f7f7',
            actorBkg: '#ffffff',
            actorBorder: '#dcdcdc',
            actorTextColor: '#252532',
            actorLineColor: '#dcdcdc',
            signalColor: '#6b6a6a',
            signalTextColor: '#252532',
            labelBoxBkgColor: '#f7f7f7',
            labelBoxBorderColor: '#dcdcdc',
            labelTextColor: '#252532',
            loopTextColor: '#252532',
            noteBkgColor: '#f7f7f7',
            noteBorderColor: '#f7f7f7',
            noteTextColor: '#252532',
            activationBkgColor: '#f7f7f7',
            activationBorderColor: '#dcdcdc',
          },
          // Dark mode replaces these colours: src/theme/Mermaid/index.js.
          // Notes over two actors are as wide as the span between them; a longer
          // note needs the `:wrap:` prefix (cloud/device-protocol/transfers.md).
        },
      },
      navbar: {
        logo: {
          alt: 'HARDWARIO Logo',
          src: 'img/logo.svg',
          srcDark: 'img/logo-dark.svg',
        },
        items: [
          // Each activeBaseRegex starts at the root (with or without /cs), so that /apps/hardwario-manager/chester/
          // lights up Apps only, not Products as well.
          // 1) PRODUCTS (podmenu)
          {
            label: 'Products',
            position: 'left',
            items: [
              { to: '/chester/', label: 'CHESTER', activeBaseRegex: `^/(cs/)?chester/` },
              { to: '/sticker/', label: 'STICKER', activeBaseRegex: `^/(cs/)?sticker/` },
              { to: '/ember/',   label: 'EMBER',   activeBaseRegex: `^/(cs/)?ember/` },
              { to: '/fiber/',   label: 'FIBER',   activeBaseRegex: `^/(cs/)?fiber/` },
              { to: '/gauger/',  label: 'GAUGER',  activeBaseRegex: `^/(cs/)?gauger/` },
              { to: '/glider/',  label: 'GLIDER',  activeBaseRegex: `^/(cs/)?glider/` },
              { to: '/tapper/',  label: 'TAPPER',  activeBaseRegex: `^/(cs/)?tapper/` },
              { to: '/tower/',   label: 'TOWER',   activeBaseRegex: `^/(cs/)?tower/` },
            ],
          },
          // 2) SMART DEVICES (podmenu)
          {
            label: 'Smart devices',
            position: 'left',
            items: [
              { to: '/smart-devices/milesight', label: 'Milesight', activeBaseRegex: `/smart-devices/milesight` },
              { to: '/smart-devices/rakwireless', label: 'RAKwireless', activeBaseRegex: `/smart-devices/rakwireless` },
              { to: '/smart-devices/onlogic', label: 'OnLogic', activeBaseRegex: `/smart-devices/onlogic` },
              { to: '/smart-devices/raspberry-pi', label: 'Raspberry Pi', activeBaseRegex: `/smart-devices/raspberry-pi` },
              { to: '/smart-devices/mikrotik', label: 'MikroTik', activeBaseRegex: `/smart-devices/mikrotik` },
              { to: '/smart-devices/carlo-gavazzi', label: 'Carlo Gavazzi', activeBaseRegex: `/smart-devices/carlo-gavazzi` },
              { to: '/smart-devices/nexelec', label: 'Nexelec', activeBaseRegex: `/smart-devices/nexelec` },
            ],
          },
          // 3) CLOUD (bez podmenu)
          {
            to: '/cloud/',
            label: 'Cloud',
            position: 'left',
            activeBaseRegex: `^/(cs/)?cloud/`,
          },
          // 4) APPS (podmenu)
          {
            label: 'Apps',
            position: 'left',
            items: [
              { to: '/apps/hardwario-manager', label: 'HARDWARIO Manager', activeBaseRegex: `/apps/hardwario-manager(/|$)` },
              { to: '/apps/hardwario-monitor', label: 'HARDWARIO Monitor', activeBaseRegex: `/apps/hardwario-monitor(/|$)` },
              { to: '/apps/thingsboard/index', label: 'ThingsBoard', activeBaseRegex: `/apps/thingsboard/` },
              { to: '/apps/chirpstack/index', label: 'ChirpStack', activeBaseRegex: `/apps/chirpstack/` },
              { to: '/apps/the-things-stack/index', label: 'The Things Stack', activeBaseRegex: `/apps/the-things-stack/` },
              { to: '/apps/videos-apps/videos-apps', label: 'Video tutorials', activeBaseRegex: `/apps/videos-apps/` },
            ],
          },
          {
            href: 'https://github.com/hardwario/website-hardwario-docs',
            label: 'GitHub',
            position: 'right',
          },
          // Rendered between the color-mode toggle and the search bar by the
          // ejected src/theme/Navbar/Content component.
          {
            type: 'localeDropdown',
            position: 'right',
          },
        ],
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
      zoom: {
        selector: '.markdown :not(em) > img:not([data-zoomable="false"]), .markdown > img:not([data-zoomable="false"])',
        config: {
          // Gap (px) kept between the zoomed image and the viewport edges, so
          // even tall/large images (covers, CGLS renders, schematics, module
          // drawings) stay fully inside the screen with their edges visible
          // instead of filling it edge-to-edge (medium-zoom default is 0).
          margin: 48,
          background: {
            light: 'rgb(255, 255, 255)',
            dark: 'rgb(50, 50, 50)',
          },
        },
      },
      footer: {
        style: 'dark',
        // The Reversed HARDWARIO Docs lockup (Red and White), the version the Brand Guidelines give for
        // dark grounds (HBG.261028.01, chapter 02); each site shows its own lockup (owner, 2026-11-28).
        // Without href the logo links to the locale's home page.
        logo: { alt: 'HARDWARIO Docs', src: 'img/hardwario-docs-logo-reversed.svg', width: 255, height: 40 },
        links: [
          {
            title: 'Branches',
            items: [
              { label: 'HARDWARIO a.s., Czech Republic', href: 'https://maps.app.goo.gl/uwNsT2fuUmTaoXc48' },
              { label: 'HARDWARIO LLC, United States', href: 'https://www.google.com/maps/search/?api=1&query=440+N+Wolfe+Rd%2C+Sunnyvale%2C+CA+94085' },
              { label: 'HARDWARIO LTD, United Kingdom', href: 'https://maps.app.goo.gl/BPVS4T61Ao1h5HVJ9' },
            ],
          },
          {
            title: 'Navigation',
            items: [
              { label: 'Products', href: 'https://www.hardwario.com/products/' },
              { label: 'Solutions', href: 'https://www.hardwario.com/applications/' },
              { label: 'Customers', href: 'https://www.hardwario.com/cases/' },
              { label: 'Resources', href: 'https://www.hardwario.com/resources/' },
              { label: 'HARDWARIO Store', href: 'https://www.hardwario.store/' },
            ],
          },
          {
            title: 'Connect',
            items: [
              { label: 'LinkedIn', href: 'https://www.linkedin.com/company/hardwario/' },
              { label: 'X (Twitter)', href: 'https://x.com/hardwario_en' },
              { label: 'Instagram', href: 'https://www.instagram.com/hardwario/' },
              { label: 'YouTube', href: 'https://www.youtube.com/c/hardwario' },
              { label: 'GitHub', href: 'https://github.com/hardwario' },
            ],
          },
          {
            title: 'Company',
            items: [
              { label: 'Support', href: 'https://www.hardwario.com/support/' },
              { label: 'Contact', href: 'https://www.hardwario.com/contact/' },
              { label: 'About', href: 'https://www.hardwario.com/company/' },
              { label: 'Partners', href: 'https://www.hardwario.com/partners/' },
              { label: 'Investors', href: 'https://www.hardwario.com/investors/' },
              { label: 'Blog', href: 'https://www.hardwario.com/blog/' },
            ],
          },
          {
            title: 'Legal',
            // The www legal pages in the locale being built: legalLinks() in
            // module.exports below swaps these items per locale.
            items: legalLinks('en'),
          },
        ],
        copyright: COPYRIGHT.en,
      },
      docs: {
        sidebar: { hideable: true },
      },
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
      },
    }),
};

// A function, not the object: the build loads this module once but calls the
// function for every locale, so the title follows the locale being built.
module.exports = () => {
  const locale = process.env.DOCUSAURUS_CURRENT_LOCALE === 'cs' ? 'cs' : 'en';
  const footer = config.themeConfig.footer;
  return {
    ...config,
    ...SITE_TEXT[locale],
    themeConfig: {
      ...config.themeConfig,
      footer: {
        ...footer,
        copyright: COPYRIGHT[locale],
        links: footer.links.map((column) => {
          if (column.title === 'Legal') return { ...column, items: legalLinks(locale) };
          // The Navigation and Company columns in the visitor's language: www serves Czech under /cs/ (every page
          // linked here has a Czech version), the store under /cs.
          if ((column.title === 'Navigation' || column.title === 'Company') && locale === 'cs') {
            const czech = (href) =>
              href
                .replace(/^https:\/\/www\.hardwario\.com\//, 'https://www.hardwario.com/cs/')
                .replace(/^https:\/\/www\.hardwario\.store\/$/, 'https://www.hardwario.store/cs');
            return { ...column, items: column.items.map((item) => ({ ...item, href: czech(item.href) })) };
          }
          return column;
        }),
      },
    },
  };
};
