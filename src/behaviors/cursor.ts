import { lerp, $, $$ } from '../utils/dom';

export function initCursor(): void {
  if (matchMedia('(hover: none)').matches) return;

  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  document.body.append(dot, ring);

  const tag = document.createElement('div');
  tag.className = 'float-tag';
  document.body.append(tag);

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let dx = mx;
  let dy = my;
  let rx = mx;
  let ry = my;

  const onMove = (e: MouseEvent) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
  };

  const onLeave = () => {
    ring.classList.add('is-hidden');
    dot.style.opacity = '0';
  };
  const onEnter = () => {
    ring.classList.remove('is-hidden');
    dot.style.opacity = '1';
  };

  document.addEventListener('mousemove', onMove, { passive: true });
  document.addEventListener('mouseleave', onLeave);
  document.addEventListener('mouseenter', onEnter);

  // Smooth follow loop
  const loop = () => {
    rx = lerp(rx, mx, 0.18);
    ry = lerp(ry, my, 0.18);
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;

    dx = lerp(dx, mx, 0.32);
    dy = lerp(dy, my, 0.32);
    tag.style.transform = `translate3d(${dx}px, ${dy}px, 0) translate(-50%, -150%)`;

    requestAnimationFrame(loop);
  };
  loop();

  // Hover targets
  $$('[data-cursor]').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      ring.classList.add('is-hover');
      const label = el.getAttribute('data-tag');
      if (label) {
        tag.textContent = label;
        tag.classList.add('is-visible');
      }
    });
    el.addEventListener('mouseleave', () => {
      ring.classList.remove('is-hover');
      tag.classList.remove('is-visible');
    });
  });

  // Hide system cursor on body
  void $('body');
}
