import {type PointerEvent, type ReactNode} from 'react';
import Reveal from './Reveal';
import styles from './Features.module.css';

function setPointerGlow(event: PointerEvent<HTMLElement>) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const gx = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 100;
  const gy = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 100;
  el.style.setProperty('--gx', `${gx.toFixed(2)}%`);
  el.style.setProperty('--gy', `${gy.toFixed(2)}%`);
}

function CardShell({
  children,
  variant,
  index,
}: {
  children: ReactNode;
  variant: string;
  index: string;
}): ReactNode {
  return (
    <article
      className={`${styles.card} ${styles[variant]}`}
      onPointerMove={setPointerGlow}
      aria-label={index}>
      <span className={styles.sheen} aria-hidden="true" />
      {children}
    </article>
  );
}

function CardMeta({
  index,
  title,
  body,
  tone,
}: {
  index: string;
  title: string;
  body: string;
  tone: 'light' | 'dark';
}): ReactNode {
  return (
    <div className={styles.meta}>
      <div className={styles.metaHead}>
        <span className={`${styles.index} ${tone === 'dark' ? styles.indexDark : styles.indexLight}`}>
          {index}
        </span>
        <h3 className={`${styles.cardTitle} ${tone === 'dark' ? styles.cardTitleDark : styles.cardTitleLight}`}>
          {title}
        </h3>
      </div>
      <p className={`${styles.body} ${tone === 'dark' ? styles.bodyDark : styles.bodyLight}`}>{body}</p>
    </div>
  );
}

