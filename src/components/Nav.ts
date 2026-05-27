import { html } from '../utils/dom';
import { NAV } from '../data/nav';
import { SITE, buildWhatsAppUrl } from '../config/site';

export function Nav(): string {
  const ctaUrl = buildWhatsAppUrl(
    `Halo ${SITE.author.name}, aku tertarik sama jasa Fed.Web. Bisa ngobrol?`
  );

  return html`
    <header class="nav" role="banner">
      <a href="#top" class="nav-brand" data-magnetic data-cursor="link" aria-label="${SITE.name}">
        <img src="/logo.svg" alt="" class="nav-logo" width="32" height="32" />
      </a>

      <nav class="nav-links" aria-label="Primary">
        ${NAV.map(
          (item) => html`
            <a class="nav-link" href="#${item.id}" data-nav-link="${item.id}">
              ${item.label}
            </a>
          `
        ).join('')}
      </nav>

      <a class="nav-cta" href="${ctaUrl}" target="_blank" rel="noopener" data-magnetic data-cursor="link">
        <span>Mulai Proyek</span>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>
    </header>
  `;
}
