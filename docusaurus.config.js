// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Style Guide Mock Up',
  tagline: 'My personal writing style',
  favicon: 'https://spatte22.github.io/images/S.png',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://spatte22.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/projects/style-guide/', // Change back and forth for dev mode = `/`

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'Sean Patterson', // Usually your GitHub org/user name.
  projectName: 'style-guide', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          /*editUrl:  **REMOVED**
            '', */
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          /*editUrl:  **REMOVED**
            '',*/
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'https://spatte22.github.io/images/S.png',
      colorMode: {
        defaultMode: 'dark',
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Mock Up ',
        logo: {
          alt: 'My Site Logo',
          src: 'https://spatte22.github.io/images/S.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Style Guide',
          },
          {
            href: 'https://spatte22.github.io/portfolio.html',
            label: 'Back to Portfolio',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Pages',
            items: [
              {
                label: 'Intro',
                to: '/docs/intro',
              },
              {
                label: 'Core Writing Principles',
                to: '/docs/core-principles',
              },
              {
                label: 'User Guide Mode',
                to: '/docs/user-guides',
              },
              {
                label: 'Developer Docs Mode',
                to: '/docs/developer-docs',
              },
              {
                label: 'Educator Mode',
                to: '/docs/educator-mode',
              },
              {
                label: 'Formatting Standards',
                to: '/docs/formatting-standards',
              },
              {
                label: 'Release Notes Styles',
                to: '/docs/release-notes',
              },                                                                      
            ],
          },
          {
            title: 'Links',
            items: [
              {
                label: 'Portfolio',
                href: 'https://spatte22.github.io/portfolio.html',
              },
              {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/sean-patterson-ut/',
              },
              {
                label: 'GitHub',
                href: 'https://github.com/spatte22',
              },
            ],
          },
        ],
        copyright: `<div style="margin-top: 3em;">Copyright © ${new Date().getFullYear()} &nbsp;&nbsp;|&nbsp;&nbsp; Style Guide Mock Up &nbsp;&nbsp;|&nbsp;&nbsp; Built with Docusaurus</div>`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
