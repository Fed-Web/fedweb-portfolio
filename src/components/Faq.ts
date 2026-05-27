import { html } from '../utils/dom';
import { FAQ } from '../data/faq';

export function Faq(): string {
  return html`
    <section class="section" id="faq">
      <div class="container">
        <div class="works-head">
          <div>
            <span class="eyebrow" data-reveal>Pertanyaan Sering</span>
            <h2 class="section-title" data-reveal style="margin-top: 1rem;">
              Sebelum kamu <span class="serif">tanya</span>.
            </h2>
          </div>
        </div>

        <div class="faq-list">
          ${FAQ.map(
            (f, i) => html`
              <div class="faq-item" data-reveal>
                <button class="faq-q" aria-expanded="false" data-faq-toggle data-cursor="link">
                  <span><span class="mono" style="margin-right: 0.8rem;">0${i + 1}</span> ${f.q}</span>
                  <span class="icon" aria-hidden="true">+</span>
                </button>
                <div class="faq-a">
                  <div>
                    <p>${f.a}</p>
                  </div>
                </div>
              </div>
            `
          ).join('')}
        </div>
      </div>
    </section>
  `;
}
