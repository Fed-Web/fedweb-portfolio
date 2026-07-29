import { html } from '../utils/dom';
import { SITE } from '../config/site';

export function About(): string {
  return html`
    <section class="section" id="about" aria-labelledby="about-heading">
      <div class="container">
        <span class="eyebrow" data-reveal>Cerita Singkat</span>

        <div class="about-grid" style="margin-top: 2.5rem;">
          <div data-reveal>
            <div class="about-card">
              <div class="about-card-head">
                <img class="avatar" src="/logo.svg" alt="${SITE.author.name}" style="background: rgba(163, 230, 53, 0.05); padding: 8px; border-radius: 50%;" />
                <div>
                  <p class="name">${SITE.author.name}</p>
                  <p class="role mono">${SITE.author.role}</p>
                </div>
              </div>
              <div class="about-card-body">
                <p class="signature serif">"Website tanpa ads itu sepi, ads tanpa website bagus itu boncos. Kami gabungkan keduanya untuk bisnismu."</p>
              </div>
            </div>

            <div class="about-meta">
              <div class="item">
                <div class="key">Berbasis di</div>
                <div class="val">${SITE.author.location}</div>
              </div>
              <div class="item">
                <div class="key">Spesialisasi</div>
                <div class="val">Web &amp; Ads Funnel</div>
              </div>
              <div class="item">
                <div class="key">Sejak</div>
                <div class="val">2024</div>
              </div>
            </div>
          </div>

          <h2 id="about-heading" class="about-lead" data-split-lines>
            Growth partner asal <span class="accent">Medan, Sumatera Utara</span> — kami percaya website yang bagus itu sia-sia kalau tidak didatangi pengunjung. Karena itu, kami tidak cuma men-coding website super cepat, tapi juga membantu business owner merancang strategi funnel landing page &amp; campaign iklan digital yang mendatangkan profit.
          </h2>
        </div>
      </div>
    </section>
  `;
}
