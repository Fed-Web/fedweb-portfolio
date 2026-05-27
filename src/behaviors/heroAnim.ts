import { gsap } from 'gsap';
import { $, $$ } from '../utils/dom';

export function initHeroAnim(): void {
  const title = $('[data-hero-title]');
  if (!title) return;

  const words = title.querySelectorAll<HTMLElement>('.word');
  gsap.set(words, { yPercent: 110 });

  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.to(words, {
    yPercent: 0,
    duration: 1.1,
    stagger: 0.06,
  });

  // Parallax orbs
  $$('[data-parallax]').forEach((el) => {
    const speed = Number(el.getAttribute('data-parallax')) || 0.2;
    gsap.to(el, {
      yPercent: speed * 60,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  });

  // Fade hero on scroll out
  const hero = $('.hero');
  if (hero) {
    gsap.to(hero, {
      opacity: 0.2,
      scale: 0.96,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'bottom bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  }
}
