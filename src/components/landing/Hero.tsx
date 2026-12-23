import {useEffect, useRef, useState, type KeyboardEvent, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import SilkBackdrop from '@site/src/components/visual/SilkBackdrop';
import {useInView} from './useInView';
import styles from './Hero.module.css';

const CLI_CMD = 'npx create-docusaurus@latest my-website classic';
const SPECS = ['React 19', 'MDX 3', 'Static HTML', 'MIT License'];
const TICKER = [
  'Markdown',
  'MDX',
  'React 19',
  'Static HTML',
  'Versioning',
  'Local Search',
  'i18n',
  'Mermaid',
  'KaTeX',
  'Plugins',
];

type PreviewMode = 'source' | 'preview';

function TickerGroup({hidden = false}: {hidden?: boolean}): ReactNode {
  return (
    <div className={styles.tickerGroup} aria-hidden={hidden ? 'true' : undefined}>
      {TICKER.map((word) => (
        <span className={styles.tickerItem} key={word}>
          <span>{word}</span>
          <span className={styles.tickerSpark} aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

async function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back to hidden textarea copy below.
    }
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-9999px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export default function Hero(): ReactNode {
  const heroRef = useRef<HTMLElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const inView = useInView(heroRef, {initial: true, rootMargin: '80px 0px'});
  const [tickerOn, setTickerOn] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mode, setMode] = useState<PreviewMode>('source');

  useEffect(() => {
    const timer = window.setTimeout(() => setTickerOn(true), 450);
    return () => {
      window.clearTimeout(timer);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    const card = cardRef.current;
    const aura = auraRef.current;
    const halo = haloRef.current;
    const chip = chipRef.current;
    if (!hero || !stage || !card || !inView) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (reduced || !fine) return;

    let frame = 0;
    let lastTime = 0;
    let heroRect: DOMRect | null = null;
    let cardRect: DOMRect | null = null;
    let rectDirty = true;

    let px = 0;
    let py = 0;
    let tpx = 0;
    let tpy = 0;
    let rx = 0;
    let ry = 0;
    let trx = 0;
    let tryY = 0;

    const invalidateRects = () => {
      rectDirty = true;
    };

    const ensureRects = () => {
      if (!rectDirty) return;
      rectDirty = false;
      heroRect = hero.getBoundingClientRect();
      cardRect = card.getBoundingClientRect();
    };

    const flush = (now: number) => {
      frame = 0;
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;
      const factor = 1 - Math.exp(-dt * 10);

      px += (tpx - px) * factor;
      py += (tpy - py) * factor;
      rx += (trx - rx) * factor;
      ry += (tryY - ry) * factor;

      if (aura) {
        aura.style.transform = `translate3d(${(px * 20).toFixed(1)}px, ${(py * 14).toFixed(1)}px, 0)`;
      }
      if (halo) {
        halo.style.transform = `translate3d(${(px * 14).toFixed(1)}px, ${(py * 12).toFixed(1)}px, 0)`;
      }
      if (chip) {
        chip.style.transform = `translate3d(${(-px * 8).toFixed(1)}px, ${(-py * 6).toFixed(1)}px, 0)`;
      }
      card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;

      const settled =
        Math.abs(tpx - px) < 0.002 &&
        Math.abs(tpy - py) < 0.002 &&
        Math.abs(trx - rx) < 0.02 &&
        Math.abs(tryY - ry) < 0.02;

      if (!settled) {
        frame = window.requestAnimationFrame(flush);
      } else {
        lastTime = 0;
      }
    };

    const schedule = () => {
      if (!frame) {
        lastTime = 0;
        frame = window.requestAnimationFrame(flush);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      ensureRects();
      if (!heroRect) return;
      const nx = (event.clientX - heroRect.left) / Math.max(1, heroRect.width);
      const ny = (event.clientY - heroRect.top) / Math.max(1, heroRect.height);
      tpx = Math.max(-1, Math.min(1, (nx - 0.5) * 2));
      tpy = Math.max(-1, Math.min(1, (ny - 0.5) * 2));
      schedule();
    };

    const onCardMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      ensureRects();
      if (!cardRect) return;
      const nx = (event.clientX - cardRect.left) / Math.max(1, cardRect.width) - 0.5;
      const ny = (event.clientY - cardRect.top) / Math.max(1, cardRect.height) - 0.5;
      tryY = nx * 8;
      trx = -ny * 7;
      schedule();
    };

    const onCardLeave = () => {
      tryY = 0;
      trx = 0;
      schedule();
    };

    window.addEventListener('resize', invalidateRects, {passive: true});
    window.addEventListener('scroll', invalidateRects, {passive: true});
    hero.addEventListener('pointermove', onMove, {passive: true});
    stage.addEventListener('pointermove', onCardMove, {passive: true});
    stage.addEventListener('pointerleave', onCardLeave);
    return () => {
      window.removeEventListener('resize', invalidateRects);
      window.removeEventListener('scroll', invalidateRects);
      hero.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointermove', onCardMove);
      stage.removeEventListener('pointerleave', onCardLeave);
      window.cancelAnimationFrame(frame);
    };
  }, [inView]);

  const handleCopy = async () => {
    const ok = await copyText(CLI_CMD);
    if (!ok) return;
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const onModeKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const modes: PreviewMode[] = ['source', 'preview'];
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const next = (index + 1) % modes.length;
      setMode(modes[next]);
      tabRefs.current[next]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      setMode('source');
      tabRefs.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      setMode('preview');
      tabRefs.current[1]?.focus();
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      data-in-view={inView ? 'true' : 'false'}
      className={styles.hero}
      aria-labelledby="lumen-hero-title">
      <SilkBackdrop variant="hero" seed={0.35} />
      <div className={styles.veil} aria-hidden="true" />
      <div ref={auraRef} className={styles.aura} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.copy}>
          <Link to="/docs" className={styles.indexBar}>
            <span className={styles.indexHair} aria-hidden="true" />
            <span className={styles.indexCode}>01 / EDITION 3.10.2</span>
            <span className={styles.indexSep} aria-hidden="true">·</span>
            <span className={styles.indexNote}>简体中文文档</span>
          </Link>

          <div className={styles.titleWrap}>
            <h1 id="lumen-hero-title" className={styles.title}>
              <span className={styles.titleMask}>
                <span className={styles.titleLine}>把文档，</span>
              </span>
              <span className={styles.titleMask}>
                <span className={styles.titleLine}>
                  写成<span className={styles.piece}>杰作</span>。
                </span>
              </span>
            </h1>
            <div className={styles.titleFoot}>
              <span className={styles.titleHair} aria-hidden="true" />
              <span className={styles.titleItalic} aria-hidden="true">
                a living masterpiece.
              </span>
            </div>
          </div>

          <p className={styles.lede}>
            Docusaurus 把 Markdown 的从容、React 的自由与静态站点的速度，编进同一个节奏。
          </p>

          <div className={styles.actions}>
            <Link to="/docs" className={styles.primary}>
              <span className={styles.primarySheen} aria-hidden="true" />
              <span>开始上手</span>
            </Link>
            <Link to="/docs/creating-pages" className={styles.secondary}>
              阅读指南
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

          <div className={styles.cliBar} role="group" aria-label="快速初始化命令">
            <span className={styles.cliPrompt} aria-hidden="true">$</span>
            <code className={styles.cliCode}>{CLI_CMD}</code>
            <button
              type="button"
              className={clsx(styles.cliCopy, copied && styles.cliCopied)}
              onClick={handleCopy}
              aria-label={copied ? '命令已复制到剪贴板' : '复制初始化命令'}>
              {copied ? (
                <>
                  <svg
                    className={styles.cliIcon}
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true">
                    <path
                      d="M3.5 8.5l3 3 6-6.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>已复制</span>
                </>
              ) : (
                <>
                  <svg
                    className={styles.cliIcon}
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true">
                    <rect
                      x="5.5"
                      y="5.5"
                      width="7.5"
                      height="8"
                      rx="1.5"
                      stroke="currentColor"
                      strokeWidth="1.35"
                    />
                    <path
                      d="M3.5 10.5V4a1.5 1.5 0 0 1 1.5-1.5h5"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span>复制</span>
                </>
              )}
            </button>
            <span className={styles.srOnly} aria-live="polite">
              {copied ? '已复制初始化命令' : ''}
            </span>
          </div>

          <ul className={styles.specs} aria-label="技术特性">
            {SPECS.map((spec, index) => (
              <li key={spec} className={styles.specItem}>
                {index > 0 && <span className={styles.specSep} aria-hidden="true">·</span>}
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>

        <div ref={stageRef} className={styles.stage}>
          <div ref={haloRef} className={styles.cardHalo} aria-hidden="true" />
          <div className={styles.cardFloater}>
            <div ref={cardRef} className={styles.docCard}>
              <div className={styles.cardEdge} aria-hidden="true" />
              <div className={styles.cardBar}>
                <span className={styles.cardDots} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className={styles.cardFile}>introduction.mdx</span>
                <div className={styles.modeSwitch} role="tablist" aria-label="文档预览模式">
                  <button
                    ref={(el) => {
                      tabRefs.current[0] = el;
                    }}
                    type="button"
                    role="tab"
                    id="hero-tab-source"
                    aria-selected={mode === 'source'}
                    aria-controls="hero-card-panel"
                    tabIndex={mode === 'source' ? 0 : -1}
                    className={clsx(styles.modeBtn, mode === 'source' && styles.modeBtnOn)}
                    onClick={() => setMode('source')}
                    onKeyDown={(event) => onModeKeyDown(event, 0)}>
                    源码 MDX
                  </button>
                  <button
                    ref={(el) => {
                      tabRefs.current[1] = el;
                    }}
                    type="button"
                    role="tab"
                    id="hero-tab-preview"
                    aria-selected={mode === 'preview'}
                    aria-controls="hero-card-panel"
                    tabIndex={mode === 'preview' ? 0 : -1}
                    className={clsx(styles.modeBtn, mode === 'preview' && styles.modeBtnOn)}
                    onClick={() => setMode('preview')}
                    onKeyDown={(event) => onModeKeyDown(event, 1)}>
                    渲染预览
                  </button>
                </div>
              </div>

              <div
                id="hero-card-panel"
                role="tabpanel"
                aria-labelledby={mode === 'source' ? 'hero-tab-source' : 'hero-tab-preview'}
                className={styles.cardPanel}>
                {mode === 'source' ? (
                  <div className={styles.cardBody}>
                    <div className={styles.codeLine}>
                      <span className={styles.lineNo}>01</span>
                      <code>
                        <span className={styles.cMuted}>---</span>
                      </code>
                    </div>
                    <div className={styles.codeLine}>
                      <span className={styles.lineNo}>02</span>
                      <code>
                        <span className={styles.cKeyword}>title</span>
                        <span className={styles.cMuted}>:</span>{' '}
                        <span className={styles.cString}>把文档写成杰作</span>
                      </code>
                    </div>
                    <div className={styles.codeLine}>
                      <span className={styles.lineNo}>03</span>
                      <code>
                        <span className={styles.cKeyword}>slug</span>
                        <span className={styles.cMuted}>:</span>{' '}
                        <span className={styles.cMint}>/docs</span>
                      </code>
                    </div>
                    <div className={styles.codeLine}>
                      <span className={styles.lineNo}>04</span>
                      <code>
                        <span className={styles.cMuted}>---</span>
                      </code>
                    </div>
                    <div className={styles.codeGap} />
                    <div className={styles.codeLine}>
                      <span className={styles.lineNo}>05</span>
                      <code>
                        <span className={styles.cTag}>#</span>{' '}
                        <span className={styles.cHeading}>把文档写成杰作</span>
                      </code>
                    </div>
                    <div className={styles.codeLine}>
                      <span className={styles.lineNo}>06</span>
                      <code>
                        <span className={styles.cText}>内容从容，结构清晰，交付迅速。</span>
                      </code>
                    </div>
                    <div className={styles.codeGap} />
                    <div className={styles.codeLine}>
                      <span className={styles.lineNo}>07</span>
                      <code>
                        <span className={styles.cTag}>&lt;Tip&gt;</span>
                      </code>
                    </div>
                    <div className={styles.codeLine}>
                      <span className={styles.lineNo}>08</span>
                      <code>
                        <span className={styles.cText}>  内容留在 Markdown，界面交给 React。</span>
                      </code>
                    </div>
                    <div className={styles.codeLine}>
                      <span className={styles.lineNo}>09</span>
                      <code>
                        <span className={styles.cTag}>&lt;/Tip&gt;</span>
                        <span className={styles.cursor} aria-hidden="true" />
                      </code>
                    </div>
                  </div>
                ) : (
                  <div className={styles.previewBody}>
                    <div className={styles.previewCrumb}>
                      <span>docs</span>
                      <span aria-hidden="true">/</span>
                      <span className={styles.previewCrumbOn}>introduction</span>
                    </div>
                    <h2 className={styles.previewHeading}>把文档写成杰作</h2>
                    <p className={styles.previewCopy}>
                      内容从容，结构清晰，交付迅速。
                    </p>
                    <div className={styles.previewTip}>
                      <span className={styles.previewTipLabel}>TIP</span>
                      <p className={styles.previewTipText}>
                        内容留在 Markdown，界面交给 React。
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className={styles.cardFoot}>
                <div className={styles.flow}>
                  <span className={clsx(styles.flowNode, mode === 'source' && styles.flowNodeOn)}>
                    MDX
                  </span>
                  <span className={styles.flowArrow} aria-hidden="true">→</span>
                  <span className={styles.flowNode}>React</span>
                  <span className={styles.flowArrow} aria-hidden="true">→</span>
                  <span className={clsx(styles.flowNode, mode === 'preview' && styles.flowNodeOn)}>
                    HTML
                  </span>
                </div>
                <span className={styles.flowMeta}>0ms · 静态输出</span>
              </div>
            </div>
          </div>

          <div ref={chipRef} className={styles.floatChipWrap} aria-hidden="true">
            <div className={styles.floatChip}>
              <span className={styles.floatChipNum}>v3.10.2</span>
              <span className={styles.floatChipText}>SSG + SPA</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.ticker}>
        <div className={clsx(styles.tickerTrack, tickerOn && styles.tickerTrackOn)}>
          <TickerGroup />
          <TickerGroup hidden />
        </div>
      </div>
    </section>
  );
}