import {useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode} from 'react';
import clsx from 'clsx';
import {useInView} from './useInView';
import styles from './Compiler.module.css';

type StageId = 'write' | 'compose' | 'ship';
type ModuleId = 'sidebar' | 'title' | 'body' | 'code' | 'toc' | 'pager';
type Tone = 'plain' | 'muted' | 'keyword' | 'string' | 'tag' | 'heading' | 'code';

interface Token {
  text: string;
  tone: Tone;
}

interface SourceLine {
  region: ModuleId;
  tokens: Token[];
}

interface Stage {
  id: StageId;
  no: string;
  label: string;
  file: string;
  lang: string;
  note: string;
  modules: ModuleId[];
  source: SourceLine[];
}

const stages: Stage[] = [
  {
    id: 'write',
    no: '01',
    label: 'Write MDX',
    file: 'introduction.mdx',
    lang: 'MDX',
    note: 'MDX 源码确定内容：标题、段落与代码块先在这里写定，文字保持轻盈。',
    modules: ['title', 'body', 'code'],
    source: [
      {region: 'body', tokens: [{text: '---', tone: 'muted'}]},
      {
        region: 'title',
        tokens: [
          {text: 'title', tone: 'keyword'},
          {text: ':', tone: 'muted'},
          {text: ' 安装与初始化', tone: 'string'},
        ],
      },
      {
        region: 'body',
        tokens: [
          {text: 'description', tone: 'keyword'},
          {text: ':', tone: 'muted'},
          {text: ' 用命令行创建第一个站点', tone: 'string'},
        ],
      },
      {region: 'body', tokens: [{text: '---', tone: 'muted'}]},
      {region: 'body', tokens: [{text: '', tone: 'plain'}]},
      {
        region: 'title',
        tokens: [
          {text: '#', tone: 'tag'},
          {text: ' 安装与初始化', tone: 'heading'},
        ],
      },
      {region: 'body', tokens: [{text: '用命令行创建第一个站点，目录结构遵循预设约定。', tone: 'plain'}]},
      {region: 'body', tokens: [{text: '', tone: 'plain'}]},
      {region: 'code', tokens: [{text: '```bash', tone: 'tag'}]},
      {region: 'code', tokens: [{text: 'npx create-docusaurus@latest my-site classic', tone: 'code'}]},
      {region: 'code', tokens: [{text: '```', tone: 'tag'}]},
      {region: 'body', tokens: [{text: ':::note', tone: 'tag'}]},
      {region: 'body', tokens: [{text: '内容留在 Markdown 与 MDX 中。', tone: 'plain'}]},
      {region: 'body', tokens: [{text: ':::', tone: 'tag'}]},
    ],
  },
  {
    id: 'compose',
    no: '02',
    label: 'Compose React',
    file: 'src/pages/index.tsx',
    lang: 'TSX',
    note: '侧边栏、标题、正文与代码块由 React 组件挂载，页面结构由配置驱动。',
    modules: ['sidebar', 'title', 'body', 'code'],
    source: [
      {
        region: 'body',
        tokens: [
          {text: 'import', tone: 'keyword'},
          {text: ' DocPage ', tone: 'plain'},
          {text: 'from', tone: 'keyword'},
          {text: ' ', tone: 'plain'},
          {text: "'@theme/DocPage'", tone: 'string'},
          {text: ';', tone: 'muted'},
        ],
      },
      {
        region: 'sidebar',
        tokens: [
          {text: 'import', tone: 'keyword'},
          {text: ' {useSidebar} ', tone: 'plain'},
          {text: 'from', tone: 'keyword'},
          {text: ' ', tone: 'plain'},
          {text: "'@docusaurus/plugin-content-docs'", tone: 'string'},
          {text: ';', tone: 'muted'},
        ],
      },
      {region: 'body', tokens: [{text: '', tone: 'plain'}]},
      {
        region: 'title',
        tokens: [
          {text: 'export default function', tone: 'keyword'},
          {text: ' Page() {', tone: 'plain'},
        ],
      },
      {
        region: 'sidebar',
        tokens: [
          {text: '  const', tone: 'keyword'},
          {text: ' sidebar = ', tone: 'plain'},
          {text: 'useSidebar', tone: 'keyword'},
          {text: "('docs');", tone: 'plain'},
        ],
      },
      {
        region: 'body',
        tokens: [
          {text: '  return', tone: 'keyword'},
          {text: ' <DocPage ', tone: 'tag'},
          {text: 'sidebar', tone: 'plain'},
          {text: '={sidebar} ', tone: 'plain'},
          {text: '/>', tone: 'tag'},
          {text: ';', tone: 'muted'},
        ],
      },
      {region: 'body', tokens: [{text: '}', tone: 'tag'}]},
      {region: 'body', tokens: [{text: '', tone: 'plain'}]},
      {region: 'code', tokens: [{text: '// 页面组件可由主题自由替换', tone: 'muted'}]},
    ],
  },
  {
    id: 'ship',
    no: '03',
    label: 'Ship HTML',
    file: 'build/index.html',
    lang: 'HTML',
    note: '组装完成的页面输出为静态 HTML，目录与翻页模块一并就绪，可直接部署。',
    modules: ['sidebar', 'title', 'body', 'code', 'toc', 'pager'],
    source: [
      {region: 'sidebar', tokens: [{text: '<aside class="sidebar">', tone: 'tag'}]},
      {
        region: 'sidebar',
        tokens: [
          {text: '  <nav>', tone: 'tag'},
          {text: '安装与初始化', tone: 'plain'},
          {text: '</nav>', tone: 'tag'},
        ],
      },
      {region: 'sidebar', tokens: [{text: '</aside>', tone: 'tag'}]},
      {region: 'body', tokens: [{text: '<main>', tone: 'tag'}]},
      {
        region: 'title',
        tokens: [
          {text: '  <h1>', tone: 'tag'},
          {text: '安装与初始化', tone: 'plain'},
          {text: '</h1>', tone: 'tag'},
        ],
      },
      {
        region: 'body',
        tokens: [
          {text: '  <p>', tone: 'tag'},
          {text: '用命令行创建第一个站点。', tone: 'plain'},
          {text: '</p>', tone: 'tag'},
        ],
      },
      {
        region: 'code',
        tokens: [
          {text: '  <pre>', tone: 'tag'},
          {text: 'npx create-docusaurus@latest my-site classic', tone: 'code'},
          {text: '</pre>', tone: 'tag'},
        ],
      },
      {region: 'body', tokens: [{text: '</main>', tone: 'tag'}]},
      {
        region: 'toc',
        tokens: [
          {text: '<nav class="toc">', tone: 'tag'},
          {text: '目录', tone: 'plain'},
          {text: '</nav>', tone: 'tag'},
        ],
      },
      {
        region: 'pager',
        tokens: [
          {text: '<footer class="pager">', tone: 'tag'},
          {text: '介绍 · 配置站点', tone: 'plain'},
          {text: '</footer>', tone: 'tag'},
        ],
      },
    ],
  },
];

