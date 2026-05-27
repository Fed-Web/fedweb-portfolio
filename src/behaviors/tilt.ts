import { gsap } from 'gsap';
import { $$ } from '../utils/dom';

/**
 * Subtle pointer-following spotlight (CSS variables) for service cards.
 * Lightweight, no rotation, just an interactive radial gradient.
 */
export function initTilt(): void {
  if (matchMedia('(hover: none)').matches) return;

  $$('[data-tilt]').forEach((el) => {
    const rx = gsap.quickTo(el, '--mx', { duration: 0.3, ease: 'power2.out' });
    const ry = gsap.quickTo(el, '--my', { duration: 0.3, ease: 'power2.out' });

    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = ((e as MouseEvent).clientX - rect.left) / rect.width;
      const y = ((e as MouseEvent).clientY - rect.top) / rect.height;
      // GSAP plays with CSS vars when treated as units; assign directly.
      (el as HTMLElement).style.setProperty('--mx', `${x * 100}%`);
      (el as HTMLElement).style.setProperty('--my', `${y * 100}%`);
      void rx;
      void ry;
    });
  });
}
