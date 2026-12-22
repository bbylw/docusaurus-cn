import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import SilkBackdrop from '@site/src/components/visual/SilkBackdrop';
import styles from '@site/src/pages/404.module.css';

export default function NotFoundPage(): ReactNode {
  return (
    <Layout noFooter title="未找到页面" description="请求的页面不存在或已被移动。">
      <main className={styles.notFound}>
        <SilkBackdrop variant="cta" seed={4.1} />
        <div className={styles.veil} aria-hidden="true" />
        <div className={styles.grain} aria-hidden="true" />

        <div className={styles.card}>
          <span className={styles.eyebrow}>
            <span className={styles.dot} aria-hidden="true" />
            Lost in the light
          </span>

          <p className={styles.numeral} aria-hidden="true">
            404
          </p>

          <h1 className={styles.title}>这一页，隐入夜色。</h1>
          <p className={styles.italic} aria-hidden="true">
            A page not found.
          </p>
          <p className={styles.body}>
            它可能被移动、更名，或者链接本身并不指向这里。别担心，光会带你回到想去的地方。
          </p>

          <div className={styles.actions}>
            <Link className={styles.primary} to="/">
              <span className={styles.sheen} aria-hidden="true" />
              <span>返回首页</span>
            </Link>
            <Link className={styles.secondary} to="/docs">
              进入文档
            </Link>
          </div>

          <div className={styles.quick}>
            <Link to="/docs">开始上手</Link>
            <span aria-hidden="true" />
            <Link to="/docs/creating-pages">指南</Link>
            <span aria-hidden="true" />
            <Link to="/docs/advanced">进阶</Link>
            <span aria-hidden="true" />
            <Link to="/docs/api/docusaurus-config">API</Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}