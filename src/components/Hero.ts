import { html } from '../utils/dom';
import { SITE, buildWhatsAppUrl } from '../config/site';

export function Hero(): string {
  const ctaUrl = buildWhatsAppUrl(
    `Halo ${SITE.author.name}, aku mau diskusi proyek bareng FedWeb.`
  );

  return html`
    <section class="hero" id="top">
      <div class="bg-orb bg-orb--1" data-parallax="0.2"></div>
      <div class="bg-orb bg-orb--2" data-parallax="-0.15"></div>

      <div class="container hero-grid">
        <div class="hero-meta">
          <span class="status">
            <span class="blip" aria-hidden="true"></span>
            Tersedia untuk proyek Q3 2026
          </span>
          <span class="mono">${SITE.author.location}</span>
        </div>

        <!-- H1 tunggal — keyword utama untuk SEO -->
        <h1 class="hero-title" data-hero-title>
          <span class="row">
            <span class="line-mask"><span class="word">Ubah</span></span>
            <span class="line-mask"><span class="word serif">Trafik</span></span>
          </span>
          <span class="row">
            <span class="line-mask"><span class="word accent">Jadi</span></span>
            <span class="line-mask"><span class="word">Omzet</span></span>
          </span>
          <span class="row">
            <span class="line-mask"><span class="word">Lewat</span></span>
            <span class="line-mask"><span class="word serif">Web &amp; Ads</span></span>
          </span>
        </h1>

        <div class="hero-bottom" data-reveal>
          <div>
            <p class="lead">
              Kami bantu business owner mendatangkan leads berkualitas dan menaikkan omzet lewat integrasi <strong>Website Premium</strong> yang cepat &amp; <strong>Kampanye Iklan Digital</strong> yang presisi. Bukan sekadar bikin web bagus, tapi mencetak konversi.
            </p>
            <div class="hero-actions" style="margin-top: 1.5rem;">
              <a href="${ctaUrl}" class="btn btn--primary" target="_blank" rel="noopener" data-magnetic data-cursor="link">
                <span>Mulai obrolan</span>
                <span class="arrow" aria-hidden="true">↗</span>
              </a>
              <a href="#works" class="btn btn--ghost" data-magnetic data-cursor="link">
                <span>Lihat karya</span>
              </a>
            </div>
          </div>

          <div class="hero-stats" data-reveal-stagger>
            <div class="stat">
              <div class="num" data-counter="40" data-suffix="+">0<span class="accent">+</span></div>
              <div class="lab">Bisnis bertumbuh</div>
            </div>
            <div class="stat">
              <div class="num" data-counter="3" data-suffix="x">0<span class="accent">x</span></div>
              <div class="lab">Rata-rata ROI Ads</div>
            </div>
            <div class="stat">
              <div class="num" data-counter="98" data-suffix="%">0<span class="accent">%</span></div>
              <div class="lab">Tingkat kepuasan</div>
            </div>
          </div>
        </div>
      </div>

      <div class="hero-scroll" aria-hidden="true">
        <span>Scroll</span>
        <span class="line"></span>
      </div>
    </section>
  `;
}
