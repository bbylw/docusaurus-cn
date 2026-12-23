import {useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode} from 'react';
import Reveal from './Reveal';
import styles from './Manifesto.module.css';

const LINES = [
  {text: '好的文档，'},
  {text: '不该只是被查阅。'},
  {text: '它应当让人停下、读完，'},
  {text: '然后忍不住说一句：'},
  {text: '「这个项目，真讲究。」', em: true},
];

const PRINCIPLES = [
  {
    no: '01',
    tag: 'CONTENT',
    title: '内容从容',
    body: 'Markdown 只负责表达。文字保持轻盈，作者才能专注于真正重要的事。',
  },
  {
    no: '02',
    tag: 'STRUCTURE',
    title: '结构清晰',
    body: '侧边栏、路由与版本化各司其职，让庞大的知识体系依然井然有序。',
  },
  {
    no: '03',
    tag: 'INTERFACE',
    title: '界面自由',
    body: 'React 组件与 design tokens 打开想象，每个站点都可以拥有自己的性格。',
  },
  {
    no: '04',
    tag: 'DELIVERY',
    title: '交付迅速',
    body: '静态 HTML、本地搜索与国际化一起就绪，编译完成的那一刻即可登场。',
  },
];

function setCardGlow(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const gx = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 100;
  const gy = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 100;
  el.style.setProperty('--gx', `${gx.toFixed(1)}%`);
  el.style.setProperty('--gy', `${gy.toFixed(1)}%`);
}

export default function Manifesto(): ReactNode {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      el.style.setProperty('--p', '1');
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const viewport = window.innerHeight;
      const start = viewport * 0.9;
      const end = viewport * 0.24;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const progress = Math.max(0, Math.min(1, raw));
      el.style.setProperty('--p', progress.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      className={styles.section}
      aria-labelledby="manifesto-title">
      <div className={styles.glowWarm} aria-hidden="true" />
      <div className={styles.glowSlate} aria-hidden="true" />
      <div className={styles.ring} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.topline}>
          <span className={styles.indexBar}>
            <span className={styles.indexHair} aria-hidden="true" />
            <span className={styles.indexCode}>02 / 宣言</span>
            <span className={styles.indexSep} aria-hidden="true">·</span>
            <span className={styles.indexSub}>A QUIET OBSESSION</span>
          </span>
          <span className={styles.asideItalic} aria-hidden="true">
            Docs should make you pause.
          </span>
        </div>

        <h2 id="manifesto-title" className={styles.statement}>
          {LINES.map((line, index) => (
            <span
              key={line.text}
              className={`${styles.line} ${line.em ? styles.lineEm : ''}`}
              style={{'--i': index, '--n': LINES.length - 1} as CSSProperties}>
              {line.text}
            </span>
          ))}
        </h2>

        <div className={styles.bridge}>
          <div className={styles.bridgeLabel}>
            <span className={styles.bridgeRule} aria-hidden="true" />
            <span>三层自由，一个整体</span>
          </div>
          <p className={styles.bridgeText}>
            Docusaurus 把内容、结构与界面拆成自由的层次：写在 Markdown 里的保持从容，组织交给侧边栏与路由，外观交给 React 组件与设计 tokens。
          </p>
        </div>

        <div className={styles.principles}>
          {PRINCIPLES.map((item, index) => (
            <Reveal key={item.no} delay={index * 70}>
              <article className={styles.principle} onPointerMove={setCardGlow}>
                <span className={styles.principleSheen} aria-hidden="true" />
                <div className={styles.principleMeta}>
                  <span className={styles.principleNo}>{item.no}</span>
                  <span className={styles.principleTag}>{item.tag}</span>
                </div>
                <h3 className={styles.principleTitle}>{item.title}</h3>
                <p className={styles.principleBody}>{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}