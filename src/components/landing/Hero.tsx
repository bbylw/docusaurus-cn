import Link from '@docusaurus/Link';
import clsx from 'clsx';
import styles from './Hero.module.css';

const statusPills = [
  {label: 'DOCS OS 3.10.2', tone: 'plain'},
  {label: 'STATIC BUILD / READY', tone: 'ready'},
  {label: 'ZH-HANS', tone: 'plain'},
  {label: 'REACT 19 · MDX', tone: 'plain'},
] as const;

const metaRows = [
  {key: 'VERSION', value: '3.10.2'},
  {key: 'STACK', value: 'REACT 19 · MDX'},
  {key: 'DEPLOY', value: 'STATIC HTML'},
  {key: 'LICENSE', value: 'MIT'},
] as const;

const tickerWords = ['MARKDOWN', 'REACT', 'STATIC', 'SEARCH', 'I18N', 'MDX'];

export default function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.grid} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.topbar}>
          <div className={styles.statusGroup}>
            {statusPills.map((pill) => (
              <span
                key={pill.label}
                className={clsx(
                  styles.pill,
                  pill.tone === 'ready' && styles.pillReady,
                )}>
                {pill.tone === 'ready' && <span className={styles.dot} aria-hidden="true" />}
                {pill.label}
              </span>
            ))}
          </div>
          <span className={styles.topbarRight} aria-hidden="true">
            BUILD PIPELINE · ONLINE
          </span>
        </div>

        <div className={styles.stage}>
          <span className={styles.ghost} aria-hidden="true">
            DOCS OS
          </span>

          <div className={styles.head}>
            <span className={styles.kicker}>
              Open-source documentation system
            </span>
            <h1 className={styles.title}>
              <span className={styles.line}>把文档</span>
              <span className={styles.line}>
                写成<span className={styles.accent}>产品</span>。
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
                className={styles.github}
                href="https://github.com/meta/docusaurus">
                GitHub
              </Link>
            </div>
          </div>

          <aside className={styles.meta} aria-label="版本信息">
            <div className={styles.metaHead}>
              <span className={styles.metaTitle}>SYSTEM SPEC</span>
              <span className={styles.metaStatus}>
                <span className={styles.metaDot} aria-hidden="true" />
                RELEASE
              </span>
            </div>
            <dl className={styles.metaList}>
              {metaRows.map((row) => (
                <div key={row.key} className={styles.metaRow}>
                  <dt>{row.key}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>

      <div className={styles.ticker}>
        <div className={styles.tickerTrack}>
          <div className={styles.tickerGroup}>
            {tickerWords.map((word) => (
              <span key={word} className={styles.tickerItem}>
                {word}
                <span className={styles.tickerSep}>—</span>
              </span>
            ))}
          </div>
          <div className={styles.tickerGroup} aria-hidden="true">
            {tickerWords.map((word) => (
              <span key={word} className={styles.tickerItem}>
                {word}
                <span className={styles.tickerSep}>—</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
