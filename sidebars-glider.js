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
        'wiring',
        'cloud-setup',
        'configuration',
      ],
    },
    {
      type: 'category',
      label: 'Advanced',
      className: 'sidebar-section',
      collapsible: false,
      items: [
        'hardware-description',
        'power',
        'connectivity',
        'security',
        'payload',
        'commands-and-scripts',
        'alarms',
        'firmware-update',
        'troubleshooting',
      ],
    },
    {
      type: 'category',
      label: 'Development',
      className: 'sidebar-section',
      collapsible: false,
      items: [
        'firmware',
        'firmware-flashing',
        'cloud-api',
        'diagnostics',
      ],
    },
  ],
};

module.exports = sidebars;
