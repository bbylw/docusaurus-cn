import {useEffect, useRef, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import SilkBackdrop from '@site/src/components/visual/SilkBackdrop';
import styles from './Hero.module.css';

const CHIPS = ['React 19', 'MDX', 'Static HTML', 'MIT'];
const TICKER = ['Markdown', 'React', 'Static', 'Search', 'i18n', 'MDX'];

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

export default function Hero(): ReactNode {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [tickerOn, setTickerOn] = useState(false);

  // Start the ticker only after hydration so its first visible frame always
  // begins at the beginning of "Markdown", regardless of network timing.
  useEffect(() => {
    const timer = window.setTimeout(() => setTickerOn(true), 450);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    const card = cardRef.current;
    if (!hero || !stage || !card) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (reduced || !fine) return;

    let frame = 0;
    let px = 0;
    let py = 0;
    const apply = () => {
      frame = 0;
      hero.style.setProperty('--mx', px.toFixed(3));
      hero.style.setProperty('--my', py.toFixed(3));
    };

    const onMove = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width;
      const ny = (event.clientY - rect.top) / rect.height;
      px = Math.max(-1, Math.min(1, (nx - 0.5) * 2));
      py = Math.max(-1, Math.min(1, (ny - 0.5) * 2));
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    const onCardMove = (event: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--ry', `${(nx * 9).toFixed(2)}deg`);
      card.style.setProperty('--rx', `${(-ny * 8).toFixed(2)}deg`);
    };

    const onCardLeave = () => {
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--rx', '0deg');
    };

    hero.addEventListener('pointermove', onMove, {passive: true});
    stage.addEventListener('pointermove', onCardMove, {passive: true});
    stage.addEventListener('pointerleave', onCardLeave);
    return () => {
      hero.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointermove', onCardMove);
      stage.removeEventListener('pointerleave', onCardLeave);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={heroRef} className={styles.hero} aria-labelledby="lumen-hero-title">
      <SilkBackdrop variant="hero" seed={0.35} />
      <div className={styles.veil} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />
      <div className={styles.aura} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.copy}>
          <Link to="/docs" className={styles.release}>
            <span className={styles.pulse} aria-hidden="true" />
            <span className={styles.releaseLabel}>Docusaurus 3.10.2</span>
            <span className={styles.releaseDot} aria-hidden="true">·</span>
            <span className={styles.releaseSoft}>现已发布</span>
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
              GitHub
              <span className={styles.githubMark} aria-hidden="true" />
            </a>
          </div>

          <ul className={styles.chips} aria-label="技术特性">
            {CHIPS.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        </div>

        <div ref={stageRef} className={styles.stage}>
          <div className={styles.cardHalo} aria-hidden="true" />
          <div className={styles.cardFloater}>
            <div ref={cardRef} className={styles.docCard}>
              <div className={styles.cardEdge} aria-hidden="true" />
              <div className={styles.cardBar}>
                <span className={styles.cardDots} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className={styles.cardLive}>
                  <span className={styles.cardLiveDot} aria-hidden="true" />
                  Live preview
                </span>
                <span className={styles.cardFile}>introduction.mdx</span>
              </div>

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
                    <span className={styles.cKeyword}>description</span>
                    <span className={styles.cMuted}>:</span>{' '}
                    <span className={styles.cString}>A living masterpiece.</span>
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
                    <span className={styles.cText}>内容从容。</span>
                    <span className={styles.cText}>界面自由。</span>
                  </code>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.lineNo}>07</span>
                  <code>
                    <span className={styles.cText}>交付迅速。</span>
                    <span className={styles.cursor} aria-hidden="true" />
                  </code>
                </div>
              </div>

              <div className={styles.cardFoot}>
                <div className={styles.flow}>
                  <span className={styles.flowNode}>MDX</span>
                  <span className={styles.flowLine} aria-hidden="true" />
                  <span className={styles.flowNode}>React</span>
                  <span className={styles.flowLine} aria-hidden="true" />
                  <span className={`${styles.flowNode} ${styles.flowNodeOn}`}>HTML</span>
                </div>
                <div className={styles.progressDots} aria-hidden="true">
                  <i />
                  <i className={styles.dotOn} />
                  <i />
                  <span>62%</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.floatChip} aria-hidden="true">
            <span className={styles.floatChipNum}>3.10.2</span>
            <span className={styles.floatChipText}>built to shine</span>
          </div>
        </div>
      </div>

      <div className={styles.ticker}>
        <div className={`${styles.tickerTrack} ${tickerOn ? styles.tickerTrackOn : ''}`}>
          <TickerGroup />
          <TickerGroup hidden />
        </div>
      </div>
    </section>
  );
}