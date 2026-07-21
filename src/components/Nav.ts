import { html } from '../utils/dom';
import { NAV } from '../data/nav';
import { SITE, buildWhatsAppUrl } from '../config/site';

export function Nav(): string {
  const ctaUrl = buildWhatsAppUrl(
    `Halo ${SITE.author.name}, aku tertarik sama jasa FedWeb. Bisa ngobrol?`
  );

  return html`
    <header class="nav" role="banner">
      <a href="#top" class="nav-brand" data-magnetic data-cursor="link" aria-label="${SITE.name} — Jasa Pembuatan Website Medan">
        <img
          src="/logo.svg"
          alt="${SITE.name} Logo"
          class="nav-logo"
          width="32"
          height="32"
          loading="eager"
        />
        <span class="nav-brand-name">${SITE.name}</span>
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

      <div class="nav-actions">
        <button
          id="theme-toggle"
          class="theme-toggle"
          aria-label="Switch to light mode"
          title="Mode terang"
          data-magnetic
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
        </button>

        <a class="nav-cta" href="${ctaUrl}" target="_blank" rel="noopener" data-magnetic data-cursor="link">
          <span>Mulai Proyek</span>
          <span class="arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  `;
}

