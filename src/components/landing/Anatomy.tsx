import {
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import clsx from 'clsx';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import styles from './Anatomy.module.css';

type LayerId = 'content' | 'structure' | 'appearance';
type RegionId =
  | 'sidebar'
  | 'body'
  | 'code'
  | 'admonition'
  | 'toc'
  | 'paginator';

interface Layer {
  id: LayerId;
  label: string;
  note: string;
  regions: RegionId[];
}

interface SourceBlock {
  region: RegionId;
  lines: string[];
}

const layers: Layer[] = [
  {
    id: 'content',
    label: '内容',
    note: '标题、段落与代码块直接来自 MDX 源码，写作不必离开 Markdown。',
    regions: ['body', 'code', 'admonition'],
  },
  {
    id: 'structure',
    label: '结构',
    note: '侧边栏、目录与翻页器由配置和文档顺序生成，长篇内容各就其位。',
    regions: ['sidebar', 'toc', 'paginator'],
  },
  {
    id: 'appearance',
    label: '外观',
    note: '字体、线条、提示框与代码块样式，都由可替换的组件与 CSS 模块控制。',
    regions: ['body', 'code', 'admonition'],
  },
];

const sourceBlocks: SourceBlock[] = [
  {
    region: 'body',
    lines: ['# 安装与初始化', '', '用 CLI 创建第一个站点，目录结构由预设约定。'],
  },
  {
    region: 'code',
    lines: ['```bash', 'npm init docusaurus@latest', '```'],
  },
  {
    region: 'admonition',
    lines: [':::note 提示', '内容留在 Markdown 与 MDX 中。', ':::'],
  },
  {
    region: 'body',
    lines: ['## 侧边栏', '章节顺序与层级由 sidebars 配置描述。'],
  },
];

const regionLabel: Record<RegionId, string> = {
  sidebar: '侧边栏',
  body: '正文',
  code: '代码块',
  admonition: '提示框',
  toc: '目录',
  paginator: '翻页器',
};

export default function Anatomy(): ReactNode {
  const [layer, setLayer] = useState<LayerId>('content');
  const [hoverRegion, setHoverRegion] = useState<RegionId | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeLayer = layers.find((item) => item.id === layer) ?? layers[0];

  const regionActive = (region: RegionId) =>
    hoverRegion === region ||
    (hoverRegion === null && activeLayer.regions.includes(region));

  const enterRegion = (region: RegionId) => setHoverRegion(region);
  const leaveRegion = () => setHoverRegion(null);

  const onTabKeyDown = (event: KeyboardEvent, index: number) => {
    let next: number | null = null;
    if (event.key === 'ArrowRight') {
      next = (index + 1) % layers.length;
    } else if (event.key === 'ArrowLeft') {
      next = (index - 1 + layers.length) % layers.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = layers.length - 1;
    }
    if (next !== null) {
      event.preventDefault();
      setLayer(layers[next].id);
      tabRefs.current[next]?.focus();
    }
  };

  const regionHandlers = (region: RegionId) => ({
    onMouseEnter: () => enterRegion(region),
    onMouseLeave: leaveRegion,
    onFocus: () => enterRegion(region),
    onBlur: leaveRegion,
  });

  return (
    <section className={styles.section}>
      <SectionHeading
        kicker="Anatomy"
        title="一页文档的诞生"
        description="左侧是 MDX 源码，右侧是成书页面。切换视图层次，或悬停任意部位，观察它们如何对应。"
      />

      <Reveal>
        <div className={styles.stage}>
          <div className={styles.source}>
            <div className={styles.sourceHeader}>
              <span className={styles.sourceFile}>introduction.mdx</span>
              <span className={styles.sourceHint}>悬停查看对应部位</span>
            </div>
            <div className={styles.sourceBody}>
              {sourceBlocks.map((block, blockIndex) => (
                <div
                  key={blockIndex}
                  className={clsx(
                    styles.sourceBlock,
                    regionActive(block.region) && styles.sourceBlockActive,
                  )}
                  tabIndex={0}
                  data-region={block.region}
                  {...regionHandlers(block.region)}>
                  <span className={styles.sourceRegion}>
                    {regionLabel[block.region]}
                  </span>
                  <span className={styles.sourceLines}>
                    {block.lines.map((line, lineIndex) => (
                      <span key={lineIndex} className={styles.sourceLine}>
                        {line || ' '}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.previewWrap}>
            <div
              className={styles.tabs}
              role="tablist"
              aria-label="视图层次">
              {layers.map((item, index) => (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  role="tab"
                  id={`anatomy-tab-${item.id}`}
                  aria-selected={layer === item.id}
                  aria-controls="anatomy-preview"
                  className={clsx(
                    styles.tab,
                    layer === item.id && styles.tabActive,
                  )}
                  onClick={() => setLayer(item.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}>
                  {item.label}
                </button>
              ))}
            </div>

            <div
              className={styles.preview}
              id="anatomy-preview"
              role="tabpanel"
              aria-labelledby={`anatomy-tab-${activeLayer.id}`}>
              <div className={styles.page}>
                <aside
                  className={clsx(
                    styles.region,
                    styles.sidebar,
                    regionActive('sidebar') && styles.regionActive,
                  )}
                  tabIndex={0}
                  {...regionHandlers('sidebar')}>
                  <span className={styles.panelLabel}>侧边栏</span>
                  <i className={styles.sideLine} />
                  <i className={styles.sideLine} />
                  <i className={styles.sideLine} />
                  <i className={styles.sideLine} />
                </aside>

                <div
                  className={clsx(
                    styles.region,
                    styles.body,
                    regionActive('body') && styles.regionActive,
                  )}
                  tabIndex={0}
                  {...regionHandlers('body')}>
                  <span className={styles.bodyTitle} />
                  <span className={styles.bodyLine} />
                  <div
                    className={clsx(
                      styles.region,
                      styles.code,
                      regionActive('code') && styles.regionActive,
                    )}
                    tabIndex={0}
                    {...regionHandlers('code')}>
                    <i className={styles.codeLine} />
                    <i className={styles.codeLine} />
                  </div>
                  <div
                    className={clsx(
                      styles.region,
                      styles.admonition,
                      regionActive('admonition') && styles.regionActive,
                    )}
                    tabIndex={0}
                    {...regionHandlers('admonition')}>
                    <i className={styles.admLine} />
                  </div>
                  <span className={styles.bodyLine} />
                </div>

                <aside
                  className={clsx(
                    styles.region,
                    styles.toc,
                    regionActive('toc') && styles.regionActive,
                  )}
                  tabIndex={0}
                  {...regionHandlers('toc')}>
                  <span className={styles.panelLabel}>目录</span>
                  <i className={styles.tocLine} />
                  <i className={styles.tocLine} />
                  <i className={styles.tocLine} />
                  <i className={styles.tocLine} />
                </aside>
              </div>

              <div
                className={clsx(
                  styles.region,
                  styles.paginator,
                  regionActive('paginator') && styles.regionActive,
                )}
                tabIndex={0}
                {...regionHandlers('paginator')}>
                <span className={styles.pageNav}>上一篇</span>
                <span className={styles.pageNav}>下一篇</span>
              </div>
            </div>

            <p className={styles.note}>{activeLayer.note}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
