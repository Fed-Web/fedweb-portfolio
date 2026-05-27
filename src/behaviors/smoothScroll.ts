import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../utils/dom';

export interface SmoothScroll {
  lenis: Lenis | null;
  scrollTo: (target: string | number) => void;
}

export function initSmoothScroll(): SmoothScroll {
  if (prefersReducedMotion()) {
    return {
      lenis: null,
      scrollTo: (t) => {
        if (typeof t === 'number') window.scrollTo({ top: t });
        else document.querySelector(t)?.scrollIntoView({ behavior: 'auto' });
      },
    };
  }

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.4,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Anchor click — Lenis scrollTo
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const anchor = target.closest('a[href^="#"]') as HTMLAnchorElement | null;
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const dest = document.querySelector(href);
    if (!dest) return;
    e.preventDefault();
    lenis.scrollTo(dest as HTMLElement, { offset: -40, duration: 1.2 });
  });

  return {
    lenis,
    scrollTo: (t) => {
      if (typeof t === 'number') lenis.scrollTo(t);
      else lenis.scrollTo(t as string);
    },
  };
}
