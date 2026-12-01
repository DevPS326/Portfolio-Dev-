import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionContext, useMotion } from './motionContext';

// One switch for every animation on the site. It starts off for visitors who ask the OS
// for reduced motion, and the choice is remembered.
const KEY = 'dps:motion';

export function MotionProvider({ children }) {
  const [on, setOn] = useState(() => {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : null;
    if (saved) return saved === 'on';
    return !(typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  });
  useEffect(() => {
    document.documentElement.dataset.motion = on ? 'on' : 'off';
    localStorage.setItem(KEY, on ? 'on' : 'off');
  }, [on]);
  const toggle = useCallback(() => setOn((v) => !v), []);
  return <MotionContext.Provider value={{ on, toggle }}>{children}</MotionContext.Provider>;
}

const GLYPHS = '!<>-_\\/[]{}—=+*^?#01·';

/** Text that briefly decodes from random glyphs when hovered (or on mount with `onMount`). */
export function Scramble({ text, onMount = false, className }) {
  const { on } = useMotion();
  const [shown, setShown] = useState(text);
  const frame = useRef(0);
  const run = useCallback(() => {
    if (!on) return;
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    const duration = Math.min(700, 240 + text.length * 28);
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      setShown(text.split('').map((ch, i) => {
        if (ch === ' ' || p >= (i + 1) / text.length) return ch;
        return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }).join(''));
      if (p < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [on, text]);
  useEffect(() => {
    if (onMount) run();
    return () => cancelAnimationFrame(frame.current);
  }, [onMount, run]);
  return (
    <span className={className} onMouseEnter={run} onFocus={run}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
