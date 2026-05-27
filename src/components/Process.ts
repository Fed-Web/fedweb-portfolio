import { html } from '../utils/dom';
import { PROCESS } from '../data/process';

export function Process(): string {
  return html`
    <section class="section process" id="process">
      <div class="container">
        <div class="works-head">
          <div>
            <span class="eyebrow" data-reveal>Cara Kerja</span>
            <h2 class="section-title" data-reveal style="margin-top: 1rem;">
              Lima langkah,<br />tanpa drama.
            </h2>
          </div>
          <p class="mono" data-reveal>05 // Tahap kerja</p>
        </div>

        <div class="process-list">
          ${PROCESS.map(
            (p) => html`
              <div class="process-item" data-reveal data-cursor="link">
                <span class="num">${p.num}</span>
                <h3 class="title">${p.title}</h3>
                <p class="desc">${p.description}</p>
              </div>
            `
          ).join('')}
        </div>
      </div>
    </section>
  `;
}
