import { gsap } from 'gsap';
import SplitType from 'split-type';
import { $$ } from '../utils/dom';

export function initSplitLines(): void {
  $$('[data-split-lines]').forEach((el) => {
    const split = new SplitType(el as HTMLElement, { types: 'lines', tagName: 'span' });
    if (!split.lines) return;
    split.lines.forEach((line) => {
      const wrap = document.createElement('span');
      wrap.className = 'line-mask';
      line.parentNode?.insertBefore(wrap, line);
      wrap.append(line);
    });

    gsap.fromTo(
      split.lines,
      { yPercent: 110 },
      {
        yPercent: 0,
        ease: 'expo.out',
        duration: 1.1,
        stagger: 0.08,
        scrollTrigger: {
          trigger: el,
          start: 'top 78%',
          once: true,
        },
      }
    );
  });
}
