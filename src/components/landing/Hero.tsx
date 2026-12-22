import Link from '@docusaurus/Link';
import styles from './Hero.module.css';

const meta = [
  {key: '版本', value: '3.10.2'},
  {key: '内核', value: 'React 19 · MDX'},
  {key: '形态', value: '静态站点'},
  {key: '许可', value: 'MIT'},
];

const strip = ['React', 'MDX', '版本化', '本地搜索', '国际化', '插件生态'];

export default function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.grain} aria-hidden="true" />

      <div className={styles.topbar}>
        <span className={styles.topMeta}>Docusaurus</span>
        <span className={styles.topMeta}>Issue Nº 3.10.2</span>
        <span className={styles.topMeta}>zh-Hans</span>
      </div>

      <div className={styles.stage}>
        <aside className={styles.colophon} aria-hidden="true">
          以 Markdown 为骨 · 以 React 为形
        </aside>

        <div className={styles.head}>
          <span className={styles.kicker}>Open Source Documentation</span>
          <h1 className={styles.title}>
            <span className={styles.latin}>Docusaurus</span>
            <span className={styles.cn}>
              文档，<em>自成篇章。</em>
            </span>
          </h1>
          <p className={styles.lede}>
            基于 React 的静态文档站点生成器。把 Markdown 与 MDX
            工程化，交付可版本化、可搜索、可翻译、可定制的项目站点。
          </p>
          <div className={styles.actions}>
            <Link className={styles.primary} to="/docs">
              开始上手
            </Link>
            <Link className={styles.secondary} to="/docs/creating-pages">
              阅读指南
            </Link>
            <Link
              className={styles.secondary}
              href="https://github.com/meta/docusaurus">
              GitHub
            </Link>
          </div>
        </div>

        <aside className={styles.meta}>
          <dl className={styles.metaList}>
            {meta.map((item) => (
              <div key={item.key} className={styles.metaRow}>
                <dt>{item.key}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <div className={styles.bottombar}>
        {strip.map((item) => (
          <span key={item} className={styles.stripItem}>
            {item}
          </span>
        ))}
      </div>
    </header>
  );
}
