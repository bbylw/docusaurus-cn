import Link from '@docusaurus/Link';
import styles from './Hero.module.css';

const metaLeft = 'Documentation · 3.10.2';
const metaRight = 'React · MDX · Static Site';

const strip = ['React 19', 'MDX', '本地搜索', '版本化', '国际化', 'MIT'];

export default function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.metaRow}>
        <span className={styles.meta}>{metaLeft}</span>
        <span className={styles.meta}>{metaRight}</span>
      </div>

      <p className={styles.kicker}>Open Source Docs</p>

      <h1 className={styles.title}>
        <span className={styles.brand}>Docusaurus</span>
        <span className={styles.version}>3.10.2</span>
      </h1>

      <p className={styles.subtitle}>
        基于 React 的现代静态文档站点生成器。把 Markdown 与 MDX
        工程化，交付可版本化、可搜索、可翻译、可定制的项目站点。
      </p>

      <div className={styles.actions}>
        <Link className={styles.primary} to="/docs/">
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

      <div className={styles.strip}>
        {strip.map((item) => (
          <span key={item} className={styles.stripItem}>
            {item}
          </span>
        ))}
      </div>
    </header>
  );
}
