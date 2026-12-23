import {useEffect, useRef, type ReactNode} from 'react';
import Layout from '@theme/Layout';
import Hero from '@site/src/components/landing/Hero';
import Manifesto from '@site/src/components/landing/Manifesto';
import Features from '@site/src/components/landing/Features';
import Compiler from '@site/src/components/landing/Compiler';
import Chapters from '@site/src/components/landing/Chapters';
import ClosingCta from '@site/src/components/landing/ClosingCta';
import SectionProgress from '@site/src/components/landing/SectionProgress';
import SiteFooter from '@site/src/components/landing/SiteFooter';
import styles from './index.module.css';

export default function Home(): ReactNode {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (reduced || !fine) return;

    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;

    const apply = () => {
      raf = 0;
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      page.style.setProperty('--cx', `${x.toFixed(1)}px`);
      page.style.setProperty('--cy', `${y.toFixed(1)}px`);
      if (Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5) {
        raf = window.requestAnimationFrame(apply);
      }
    };

    const onMove = (event: PointerEvent) => {
      tx = event.clientX;
      ty = event.clientY;
      page.style.setProperty('--cursor-on', '1');
      if (!raf) raf = window.requestAnimationFrame(apply);
    };
    const onLeave = () => {
      page.style.setProperty('--cursor-on', '0');
    };

    window.addEventListener('pointermove', onMove, {passive: true});
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <Layout
      noFooter
      wrapperClassName="lumen-landing-layout"
      title="Docusaurus 3.10.2 · 把文档写成杰作"
      description="Docusaurus 3.10.2 简体中文文档：把 Markdown 的从容、React 的自由与静态站点的速度，编进同一个节奏。">
      <main ref={pageRef} className={styles.page}>
        <SectionProgress />
        <div className={styles.cursorGlow} aria-hidden="true" />
        <Hero />
        <Manifesto />
        <div id="capabilities" className={styles.band}>
          <Features />
        </div>
        <Compiler />
        <div id="chapters">
          <Chapters />
        </div>
        <ClosingCta />
      </main>
      <SiteFooter />
    </Layout>
  );
}