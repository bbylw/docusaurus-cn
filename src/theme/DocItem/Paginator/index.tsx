import type {ReactElement} from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import styles from './styles.module.css';

export default function DocItemPaginator(): ReactElement | null {
  const {metadata} = useDoc();
  const {previous, next} = metadata;

  if (!previous && !next) {
    return null;
  }

  return (
    <nav className={styles.paginator} aria-label="上一篇与下一篇">
      {previous ? (
        <Link
          className={clsx(styles.item, styles.itemPrev)}
          to={previous.permalink}>
          <span className={styles.kicker}>上一篇</span>
          <span className={styles.title}>{previous.title}</span>
        </Link>
      ) : (
        <span className={styles.placeholder} />
      )}

      {next ? (
        <Link
          className={clsx(styles.item, styles.itemNext)}
          to={next.permalink}>
          <span className={styles.kicker}>下一篇</span>
          <span className={styles.title}>{next.title}</span>
        </Link>
      ) : (
        <span className={styles.placeholder} />
      )}
    </nav>
  );
}
