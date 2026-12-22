import Link from '@docusaurus/Link';
import Reveal from './Reveal';
import styles from './ClosingCta.module.css';

export default function ClosingCta() {
  return (
    <section id="closing" className={styles.section}>
      <span className={styles.ghost} aria-hidden="true">
        DOCS / OS
      </span>
      <Reveal>
        <div className={styles.inner}>
          <p className={styles.kicker}>
            <span className={styles.kickerRule} aria-hidden="true" />
            Get Started
          </p>
          <h2 className={styles.title}>
            <span className={styles.titleCn}>把文档，写成产品。</span>
            <span className={styles.titleLatin}>Ship docs like a product.</span>
          </h2>
          <div className={styles.actions}>
            <Link className={styles.primary} to="/docs">
              开始上手
            </Link>
            <Link
              className={styles.secondary}
              href="https://github.com/meta/docusaurus">
              GitHub
            </Link>
          </div>
          <p className={styles.colophon}>
            Docusaurus 3.10.2 · zh-Hans · Static-first documentation
          </p>
        </div>
      </Reveal>
    </section>
  );
}
