import {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Reveal from './Reveal';
import styles from './Chapters.module.css';

function ChapterShell({
  id,
  no,
  title,
  body,
  to,
  variant,
  children,
}: {
  id: string;
  no: string;
  title: string;
  body: string;
  to: string;
  variant: string;
  children: ReactNode;
}): ReactNode {
  const titleId = `${id}-title`;
  return (
    <Reveal>
      <article className={`${styles.chapter} ${styles[variant]}`} id={id} aria-labelledby={titleId}>
        <div className={styles.art}>{children}</div>
        <div className={styles.body}>
          <span className={styles.bodyNo}>{no}</span>
          <h3 id={titleId} className={styles.chapterTitle}>
            {title}
          </h3>
          <p className={styles.chapterBody}>{body}</p>
          <Link to={to} className={styles.cta}>
            阅读本章
          </Link>
        </div>
        <Link to={to} className={styles.stretched} aria-labelledby={titleId} tabIndex={-1} />
      </article>
    </Reveal>
  );
}

export default function Chapters(): ReactNode {
  return (
    <section className={styles.section} aria-labelledby="chapters-title">
      <div className={styles.glowWarm} aria-hidden="true" />
      <div className={styles.glowViolet} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />

      <div className={styles.inner}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            CHAPTERS
          </span>
          <h2 id="chapters-title" className={styles.title}>
            四条路径，走进 <span className={styles.titlePiece}>Docs</span>。
          </h2>
          <p className={styles.lede}>
            从第一次运行命令，到深入配置与 API 深处，一段完整的旅程被分成四段，
            每一段都有自己的封面与节奏。
          </p>
        </header>

        <div className={styles.grid}>
          {/* 01 开始上手 */}
          <ChapterShell
            id="ch-01"
            no="01"
            title="开始上手"
            body="一条命令拉起全新站点，从第一屏到第一页，路径清晰。"
            to="/docs"
            variant="v1">
            <span className={styles.bigNum} aria-hidden="true">
              01
            </span>
            <div className={styles.terminal}>
              <div className={styles.terminalBar}>
                <i aria-hidden="true" />
                <i aria-hidden="true" />
                <i aria-hidden="true" />
              </div>
              <div className={styles.terminalLine}>
                <span className={styles.terminalPrompt}>$</span>
                <span className={styles.terminalCode}>npx create-docusaurus@latest</span>
                <span className={styles.terminalCursor} aria-hidden="true" />
              </div>
            </div>
          </ChapterShell>

          {/* 02 指南 */}
          <ChapterShell
            id="ch-02"
            no="02"
            title="指南"
            body="页面、布局与内容的组织方式，在一篇篇指南里徐徐展开。"
            to="/docs/creating-pages"
            variant="v2">
            <span className={styles.bigNum} aria-hidden="true">
              02
            </span>
            <svg viewBox="0 0 260 180" role="img" aria-hidden="true" className={styles.wireSvg}>
              <g className={styles.wireBack}>
                <polygon points="30,30 150,30 160,140 40,140" fill="rgba(102,84,224,0.08)" stroke="rgba(102,84,224,0.4)" strokeWidth="1" />
              </g>
              <g className={styles.wireMid}>
                <polygon points="58,44 178,44 188,154 68,154" fill="rgba(255,107,61,0.08)" stroke="rgba(194,69,31,0.42)" strokeWidth="1" />
              </g>
              <g className={styles.wireFront}>
                <polygon points="86,58 206,58 216,168 96,168" fill="#FFFFFF" stroke="rgba(11,11,20,0.5)" strokeWidth="1.2" />
                <line x1="102" y1="84" x2="192" y2="84" stroke="rgba(11,11,20,0.24)" strokeWidth="3" strokeLinecap="round" />
                <line x1="102" y1="102" x2="176" y2="102" stroke="rgba(11,11,20,0.16)" strokeWidth="3" strokeLinecap="round" />
                <line x1="102" y1="120" x2="186" y2="120" stroke="rgba(11,11,20,0.16)" strokeWidth="3" strokeLinecap="round" />
              </g>
            </svg>
          </ChapterShell>

          {/* 03 进阶 */}
          <ChapterShell
            id="ch-03"
            no="03"
            title="进阶"
            body="插件轨道、内容插件与主题定制，把站点推向更深一层。"
            to="/docs/advanced"
            variant="v3">
            <span className={styles.bigNum} aria-hidden="true">
              03
            </span>
            <div className={styles.pipeConsole}>
              <div className={styles.pipeBar}>
                <span className={styles.pipeDots} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className={styles.pipeFile}>pipeline / site</span>
                <span className={styles.pipeLive}>
                  <i aria-hidden="true" />
                  live
                </span>
              </div>
              <div className={styles.pipeRail}>
                <div className={styles.pipeNode}>
                  <span className={styles.pipeTag}>01</span>
                  <span className={styles.pipeName}>plugin</span>
                  <span className={styles.pipeMeta}>loadSite</span>
                </div>
                <span className={styles.pipeTrack} aria-hidden="true">
                  <i className={styles.pipeDot} />
                </span>
                <div className={styles.pipeNode}>
                  <span className={styles.pipeTag}>02</span>
                  <span className={styles.pipeName}>content</span>
                  <span className={styles.pipeMeta}>loadContent</span>
                </div>
                <span className={styles.pipeTrack} aria-hidden="true">
                  <i className={styles.pipeDot} />
                </span>
                <div className={`${styles.pipeNode} ${styles.pipeNodeOn}`}>
                  <span className={styles.pipeTag}>03</span>
                  <span className={styles.pipeName}>theme</span>
                  <span className={styles.pipeMeta}>applyTheme</span>
                </div>
              </div>
              <div className={styles.pipeStream}>
                <span className={styles.streamLine}>
                  <i className={styles.streamPrompt}>$</i>
                  <span>docusaurus build</span>
                </span>
                <span className={styles.streamLine}>
                  <i className={styles.streamOk} aria-hidden="true" />
                  <span>plugin-content-docs</span>
                  <em>ready</em>
                </span>
                <span className={styles.streamLine}>
                  <i className={styles.streamOk} aria-hidden="true" />
                  <span>theme-classic</span>
                  <em>ready</em>
                </span>
                <span className={styles.streamLine}>
                  <i className={styles.streamPulse} aria-hidden="true" />
                  <span>emitting static output</span>
                  <em className={styles.streamHot}>live</em>
                </span>
              </div>
            </div>
          </ChapterShell>

          {/* 04 API */}
          <ChapterShell
            id="ch-04"
            no="04"
            title="API"
            body="配置项与约定逐条展开，构建与定制都有据可依。"
            to="/docs/api/docusaurus-config"
            variant="v4">
            <span className={styles.bigNum} aria-hidden="true">
              04
            </span>
            <div className={styles.configPanel}>
              <div className={styles.configBar}>
                <span className={styles.configDots} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className={styles.configFile}>docusaurus.config.ts</span>
                <span className={styles.configState}>
                  <i aria-hidden="true" />
                  valid
                </span>
              </div>
              <div className={styles.configCode}>
                <div className={styles.configLine}>
                  <span className={styles.cfgNo}>1</span>
                  <span className={styles.cfgCode}>
                    <span className={styles.cfgKw}>export default</span>
                    <span className={styles.cfgMuted}> {'{'}</span>
                  </span>
                </div>
                <div className={styles.configLine}>
                  <span className={styles.cfgNo}>2</span>
                  <span className={styles.cfgCode}>
                    <span className={styles.cfgIndent}>  </span>
                    <span className={styles.cfgKey}>title</span>
                    <span className={styles.cfgMuted}>:</span> <span className={styles.cfgStr}>'Lumen'</span>
                    <span className={styles.cfgMuted}>,</span>
                  </span>
                </div>
                <div className={styles.configLine}>
                  <span className={styles.cfgNo}>3</span>
                  <span className={styles.cfgCode}>
                    <span className={styles.cfgIndent}>  </span>
                    <span className={styles.cfgKey}>url</span>
                    <span className={styles.cfgMuted}>:</span> <span className={styles.cfgStr}>'https://docs.lumen'</span>
                    <span className={styles.cfgMuted}>,</span>
                  </span>
                </div>
                <div className={`${styles.configLine} ${styles.configLineOn}`}>
                  <span className={styles.cfgNo}>4</span>
                  <span className={styles.cfgCode}>
                    <span className={styles.cfgIndent}>  </span>
                    <span className={styles.cfgKey}>baseUrl</span>
                    <span className={styles.cfgMuted}>:</span> <span className={styles.cfgStr}>'/'</span>
                    <span className={styles.cfgMuted}>,</span>
                    <i className={styles.cfgCaret} aria-hidden="true" />
                  </span>
                </div>
                <div className={styles.configLine}>
                  <span className={styles.cfgNo}>5</span>
                  <span className={styles.cfgCode}>
                    <span className={styles.cfgIndent}>  </span>
                    <span className={styles.cfgKey}>themeConfig</span>
                    <span className={styles.cfgMuted}>: {'{'}</span>
                  </span>
                </div>
                <div className={styles.configLine}>
                  <span className={styles.cfgNo}>6</span>
                  <span className={styles.cfgCode}>
                    <span className={styles.cfgIndent}>    </span>
                    <span className={styles.cfgKey}>colorMode</span>
                    <span className={styles.cfgMuted}>:</span> <span className={styles.cfgStr}>'dark'</span>
                    <span className={styles.cfgMuted}>,</span>
                  </span>
                </div>
                <div className={styles.configLine}>
                  <span className={styles.cfgNo}>7</span>
                  <span className={styles.cfgCode}>
                    <span className={styles.cfgIndent}>  </span>
                    <span className={styles.cfgMuted}>{'},'}</span>
                  </span>
                </div>
                <div className={styles.configLine}>
                  <span className={styles.cfgNo}>8</span>
                  <span className={styles.cfgCode}>
                    <span className={styles.cfgMuted}>{'}'}</span>
                  </span>
                </div>
              </div>
              <div className={styles.configFoot}>
                <span className={styles.configOk}>
                  <i aria-hidden="true" />
                  schema ok
                </span>
                <span className={styles.configMeta}>6 keys · 0 errors</span>
              </div>
            </div>
          </ChapterShell>
        </div>
      </div>
    </section>
  );
}
