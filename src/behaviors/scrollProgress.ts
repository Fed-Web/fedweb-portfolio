import { gsap } from 'gsap';

export function initScrollProgress(): void {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.append(bar);

  gsap.to(bar, {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
    },
  });
}
