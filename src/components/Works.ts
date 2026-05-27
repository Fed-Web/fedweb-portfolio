import { html } from '../utils/dom';
import { PROJECTS } from '../data/projects';

export function Works(): string {
  return html`
    <section class="section" id="works">
      <div class="container">
        <div class="works-head">
          <div>
            <span class="eyebrow" data-reveal>Karya Pilihan</span>
            <h2 class="section-title" data-reveal style="margin-top: 1rem;">
              Yang udah <span class="serif">tayang</span>.
            </h2>
          </div>
          <p class="mono" data-reveal>${PROJECTS.length} proyek terkurasi</p>
        </div>

        <div class="works-grid">
          ${PROJECTS.map(
            (p, i) => html`
              <a
                class="work-card"
                href="${p.href}"
                data-reveal
                data-cursor="view"
                data-tag="${p.status === 'live' ? 'View Live' : 'Coming Soon'}"
                style="--hue: ${p.hue};"
              >
                <div class="work-thumb">
                  <span class="mesh" aria-hidden="true"></span>
                  <span class="grid" aria-hidden="true"></span>
                  <span class="index" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
                  <span class="shape">${p.symbol}</span>
                  <span class="status ${p.status}">
                    <span class="dot" aria-hidden="true"></span>
                    ${p.status === 'live' ? 'Live' : 'Coming soon'}
                  </span>
                </div>
                <div class="work-meta">
                  <div class="top">
                    <span>${p.category}</span>
                    <span>${p.year}</span>
                  </div>
                  <h3 class="title">
                    <span>${p.title}</span>
                    <span class="arrow" aria-hidden="true">↗</span>
                  </h3>
                  <p class="desc">${p.description}</p>
                  <div class="tags">
                    ${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}
                  </div>
                </div>
              </a>
            `
          ).join('')}
        </div>
      </div>
    </section>
  `;
}
