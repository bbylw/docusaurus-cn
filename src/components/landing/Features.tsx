import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import styles from './Features.module.css';

const features = [
  {
    index: '01',
    title: '文档工程',
    body: '版本化文档、嵌套侧边栏、目录、分页与面包屑，支撑长篇内容的章节组织与迭代对照。',
    tags: ['版本化', '侧边栏', '分页'],
  },
  {
    index: '02',
    title: 'Markdown 与 MDX',
    body: '在文档中嵌入 React 组件；代码块、Tabs、数学公式与 Mermaid 图示获得原生支持。',
    tags: ['MDX', '代码块', 'Tabs', 'Mermaid'],
  },
  {
    index: '03',
    title: '主题与插件',
    body: '通过 swizzle 抽出并按需定制组件；预设组合核心功能，插件接入搜索、分析与部署流程。',
    tags: ['Swizzle', 'Preset', 'Plugin'],
  },
  {
    index: '04',
    title: '搜索与国际化',
    body: '本地搜索主题无需外部服务；多语言路由与翻译工作流内建，并支持 RTL 排版。',
    tags: ['本地搜索', 'i18n', 'RTL'],
  },
  {
    index: '05',
    title: '页面与定制',
    body: '独立的 React 页面与路由，样式以 CSS 模块隔离；主题组件可抽出改造，布局按需拼装。',
    tags: ['Pages', '路由', 'CSS 模块'],
  },
  {
    index: '06',
    title: '构建与交付',
    body: '静态输出与资源打包优化，可接入 PWA；面向主流静态托管与 CDN 部署。',
    tags: ['静态输出', 'PWA', 'CDN'],
  },
];

export default function Features() {
  return (
    <section className={styles.section}>
      <SectionHeading
        kicker="Capabilities"
        title="核心能力"
        description="从写作到交付，Docusaurus 把文档站点的常见环节收敛为清晰的配置与组件。"
      />

      <div className={styles.grid}>
        {features.map((feature, i) => (
          <Reveal key={feature.index} delay={(i % 3) * 90}>
            <article className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.index}>{feature.index}</span>
                <ul className={styles.tags}>
                  {feature.tags.map((tag) => (
                    <li key={tag} className={styles.tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
              <h3 className={styles.title}>{feature.title}</h3>
              <p className={styles.body}>{feature.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
