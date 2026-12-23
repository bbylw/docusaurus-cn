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
          <div className={styles.indexBar}>
            <span className={styles.indexHair} aria-hidden="true" />
            <span className={styles.indexCode}>06 / 启程</span>
            <span className={styles.indexSep} aria-hidden="true">·</span>
            <span className={styles.indexSub}>THE NEXT PAGE IS YOURS</span>
          </div>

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
            <Link to="/docs/api/docusaurus-config" className={styles.secondary}>
              API 参考
            </Link>
            <a
              href="https://github.com/meta/docusaurus"
              target="_blank"
              rel="noreferrer"
              className={styles.github}>
              <span>GitHub</span>
              <span className={styles.githubArrow} aria-hidden="true">↗</span>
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