import { html } from '../utils/dom';

const PHRASES = [
  'Available for work',
  'Designing for clarity',
  'Built fast, runs faster',
  'Bikin website jualan',
  'Indonesia × Remote',
  'Crafted with care',
];

export function Marquee(): string {
  // Duplicate for seamless loop
  const items = [...PHRASES, ...PHRASES]
    .map((p) => `<span>${p}</span>`)
    .join('');

  return html`
    <div class="marquee" aria-hidden="true">
      <div class="marquee-track">${items}</div>
    </div>
  `;
}
