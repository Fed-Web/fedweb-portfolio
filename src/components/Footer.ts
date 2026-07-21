import { html } from '../utils/dom';
import { SITE, buildWhatsAppUrl, INSTAGRAM_URL, EMAIL_URL } from '../config/site';

export function Footer(): string {
  const year = new Date().getFullYear();
  const ctaUrl = buildWhatsAppUrl(`Halo ${SITE.author.name}, ayo mulai proyek!`);

  return html`
    <footer class="footer">
      <div class="container">
        <h2 class="footer-cta" data-reveal>
          <a href="${ctaUrl}" target="_blank" rel="noopener" data-cursor="link" data-magnetic>
            <span>Mulai</span>
            <span class="serif">proyek</span>
            <span class="arrow-circle" aria-hidden="true">↗</span>
          </a>
        </h2>

        <div class="footer-grid">
          <div class="footer-col">
            <h4>Studio</h4>
            <p>${SITE.name}</p>
            <p>${SITE.author.role}</p>
            <p>Medan, Sumatera Utara</p>
            <p>Melayani seluruh Indonesia</p>
          </div>
          <div class="footer-col">
            <h4>Navigasi</h4>
            <a href="#about">Cerita</a>
            <a href="#services">Layanan</a>
            <a href="#process">Proses</a>
            <a href="#works">Karya</a>
            <a href="#faq">FAQ</a>
          </div>
          <div class="footer-col">
            <h4>Kontak</h4>
            <a href="${ctaUrl}" target="_blank" rel="noopener">WhatsApp</a>
            <a href="${EMAIL_URL}">Email</a>
            <a href="${INSTAGRAM_URL}" target="_blank" rel="noopener">Instagram</a>
          </div>
          <div class="footer-col">
            <h4>Status</h4>
            <p style="color: #4ade80">Tersedia</p>
            <p>${year} · Q3 slot dibuka</p>
          </div>
        </div>

        <div class="footer-meta">
          <span>© ${year} ${SITE.name}. Jasa Pembuatan Website Medan.</span>
          <span>Last updated ${new Date().toLocaleDateString('id-ID', { month: 'short', year: 'numeric' })}</span>
          <span>Made in Indonesia 🇮🇩</span>
        </div>
      </div>
    </footer>
  `;
}
