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
        // One page in the STICKER docs that explains how the app fits in and links
        // out from its body. The app itself is documented in full under APPS
        // (/apps/hardwario-manager) — deliberately not mirrored into this sidebar.
        'hardwario-manager',
        {
          type: 'category',
          label: 'STICKER variants',
          link: {
            type: 'doc',
            id: 'catalog-applications/index',
          },
          collapsed: true,
          items: [
            'catalog-applications/sticker-clime',
            {
              type: 'category',
              label: 'STICKER Input',
              link: {
                type: 'doc',
                id: 'catalog-applications/sticker-input',
              },
              collapsed: true,
              items: [
                {
                  type: 'doc',
                  id: 'sticker-input-wiring/index',
                },
                {
                  type: 'category',
                  label: 'External Sensor support',
                  link: {
                    type: 'doc',
                    id: 'sticker-input-wiring/external-sensors',
                  },
                  collapsed: true,
                  items: [
                    'sticker-input-wiring/machine-probe',
                    'sticker-input-wiring/one-wire-dallas',
                    'sticker-input-wiring/s0-interface',
                  ],
                },
              ],
            },
            'catalog-applications/sticker-motion',
          ],
        },
        {
          type: 'category',
          label: 'Connectivity',
          link: {
            type: 'doc',
            id: 'connectivity/index',
          },
          collapsed: true,
          items: [
            {
              type: 'category',
              label: 'LoRaWAN',
              items: [
                {
                  type: 'category',
                  label: 'ChirpStack',
                  link: {
                    type: 'doc',
                    id: 'connectivity/lorawan-chirpstack',
                  },
                  collapsed: true,
                  items: [
                    'connectivity/chirpstack-otaa',
                    'connectivity/chirpstack-abp',
                  ],
                },
                {
                  type: 'category',
                  label: 'The Things Stack',
                  link: {
                    type: 'doc',
                    id: 'connectivity/lorawan-tts',
                  },
                  collapsed: true,
                  items: [
                    'connectivity/tts-otaa',
                    'connectivity/tts-abp',
                  ],
                },
                'connectivity/downlink-commands-generator',
              ],
            },
            'connectivity/lora-p2p',
          ],
        },
        {
          type: 'category',
          label: 'Device behavior',
          link: {
            type: 'doc',
            id: 'device-behavior/index',
          },
          collapsed: true,
          items: [
            'device-behavior/startup',
            'device-behavior/network-connection',
            'device-behavior/messages',
            'device-behavior/downlinks',
            'device-behavior/history-and-counters',
            'device-behavior/alarms',
            'device-behavior/event-log',
            'device-behavior/one-wire',
            'device-behavior/configuration',
            'device-behavior/battery',
            'device-behavior/payload',
            'device-behavior/firmware',
            'device-behavior/troubleshooting',
          ],
        },
        {
          type: 'category',
          label: 'Videos',
          link: {
            type: 'doc',
            id: 'videos-sticker/index',
          },
          collapsed: true,
          items: [
            'videos-sticker/sticker-product-video',
            {
              type: 'link',
              label: 'HARDWARIO Manager tutorial',
              href: '/apps/videos-apps/hardwario-manager-sticker',
            },
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Advanced',
      className: 'sidebar-section',
      collapsible: false,
      items: [
        {
          type: 'category',
          label: 'Hardware description',
          link: {
            type: 'doc',
            id: 'hardware-description',
          },
          collapsed: true,
          items: [
            'power-management',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Development',
      className: 'sidebar-section',
      collapsible: false,
      items: [
        'connectivity/downlink-commands',
        {
          type: 'category',
          label: 'Developer access',
          link: {
            type: 'doc',
            id: 'developer-mode',
          },
          collapsed: true,
          items: [
            'developer-access/firmware-setup',
            'developer-access/configuration',
            'developer-access/alarm-rules',
            'developer-access/sensor-history',
            'developer-access/sensor-history-calculator',
            'developer-access/clock',
            'developer-access/maintenance',
            'developer-access/diagnostics',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Other',
      className: 'sidebar-section',
      collapsible: false,
      items: [
        'ordering-codes',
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
