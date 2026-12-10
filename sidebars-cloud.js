// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    'index',
    {
      type: 'category',
      label: 'User guide',
      className: 'sidebar-section',
      collapsible: false,
      items: [
        'first-steps',
        'spaces',
        {
          type: 'category',
          label: 'Devices',
          collapsed: true,
          items: [
            {
              type: 'doc',
              id: 'devices',
              label: 'Device management',
            },
            'bulk-actions',
            {
              type: 'category',
              label: 'Messages',
              collapsed: true,
              items: [
                {
                  type: 'doc',
                  id: 'messages',
                  label: 'Overview',
                },
                'uplink',
                {
                  type: 'category',
                  label: 'Downlink',
                  link: {
                    type: 'doc',
                    id: 'downlink/index',
                  },
                  items: [
                    'downlink/data',
                    'downlink/config',
                    'downlink/shell',
                  ],
                },
              ],
            },
            'firmware',
            'tags',
            'variables',
          ],
        },
        {
          type: 'category',
          label: 'Integrations',
          collapsed: true,
          items: [
            {
              type: 'category',
              label: 'Connectors',
              collapsed: true,
              items: [
                {
                  type: 'doc',
                  id: 'connectors',
                  label: 'Webhook',
                },
                'connectors/brokers',
                'connectors/mqtt',
                'connectors/jetstream',
                'connectors/nats',
              ],
            },
            // the guide lives with the other ThingsBoard docs; Cloud only links to it
            {
              type: 'link',
              label: 'ThingsBoard',
              href: '/apps/thingsboard/cloud-connection#automatic-connection',
            },
          ],
        },
        {
          type: 'category',
          label: 'Administration',
          collapsed: true,
          items: [
            'users',
          ],
        },
        {
          type: 'category',
          label: 'Video tutorials',
          link: {
            type: 'doc',
            id: 'videos-cloud/index',
          },
          collapsed: true,
          items: [
            'videos-cloud/cloud-chester-add',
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
        {
          type: 'category',
          label: 'REST API',
          link: {
            type: 'doc',
            id: 'api/index',
          },
          items: [
            'api/authentication',
            'api/reading-data',
            'api/devices',
            'api/tags',
            'api/variables',
            'api/downlinks',
            'api/examples',
          ],
        },
        {
          type: 'category',
          label: 'Device protocol',
          link: {
            type: 'doc',
            id: 'device-protocol/index',
          },
          items: [
            'device-protocol/transfers',
            'device-protocol/messages',
            'device-protocol/mac-envelope',
            'device-protocol/dtls-envelope',
          ],
        },
      ],
    },
  ],
};

module.exports = sidebars;
