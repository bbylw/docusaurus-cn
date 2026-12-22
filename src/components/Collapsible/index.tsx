import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

type CollapsibleProps = {
  summary: string;
  children?: ReactNode;
};

/**
 * Render the subset of inline Markdown used inside `summary` props:
 * inline code, bold text and links. Keeping this local avoids injecting
 * raw HTML and keeps doc titles readable when they carry markup.
 */
function renderInline(source: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = pattern.exec(source)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(source.slice(lastIndex, match.index));
    }
    const token = match[0];
    const key = `${keyPrefix}-${index++}`;
    if (token.startsWith('`')) {
      nodes.push(<code key={key}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith('**')) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>);
    } else {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        nodes.push(
          <Link key={key} to={href}>
            {renderInline(label, key)}
          </Link>,
        );
      } else {
        nodes.push(token);
      }
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < source.length) {
    nodes.push(source.slice(lastIndex));
  }
  return nodes;
}

export default function Collapsible({
  summary,
  children,
}: CollapsibleProps): ReactNode {
  return (
    <details className={styles.collapsible}>
      <summary className={styles.summary}>
        {renderInline(summary, 'summary')}
      </summary>
      <div className={styles.content}>{children}</div>
    </details>
  );
}
