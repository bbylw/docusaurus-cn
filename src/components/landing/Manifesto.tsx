import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import styles from './Manifesto.module.css';

const statement = [
  '好的文档站点应当长期可读，',
  '也易于演进。',
  'Docusaurus 把写作、结构与界面',
  '拆成各自独立的层次：',
  '内容写在 Markdown 里，',
  '组织交给侧边栏，',
  '外观交给可替换的 React 组件。',
];

const principles = [
  {
    index: '01',
    tag: 'STATIC-FIRST',
    title: '静态优先',
    body: '构建产物为纯 HTML、CSS 与 JavaScript，部署简单，首屏迅速，不依赖运行时服务。',
  },
  {
    index: '02',
    tag: 'CONTENT-FIRST',
    title: '内容优先',
    body: '写作留在 Markdown 与 MDX；站点的结构、侧边栏与导航由配置驱动，无需重复排版。',
  },
  {
    index: '03',
    tag: 'COMPONENT',
    title: '组件化',
    body: '页面中的每一处 UI 都是可替换的 React 组件，样式以 CSS 模块隔离，改动互不干扰。',
  },
  {
    index: '04',
    tag: 'EXTENSIBLE',
    title: '可扩展',
    body: '插件、主题与预设组合出搜索、版本化与国际化等能力，按需接入。',
  },
];

export default function Manifesto() {
  return (
    <section id="system" className={styles.section}>
      <SectionHeading
        kicker="Manifesto"
        title="文档即一套可运行的系统"
        description="写作、结构与界面分层组织，站点随项目长期演进。"
      />

      <div className={styles.statement}>
        {statement.map((line, index) => (
          <Reveal key={index} delay={index * 80}>
            <p className={styles.line}>{line}</p>
          </Reveal>
        ))}
      </div>

      <ol className={styles.list}>
        {principles.map((item, index) => (
          <Reveal key={item.index} delay={index * 70}>
            <li className={styles.row}>
              <span className={styles.index}>{item.index}</span>
              <div className={styles.rowBody}>
                <h3 className={styles.rowTitle}>{item.title}</h3>
                <p className={styles.rowText}>{item.body}</p>
              </div>
              <span className={styles.rowTag}>{item.tag}</span>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
