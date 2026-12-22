import type {ReactNode} from 'react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import styles from './CodeSample.module.css';

const lines: ReactNode[] = [
  <>
    <span className={styles.kw}>import</span> <span className={styles.kw}>type</span>{' '}
    {'{'} <span className={styles.type}>Config</span> {'}'} <span className={styles.kw}>from</span>{' '}
    <span className={styles.str}>'@docusaurus/types'</span>;
  </>,
  <></>,
  <>
    <span className={styles.kw}>const</span> <span className={styles.ident}>config</span>
    <span className={styles.punct}>:</span> <span className={styles.type}>Config</span>{' '}
    <span className={styles.punct}>{'{'}</span>
  </>,
  <>
    {'  '}
    <span className={styles.key}>title</span>
    <span className={styles.punct}>:</span> <span className={styles.str}>'Docusaurus'</span>
    <span className={styles.punct}>,</span>
  </>,
  <>
    {'  '}
    <span className={styles.key}>tagline</span>
    <span className={styles.punct}>:</span>{' '}
    <span className={styles.str}>'面向项目文档的静态站点生成器'</span>
    <span className={styles.punct}>,</span>
  </>,
  <>
    {'  '}
    <span className={styles.key}>presets</span>
    <span className={styles.punct}>:</span> <span className={styles.punct}>[</span>
  </>,
  <>
    {'    '}
    <span className={styles.punct}>[</span>
  </>,
  <>
    {'      '}
    <span className={styles.str}>'@docusaurus/preset-classic'</span>
    <span className={styles.punct}>,</span>
  </>,
  <>
    {'      '}
    <span className={styles.punct}>{'{'}</span>
  </>,
  <>
    {'        '}
    <span className={styles.key}>docs</span>
    <span className={styles.punct}>:</span> <span className={styles.punct}>{'{'}</span>
  </>,
  <>
    {'          '}
    <span className={styles.key}>sidebarPath</span>
    <span className={styles.punct}>:</span>{' '}
    <span className={styles.str}>'./sidebars.ts'</span>
    <span className={styles.punct}>,</span>
  </>,
  <>
    {'        '}
    <span className={styles.punct}>{'}'}</span>
    <span className={styles.punct}>,</span>
  </>,
  <>
    {'        '}
    <span className={styles.key}>theme</span>
    <span className={styles.punct}>:</span> <span className={styles.punct}>{'{}'}</span>
    <span className={styles.punct}>,</span>
  </>,
  <>
    {'      '}
    <span className={styles.punct}>{'}'}</span>
  </>,
  <>
    {'    '}
    <span className={styles.punct}>]</span>
  </>,
  <>
    {'  '}
    <span className={styles.punct}>]</span>
  </>,
  <>
    <span className={styles.punct}>{'}'}</span>;
  </>,
  <></>,
  <>
    <span className={styles.kw}>export</span> <span className={styles.kw}>default</span>{' '}
    <span className={styles.ident}>config</span>;
  </>,
];

export default function CodeSample() {
  return (
    <section className={styles.section}>
      <SectionHeading
        kicker="Configuration"
        title="一份配置，组织整个站点。"
        description="文档、页面与主题通过预设组合；侧边栏路径、插件与站点信息都收敛在同一个配置文件里。"
      />

      <Reveal>
        <div className={styles.frame}>
          <div className={styles.header}>
            <span className={styles.dots} aria-hidden="true">
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.dot} />
            </span>
            <span className={styles.address}>docusaurus.config.ts</span>
          </div>
          <pre className={styles.code}>
            <code>
              {lines.map((line, i) => (
                <span key={i} className={styles.line}>
                  {line}
                  {'\n'}
                </span>
              ))}
            </code>
          </pre>
        </div>
      </Reveal>
    </section>
  );
}
