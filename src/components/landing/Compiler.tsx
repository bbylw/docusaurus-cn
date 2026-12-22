import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import clsx from 'clsx';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import styles from './Compiler.module.css';

type StageId = 'write' | 'compose' | 'ship';
type RegionId =
  | 'sidebar'
  | 'body'
  | 'code'
  | 'admonition'
  | 'toc'
  | 'cta';
type Tone = 'plain' | 'muted' | 'tag' | 'heading' | 'code';

interface Token {
  text: string;
  tone: Tone;
}

interface SourceLine {
  region: RegionId;
  tokens: Token[];
}

interface Stage {
  id: StageId;
  label: string;
  file: string;
  status: string;
  note: string;
  source: SourceLine[];
  modules: RegionId[];
}

const stages: Stage[] = [
  {
    id: 'write',
    label: 'Write MDX',
    file: 'introduction.mdx',
    status: 'SOURCE',
    note: 'Markdown 与 MDX 源码即内容，标题、段落与代码块在此确定。',
    source: [
      {region: 'body', tokens: [{text: '# 安装与初始化', tone: 'heading'}]},
      {
        region: 'body',
        tokens: [{text: '用 CLI 创建第一个站点，目录结构由预设约定。', tone: 'plain'}],
      },
      {region: 'code', tokens: [{text: '```bash', tone: 'tag'}]},
      {region: 'code', tokens: [{text: 'npm init docusaurus@latest', tone: 'code'}]},
      {region: 'code', tokens: [{text: '```', tone: 'tag'}]},
      {region: 'admonition', tokens: [{text: ':::note 提示', tone: 'tag'}]},
      {
        region: 'admonition',
        tokens: [{text: '内容留在 Markdown 与 MDX 中。', tone: 'plain'}],
      },
      {region: 'admonition', tokens: [{text: ':::', tone: 'tag'}]},
    ],
    modules: ['body'],
  },
  {
    id: 'compose',
    label: 'Compose React',
    file: 'PageTemplate.tsx',
    status: 'HYDRATE',
    note: '侧边栏、正文、代码块与提示框由 React 组件挂载，结构由配置驱动。',
    source: [
      {
        region: 'body',
        tokens: [{text: "import DocPage from '@theme/DocPage';", tone: 'plain'}],
      },
      {region: 'body', tokens: [{text: 'export default function Page() {', tone: 'tag'}]},
      {region: 'body', tokens: [{text: '  return <DocPage />;', tone: 'plain'}]},
      {region: 'body', tokens: [{text: '}', tone: 'tag'}]},
      {region: 'sidebar', tokens: [{text: 'const menu = useSidebar();', tone: 'plain'}]},
      {region: 'code', tokens: [{text: 'const toc = useTableOfContents();', tone: 'plain'}]},
      {region: 'admonition', tokens: [{text: '// 页面组件可被主题替换', tone: 'muted'}]},
    ],
    modules: ['sidebar', 'body', 'code', 'admonition'],
  },
  {
    id: 'ship',
    label: 'Ship HTML',
    file: 'index.html',
    status: 'EMIT',
    note: '组装完成的页面输出为静态 HTML，包含目录与翻页模块，可直接部署。',
    source: [
      {region: 'sidebar', tokens: [{text: '<aside class="sidebar">', tone: 'tag'}]},
      {region: 'body', tokens: [{text: '<h1>安装与初始化</h1>', tone: 'tag'}]},
      {region: 'body', tokens: [{text: '<p>用 CLI 创建第一个站点。</p>', tone: 'tag'}]},
      {region: 'code', tokens: [{text: '<pre>npm init docusaurus@latest</pre>', tone: 'tag'}]},
      {region: 'admonition', tokens: [{text: '<aside class="admonition">', tone: 'tag'}]},
      {region: 'toc', tokens: [{text: '<nav class="toc">', tone: 'tag'}]},
      {region: 'cta', tokens: [{text: '<footer class="pager">', tone: 'tag'}]},
    ],
    modules: ['sidebar', 'body', 'code', 'admonition', 'toc', 'cta'],
  },
];

const pipeline = [
  {id: 'parse', label: 'MDX PARSE', desc: '解析源码为节点树'},
  {id: 'hydrate', label: 'REACT HYDRATE', desc: '挂载页面组件'},
  {id: 'emit', label: 'HTML EMIT', desc: '输出静态文件'},
];

const regionLabel: Record<RegionId, string> = {
  sidebar: '侧边栏',
  body: '正文',
  code: '代码块',
  admonition: '提示框',
  toc: '目录',
  cta: '翻页器',
};

const toneClass: Record<Tone, string> = {
  plain: styles.tonePlain,
  muted: styles.toneMuted,
  tag: styles.toneTag,
  heading: styles.toneHeading,
  code: styles.toneCode,
};

