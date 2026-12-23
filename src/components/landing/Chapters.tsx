import {useRef, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Reveal from './Reveal';
import {useInView} from './useInView';
import styles from './Chapters.module.css';

function ChapterShell({
  id,
  no,
  title,
  body,
  topics,
  to,
  variant,
  children,
}: {
  id: string;
  no: string;
  title: string;
  body: string;
  topics: string;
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
          <div className={styles.bodyMeta}>
            <span className={styles.bodyNo}>{no}</span>
            <span className={styles.bodyTopics}>{topics}</span>
          </div>
          <h3 id={titleId} className={styles.chapterTitle}>
            {title}
          </h3>
          <p className={styles.chapterBody}>{body}</p>
          <Link to={to} className={styles.cta}>
            <span>阅读本章</span>
            <span className={styles.ctaArrow} aria-hidden="true">→</span>
          </Link>
        </div>
        <Link to={to} className={styles.stretched} aria-labelledby={titleId} tabIndex={-1} />
      </article>
    </Reveal>
  );
}

export default function Chapters(): ReactNode {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, {initial: false, rootMargin: '120px 0px'});

  return (
    <section
      ref={sectionRef}
      data-in-view={inView ? 'true' : 'false'}
      className={styles.section}
      aria-labelledby="chapters-title">
      <div className={styles.glowWarm} aria-hidden="true" />
      <div className={styles.glowSlate} aria-hidden="true" />

      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.indexBar}>
            <span className={styles.indexHair} aria-hidden="true" />
            <span className={styles.indexCode}>05 / 路线</span>
            <span className={styles.indexSep} aria-hidden="true">·</span>
            <span className={styles.indexSub}>CHAPTERS</span>
          </div>
          <h2 id="chapters-title" className={styles.title}>
            四条路径，走进 <span className={styles.titleAccent}>Docs</span>。
          </h2>
          <p className={styles.italic} aria-hidden="true">
            four routes into the docs.
          </p>
          <p className={styles.lede}>
            从第一次运行命令，到深入配置与 API 深处，一段完整的旅程被分成四段，每一段都有自己的封面与节奏。
          </p>
        </header>

        <div className={styles.grid}>
          {/* 01 开始上手 — rich 4-line scaffold terminal */}
          <ChapterShell
            id="ch-01"
            no="01"
            title="开始上手"
            topics="安装 · 初始化 · TypeScript"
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
                <span className={styles.terminalFile}>terminal / init</span>
              </div>
              <div className={styles.terminalBody}>
                <div className={styles.terminalLine}>
                  <span className={styles.terminalPrompt}>$</span>
                  <span className={styles.terminalCmd}>npx create-docusaurus@latest my-site classic</span>
                </div>
                <div className={styles.terminalLine}>
                  <span className={styles.terminalOk}>✓</span>
                  <span className={styles.terminalOut}>Created template classic (TypeScript)</span>
                </div>
                <div className={styles.terminalLine}>
                  <span className={styles.terminalOk}>✓</span>
                  <span className={styles.terminalOut}>Dependencies ready in 3.2s</span>
                </div>
                <div className={styles.terminalLine}>
                  <span className={styles.terminalArrow}>➜</span>
                  <span className={styles.terminalUrl}>Local: http://localhost:3000/</span>
                  <span className={styles.terminalCursor} aria-hidden="true" />
                </div>
              </div>
            </div>
          </ChapterShell>

          {/* 02 指南 — bespoke Miniature Docs Reader Window */}
          <ChapterShell
            id="ch-02"
            no="02"
            title="指南"
            topics="创建页面 · MDX · 国际化"
            body="页面、布局与内容的组织方式，在一篇篇指南里徐徐展开。"
            to="/docs/creating-pages"
            variant="v2">
            <span className={styles.bigNum} aria-hidden="true">
              02
            </span>
            <div className={styles.readerWindow} aria-hidden="true">
              <div className={styles.readerTop}>
                <span className={styles.readerDots}>
                  <i />
                  <i />
                  <i />
                </span>
                <span className={styles.readerUrl}>/docs/creating-pages</span>
              </div>
              <div className={styles.readerGrid}>
                <ul className={styles.readerSide}>
                  <li className={styles.readerSideOn}>创建页面</li>
                  <li>文档</li>
                  <li>Markdown</li>
                  <li>国际化</li>
                </ul>
                <div className={styles.readerMain}>
                  <span className={styles.readerH}>创建独立页面</span>
                  <div className={styles.readerP}>
                    <i style={{width: '92%'}} />
                    <i style={{width: '74%'}} />
                  </div>
                  <div className={styles.readerTip}>
                    <span>TIP</span>
                    <p>支持 React 组件与 Markdown 混排。</p>
                  </div>
                  <div className={styles.readerTags}>
                    <span>Pages</span>
                    <span>MDX</span>
                  </div>
                </div>
                <div className={styles.readerToc}>
                  <span className={styles.readerTocOn}>页面路由</span>
                  <span>React 页面</span>
                  <span>Markdown</span>
                </div>
              </div>
            </div>
          </ChapterShell>

          {/* 03 进阶 — obsidian-teal plugin pipeline console */}
          <ChapterShell
            id="ch-03"
            no="03"
            title="进阶"
            topics="架构 · 插件 · SSG"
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

          {/* 04 API — valid Docusaurus config snippet */}
          <ChapterShell
            id="ch-04"
            no="04"
            title="API"
            topics="配置项 · CLI · 生命周期"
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
                    {'  '}
                    <span className={styles.cfgKey}>title</span>
                    <span className={styles.cfgMuted}>: </span>
                    <span className={styles.cfgStr}>'Docusaurus'</span>
                    <span className={styles.cfgMuted}>,</span>
                  </span>
                </div>
                <div className={styles.configLine}>
                  <span className={styles.cfgNo}>3</span>
                  <span className={styles.cfgCode}>
                    {'  '}
                    <span className={styles.cfgKey}>url</span>
                    <span className={styles.cfgMuted}>: </span>
                    <span className={styles.cfgStr}>'https://docusaurus.ndjp.net'</span>
                    <span className={styles.cfgMuted}>,</span>
                  </span>
                </div>
                <div className={styles.configLine}>
                  <span className={styles.cfgNo}>4</span>
                  <span className={styles.cfgCode}>
                    {'  '}
                    <span className={styles.cfgKey}>baseUrl</span>
                    <span className={styles.cfgMuted}>: </span>
                    <span className={styles.cfgStr}>'/'</span>
                    <span className={styles.cfgMuted}>,</span>
                  </span>
                </div>
                <div className={`${styles.configLine} ${styles.configLineOn}`}>
                  <span className={styles.cfgNo}>5</span>
                  <span className={styles.cfgCode}>
                    {'  '}
                    <span className={styles.cfgKey}>i18n</span>
                    <span className={styles.cfgMuted}>: {'{ '}</span>
                    <span className={styles.cfgKey}>defaultLocale</span>
                    <span className={styles.cfgMuted}>: </span>
                    <span className={styles.cfgStr}>'zh-Hans'</span>
                    <span className={styles.cfgMuted}> {'},'}</span>
                    <i className={styles.cfgCaret} aria-hidden="true" />
                  </span>
                </div>
                <div className={styles.configLine}>
                  <span className={styles.cfgNo}>6</span>
                  <span className={styles.cfgCode}>
                    {'  '}
                    <span className={styles.cfgKey}>themeConfig</span>
                    <span className={styles.cfgMuted}>: {'{ '}</span>
                    <span className={styles.cfgKey}>colorMode</span>
                    <span className={styles.cfgMuted}>: {'{ '}</span>
                    <span className={styles.cfgKey}>defaultMode</span>
                    <span className={styles.cfgMuted}>: </span>
                    <span className={styles.cfgStr}>'dark'</span>
                    <span className={styles.cfgMuted}> {'} },'}</span>
                  </span>
                </div>
                <div className={styles.configLine}>
                  <span className={styles.cfgNo}>7</span>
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
                <span className={styles.configMeta}>types checked · 0 errors</span>
              </div>
            </div>
          </ChapterShell>
        </div>
      </div>
    </section>
  );
}
