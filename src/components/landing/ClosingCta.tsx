import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import SilkBackdrop from '@site/src/components/visual/SilkBackdrop';
import styles from './ClosingCta.module.css';

export default function ClosingCta(): ReactNode {
  return (
    <section id="closing" className={styles.section} aria-labelledby="closing-title">
      <div className={styles.frame}>
        <SilkBackdrop variant="cta" seed={2.65} />
        <div className={styles.vignette} aria-hidden="true" />
        <div className={styles.grain} aria-hidden="true" />

        <div className={styles.content}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowSpark} aria-hidden="true" />
            The next page is yours
          </span>

          <h2 id="closing-title" className={styles.title}>
            <span>让下一篇文档，</span>
            <span className={styles.titleShine}>令人心动。</span>
          </h2>

          <p className={styles.italic} aria-hidden="true">
            Ship docs like a work of art.
          </p>

          <p className={styles.copy}>
            从一行 Markdown 开始，把想法写成一束光。Docusaurus 负责速度与秩序，你只需要负责惊艳。
          </p>

          <div className={styles.actions}>
            <Link to="/docs" className={styles.primary}>
              <span className={styles.primarySheen} aria-hidden="true" />
              <span>开始上手</span>
            </Link>
            <a
              href="https://github.com/meta/docusaurus"
              target="_blank"
              rel="noreferrer"
              className={styles.github}>
              GitHub
              <span className={styles.githubMark} aria-hidden="true" />
            </a>
          </div>

          <div className={styles.meta}>
            <span>Docusaurus 3.10.2</span>
            <span className={styles.metaDot} aria-hidden="true" />
            <span>MIT License</span>
            <span className={styles.metaDot} aria-hidden="true" />
            <span>Open source, forever</span>
          </div>
        </div>
      </div>
    </section>
  );
}