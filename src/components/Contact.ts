import { html } from '../utils/dom';
import { SITE, buildWhatsAppUrl, INSTAGRAM_URL, EMAIL_URL } from '../config/site';

export function Contact(): string {
  const ctaUrl = buildWhatsAppUrl(
    `Halo ${SITE.author.name}, ayo ngobrol soal proyek baru.`
  );

  return html`
    <section class="contact-band" id="contact" aria-labelledby="contact-heading">
      <div class="container">
        <span class="eyebrow" data-reveal>Saatnya Mulai</span>
        <h2 id="contact-heading" class="section-title" data-reveal style="margin-top: 1.5rem;">
          Punya ide?<br />
          <span class="serif">Mari bicarakan.</span>
        </h2>
        <p data-reveal style="max-width: 50ch; margin: 1.5rem auto 2.5rem; color: var(--fg-dim);">
          Kami membaca setiap pesan yang masuk. Tidak ada bot, tidak ada CS — langsung
          ditangani secara profesional. Studio web di <strong>Medan</strong> yang fast-response,
          jawaban biasanya datang dalam jam yang sama.
        </p>
        <div data-reveal style="display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap;">
          <a href="${ctaUrl}" class="btn btn--primary" target="_blank" rel="noopener" data-magnetic data-cursor="link">
            <span>WhatsApp ${SITE.contact.whatsappFormatted}</span>
            <span class="arrow" aria-hidden="true">↗</span>
          </a>
          <a href="${EMAIL_URL}" class="btn btn--ghost" data-magnetic data-cursor="link">
            <span>${SITE.contact.email}</span>
          </a>
          <a href="${INSTAGRAM_URL}" target="_blank" rel="noopener" class="btn btn--ghost" data-magnetic data-cursor="link">
            <span>@${SITE.contact.instagram}</span>
          </a>
        </div>
      </div>
    </section>
  `;
}
