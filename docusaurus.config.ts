import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import npm2yarn from '@docusaurus/remark-plugin-npm2yarn';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import {themes as prismThemes} from 'prism-react-renderer';

const siteUrl = process.env.SITE_URL ?? 'https://docusaurus.ndjp.net';
const baseUrl = process.env.BASE_URL ?? '/';

const config: Config = {
  title: 'Docusaurus',
  tagline: '文档，作为一套可运行的数字工作台。',
  favicon: 'img/favicon.svg',

  url: siteUrl,
  baseUrl,
  organizationName: 'bbylw',
  projectName: 'docusaurus-cn',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  onDuplicateRoutes: 'throw',

  future: {
    v4: {
      removeLegacyPostBuildHeadAttribute: true,
      useCssCascadeLayers: false,
    },
  },

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
    localeConfigs: {
      'zh-Hans': {
        htmlLang: 'zh-CN',
        label: '简体中文',
      },
    },
  },

  markdown: {
    format: 'detect',
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  themes: [
    '@docusaurus/theme-mermaid',
    '@docusaurus/theme-live-codeblock',
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['zh', 'en'],
        indexDocs: true,
        indexBlog: false,
        indexPages: true,
        docsRouteBasePath: '/docs',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        searchBarShortcutHint: true,
        searchBarPosition: 'right',
      },
    ],
  ],

  stylesheets: [
    {
      href: `${baseUrl}katex/katex.min.css`,
      type: 'text/css',
    },
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          path: 'docs',
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
          breadcrumbs: true,
          showLastUpdateAuthor: false,
          showLastUpdateTime: false,
          remarkPlugins: [[npm2yarn, {sync: true}], remarkMath],
          rehypePlugins: [rehypeKatex],
        } satisfies Preset.Options['docs'],
        blog: false,
        pages: {
          path: 'src/pages',
          routeBasePath: '/',
        } satisfies Preset.Options['pages'],
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          lastmod: 'date',
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: [],
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    metadata: [
      {
        name: 'description',
        content:
          'Docusaurus 官方简体中文文档：用 Markdown 与 React 构建快速、清晰、可长期维护的文档网站。',
      },
      {property: 'og:type', content: 'website'},
      {name: 'theme-color', content: '#f1f2ee'},
    ],
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Docusaurus',
      hideOnScroll: false,
      logo: {
        src: 'img/logo-mark.svg',
        srcDark: 'img/logo-mark-dark.svg',
        alt: 'Docusaurus',
        width: 28,
        height: 28,
      },
      items: [
        {
          to: '/docs',
          label: '文档',
          position: 'left',
        },
        {
          to: '/docs/creating-pages',
          label: '指南',
          position: 'left',
        },
        {
          to: '/docs/advanced',
          label: '进阶',
          position: 'left',
        },
        {
          to: '/docs/api/docusaurus-config',
          label: 'API',
          position: 'left',
        },
        {
          href: 'https://github.com/meta/docusaurus',
          label: 'GitHub',
          position: 'right',
          className: 'navbar-github-link',
        },
      ],
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
    prism: {
      theme: prismThemes.nightOwl,
      darkTheme: prismThemes.nightOwl,
      additionalLanguages: ['bash', 'diff', 'json', 'yaml', 'typescript', 'tsx', 'jsx'],
    },
    mermaid: {
      theme: {light: 'neutral', dark: 'dark'},
    },
    liveCodeBlock: {
      playgroundPosition: 'bottom',
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '文档',
          items: [
            {label: '开始上手', to: '/docs'},
            {label: '指南', to: '/docs/creating-pages'},
            {label: 'API', to: '/docs/api/docusaurus-config'},
          ],
        },
        {
          title: '社区',
          items: [
            {label: 'GitHub', href: 'https://github.com/meta/docusaurus'},
            {label: 'Discord', href: 'https://discord.gg/docusaurus'},
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Docusaurus Contributors · MIT License`,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;