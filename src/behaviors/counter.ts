import { $$ } from '../utils/dom';

export function initCounters(): void {
  const els = $$('[data-counter]');
  if (!els.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const target = Number(el.getAttribute('data-counter')) || 0;
        const suffix = el.getAttribute('data-suffix') ?? '';
        const dur = 1600;
        const start = performance.now();

        const ease = (t: number) => 1 - Math.pow(1 - t, 3);

        const tick = (now: number) => {
          const elapsed = now - start;
          const t = Math.min(elapsed / dur, 1);
          const value = Math.round(target * ease(t));
          el.innerHTML = `${value}<span class="accent">${suffix}</span>`;
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  els.forEach((el) => io.observe(el));
}
