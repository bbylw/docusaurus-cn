import Reveal from './Reveal';
import styles from './Manifesto.module.css';

const lines = [
  '好的文档站点应当长期可读，',
  '也易于演进。',
  'Docusaurus 把写作、结构与界面',
  '拆成各自独立的层次：',
  '内容写在 Markdown 里，组织交给侧边栏，',
  '外观交给可替换的 React 组件。',
];

const principles = [
  {
    index: '01',
    title: '静态优先',
    body: '构建产物为纯 HTML、CSS 与 JavaScript，部署简单，首屏迅速，不依赖运行时服务。',
  },
  {
    index: '02',
    title: '内容优先',
    body: '写作留在 Markdown 与 MDX；站点的结构、侧边栏与导航由配置驱动，无需重复排版。',
  },
  {
    index: '03',
    title: '组件化',
    body: '页面中的每一处 UI 都是可替换的 React 组件，样式以 CSS 模块隔离，改动互不干扰。',
  },
  {
    index: '04',
    title: '可扩展',
    body: '插件、主题与预设组合出搜索、版本化与国际化等能力，按需接入。',
  },
];

export default function Manifesto() {
  return (
    <section className={styles.section}>
      <div className={styles.statement}>
        {lines.map((line, index) => (
          <Reveal key={index} delay={index * 100}>
            <p className={styles.line}>{line}</p>
          </Reveal>
        ))}
      </div>

      <ol className={styles.list}>
        {principles.map((item, index) => (
          <Reveal key={item.index} delay={index * 80}>
            <li className={styles.item}>
              <span className={styles.index}>{item.index}</span>
              <div className={styles.itemBody}>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={styles.itemText}>{item.body}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
