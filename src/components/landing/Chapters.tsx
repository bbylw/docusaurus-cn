import {useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import clsx from 'clsx';
import styles from './Chapters.module.css';

type Schematic = 'hero' | 'doc' | 'stack' | 'table';

interface Chapter {
  index: string;
  title: string;
  latin: string;
  body: string;
  to: string;
  schematic: Schematic;
}

const chapters: Chapter[] = [
  {
    index: '01',
    title: '开始上手',
    latin: 'Introduction',
    body: '安装初始化，创建第一个站点与第一篇文档。',
    to: '/docs',
    schematic: 'hero',
  },
  {
    index: '02',
    title: '指南',
    latin: 'Guides',
    body: '侧边栏、页面、样式、版本化与搜索的实操说明。',
    to: '/docs/creating-pages',
    schematic: 'doc',
  },
  {
    index: '03',
    title: '进阶',
    latin: 'Advanced',
    body: '插件架构、路由、静态生成与客户端渲染等主题。',
    to: '/docs/advanced',
    schematic: 'stack',
  },
  {
    index: '04',
    title: 'API',
    latin: 'Reference',
    body: '配置项、插件生命周期与主题接口的参考说明。',
    to: '/docs/api/docusaurus-config',
    schematic: 'table',
  },
];

function HeroSchematic(): ReactNode {
  return (
    <div className={styles.schHero}>
      <span className={styles.schTitle} />
      <span className={styles.schLine} />
      <span className={styles.schLineShort} />
      <span className={styles.schButtons}>
        <i className={styles.schBtn} />
        <i className={styles.schBtnOutline} />
      </span>
    </div>
  );
}

function DocSchematic(): ReactNode {
  return (
    <div className={styles.schDoc}>
      <aside className={styles.schSide}>
        <i />
        <i />
        <i />
      </aside>
      <div className={styles.schBody}>
        <span className={styles.schTitle} />
        <span className={styles.schLine} />
        <span className={styles.schLine} />
      </div>
      <aside className={styles.schToc}>
        <i />
        <i />
        <i />
      </aside>
    </div>
  );
}

function StackSchematic(): ReactNode {
  return (
    <div className={styles.schStack}>
      {[0, 1, 2].map((layer) => (
        <div className={styles.schLayer} key={layer}>
          <i className={styles.schLayerLabel} />
          <i className={styles.schLine} />
        </div>
      ))}
    </div>
  );
}

function TableSchematic(): ReactNode {
  return (
    <div className={styles.schTable}>
      <div className={styles.schHead}>
        <i />
        <i />
      </div>
      {[0, 1, 2, 3].map((row) => (
        <div className={styles.schRow} key={row}>
          <i />
          <i />
        </div>
      ))}
    </div>
  );
}

const schematics: Record<Schematic, () => ReactNode> = {
  hero: HeroSchematic,
  doc: DocSchematic,
  stack: StackSchematic,
  table: TableSchematic,
};

export default function Chapters() {
  const [active, setActive] = useState(0);
  const current = chapters[active];
  const SchematicNode = schematics[current.schematic];

  return (
    <section className={styles.section}>
      <SectionHeading
        kicker="Contents"
        title="章节目录"
        description="按阅读路径分为四部分，从安装起步，逐步进入配置与接口参考。"
      />

      <div className={styles.stage}>
        <nav className={styles.list} aria-label="文档章节">
          {chapters.map((chapter, index) => (
            <Reveal key={chapter.index} delay={index * 80}>
              <div
                className={styles.rowWrap}
                onMouseEnter={() => setActive(index)}
                onPointerEnter={() => setActive(index)}>
                <Link
                  className={clsx(styles.row, active === index && styles.rowActive)}
                  to={chapter.to}
                  onFocus={() => setActive(index)}>
                  <span className={styles.index}>{chapter.index}</span>
                  <span className={styles.titles}>
                    <span className={styles.title}>{chapter.title}</span>
                    <span className={styles.latin}>{chapter.latin}</span>
                  </span>
                  <span className={styles.body}>{chapter.body}</span>
                  <span className={styles.track} aria-hidden="true">
                    <span className={styles.fill} />
                  </span>
                </Link>
              </div>
            </Reveal>
          ))}
        </nav>

        <aside className={styles.preview} aria-live="polite">
          <div className={styles.viewport}>
            <div className={styles.viewportBar}>
              <span className={styles.viewportDot} aria-hidden="true" />
              <span className={styles.viewportMeta}>
                Viewport / Route / {current.index}
              </span>
              <span className={styles.viewportUrl}>{current.to}</span>
            </div>
            <div className={styles.schematic} key={current.schematic}>
              <SchematicNode />
            </div>
          </div>
          <div className={styles.previewMeta}>
            <span className={styles.previewIndex}>
              Chapter {current.index} — {current.latin}
            </span>
            <h3 className={styles.previewTitle}>{current.title}</h3>
            <p className={styles.previewNote}>{current.body}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
