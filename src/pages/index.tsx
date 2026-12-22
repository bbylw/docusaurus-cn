import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Hero from '@site/src/components/landing/Hero';
import Manifesto from '@site/src/components/landing/Manifesto';
import Features from '@site/src/components/landing/Features';
import Chapters from '@site/src/components/landing/Chapters';
import CodeSample from '@site/src/components/landing/CodeSample';
import ClosingCta from '@site/src/components/landing/ClosingCta';
import styles from './index.module.css';

export default function Home(): ReactNode {
  return (
    <Layout
      title="Docusaurus 3.10.2"
      description="基于 React 的现代静态文档站点生成器：Markdown 与 MDX 工程化，支持版本化、本地搜索、国际化与插件生态。">
      <main className={styles.page}>
        <Hero />
        <Manifesto />
        <div className={styles.band}>
          <Features />
        </div>
        <Chapters />
        <CodeSample />
        <ClosingCta />
      </main>
    </Layout>
  );
}
