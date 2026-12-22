import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './404.module.css';

export default function NotFound(): ReactNode {
  return (
    <Layout
      title="未找到页面"
      description="请求的页面不存在或已被移动。">
      <main className={styles.notFound}>
        <span className={styles.kicker}>Error 404</span>
        <h1 className={styles.title}>这一页没有找到。</h1>
        <p className={styles.body}>
          它可能被移动、更名，或者链接本身并不指向这里。
        </p>
        <div className={styles.actions}>
          <Link className={styles.primary} to="/">
            返回首页
          </Link>
          <Link className={styles.secondary} to="/docs/">
            进入文档
          </Link>

        </div>
      </main>
    </Layout>
  );
}
