import { html } from '../utils/dom';
import { SERVICES } from '../data/services';
import { renderIcon } from '../utils/icons';

export function Services(): string {
  return html`
    <section class="section" id="services" aria-labelledby="services-heading">
      <div class="container">
        <span class="eyebrow" data-reveal>Solusi Pertumbuhan</span>
        <h2 id="services-heading" class="section-title" data-reveal style="margin-top: 1.5rem;">
          Layanan Utama <span class="serif">Skala Bisnis</span><br />Website Premium &amp; Ads
        </h2>

        <div class="services-grid">
          ${SERVICES.map(
            (s) => html`
              <article class="service-card" data-tilt data-cursor="link">
                <div class="service-num">
                  <span>${s.num}</span>
                  <span>→</span>
                </div>
                <div class="service-icon" aria-hidden="true">
                  ${renderIcon(s.icon)}
                </div>
                <h3 class="title">${s.title}</h3>
                <p class="desc">${s.description}</p>
                <ul class="feat">
                  ${s.features.map((f) => `<li>${f}</li>`).join('')}
                </ul>
              </article>
            `
          ).join('')}
        </div>
      </div>
    </section>
  `;
}
