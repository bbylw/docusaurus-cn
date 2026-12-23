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

function PrincipleCard({
  no,
  tag,
  title,
  body,
}: {
  no: string;
  tag: string;
  title: string;
  body: string;
}): ReactNode {
  const sheenRef = useRef<HTMLSpanElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef(0);
  const posRef = useRef({x: 0, y: 0});

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const onEnter = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    rectRef.current = event.currentTarget.getBoundingClientRect();
  };

  const onMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    const rect = rectRef.current ?? event.currentTarget.getBoundingClientRect();
    rectRef.current = rect;
    posRef.current.x = event.clientX - rect.left;
    posRef.current.y = event.clientY - rect.top;
    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        const sheen = sheenRef.current;
        if (sheen) {
          sheen.style.transform = `translate3d(${posRef.current.x.toFixed(1)}px, ${posRef.current.y.toFixed(1)}px, 0)`;
        }
      });
    }
  };

  const onLeave = () => {
    rectRef.current = null;
  };

  return (
    <article
      className={styles.principle}
      onPointerEnter={onEnter}
      onPointerMove={onMove}
      onPointerLeave={onLeave}>
      <span ref={sheenRef} className={styles.principleSheen} aria-hidden="true" />
      <div className={styles.principleMeta}>
        <span className={styles.principleNo}>{no}</span>
        <span className={styles.principleTag}>{tag}</span>
      </div>
      <h3 className={styles.principleTitle}>{title}</h3>
      <p className={styles.principleBody}>{body}</p>
    </article>
  );
}

export default function Manifesto(): ReactNode {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const statement = statementRef.current;
    if (!section || !statement) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      statement.style.setProperty('--p', '1');
      return;
    }

    let raf = 0;
    let lastTime = 0;
    let currentP = 0;
    let targetP = 0;
    let lastWritten = -1;
    let listening = false;

    const computeTarget = () => {
      const rect = section.getBoundingClientRect();
      const viewport = window.innerHeight;
      const start = viewport * 0.9;
      const end = viewport * 0.24;
      const raw = (start - rect.top) / Math.max(1, start - end);
      targetP = Math.max(0, Math.min(1, raw));
    };

    const tick = (now: number) => {
      raf = 0;
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;
      const factor = 1 - Math.exp(-dt * 12);
      currentP += (targetP - currentP) * factor;
      if (Math.abs(targetP - currentP) < 0.002) {
        currentP = targetP;
      }
      if (Math.abs(currentP - lastWritten) >= 0.002) {
        lastWritten = currentP;
        statement.style.setProperty('--p', currentP.toFixed(4));
      }
      if (Math.abs(targetP - currentP) >= 0.002) {
        raf = window.requestAnimationFrame(tick);
      } else {
        lastTime = 0;
      }
    };

    const schedule = () => {
      if (!raf) {
        lastTime = 0;
        raf = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      computeTarget();
      schedule();
    };

    const attach = () => {
      if (listening) return;
      listening = true;
      window.addEventListener('scroll', onScroll, {passive: true});
      window.addEventListener('resize', onScroll);
      onScroll();
    };

    const detach = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };

    computeTarget();
    currentP = targetP;
    lastWritten = currentP;
    statement.style.setProperty('--p', currentP.toFixed(4));

    if (typeof IntersectionObserver === 'undefined') {
      attach();
      return () => {
        detach();
        window.cancelAnimationFrame(raf);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) attach();
        else detach();
      },
      {rootMargin: '160px 0px', threshold: 0.01},
    );
    observer.observe(section);

    return () => {
      observer.disconnect();
      detach();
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

        <h2 ref={statementRef} id="manifesto-title" className={styles.statement}>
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
              <PrincipleCard {...item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}