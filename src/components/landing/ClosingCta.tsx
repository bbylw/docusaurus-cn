import Link from '@docusaurus/Link';
import Reveal from './Reveal';
import styles from './ClosingCta.module.css';

export default function ClosingCta() {
  return (
    <section className={styles.section}>
      <Reveal>
        <p className={styles.kicker}>Get Started</p>
        <h2 className={styles.title}>把文档写成可以生长的站点。</h2>
        <div className={styles.actions}>
          <Link className={styles.primary} to="/docs/">
            开始上手
          </Link>
          <Link
            className={styles.secondary}
            href="https://github.com/meta/docusaurus">
            GitHub
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
