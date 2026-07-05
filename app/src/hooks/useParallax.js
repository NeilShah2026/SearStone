import { useEffect } from 'react';

export function useParallax(ref, disabled) {
  useEffect(() => {
    if (disabled) return;
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const y = window.scrollY || 0;
      el.style.transform = `translateY(${y * 0.18}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ref, disabled]);
}
