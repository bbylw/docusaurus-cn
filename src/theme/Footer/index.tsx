import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

interface FooterLinkItem {
  readonly label?: string;
  readonly href?: string;
  readonly to?: string;
}

interface FooterLinkGroup {
  readonly title?: string;
  readonly items?: ReadonlyArray<FooterLinkItem>;
}

interface FooterProps {
  readonly copyright?: string;
  readonly links?: ReadonlyArray<FooterLinkGroup>;
  readonly logo?: unknown;
  readonly style?: 'dark' | 'light';
}

const fallbackGroups: FooterLinkGroup[] = [
  {
    title: '文档',
    items: [
      {label: '开始上手', to: '/docs'},
      {label: '指南', to: '/docs/creating-pages'},
      {label: '进阶', to: '/docs/advanced'},
      {label: 'API', to: '/docs/api/docusaurus-config'},
    ],
  },
  {
    title: '项目',
    items: [{label: 'GitHub', href: 'https://github.com/meta/docusaurus'}],
  },
];

export default function Footer({copyright, links}: FooterProps): ReactNode {
  const year = new Date().getFullYear();
  const groups = links && links.length > 0 ? links : fallbackGroups;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandCol}>
          <div className={styles.wordmarkRow}>
            <span className={styles.signalBlock} aria-hidden />
            <span className={styles.wordmark}>Docusaurus</span>
            <span className={styles.indexLabel}>DOCS/OS</span>
          </div>
          <p className={styles.tagline}>
            基于 React 的静态文档站点生成器，把 Markdown 与 MDX 工程化。
          </p>
          <span className={styles.version}>v3.10.2</span>
        </div>

        <nav className={styles.cols} aria-label="页脚导航">
          {groups.map((group) => (
            <div className={styles.col} key={group.title ?? 'footer-group'}>
              {group.title ? (
                <span className={styles.colTitle}>{group.title}</span>
              ) : null}
              {group.items?.map((item) => (
                <Link
                  key={item.label}
                  className={styles.link}
                  to={item.to}
                  href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </div>

      <div className={styles.bottom}>
        <span>{copyright ?? 'MIT License · Docusaurus'}</span>
        <span className={styles.year}>{year}</span>
      </div>
    </footer>
  );
}
