import { $, $$ } from '../utils/dom';

export function initNav(): void {
  const nav = $('.nav');
  if (!nav) return;

  const onScroll = () => {
    if (window.scrollY > 16) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Active section indicator + dot rail
  const links = $$<HTMLAnchorElement>('[data-nav-link]');
  const sections = links
    .map((l) => document.getElementById(l.dataset.navLink ?? ''))
    .filter((s): s is HTMLElement => !!s);

  // Build a side dot rail
  const rail = document.createElement('div');
  rail.className = 'section-index';
  sections.forEach((s) => {
    const d = document.createElement('span');
    d.className = 'dot';
    d.dataset.section = s.id;
    rail.append(d);
  });
  document.body.append(rail);

  const dots = Array.from(rail.children) as HTMLElement[];

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach((l) =>
          l.classList.toggle('is-active', l.dataset.navLink === id)
        );
        dots.forEach((d) =>
          d.classList.toggle('is-active', d.dataset.section === id)
        );
      });
    },
    { threshold: 0.4 }
  );
  sections.forEach((s) => io.observe(s));
}
