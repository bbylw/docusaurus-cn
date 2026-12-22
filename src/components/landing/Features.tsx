import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import clsx from 'clsx';
import styles from './Features.module.css';

type TileSize = 'lg' | 'md' | 'sm' | 'wide';

interface Feature {
  index: string;
  title: string;
  latin: string;
  body: string;
  tags: string[];
  size: TileSize;
  signal?: boolean;
}

const features: Feature[] = [
  {
    index: '01',
    title: '文档工程',
    latin: 'Docs Engineering',
    body: '版本化文档、嵌套侧边栏、目录、分页与面包屑，支撑长篇内容的章节组织与迭代对照，让多版本并行维护成为常规。',
    tags: ['版本化', '侧边栏', '分页', '目录'],
    size: 'lg',
    signal: true,
  },
  {
    index: '02',
    title: 'Markdown 与 MDX',
    latin: 'Markdown / MDX',
    body: '在文档中嵌入 React 组件；代码块、Tabs、数学公式与 Mermaid 图示获得原生支持。',
    tags: ['MDX', 'Tabs', 'Mermaid'],
    size: 'md',
  },
  {
    index: '03',
    title: '主题与插件',
    latin: 'Theme / Plugin',
    body: '抽出并按需定制组件；预设组合核心功能，插件接入搜索、分析与部署流程。',
    tags: ['Swizzle', 'Preset', 'Plugin'],
    size: 'md',
  },
  {
    index: '04',
    title: '搜索与国际化',
    latin: 'Search / i18n',
    body: '本地搜索无需外部服务；多语言路由与翻译工作流内建，并支持 RTL 排版。',
    tags: ['本地搜索', 'i18n', 'RTL'],
    size: 'sm',
  },
  {
    index: '05',
    title: '页面与定制',
    latin: 'Pages / Custom',
    body: '独立 React 页面与路由，样式以 CSS 模块隔离，布局按需拼装。',
    tags: ['Pages', '路由', 'CSS 模块'],
    size: 'sm',
  },
  {
    index: '06',
    title: '构建与交付',
    latin: 'Build / Ship',
    body: '静态输出与资源打包优化，可接入 PWA，面向主流静态托管与 CDN 部署。',
    tags: ['静态输出', 'PWA', 'CDN'],
    size: 'wide',
  },
];

const sizeClass: Record<TileSize, string> = {
  lg: styles.tileLg,
  md: styles.tileMd,
  sm: styles.tileSm,
  wide: styles.tileWide,
};

const cellClass: Record<TileSize, string> = {
  lg: styles.cellLg,
  md: styles.cellMd,
  sm: styles.cellSm,
  wide: styles.cellWide,
};

export default function Features() {
  return (
    <section className={styles.section}>
      <SectionHeading
        kicker="Capabilities"
        title="核心能力"
        description="从写作到交付，Docusaurus 把文档站点的常见环节收敛为清晰的配置与组件。"
      />

      <div className={styles.grid}>
        {features.map((feature, index) => (
          <Reveal
            key={feature.index}
            className={clsx(styles.cell, cellClass[feature.size])}
            delay={(index % 3) * 90}>
            <article
              className={clsx(
                styles.tile,
                sizeClass[feature.size],
                feature.signal && styles.tileSignal,
              )}>
              <div className={styles.top}>
                <span className={styles.monoLabel}>
                  Module / {feature.index}
                </span>
                <span className={styles.index}>{feature.index}</span>
              </div>
              <div className={styles.main}>
                <h3 className={styles.title}>{feature.title}</h3>
                <span className={styles.latin}>{feature.latin}</span>
                <p className={styles.body}>{feature.body}</p>
              </div>
              <ul className={styles.tags}>
                {feature.tags.map((tag) => (
                  <li key={tag} className={styles.tag}>
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
