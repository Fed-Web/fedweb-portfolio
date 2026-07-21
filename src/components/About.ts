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
                <span class="avatar" aria-hidden="true">F</span>
                <div>
                  <p class="name">${SITE.author.name}</p>
                  <p class="role mono">${SITE.author.role}</p>
                </div>
              </div>
              <div class="about-card-body">
                <p class="signature serif">"Hasilnya jelas, prosesnya rapi."</p>
              </div>
            </div>

            <div class="about-meta">
              <div class="item">
                <div class="key">Berbasis di</div>
                <div class="val">${SITE.author.location}</div>
              </div>
              <div class="item">
                <div class="key">Umur</div>
                <div class="val">${SITE.author.age} tahun</div>
              </div>
              <div class="item">
                <div class="key">Spesialisasi</div>
                <div class="val">Web Modern</div>
              </div>
              <div class="item">
                <div class="key">Sejak</div>
                <div class="val">2024</div>
              </div>
            </div>
          </div>

          <h2 id="about-heading" class="about-lead" data-split-lines>
            Web developer asal <span class="accent">Medan, Sumatera Utara</span> — aku
            percaya website yang bagus itu sederhana: <em>cepat dibuka</em>,
            enak dibaca, dan jelas mau ngajak ngapain.
            Gaya gelapku ini cuma branding personal —
            desain yang aku bikin selalu mengikuti identitas bisnismu.
          </h2>
        </div>
      </div>
    </section>
  `;
}
