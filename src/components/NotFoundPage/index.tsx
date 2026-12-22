import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from '@site/src/pages/404.module.css';

export default function NotFoundPage(): ReactNode {
  return (
    <Layout title="未找到页面" description="请求的页面不存在或已被移动。">
      <main className={styles.notFound}>
        <div className={styles.errorBar} role="status">
          <span className={styles.errorDot} aria-hidden="true" />
          <span className={styles.errorCode}>ROUTE_NOT_FOUND</span>
          <span className={styles.errorCode}>404</span>
        </div>
        <p className={styles.numeral} aria-hidden="true">
          404
        </p>
        <h1 className={styles.title}>这一页没有找到。</h1>
        <p className={styles.titleLatin}>Page not found.</p>
        <p className={styles.body}>
          它可能被移动、更名，或者链接本身并不指向这里。
        </p>
        <div className={styles.actions}>
          <Link className={styles.primary} to="/">
            返回首页
          </Link>
          <Link className={styles.secondary} to="/docs">
            进入文档
          </Link>
        </div>
      </main>
    </Layout>
  );
}
