import { html } from '../utils/dom';
import { TESTIMONIALS } from '../data/testimonials';

export function Testimonials(): string {
  return html`
    <section class="section testimonials" id="testimonials">
      <div class="container">
        <div class="works-head">
          <div>
            <span class="eyebrow" data-reveal>Yang Mereka Bilang</span>
            <h2 class="section-title" data-reveal style="margin-top: 1rem;">
              Cerita dari <span class="serif">klien</span>.
            </h2>
          </div>
          <p class="mono" data-reveal>
            ${TESTIMONIALS.length.toString().padStart(2, '0')} // testimonial
          </p>
        </div>

        <div class="testimonial-grid">
          ${TESTIMONIALS.map((t, i) => {
            const stars = '★'.repeat(t.rating) + '☆'.repeat(5 - t.rating);
            const num = String(i + 1).padStart(2, '0');
            return html`
              <figure class="t-card" data-reveal data-cursor="link">
                <div class="t-head">
                  <span class="mono">${num}</span>
                  <span class="t-stars" aria-label="${t.rating} dari 5">${stars}</span>
                </div>
                <blockquote class="t-quote">
                  <span class="t-mark" aria-hidden="true">"</span>
                  ${t.quote}
                </blockquote>
                <figcaption class="t-foot">
                  <span class="t-avatar" aria-hidden="true">${t.initial}</span>
                  <span class="t-meta">
                    <span class="t-name">${t.author}</span>
                    <span class="t-role">${t.role}</span>
                  </span>
                </figcaption>
              </figure>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}
