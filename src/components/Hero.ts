import { html } from '../utils/dom';
import { SITE, buildWhatsAppUrl } from '../config/site';

export function Hero(): string {
  const ctaUrl = buildWhatsAppUrl(
    `Halo ${SITE.author.name}, aku mau diskusi proyek bareng Fed.Web.`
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

        <h1 class="hero-title" data-hero-title>
          <span class="row">
            <span class="line-mask"><span class="word">Bikin</span></span>
            <span class="line-mask"><span class="word serif">website</span></span>
            <span class="line-mask"><span class="word">yang</span></span>
          </span>
          <span class="row">
            <span class="line-mask"><span class="word accent">jualan</span></span>
            <span class="line-mask"><span class="word">—</span></span>
            <span class="line-mask"><span class="word">bukan</span></span>
          </span>
          <span class="row">
            <span class="line-mask"><span class="word">cuma</span></span>
            <span class="line-mask"><span class="word serif">cantik</span></span>
            <span class="line-mask"><span class="word">di</span></span>
            <span class="line-mask"><span class="word">layar.</span></span>
          </span>
        </h1>

        <div class="hero-bottom" data-reveal>
          <div>
            <p class="lead">
              Studio satu orang. Aku <em>Fedricko</em>, dan aku bantu bisnis kecil sampai
              brand serius punya kehadiran online yang ringan, indah, dan
              <em>benar-benar</em> mengundang pelanggan.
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
              <div class="lab">Website tayang</div>
            </div>
            <div class="stat">
              <div class="num" data-counter="2" data-suffix=" thn">0<span class="accent"> thn</span></div>
              <div class="lab">Pengalaman</div>
            </div>
            <div class="stat">
              <div class="num" data-counter="98" data-suffix="%">0<span class="accent">%</span></div>
              <div class="lab">Klien balik lagi</div>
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
