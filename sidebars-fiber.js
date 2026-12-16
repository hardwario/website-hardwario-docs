// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    'introduction',
    {
      type: 'category',
      label: 'User guide',
      className: 'sidebar-section',
      collapsible: false,
      items: [
        'first-steps',
        'installation',
        'components',
        'thermometers',
        'front-panel',
        'tower-nodes',
        'lorawan',
      ],
    },
    {
      type: 'category',
      label: 'Advanced',
      className: 'sidebar-section',
      collapsible: false,
      items: [
        'fiber-command',
        'mqtt',
        'mqtt-tls',
        'install-advanced',
        {
          type: 'category',
          label: 'Hardware description',
          link: {
            type: 'generated-index',
            title: 'FIBER Hardware Description',
            description: 'FIBER processing platform, sensor interfaces, connectivity, and technical specifications.',
          },
          collapsed: true,
          items: [
            'hardware-description/processing-platform',
            'hardware-description/sensor-interfaces',
            'hardware-description/acoustic-visual-signaling',
            'hardware-description/power-system',
            'hardware-description/connectivity',
            'hardware-description/user-interface',
            'hardware-description/technical-specifications',
          ],
        },
        {
          type: 'link',
          label: 'FIBER Setup on GitHub',
          href: 'https://github.com/hardwario/fiber-setup',
        },
        {
          type: 'link',
          label: 'FIBER platform on GitHub',
          href: 'https://github.com/hardwario/fiber-platform',
        },
      ],
    },
    {
      type: 'category',
      label: 'Other',
      className: 'sidebar-section',
      collapsible: false,
      items: [
        {
          type: 'doc',
          id: 'changelog',
          label: 'Changelog',
        },
      ],
    },
  ],
};

module.exports = sidebars;
