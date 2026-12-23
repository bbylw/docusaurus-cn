import {useEffect, useRef, useState, type ReactNode} from 'react';
import clsx from 'clsx';
import styles from './SectionProgress.module.css';

interface ChapterMarker {
  id: string;
  no: string;
  label: string;
}

const CHAPTERS: ChapterMarker[] = [
  {id: 'hero', no: '01', label: '序幕'},
  {id: 'manifesto', no: '02', label: '宣言'},
  {id: 'capabilities', no: '03', label: '能力'},
  {id: 'compiler', no: '04', label: '编译'},
  {id: 'chapters', no: '05', label: '章节'},
  {id: 'closing', no: '06', label: '启程'},
];

export default function SectionProgress(): ReactNode {
  const barRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    const bar = barRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!bar || reduced) return;

    let maxScroll = 1;
    let lastProgress = -1;
    let raf = 0;

    const measure = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };

    const update = () => {
      raf = 0;
      const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      if (Math.abs(progress - lastProgress) < 0.0005) return;
      lastProgress = progress;
      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    update();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            measure();
            onScroll();
          })
        : null;
    resizeObserver?.observe(document.documentElement);

    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onResize);
    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = CHAPTERS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        });
        if (visibleRatios.size === 0) return;
        let bestId = '';
        let bestRatio = -1;
        CHAPTERS.forEach(({id}) => {
          const ratio = visibleRatios.get(id);
          if (ratio !== undefined && ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });
        if (bestId) setActiveId(bestId);
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: [0, 0.15, 0.4, 0.75],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className={styles.progressTrack} aria-hidden="true">
        <div ref={barRef} className={styles.progressFill} />
      </div>

      <nav
        className={clsx(styles.rail, activeId === 'capabilities' && styles.railLight)}
        aria-label="页面章节导航">
        <ol className={styles.list}>
          {CHAPTERS.map((chapter) => {
            const isActive = activeId === chapter.id;
            return (
              <li key={chapter.id} className={styles.item}>
                <a
                  href={`#${chapter.id}`}
                  className={clsx(styles.link, isActive && styles.linkActive)}
                  aria-current={isActive ? 'location' : undefined}
                  aria-label={`${chapter.no} ${chapter.label}`}>
                  <span className={styles.meta}>
                    <span className={styles.no}>{chapter.no}</span>
                    <span className={styles.label}>{chapter.label}</span>
                  </span>
                  <span className={styles.tick} aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