export default function Features(): ReactNode {
  return (
    <section className={styles.section} aria-labelledby="features-title">
      <div className={styles.grain} aria-hidden="true" />
      <div className={styles.inner}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            CAPABILITIES
          </span>
          <h2 id="features-title" className={styles.title}>
            每一层，都值得推敲。
          </h2>
          <p className={styles.lede}>
            从写下第一行文字，到站点稳定登场，每一个环节都被梳理成清晰的秩序——
            内容、结构、界面与交付，各自呼吸，彼此咬合。
          </p>
          <span className={styles.italic} aria-hidden="true">
            every layer, considered.
          </span>
        </header>

        <div className={styles.grid}>
          {/* 01 文档工程 — 深靛大卡 */}
          <Reveal delay={0}>
            <CardShell variant="card01" index="01">
              <CardMeta
                index="01"
                title="文档工程"
                body="从第一页到第一千页，版本、侧边栏与链接都有秩序。"
                tone="dark"
              />
              <div className={styles.art01}>
                <svg viewBox="0 0 340 200" role="img" aria-hidden="true" className={styles.svg01}>
                  <defs>
                    <linearGradient id="sliceStroke" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FFB07C" />
                      <stop offset="45%" stopColor="#FF6B3D" />
                      <stop offset="100%" stopColor="#9B8CFF" />
                    </linearGradient>
                    <radialGradient id="sliceGlow" cx="0.5" cy="0.5" r="0.6">
                      <stop offset="0%" stopColor="#FF6B3D" stopOpacity="0.34" />
                      <stop offset="60%" stopColor="#9B8CFF" stopOpacity="0.12" />
                      <stop offset="100%" stopColor="#0B0D20" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <ellipse cx="180" cy="104" rx="150" ry="78" fill="url(#sliceGlow)" />
                  <g className={styles.sliceBack}>
                    <rect x="30" y="128" width="210" height="44" rx="12" fill="#171A33" stroke="rgba(155,140,255,0.35)" />
                    <text x="50" y="155" className={styles.svgText} fill="#9B94BE">v2.x</text>
                  </g>
                  <g className={styles.sliceMid}>
                    <rect x="58" y="88" width="210" height="44" rx="12" fill="#1D2140" stroke="rgba(155,140,255,0.5)" />
                    <text x="78" y="115" className={styles.svgText} fill="#C6C0E4">v3.9</text>
                  </g>
                  <g className={styles.sliceFront}>
                    <rect x="86" y="32" width="210" height="52" rx="14" fill="#0B0D20" stroke="url(#sliceStroke)" strokeWidth="1.4" />
                    <text x="106" y="63" className={styles.svgTextStrong} fill="#F4EFE7">v3.10</text>
                  </g>
                  <g className={styles.sliceNodes} aria-hidden="true">
                    <circle cx="86" cy="32" r="4" fill="#FFB07C" />
                    <circle cx="296" cy="32" r="4" fill="#FF6B3D" />
                    <circle cx="296" cy="84" r="4" fill="#9B8CFF" />
                    <path d="M86 32 L58 88 L30 128" fill="none" stroke="rgba(255,176,124,0.3)" strokeDasharray="3 5" />
                    <path d="M296 32 L268 88 L238 128" fill="none" stroke="rgba(155,140,255,0.32)" strokeDasharray="3 5" />
                  </g>
                  <line x1="296" y1="58" x2="330" y2="58" stroke="url(#sliceStroke)" strokeWidth="1.2" />
                  <circle cx="330" cy="58" r="3.5" fill="#FFB07C" />
                </svg>
              </div>
            </CardShell>
          </Reveal>

          {/* 02 Markdown 与 MDX — 白底 */}
          <Reveal delay={60}>
            <CardShell variant="card02" index="02">
              <CardMeta
                index="02"
                title="Markdown 与 MDX"
                body="Markdown 的从容加上 MDX 的想象力，代码与组件自由呼吸。"
                tone="light"
              />
              <div className={styles.art02}>
                <div className={styles.mdPanel}>
                  <div className={styles.mdCode}>
                    <span className={styles.mdHash}>#</span>
                    <span className={styles.mdCodeText}> 把文档写成杰作</span>
                    <span className={styles.cursor} aria-hidden="true" />
                  </div>
                  <span className={styles.mdRule} aria-hidden="true" />
                  <div className={styles.mdRender}>
                    <span className={styles.mdRenderBar} aria-hidden="true" />
                    <span className={styles.mdRenderText}>把文档写成杰作</span>
                  </div>
                </div>
                <div className={styles.mdChips}>
                  <span className={`${styles.mdChip} ${styles.mdChipOn}`}>MDX</span>
                  <span className={styles.mdChip}>React</span>
                  <span className={styles.mdChip}>Props</span>
                </div>
              </div>
            </CardShell>
          </Reveal>

          {/* 03 主题与插件 — 渐变满底 */}
          <Reveal delay={120}>
            <CardShell variant="card03" index="03">
              <CardMeta
                index="03"
                title="主题与插件"
                body="用 React 组件与设计 tokens，把千篇一律变成独树一帜。"
                tone="dark"
              />
              <div className={styles.art03}>
                <svg viewBox="0 0 220 150" role="img" aria-hidden="true" className={styles.svg03}>
                  <ellipse cx="110" cy="76" rx="92" ry="52" fill="none" stroke="rgba(11,11,20,0.28)" strokeWidth="1" />
                  <ellipse cx="110" cy="76" rx="62" ry="34" fill="none" stroke="rgba(11,11,20,0.34)" strokeWidth="1" />
                  <ellipse cx="110" cy="76" rx="32" ry="17" fill="rgba(11,11,20,0.16)" stroke="rgba(11,11,20,0.4)" strokeWidth="1" />
                  <rect x="82" y="62" width="56" height="28" rx="10" fill="#0B0B14" opacity="0.86" />
                  <circle cx="110" cy="76" r="5" fill="#FFB07C" />
                  <circle cx="18" cy="76" r="4" fill="#0B0B14" opacity="0.7" />
                  <circle cx="202" cy="76" r="4" fill="#0B0B14" opacity="0.7" />
                  <circle cx="110" cy="24" r="4" fill="#0B0B14" opacity="0.7" />
                  <circle cx="110" cy="128" r="4" fill="#0B0B14" opacity="0.7" />
                  <line x1="110" y1="24" x2="110" y2="59" stroke="rgba(11,11,20,0.3)" strokeDasharray="3 4" />
                  <line x1="110" y1="93" x2="110" y2="128" stroke="rgba(11,11,20,0.3)" strokeDasharray="3 4" />
                </svg>
              </div>
            </CardShell>
          </Reveal>

          {/* 04 搜索与国际化 — 浅紫底 */}
          <Reveal delay={180}>
            <CardShell variant="card04" index="04">
              <CardMeta
                index="04"
                title="搜索与国际化"
                body="毫秒级本地搜索，原生多语言路由，让每位读者被看见。"
                tone="light"
              />
              <div className={styles.art04}>
                <div className={styles.searchBox}>
                  <span className={styles.searchLens} aria-hidden="true" />
                  <span className={styles.searchText}>写下要找的内容</span>
                  <span className={styles.searchCursor} aria-hidden="true" />
                  <span className={styles.kbd}>⌘K</span>
                </div>
                <div className={styles.langRow}>
                  <span className={`${styles.lang} ${styles.langOn}`}>中</span>
                  <span className={styles.lang}>EN</span>
                  <span className={styles.lang}>日本語</span>
                </div>
              </div>
            </CardShell>
          </Reveal>

          {/* 05 页面与定制 — 白底 */}
          <Reveal delay={240}>
            <CardShell variant="card05" index="05">
              <CardMeta
                index="05"
                title="页面与定制"
                body="布局、路由与页面都能亲手塑造，不被模板定义。"
                tone="light"
              />
              <div className={styles.art05}>
                <svg viewBox="0 0 240 170" role="img" aria-hidden="true" className={styles.svg05}>
                  <g className={styles.pageBack}>
                    <polygon points="28,26 148,26 158,138 38,138" fill="rgba(155,140,255,0.08)" stroke="rgba(102,84,224,0.35)" strokeWidth="1" />
                  </g>
                  <g className={styles.pageMid}>
                    <polygon points="56,40 176,40 186,152 66,152" fill="rgba(155,140,255,0.12)" stroke="rgba(102,84,224,0.5)" strokeWidth="1" />
                  </g>
                  <g className={styles.pageFront}>
                    <polygon points="84,54 204,54 214,166 94,166" fill="#FFFFFF" stroke="rgba(11,11,20,0.5)" strokeWidth="1.2" />
                    <line x1="100" y1="78" x2="188" y2="78" stroke="rgba(11,11,20,0.22)" strokeWidth="3" strokeLinecap="round" />
                    <line x1="100" y1="96" x2="170" y2="96" stroke="rgba(11,11,20,0.16)" strokeWidth="3" strokeLinecap="round" />
                    <line x1="100" y1="114" x2="182" y2="114" stroke="rgba(11,11,20,0.16)" strokeWidth="3" strokeLinecap="round" />
                  </g>
                  <circle cx="28" cy="26" r="3.5" fill="#FF6B3D" />
                  <circle cx="214" cy="54" r="3.5" fill="#9B8CFF" />
                </svg>
              </div>
            </CardShell>
          </Reveal>

          {/* 06 构建与交付 — 通栏深色条 */}
          <Reveal delay={300}>
            <CardShell variant="card06" index="06">
              <div className={styles.pipeRow}>
                <div className={styles.pipeMeta}>
                  <span className={`${styles.index} ${styles.indexDark}`}>06</span>
                  <div>
                    <h3 className={`${styles.cardTitle} ${styles.cardTitleDark}`}>构建与交付</h3>
                    <p className={`${styles.body} ${styles.bodyDark}`}>一次构建，输出静态 HTML，快、稳、随处可部署。</p>
                  </div>
                </div>
                <div className={styles.pipe}>
                  <span className={`${styles.pipeNode} ${styles.pipeNodeStart}`}>MDX</span>
                  <span className={styles.pipeLine} aria-hidden="true">
                    <i className={styles.pipeDot} />
                  </span>
                  <span className={styles.pipeNode}>React</span>
                  <span className={styles.pipeLine} aria-hidden="true">
                    <i className={styles.pipeDot} />
                  </span>
                  <span className={`${styles.pipeNode} ${styles.pipeNodeEnd}`}>HTML</span>
                </div>
              </div>
            </CardShell>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
