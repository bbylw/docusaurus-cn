import {useEffect, useState} from 'react';
import clsx from 'clsx';
import styles from './SectionRail.module.css';

const sections = [
  {id: 'system', num: '01', label: 'SYSTEM'},
  {id: 'capabilities', num: '02', label: 'CAPABILITIES'},
  {id: 'compiler', num: '03', label: 'COMPILER'},
  {id: 'contents', num: '04', label: 'CONTENTS'},
] as const;

export default function SectionRail() {
  const [active, setActive] = useState<string>('system');
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const update = () => {
      const marker = window.innerHeight * 0.42;
      let current: string = sections[0].id;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= marker) {
          current = section.id;
        }
      }
      setActive(current);
      const closing = document.getElementById('closing');
      setHidden(
        !!closing && closing.getBoundingClientRect().top < window.innerHeight * 0.62,
      );
    };
    update();
    window.addEventListener('scroll', update, {passive: true});
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <nav
      className={clsx(styles.rail, hidden && styles.railHidden)}
      aria-label="页面章节索引">
      <ol className={styles.list}>
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className={clsx(
                styles.link,
                active === section.id && styles.linkActive,
              )}
              aria-current={active === section.id ? 'location' : undefined}>
              <span className={styles.num}>{section.num}</span>
              <span className={styles.label}>{section.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
