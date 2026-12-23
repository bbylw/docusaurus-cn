import {useEffect, useState, type RefObject} from 'react';

interface UseInViewOptions {
  initial?: boolean;
  rootMargin?: string;
}

export function useInView(
  ref: RefObject<HTMLElement | null>,
  {initial = false, rootMargin = '120px 0px'}: UseInViewOptions = {},
): boolean {
  const [inView, setInView] = useState(initial);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      {rootMargin, threshold: 0.01},
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
}
