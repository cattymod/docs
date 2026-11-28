/** @type {import('@docusaurus/types').DocusaurusConfig} */
module.exports = {
  title: 'CattyMod Docs',
  url: 'https://docs.cattymod.app',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  organizationName: 'CattyMod',
  projectName: 'docs',
  trailingSlash: false,
  themeConfig: {
    algolia: {
      appId: '3J26IU9T6O',
      apiKey: 'f00c6a506186f898851dc0622ea07f1a',
      indexName: 'CattyMod Docs',
      contextualSearch: true,
    },
    navbar: {
      title: 'CattyMod Docs',
      logo: {
        alt: 'CattyMod Logo',
        src: 'https://cattymod.app/assets/cattymod.svg',
      },
      items: [
        {
          href: '/packager/',
          label: 'Packager',
          position: 'left'
        },
        {
          href: '/development/',
          label: 'Development',
          position: 'left'
        },
        {
          href: '/extensions/',
          label: 'Extensions',
          position: 'left'
        },
        {
          href: 'https://studio.cattymod.app/',
          label: 'CattyMod',
          position: 'right'
        },
        {
          href: 'https://github.com/cattymod',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    colorMode: {
      respectPrefersColorScheme: true,
    },
    prism: {
      theme: require('./code-themes/light'),
      darkTheme: require('./code-themes/dark'),
    },
  },
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: '/',
          breadcrumbs: false,
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],
};
