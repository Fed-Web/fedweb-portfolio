import { gsap } from 'gsap';
import { prefersReducedMotion } from '../utils/dom';

export function playIntro(onDone: () => void): void {
  if (prefersReducedMotion()) {
    onDone();
    return;
  }

  const overlay = document.createElement('div');
  overlay.className = 'intro-overlay';
  overlay.innerHTML = `
    <div class="label">
      <span>Loading</span>
      <span class="num">000</span>
    </div>
    <div class="bar"></div>
  `;
  document.body.append(overlay);

  const numEl = overlay.querySelector('.num') as HTMLElement;
  const bar = overlay.querySelector('.bar') as HTMLElement;

  const counter = { v: 0 };
  const tl = gsap.timeline({
    onComplete: () => {
      overlay.remove();
      onDone();
    },
  });

  tl.to(counter, {
    v: 100,
    duration: 1.6,
    ease: 'power2.inOut',
    onUpdate: () => {
      const v = Math.round(counter.v);
      numEl.textContent = String(v).padStart(3, '0');
    },
  });

  tl.fromTo(
    bar,
    { scaleX: 0 },
    { scaleX: 1, duration: 1.6, ease: 'power2.inOut' },
    '<'
  );

  tl.to(
    overlay,
    {
      yPercent: -100,
      duration: 0.95,
      ease: 'expo.inOut',
    },
    '+=0.05'
  );
}
