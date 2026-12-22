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
      <div className={styles.schChips}>
        <span className={styles.schChip}>INSTALL</span>
        <span className={styles.schChipTint}>INIT</span>
        <span className={styles.schChip}>DOC</span>
      </div>
      <div className={styles.schTerm}>
        <span className={styles.schTermLine}>
          <i className={styles.schPrompt}>$</i>
          <i className={styles.schCmd} />
        </span>
        <span className={styles.schTermLine}>
          <i className={styles.schCmdShort} />
        </span>
        <span className={styles.schTermLine}>
          <i className={styles.schCmdShortest} />
        </span>
      </div>
      <div className={styles.schActions}>
        <span className={styles.schPrimary}>INIT SITE</span>
        <span className={styles.schGhost}>OPEN DOC</span>
      </div>
    </div>
  );
}

function DocSchematic(): ReactNode {
  return (
    <div className={styles.schDoc}>
      <div className={styles.schStrip}>
        <span className={styles.schSearch}>
          <i className={styles.schSearchDot} />
          SEARCH
        </span>
        <span className={styles.schVersion}>VERSION</span>
      </div>
      <div className={styles.schDocGrid}>
        <aside className={styles.schSide}>
          <span className={styles.schTag}>SIDEBAR</span>
          <i />
          <i />
          <i />
        </aside>
        <div className={styles.schBody}>
          <span className={styles.schTagSignal}>CONTENT</span>
          <span className={styles.schTitle} />
          <span className={styles.schLine} />
          <span className={styles.schLine} />
        </div>
        <aside className={styles.schToc}>
          <span className={styles.schTag}>TOC</span>
          <i />
          <i />
          <i />
        </aside>
      </div>
    </div>
  );
}

function StackSchematic(): ReactNode {
  return (
    <div className={styles.schStack}>
      <div className={styles.schLayer}>
        <span className={styles.schTag}>PLUGIN</span>
        <span className={styles.schPlugRow}>
          <i className={styles.schPlug} />
          <i className={styles.schPlug} />
          <i className={styles.schPlug} />
        </span>
      </div>
      <div className={styles.schLayerTint}>
        <span className={styles.schTag}>ROUTE</span>
        <span className={styles.schRouteRow}>
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className={styles.schLayer}>
        <span className={styles.schTag}>RENDER</span>
        <span className={styles.schRenderRow}>
          <i className={styles.schRender}>SSG</i>
          <i className={styles.schRender}>CSR</i>
        </span>
      </div>
    </div>
  );
}

function TableSchematic(): ReactNode {
  return (
    <div className={styles.schTable}>
      <div className={styles.schHead}>
        <span className={styles.schTagSignal}>CONFIG</span>
        <span className={styles.schTagSignal}>TYPE</span>
      </div>
      <div className={styles.schRow}>
        <i className={styles.schKey} />
        <i className={styles.schType}>string</i>
      </div>
      <div className={styles.schRow}>
        <i className={styles.schKey} />
        <i className={styles.schType}>string</i>
      </div>
      <div className={styles.schRow}>
        <i className={styles.schKey} />
        <i className={styles.schType}>array</i>
      </div>
      <div className={styles.schFoot}>
        <span className={styles.schChip}>PLUGIN LIFECYCLE</span>
      </div>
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
            <Link className={styles.chapterCta} to={current.to}>
              阅读本章
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