const moduleOrder: RegionId[] = ['sidebar', 'body', 'code', 'admonition', 'toc', 'cta'];

const moduleClass: Record<RegionId, string> = {
  sidebar: styles.moduleSidebar,
  body: styles.moduleBody,
  code: styles.moduleCode,
  admonition: styles.moduleAdmonition,
  toc: styles.moduleToc,
  cta: styles.moduleCta,
};

export default function Compiler() {
  const [stageIndex, setStageIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const [builtThrough, setBuiltThrough] = useState(-1);
  const [hoverRegion, setHoverRegion] = useState<RegionId | null>(null);
  const [elapsed, setElapsed] = useState('0.00s');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const timers = useRef<number[]>([]);

  const stage = stages[stageIndex];
  const isIdle = builtThrough < 0;
  const isLive = builtThrough === 2;
  const builtModules =
    builtThrough >= 0 ? stages[builtThrough].modules : [];
  const statusText = running
    ? 'BUILD / RUNNING'
    : isLive
      ? 'BUILD / LIVE'
      : builtThrough >= 0
        ? 'BUILD / STAGED'
        : 'STAGE / READY';

  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  useEffect(() => {
    if (!running) return;
    const started = Date.now();
    const interval = window.setInterval(() => {
      setElapsed(`${((Date.now() - started) / 1000).toFixed(2)}s`);
    }, 100);
    return () => window.clearInterval(interval);
  }, [running]);

  const selectStage = (index: number) => {
    const wasRunning = running;
    clearTimers();
    setRunning(false);
    setStageIndex(index);
    setBuiltThrough((current) => {
      if (current >= 0) return Math.max(current, index);
      return wasRunning ? index : current;
    });
    if (builtThrough < 0 && !wasRunning) setElapsed('0.00s');
  };

  const runBuild = () => {
    clearTimers();
    setRunning(true);
    setStageIndex(0);
    setBuiltThrough(-1);
    setElapsed('0.00s');
    const delays = [700, 1700, 2700];
    delays.forEach((delay, index) => {
      timers.current.push(
        window.setTimeout(() => {
          setStageIndex(index);
          setBuiltThrough(index);
          if (index === delays.length - 1) {
            setRunning(false);
            setElapsed('0.42s');
          }
        }, delay),
      );
    });
  };

  const onTabKeyDown = (event: KeyboardEvent, index: number) => {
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

  const regionHandlers = (region: RegionId) => ({
    onMouseEnter: () => setHoverRegion(region),
    onMouseLeave: () => setHoverRegion(null),
    onFocus: () => setHoverRegion(region),
    onBlur: () => setHoverRegion(null),
  });

  const regionActive = (region: RegionId) => hoverRegion === region;

  return (
    <section id="compiler" className={styles.section}>
      <SectionHeading
        kicker="Compiler"
        title="文档编译台"
        description="从 MDX 源码到静态 HTML：切换阶段，或悬停源码与页面模块，观察它们如何一一对应。"
      />

      <Reveal>
        <div
          className={styles.workbench}
          data-state={isIdle ? 'queued' : running ? 'running' : isLive ? 'live' : 'staged'}>
          {/* top devtool bar */}
          <div className={styles.bar}>
            <div className={styles.barLeft}>
              <span className={styles.barDot} aria-hidden="true" />
              <span className={styles.barTitle}>document-compiler</span>
            </div>
            <div className={styles.barRight}>
              <span
                className={styles.statusLight}
                data-on={running || isLive}
                aria-hidden="true"
              />
              <span className={styles.statusText}>{statusText}</span>
              <span className={styles.elapsed}>{elapsed}</span>
            </div>
          </div>

          {/* stage tabs */}
          <div
            className={styles.tabs}
            role="tablist"
            aria-label="编译阶段">
            {stages.map((item, index) => (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                role="tab"
                id={`compiler-tab-${item.id}`}
                aria-selected={stageIndex === index}
                aria-controls="compiler-panel"
                tabIndex={stageIndex === index ? 0 : -1}
                className={clsx(
                  styles.tab,
                  stageIndex === index && styles.tabActive,
                )}
                onClick={() => selectStage(index)}
                onKeyDown={(event) => onTabKeyDown(event, index)}>
                <span className={styles.tabIndex}>0{index + 1}</span>
                <span className={styles.tabLabel}>{item.label}</span>
                <span className={styles.tabStatus}>{item.status}</span>
              </button>
            ))}
          </div>

          {/* three-column workspace */}
          <div className={styles.workspace} id="compiler-panel" role="tabpanel" aria-labelledby={`compiler-tab-${stage.id}`}>
            {/* source panel */}
            <div className={styles.panel}>
              <div className={styles.panelHeader}>
                <span className={styles.file}>{stage.file}</span>
                <span className={styles.panelTag}>{stage.status}</span>
              </div>
              <ol className={styles.source}>
                {stage.source.map((line, lineIndex) => (
                  <li
                    key={lineIndex}
                    className={clsx(
                      styles.sourceLine,
                      regionActive(line.region) && styles.sourceLineActive,
                    )}
                    tabIndex={0}
                    data-region={line.region}
                    {...regionHandlers(line.region)}>
                    <span className={styles.lineNo}>
                      {String(lineIndex + 1).padStart(2, '0')}
                    </span>
                    <span className={styles.tokens}>
                      {line.tokens.map((token, tokenIndex) => (
                        <span
                          key={tokenIndex}
                          className={toneClass[token.tone]}>
                          {token.text}
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* pipeline panel */}
            <div className={styles.panel}>
              <div className={styles.panelHeader}>
                <span className={styles.file}>pipeline.ast</span>
                <span className={styles.panelTag}>NODES</span>
              </div>
              <div className={styles.pipeline}>
                {pipeline.map((node, nodeIndex) => (
                  <div
                    key={node.id}
                    className={clsx(
                      styles.node,
                      nodeIndex <= stageIndex && styles.nodeActive,
                      nodeIndex < stageIndex && styles.nodeDone,
                    )}>
                    <span className={styles.nodeIndex}>
                      0{nodeIndex + 1}
                    </span>
                    <div className={styles.nodeBody}>
                      <span className={styles.nodeLabel}>{node.label}</span>
                      <span className={styles.nodeDesc}>{node.desc}</span>
                    </div>
                    <span className={styles.nodeState}>
                      {nodeIndex < stageIndex
                        ? 'OK'
                        : nodeIndex === stageIndex
                          ? 'RUN'
                          : 'WAIT'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* preview panel */}
            <div className={styles.panel}>
              <div className={styles.panelHeader}>
                <span className={styles.file}>preview / page</span>
                <span className={styles.panelTag}>
                  {isIdle ? 'QUEUED' : stage.label}
                </span>
              </div>
              {isIdle && (
                <div className={styles.queueHint} role="note">
                  <span className={styles.queueChip}>
                    {running ? 'COMPILING' : 'RUN BUILD'}
                  </span>
                  <span className={styles.queueText}>
                    {running
                      ? `${stageIndex + 1} / ${stages.length} STAGES`
                      : '6 MODULES QUEUED'}
                  </span>
                </div>
              )}
              <div className={styles.page}>
                {moduleOrder.map((moduleId) => {
                  const isLit = builtModules.includes(moduleId);
                  const isQueued = !isLit;
                  const isCurrent = isLit && stage.modules.includes(moduleId);
                  return (
                    <div
                      key={moduleId}
                      className={clsx(
                        styles.module,
                        moduleClass[moduleId],
                        isQueued && styles.moduleQueued,
                        isLit && styles.moduleLit,
                        isCurrent && styles.moduleCurrent,
                        regionActive(moduleId) && styles.moduleActive,
                      )}
                      tabIndex={0}
                      data-region={moduleId}
                      data-module-state={
                        isQueued ? 'queued' : isCurrent ? 'current' : 'built'
                      }
                      {...regionHandlers(moduleId)}>
                      <span className={styles.moduleLabel}>
                        {regionLabel[moduleId]}
                      </span>
                      {moduleId === 'sidebar' && (
                        <>
                          <i className={styles.sideLine} />
                          <i className={styles.sideLine} />
                          <i className={styles.sideLine} />
                          <i className={styles.sideLine} />
                        </>
                      )}
                      {moduleId === 'body' && (
                        <>
                          <i className={styles.bodyTitle} />
                          <i className={styles.bodyLine} />
                          <i className={styles.bodyLine} />
                        </>
                      )}
                      {moduleId === 'code' && (
                        <>
                          <i className={styles.codeLine} />
                          <i className={styles.codeLine} />
                        </>
                      )}
                      {moduleId === 'admonition' && (
                        <i className={styles.admLine} />
                      )}
                      {moduleId === 'toc' && (
                        <>
                          <i className={styles.tocLine} />
                          <i className={styles.tocLine} />
                          <i className={styles.tocLine} />
                        </>
                      )}
                      {moduleId === 'cta' && (
                        <div className={styles.pager}>
                          <span className={styles.pagerItem}>上一篇</span>
                          <span className={styles.pagerItem}>下一篇</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* controls */}
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.runButton}
              onClick={runBuild}
              disabled={running}>
              {running ? 'COMPILING…' : 'RUN BUILD'}
            </button>
            <p className={styles.note}>{stage.note}</p>
          </div>

          <p className={styles.live} aria-live="polite">
            阶段 {stageIndex + 1} / {stages.length}：{stage.label}。{stage.note}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
