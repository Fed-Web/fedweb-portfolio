import { html } from '../utils/dom';
import { SITE } from '../config/site';

export function About(): string {
  return html`
    <section class="section" id="about">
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

          <h2 class="about-lead" data-split-lines>
            Aku percaya website yang bagus itu sederhana: <em>cepat dibuka</em>,
            <span class="accent">enak dibaca</span>, dan jelas mau ngajak ngapain.
            Selebihnya cuma dekorasi yang menghambat.
          </h2>
        </div>
      </div>
    </section>
  `;
}
