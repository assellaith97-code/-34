import { useState, useEffect, useRef, useCallback } from 'react';

// Scroll Reveal via IntersectionObserver
export function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

// Debounce for search input
export function useDebounce<T>(value: T, delay = 250): T {
  const [d, setD] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setD(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return d;
}

// Page transition animation
export function usePageTransition() {
  const [t, setT] = useState(false);
  const transition = useCallback((fn: () => void) => {
    setT(true);
    setTimeout(() => { fn(); setTimeout(() => setT(false), 50); }, 300);
  }, []);
  return { transitioning: t, transition };
}