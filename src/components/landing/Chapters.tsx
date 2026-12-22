import Link from '@docusaurus/Link';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import styles from './Chapters.module.css';

const chapters = [
  {
    index: '01',
    title: '开始上手',
    latin: 'Introduction',
    body: '安装初始化，创建第一个站点与第一篇文档。',
    to: '/docs/',
  },
  {
    index: '02',
    title: '指南',
    latin: 'Guides',
    body: '侧边栏、页面、样式、版本化与搜索的实操说明。',
    to: '/docs/creating-pages',
  },
  {
    index: '03',
    title: '进阶',
    latin: 'Advanced',
    body: '插件架构、路由、静态生成与客户端渲染等主题。',
    to: '/docs/advanced',
  },
  {
    index: '04',
    title: 'API',
    latin: 'Reference',
    body: '配置项、插件生命周期与主题接口的参考说明。',
    to: '/docs/api/docusaurus-config',
  },
];

export default function Chapters() {
  return (
    <section className={styles.section}>
      <SectionHeading
        kicker="Contents"
        title="章节目录"
        description="按阅读路径分为四部分，从安装起步，逐步进入配置与接口参考。"
      />

      <nav className={styles.list} aria-label="文档章节">
        {chapters.map((chapter, i) => (
          <Reveal key={chapter.index} delay={i * 80}>
            <Link className={styles.row} to={chapter.to}>
              <span className={styles.index}>{chapter.index}</span>
              <span className={styles.titles}>
                <span className={styles.title}>{chapter.title}</span>
                <span className={styles.latin}>{chapter.latin}</span>
              </span>
              <span className={styles.body}>{chapter.body}</span>
              <span className={styles.more}>进入章节</span>
            </Link>
          </Reveal>
        ))}
      </nav>
    </section>
  );
}
