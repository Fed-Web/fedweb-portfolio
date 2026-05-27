import { gsap } from 'gsap';
import { $$ } from '../utils/dom';

export function initMagnetic(): void {
  if (matchMedia('(hover: none)').matches) return;

  $$('[data-magnetic]').forEach((el) => {
    const strength = Number(el.getAttribute('data-magnetic-strength')) || 0.35;
    const setX = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
    const setY = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });

    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const mx = (e as MouseEvent).clientX - (r.left + r.width / 2);
      const my = (e as MouseEvent).clientY - (r.top + r.height / 2);
      setX(mx * strength);
      setY(my * strength);
    });

    el.addEventListener('mouseleave', () => {
      setX(0);
      setY(0);
    });
  });
}
