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
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (reduced || !fine) return;

    let raf = 0;
    let lastTime = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let active = false;

    const apply = (now: number) => {
      raf = 0;
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;
      const factor = 1 - Math.exp(-dt * 11);
      x += (tx - x) * factor;
      y += (ty - y) * factor;
      glow.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      if (Math.abs(tx - x) >= 0.35 || Math.abs(ty - y) >= 0.35) {
        raf = window.requestAnimationFrame(apply);
      } else {
        lastTime = 0;
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      tx = event.clientX;
      ty = event.clientY;
      if (!active) {
        active = true;
        x = tx;
        y = ty;
        glow.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        glow.style.opacity = '1';
      }
      if (!raf) {
        lastTime = 0;
        raf = window.requestAnimationFrame(apply);
      }
    };

    const onLeave = () => {
      active = false;
      glow.style.opacity = '0';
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
      <main className={styles.page}>
        <SectionProgress />
        <div ref={glowRef} className={styles.cursorGlow} aria-hidden="true" />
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