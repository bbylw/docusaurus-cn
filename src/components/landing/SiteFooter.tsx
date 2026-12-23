import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import styles from './SiteFooter.module.css';

type FooterItem = {
  label: string;
  to?: string;
  href?: string;
};

type FooterColumn = {
  title: string;
  items: FooterItem[];
};

const COLUMNS: FooterColumn[] = [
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
      {label: 'CLI 参考', to: '/docs/cli'},
      {label: '迁移指南', to: '/docs/migration'},
      {label: '版本 3.10.2', href: 'https://github.com/meta/docusaurus/releases'},
      {label: 'MIT License', href: 'https://github.com/meta/docusaurus/blob/main/LICENSE'},
    ],
  },
];

function FooterLink({item}: {item: FooterItem}): ReactNode {
  if (item.to) {
    return (
      <Link to={item.to} className={styles.link}>
        {item.label}
      </Link>
    );
  }
  if (item.href) {
    return (
      <a href={item.href} target="_blank" rel="noreferrer" className={styles.link}>
        {item.label}
      </a>
    );
  }
  return <span className={styles.staticItem}>{item.label}</span>;
}

export default function SiteFooter(): ReactNode {
  return (
    <footer className={styles.footer} aria-label="站点页脚">
      <div className={styles.glowWarm} aria-hidden="true" />
      <div className={styles.glowSlate} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link to="/" className={styles.brandLink} aria-label="Docusaurus 首页">
              <svg viewBox="0 0 64 64" className={styles.brandMark} aria-hidden="true">
                <defs>
                  <linearGradient id="footer-mark" x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0" stopColor="#FF6B3D" />
                    <stop offset=".55" stopColor="#FFB27D" />
                    <stop offset="1" stopColor="#8FAAD0" />
                  </linearGradient>
                  <radialGradient id="footer-glow" cx=".5" cy=".5" r=".5">
                    <stop offset="0" stopColor="#FFE1C4" stopOpacity=".9" />
                    <stop offset="1" stopColor="#FF6B3D" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="64" height="64" rx="18" fill="#0F1424" />
                <circle cx="38" cy="27" r="22" fill="url(#footer-glow)" opacity=".65" />
                <path
                  d="M10 42c9-16 15-22 24-20 8 2 12 9 20 3"
                  fill="none"
                  stroke="url(#footer-mark)"
                  strokeWidth="5.2"
                  strokeLinecap="round"
                />
                <circle cx="38" cy="25" r="3.4" fill="#FFF4E8" />
              </svg>
              <span className={styles.brandIdentity}>
                <span className={styles.brandName}>Docusaurus</span>
                <span className={styles.brandTag}>CN DOCS</span>
              </span>
            </Link>
            <p className={styles.brandLine}>把文档，写成杰作。</p>
            <p className={styles.brandSub}>Docs in light. Built on Docusaurus.</p>
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} className={styles.column} aria-label={column.title}>
              <h2 className={styles.columnTitle}>{column.title}</h2>
              <ul className={styles.list}>
                {column.items.map((item) => (
                  <li key={item.label}>
                    <FooterLink item={item} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Docusaurus Contributors</span>
          <span className={styles.bottomDot} aria-hidden="true" />
          <span>MIT License</span>
          <span className={styles.bottomDot} aria-hidden="true" />
          <span>简体中文文档</span>
        </div>
      </div>

      <div className={styles.wordmark} aria-hidden="true">
        Docusaurus
      </div>
    </footer>
  );
}