const pipelineDesc: Record<StageId, string> = {
  write: '解析源码为节点树',
  compose: '挂载页面组件',
  ship: '输出静态 HTML',
};

const moduleOrder: ModuleId[] = ['sidebar', 'title', 'body', 'code', 'toc', 'pager'];

const moduleLabel: Record<ModuleId, string> = {
  sidebar: 'Sidebar',
  title: 'Title',
  body: 'Body',
  code: 'Code Block',
  toc: 'TOC',
  pager: 'Pager',
};

const toneClass: Record<Tone, string> = {
  plain: styles.tonePlain,
  muted: styles.toneMuted,
  keyword: styles.toneKeyword,
  string: styles.toneString,
  tag: styles.toneTag,
  heading: styles.toneHeading,
  code: styles.toneCode,
};

const moduleClass: Record<ModuleId, string> = {
  sidebar: styles.moduleSidebar,
  title: styles.moduleTitle,
  body: styles.moduleBody,
  code: styles.moduleCode,
  toc: styles.moduleToc,
  pager: styles.modulePager,
};

export default function Compiler(): ReactNode {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, {initial: false, rootMargin: '120px 0px'});
  const [stageIndex, setStageIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const [builtThrough, setBuiltThrough] = useState(0);
  const [hoverRegion, setHoverRegion] = useState<ModuleId | null>(null);
  const [elapsed, setElapsed] = useState('0.00s');

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const timers = useRef<number[]>([]);
  const intervalRef = useRef<number | null>(null);

  const stage = stages[stageIndex];
  const isIdle = builtThrough < 0;
  const isLive = builtThrough === stages.length - 1;
  const builtModules = builtThrough >= 0 ? stages[builtThrough].modules : [];

  const statusText = running
    ? 'BUILD / RUNNING'
    : isLive
      ? 'BUILD / LIVE'
      : builtThrough >= 0
        ? `STAGE 0${builtThrough + 1} / ACTIVE`
        : 'STAGE / QUEUED';

  const clearTimers = useCallback(() => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const runBuild = () => {
    clearTimers();
    setRunning(true);
    setStageIndex(0);
    setBuiltThrough(-1);
    setElapsed('0.00s');

    const started = performance.now();
    intervalRef.current = window.setInterval(() => {
      setElapsed(`${((performance.now() - started) / 1000).toFixed(2)}s`);
    }, 80);

    const delays = [450, 1250, 2050];
    delays.forEach((delay, index) => {
      timers.current.push(
        window.setTimeout(() => {
          setStageIndex(index);
          setBuiltThrough(index);
          if (index === delays.length - 1) {
            if (intervalRef.current !== null) {
              window.clearInterval(intervalRef.current);
              intervalRef.current = null;
            }
            setElapsed(`${((performance.now() - started) / 1000).toFixed(2)}s`);
            setRunning(false);
          }
        }, delay),
      );
    });
  };

  const selectStage = (index: number) => {
    clearTimers();
    setRunning(false);
    setStageIndex(index);
    setBuiltThrough(index);
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null;
    if (event.key === 'ArrowRight') {
      next = (index + 1) % stages.length;
    } else if (event.key === 'ArrowLeft') {
      next = (index - 1 + stages.length) % stages.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = stages.length - 1;
    }
    if (next !== null) {
      event.preventDefault();
      selectStage(next);
      tabRefs.current[next]?.focus();
    }
  };

  const regionHandlers = (region: ModuleId) => ({
    onMouseEnter: () => setHoverRegion((prev) => (prev === region ? prev : region)),
    onMouseLeave: () => setHoverRegion((prev) => (prev === null ? prev : null)),
    onFocus: () => setHoverRegion((prev) => (prev === region ? prev : region)),
    onBlur: () => setHoverRegion((prev) => (prev === null ? prev : null)),
  });

  const regionActive = (region: ModuleId) => hoverRegion === region;

  return (
    <section
      ref={sectionRef}
      data-in-view={inView ? 'true' : 'false'}
      id="compiler"
      className={styles.section}
      aria-labelledby="compiler-title">
      <div className={styles.auraWarm} aria-hidden="true" />
      <div className={styles.auraSlate} aria-hidden="true" />

      <div className={styles.inner}>
        <header className={styles.head}>
          <div className={styles.indexBar}>
            <span className={styles.indexHair} aria-hidden="true" />
            <span className={styles.indexCode}>04 / 编译现场</span>
            <span className={styles.indexSep} aria-hidden="true">·</span>
            <span className={styles.indexSub}>LIVE COMPILER</span>
          </div>
          <h2 id="compiler-title" className={styles.title}>
            把源码，<span className={styles.titleAccent}>变成现场。</span>
          </h2>
          <div className={styles.titleFoot}>
            <span className={styles.titleHair} aria-hidden="true" />
            <span className={styles.titleItalic} aria-hidden="true">
              from source to stage.
            </span>
          </div>
          <p className={styles.lede}>
            从一段 MDX 到可部署的静态页面，编译台在同一现场里完成内容、组装与交付。切换阶段或悬停源码行，观察对应模块被实时点亮。
          </p>
        </header>

        <div
          className={styles.workbench}
          data-state={isIdle ? 'queued' : running ? 'running' : isLive ? 'live' : 'active'}>
          <div className={styles.halo} aria-hidden="true" />
          <div className={styles.edge} aria-hidden="true" />

          {/* status bar */}
          <div className={styles.bar}>
            <div className={styles.barLeft}>
              <span className={styles.barDots} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className={styles.barTitle}>document-compiler</span>
            </div>
            <div className={styles.barRight}>
              <span
                className={styles.statusLight}
                data-on={running || isLive}
                data-stage={stage.id}
                aria-hidden="true"
              />
              <span className={styles.statusText}>{statusText}</span>
              <span className={styles.elapsed}>{elapsed}</span>
            </div>
          </div>

          {/* stage tabs */}
          <div className={styles.tabs} role="tablist" aria-label="编译阶段">
            {stages.map((item, index) => (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`compiler-tab-${item.id}`}
                aria-selected={stageIndex === index}
                aria-controls="compiler-panel"
                tabIndex={stageIndex === index ? 0 : -1}
                data-tone={item.id}
                className={clsx(styles.tab, stageIndex === index && styles.tabActive)}
                onClick={() => selectStage(index)}
                onKeyDown={(event) => onTabKeyDown(event, index)}>
                <span className={styles.tabNo}>{item.no}</span>
                <span className={styles.tabLabel}>{item.label}</span>
              </button>
            ))}
          </div>

          {/* pipeline */}
          <div className={styles.pipeline} aria-hidden="true">
            {stages.map((node, nodeIndex) => (
              <div key={node.id} className={styles.pipelineRow}>
                <div
                  data-tone={node.id}
                  className={clsx(
                    styles.pNode,
                    nodeIndex <= stageIndex && builtThrough >= 0 && styles.pNodeOn,
                    nodeIndex < stageIndex && builtThrough >= 0 && styles.pNodeDone,
                    nodeIndex === stageIndex && builtThrough >= 0 && styles.pNodeCurrent,
                  )}>
                  <span className={styles.pNodeNo}>{node.no}</span>
                  <span className={styles.pNodeLabel}>{node.label}</span>
                  <span className={styles.pNodeDesc}>{pipelineDesc[node.id]}</span>
                </div>
                {nodeIndex < stages.length - 1 && (
                  <span
                    className={styles.pBeam}
                    data-on={nodeIndex < stageIndex && builtThrough >= 0}>
                    <span className={styles.pBeamFill} />
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* workspace */}
          <div
            className={styles.workspace}
            id="compiler-panel"
            role="tabpanel"
            aria-labelledby={`compiler-tab-${stage.id}`}>
            {/* source panel */}
            <div className={styles.panel}>
              <div className={styles.panelHeader}>
                <span className={styles.file}>{stage.file}</span>
                <span className={styles.panelTag} data-tone={stage.id}>
                  {stage.lang}
                </span>
              </div>
              <ol className={styles.source}>
                {stage.source.map((line, lineIndex) => (
                  <li
                    key={lineIndex}
                    className={clsx(
                      styles.sourceLine,
                      regionActive(line.region) && styles.sourceLineActive,
                    )}
                    {...regionHandlers(line.region)}>
                    <span className={styles.lineNo}>
                      {String(lineIndex + 1).padStart(2, '0')}
                    </span>
                    <span className={styles.tokens}>
                      {line.tokens.map((token, tokenIndex) => (
                        <span key={tokenIndex} className={toneClass[token.tone]}>
                          {token.text}
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* preview panel */}
            <div className={styles.panel}>
              <div className={styles.panelHeader}>
                <span className={styles.file}>preview / page</span>
                {hoverRegion ? (
                  <span className={styles.linkedTag}>
                    LINKED · {moduleLabel[hoverRegion].toUpperCase()}
                  </span>
                ) : (
                  <span
                    className={styles.panelTag}
                    data-tone={isLive ? 'ship' : stage.id}>
                    {isIdle ? 'QUEUED' : isLive ? 'LIVE' : 'ACTIVE'}
                  </span>
                )}
              </div>

              <div className={styles.docFrame}>
                <div className={styles.docSide}>
                  {moduleOrder
                    .filter((moduleId) => moduleId === 'sidebar')
                    .map((moduleId) => {
                      const isLit = builtModules.includes(moduleId);
                      const isCurrent = isLit && stage.modules.includes(moduleId);
                      return (
                        <div
                          key={moduleId}
                          className={clsx(
                            styles.module,
                            moduleClass[moduleId],
                            !isLit && styles.moduleQueued,
                            isLit && styles.moduleLit,
                            isCurrent && styles.moduleCurrent,
                            regionActive(moduleId) && styles.moduleActive,
                          )}
                          tabIndex={0}
                          data-region={moduleId}
                          data-module-state={!isLit ? 'queued' : isCurrent ? 'current' : 'built'}
                          {...regionHandlers(moduleId)}>
                          <span className={styles.moduleLabel}>{moduleLabel[moduleId]}</span>
                          <ul className={styles.miniNav}>
                            <li>开始上手</li>
                            <li className={styles.miniNavOn}>安装与初始化</li>
                            <li>配置站点</li>
                            <li>部署上线</li>
                          </ul>
                        </div>
                      );
                    })}
                </div>

                <div className={styles.docMain}>
                  {moduleOrder
                    .filter((moduleId) => moduleId !== 'sidebar')
                    .map((moduleId) => {
                      const isLit = builtModules.includes(moduleId);
                      const isCurrent = isLit && stage.modules.includes(moduleId);
                      return (
                        <div
                          key={moduleId}
                          className={clsx(
                            styles.module,
                            moduleClass[moduleId],
                            !isLit && styles.moduleQueued,
                            isLit && styles.moduleLit,
                            isCurrent && styles.moduleCurrent,
                            regionActive(moduleId) && styles.moduleActive,
                          )}
                          tabIndex={0}
                          data-region={moduleId}
                          data-module-state={!isLit ? 'queued' : isCurrent ? 'current' : 'built'}
                          {...regionHandlers(moduleId)}>
                          <span className={styles.moduleLabel}>{moduleLabel[moduleId]}</span>

                          {moduleId === 'title' && (
                            <div className={styles.miniTitleBlock}>
                              <span className={styles.miniTitleText}>安装与初始化</span>
                              <span className={styles.miniTitleSub}>用命令行创建第一个站点</span>
                            </div>
                          )}

                          {moduleId === 'body' && (
                            <div className={styles.miniBodyBlock}>
                              <p className={styles.miniBodyLine}>
                                目录结构遵循预设约定，开箱即可本地预览。
                              </p>
                              <div className={styles.miniCallout}>
                                <span>NOTE</span>
                                <em>内容留在 Markdown 与 MDX 中。</em>
                              </div>
                            </div>
                          )}

                          {moduleId === 'code' && (
                            <div className={styles.codeMini}>
                              <span className={styles.codeMiniPrompt}>$</span>
                              <code>npx create-docusaurus@latest my-site classic</code>
                            </div>
                          )}

                          {moduleId === 'toc' && (
                            <div className={styles.miniToc}>
                              <span className={styles.miniTocOn}>快速开始</span>
                              <span>目录结构</span>
                              <span>本地预览</span>
                            </div>
                          )}

                          {moduleId === 'pager' && (
                            <div className={styles.pagerRow}>
                              <span className={styles.pagerChip}>← 介绍</span>
                              <span className={styles.pagerChip}>配置站点 →</span>
                            </div>
                          )}

                          {isCurrent && <span className={styles.moduleBadge}>当前</span>}
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          </div>

          {/* controls */}
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.runButton}
              data-complete={isLive && !running ? 'true' : 'false'}
              onClick={runBuild}
              disabled={running}>
              <span className={styles.runSheen} aria-hidden="true" />
              {running ? '编译中…' : isLive ? '重新构建' : '运行构建'}
            </button>
            {isLive && !running && (
              <span className={styles.doneChip} role="status">
                <i className={styles.doneDot} aria-hidden="true" />
                <span>构建完成</span>
                <span aria-hidden="true">·</span>
                <em>6 / 6 模块</em>
              </span>
            )}
            <p className={styles.note}>{stage.note}</p>
          </div>

          <p className={styles.live} aria-live="polite">
            <span className={styles.srOnly}>
              当前阶段 {stageIndex + 1} / {stages.length} · {stage.label}
            </span>
            <span aria-hidden="true">6 MODULES · 3 STAGES · STATIC HTML OUTPUT</span>
          </p>
        </div>
      </div>
    </section>
  );
}
