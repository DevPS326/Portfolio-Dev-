import { createContext, useContext, useEffect } from 'react';

export const MotionContext = createContext({ on: true, toggle: () => {} });
export const useMotion = () => useContext(MotionContext);

/** Fades sections in as they scroll into view (only while motion is on). */
export function useReveal() {
  const { on } = useMotion();
  useEffect(() => {
    const items = [...document.querySelectorAll('[data-reveal]')];
    if (!on || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [on]);
}
