import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import npm2yarn from '@docusaurus/remark-plugin-npm2yarn';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import type {PrismTheme} from 'prism-react-renderer';

const siteUrl = process.env.SITE_URL ?? 'https://docusaurus.ndjp.net';
const baseUrl = process.env.BASE_URL ?? '/';

const lumenPrism: PrismTheme = {
  plain: {
    color: '#F4EFE7',
    backgroundColor: 'transparent',
  },
  styles: [
    {types: ['comment', 'prolog', 'doctype', 'cdata'], style: {color: '#817E96', fontStyle: 'italic'}},
    {types: ['punctuation'], style: {color: '#A8A5B8'}},
    {types: ['property', 'tag', 'constant', 'symbol', 'deleted'], style: {color: '#FF8A5E'}},
    {types: ['boolean', 'number'], style: {color: '#FFD0A6'}},
    {types: ['selector', 'attr-name', 'string', 'char', 'builtin', 'inserted'], style: {color: '#FFB07C'}},
    {types: ['operator', 'entity', 'url', 'variable', 'keyword'], style: {color: '#B8A9FF'}},
    {types: ['atrule', 'attr-value', 'function', 'class-name'], style: {color: '#FFC4A3'}},
    {types: ['regex', 'important'], style: {color: '#9B8CFF'}},
  ],
};

const config: Config = {
  title: 'Docusaurus',
  tagline: '把文档，写成杰作。',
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
      {name: 'theme-color', content: '#060712'},
    ],
    colorMode: {
      defaultMode: 'dark',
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
      theme: lumenPrism,
      darkTheme: lumenPrism,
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
          title: '探索',
          items: [
            {label: '开始上手', to: '/docs'},
            {label: '创建页面', to: '/docs/creating-pages'},
            {label: '进阶教程', to: '/docs/advanced'},
            {label: 'API 配置', to: '/docs/api/docusaurus-config'},
          ],
        },
        {
          title: '深入',
          items: [
            {label: 'Markdown 特性', to: '/docs/markdown-features'},
            {label: '国际化', to: '/docs/i18n/introduction'},
            {label: '插件', to: '/docs/advanced/plugins'},
            {label: '部署', to: '/docs/deployment'},
          ],
        },
        {
          title: '社区',
          items: [
            {label: 'GitHub', href: 'https://github.com/meta/docusaurus'},
            {label: 'Discord', href: 'https://discord.gg/docusaurus'},
            {label: 'Docusaurus', href: 'https://docusaurus.io'},
          ],
        },
        {
          title: '项目',
          items: [
            {label: '版本 3.10.2', href: 'https://github.com/facebook/docusaurus/releases'},
            {label: 'MIT License', href: 'https://github.com/facebook/docusaurus/blob/main/LICENSE'},
            {label: '贡献指南', href: 'https://github.com/facebook/docusaurus/blob/main/CONTRIBUTING.md'},
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Docusaurus Contributors · MIT License · LUMEN`,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;