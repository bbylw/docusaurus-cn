import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import clsx from 'clsx';
import styles from './Reveal.module.css';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function Reveal({children, className, delay = 0}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      {threshold: 0.06, rootMargin: '0px 0px -4% 0px'},
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style: CSSProperties = {transitionDelay: `${delay}ms`};

  return (
    <div
      ref={ref}
      className={clsx(styles.reveal, visible && styles.isVisible, className)}
      style={style}>
      {children}
    </div>
  );
}
