import { useEffect, useRef } from 'react';

/**
 * Recreates the prototype's scroll-reveal behavior: elements marked
 * [data-reveal] fade/rise into place once in view, with a stagger and
 * two fail-safes (immediate reveal if already on-screen, and a timeout
 * backstop in case the IntersectionObserver never fires).
 */
export function useReveal(containerRef, reduceMotion) {
  const ioRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (reduceMotion) return;
    const root = containerRef.current;
    if (!root) return;

    if (!ioRef.current) {
      ioRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              reveal(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
      );
    }
    const io = ioRef.current;

    function reveal(n) {
      if (n.dataset.revealed) return;
      n.dataset.revealed = '1';
      n.classList.add('is-revealed');
      io.unobserve(n);
    }

    const vh = window.innerHeight || 800;
    const nodes = root.querySelectorAll('[data-reveal]');
    nodes.forEach((n, i) => {
      if (n.dataset.revealed) return;
      if (!n.dataset.revealInit) {
        n.dataset.revealInit = '1';
        n.style.transitionDelay = `${(i % 6) * 0.05}s`;
      }
      const rect = n.getBoundingClientRect();
      if (rect.top < vh * 0.95 && rect.bottom > 0) {
        requestAnimationFrame(() => reveal(n));
      } else {
        io.observe(n);
      }
    });

    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      root.querySelectorAll('[data-reveal]').forEach(reveal);
    }, 1400);
  });

  useEffect(
    () => () => {
      if (ioRef.current) ioRef.current.disconnect();
      clearTimeout(timerRef.current);
    },
    []
  );
}
