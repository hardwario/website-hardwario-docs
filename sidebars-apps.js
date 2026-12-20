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
        {
          type: 'category',
          label: 'HARDWARIO Manager',
          link: {
            type: 'doc',
            id: 'hardwario-manager/index',
          },
          collapsed: true,
          items: [
            'hardwario-manager/first-steps',
            'hardwario-manager/install',
            'hardwario-manager/settings',
            {
              type: 'category',
              label: 'STICKER',
              link: {
                type: 'doc',
                id: 'hardwario-manager/sticker/index',
              },
              collapsed: true,
              items: [
                'hardwario-manager/sticker/device-info',
                {
                  type: 'category',
                  label: 'Configuration',
                  key: 'manager-sticker-configuration',
                  link: {
                    type: 'doc',
                    id: 'hardwario-manager/sticker/configuration',
                  },
                  collapsed: true,
                  items: [
                    'hardwario-manager/sticker/batch-export',
                    'hardwario-manager/sticker/batch-write',
                    {
                      type: 'category',
                      label: 'Templates',
                      link: {
                        type: 'doc',
                        id: 'hardwario-manager/sticker/templates',
                      },
                      collapsed: true,
                      items: [
                        'hardwario-manager/sticker/template-generator',
                      ],
                    },
                    'hardwario-manager/sticker/alarms',
                  ],
                },
                {
                  type: 'category',
                  label: 'Sensors',
                  key: 'manager-sticker-sensors',
                  collapsed: true,
                  items: [
                    'hardwario-manager/sticker/one-wire-sensors',
                    'hardwario-manager/sticker/sample-data',
                    'hardwario-manager/sticker/sensor-history',
                  ],
                },
                'hardwario-manager/sticker/radio',
                {
                  type: 'category',
                  label: 'Tools',
                  key: 'manager-sticker-tools',
                  link: {
                    type: 'doc',
                    id: 'hardwario-manager/sticker/tools',
                  },
                  collapsed: true,
                  items: [
                    'hardwario-manager/sticker/reset',
                  ],
                },
                {
                  type: 'category',
                  label: 'Saved STICKER devices',
                  key: 'manager-sticker-saved',
                  link: {
                    type: 'doc',
                    id: 'hardwario-manager/sticker/saved-stickers',
                  },
                  collapsed: true,
                  items: [
                    'hardwario-manager/sticker/import-file',
                    'hardwario-manager/sticker/tags',
                    'hardwario-manager/sticker/change-log',
                  ],
                },
              ],
            },
            {
              type: 'category',
              label: 'CHESTER',
              link: {
                type: 'doc',
                id: 'hardwario-manager/chester/index',
              },
              collapsed: true,
              items: [
                'hardwario-manager/chester/connect',
                'hardwario-manager/chester/device-info',
                'hardwario-manager/chester/configuration',
                {
                  type: 'category',
                  label: 'Terminal',
                  link: {
                    type: 'doc',
                    id: 'hardwario-manager/chester/terminal',
                  },
                  collapsed: true,
                  items: [
                    'hardwario-manager/chester/shared-sessions',
                  ],
                },
                {
                  type: 'category',
                  label: 'Tools',
                  key: 'manager-chester-tools',
                  link: {
                    type: 'doc',
                    id: 'hardwario-manager/chester/tools',
                  },
                  collapsed: true,
                  items: [
                    'hardwario-manager/chester/firmware-update',
                  ],
                },
                'hardwario-manager/chester/ble-tags',
                'hardwario-manager/chester/troubleshooting',
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'HARDWARIO Monitor',
          link: {
            type: 'doc',
            id: 'hardwario-monitor/index',
          },
          collapsed: true,
          items: [
            'hardwario-monitor/install',
            'hardwario-monitor/connect',
            'hardwario-monitor/console',
            'hardwario-monitor/bluetooth',
            'hardwario-monitor/flashing',
            'hardwario-monitor/remote-support',
            'hardwario-monitor/command-line',
            'hardwario-monitor/keyboard-shortcuts',
            'hardwario-monitor/troubleshooting',
          ],
        },
        {
          type: 'category',
          label: 'ThingsBoard',
          key: 'thingsboard',
          link: {
            type: 'doc',
            id: 'thingsboard/index',
          },
          collapsed: true,
          items: [
            {
              type: 'category',
              label: 'Getting started',
              key: 'thingsboard-getting-started',
              collapsed: true,
              items: [
                'thingsboard/cloud-connection',
                'thingsboard/manual-connection',
                'thingsboard/devices',
              ],
            },
            {
              type: 'category',
              label: 'Dashboards',
              key: 'thingsboard-dashboards',
              collapsed: true,
              items: [
                'thingsboard/creating-dashboard',
                'thingsboard/charts',
                'thingsboard/time-window',
              ],
            },
            {
              type: 'category',
              label: 'Sharing',
              key: 'thingsboard-sharing',
              collapsed: true,
              items: [
                'thingsboard/public-link',
                'thingsboard/embedding-dashboards',
              ],
            },
            {
              type: 'category',
              label: 'Users & access',
              key: 'thingsboard-users',
              collapsed: true,
              items: [
                'thingsboard/users-managing',
                'thingsboard/users',
              ],
            },
            'thingsboard/notifications-manager',
            {
              type: 'category',
              label: 'Advanced',
              key: 'thingsboard-advanced',
              link: {
                type: 'doc',
                id: 'thingsboard/features',
              },
              collapsed: true,
              items: [
                'thingsboard/assets',
                // Hidden for now (2026-11-18), pages kept as unlisted:
                // 'thingsboard/email-notification',
                // 'thingsboard/email-reports',
                'thingsboard/rule-engine',
                {
                  type: 'category',
                  label: 'Integrations',
                  link: {
                    type: 'doc',
                    id: 'thingsboard/integrations',
                  },
                  collapsed: true,
                  items: [
                    'thingsboard/chirpstack-integration',
                  ],
                },
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Video tutorials',
          link: {
            type: 'doc',
            id: 'videos-apps/index',
          },
          collapsed: true,
          items: [
            {
              type: 'category',
              label: 'HARDWARIO Manager',
              key: 'videos-hardwario-manager',
              collapsed: true,
              items: [
                'videos-apps/hardwario-manager-chester',
                'videos-apps/hardwario-manager-sticker',
              ],
            },
            {
              type: 'category',
              label: 'ThingsBoard',
              key: 'videos-thingsboard',
              link: {type: 'doc', id: 'videos-apps/thingsboard-tutorials'},
              collapsed: true,
              items: [
                'videos-apps/thingsboard-01-overview',
                'videos-apps/thingsboard-02-connect-your-devices',
                'videos-apps/thingsboard-03-manual-connection',
                'videos-apps/thingsboard-04-managing-devices',
                'videos-apps/thingsboard-05-your-first-dashboard',
                'videos-apps/thingsboard-06-charts-styling',
                'videos-apps/thingsboard-07-time-window',
                'videos-apps/thingsboard-08-public-link',
                'videos-apps/thingsboard-09-embed-a-dashboard',
                'videos-apps/thingsboard-10-groups-and-roles',
                'videos-apps/thingsboard-11-add-a-user',
                'videos-apps/thingsboard-12-notifications',
              ],
            },
            {
              type: 'category',
              label: 'ChirpStack v4',
              collapsed: true,
              items: [
                'videos-apps/chirpstack-configuration',
                'videos-apps/chirpstack-ember',
                'videos-apps/chirpstack-devices',
                'videos-apps/chirpstack-decoding',
              ],
            },
            {
              type: 'category',
              label: 'The Things Stack',
              key: 'videos-the-things-stack',
              collapsed: true,
              items: [
                'videos-apps/tts-gateways',
                'videos-apps/tts-end-devices',
              ],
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
          label: 'ChirpStack',
          link: {
            type: 'doc',
            id: 'chirpstack/index',
          },
          collapsed: true,
          items: [
            'chirpstack/chirpstack-installation',
            {
              type: 'category',
              label: 'Configuration',
              key: 'chirpstack-configuration',
              collapsed: true,
              items: [
                {
                  type: 'category',
                  label: 'Gateways',
                  key: 'chirpstack-gateways',
                  collapsed: true,
                  items: [
                    'chirpstack/chirpstack-configuration/chirpstack-gateways',
                    'chirpstack/chirpstack-configuration/chirpstack-basics-station',
                  ],
                },
                'chirpstack/chirpstack-configuration/chirpstack-end-devices',
                'chirpstack/chirpstack-configuration/chirpstack-decoding',
              ],
            },
            'chirpstack/chirpstack-integrations',
          ],
        },
        {
          type: 'category',
          label: 'The Things Stack',
          key: 'the-things-stack',
          link: {
            type: 'doc',
            id: 'the-things-stack/index',
          },
          collapsed: true,
          items: [
            {
              type: 'category',
              label: 'Configuration',
              key: 'tts-configuration',
              collapsed: true,
              items: [
                'the-things-stack/tts-configuration/tts-gateways',
                'the-things-stack/tts-configuration/tts-end-devices',
              ],
            },
          ],
        },
      ],
    },
  ],
};

module.exports = sidebars;
