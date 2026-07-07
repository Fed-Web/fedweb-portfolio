import { html } from '../utils/dom';
import { PROJECTS } from '../data/projects';
import type { Project } from '../types';

function getDomain(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, '');
  } catch {
    return href;
  }
}

type Variant = 'app' | 'editorial' | 'landing';

function variantOf(p: Project): Variant {
  if (p.category.toLowerCase().includes('application')) return 'app';
  if (p.category.toLowerCase().includes('company')) return 'editorial';
  return 'landing';
}

function Mockup(p: Project): string {
  const domain = getDomain(p.href);
  const variant = variantOf(p);

  const chrome = html`
    <div class="mock-chrome" aria-hidden="true">
      <span class="dots"><i></i><i></i><i></i></span>
      <span class="url">
        <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="4" y="11" width="16" height="9" rx="2"></rect>
          <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
        </svg>
        ${domain}
      </span>
      <span class="actions"><i></i><i></i></span>
    </div>
  `;

  if (variant === 'app') {
    return html`
      <div class="mock mock-app" aria-hidden="true">
        ${chrome}
        <div class="mock-body">
          <div class="mock-side">
            <span class="mock-logo"></span>
            <span class="mock-nav active"></span>
            <span class="mock-nav"></span>
            <span class="mock-nav"></span>
            <span class="mock-nav short"></span>
          </div>
          <div class="mock-main">
            <div class="mock-row">
              <span class="mock-pill"></span>
              <span class="mock-cta"></span>
            </div>
            <div class="mock-stats">
              <span></span><span></span><span></span>
            </div>
            <div class="mock-chart">
              <span style="--h: 35%"></span>
              <span style="--h: 62%"></span>
              <span style="--h: 48%"></span>
              <span style="--h: 80%"></span>
              <span style="--h: 55%"></span>
              <span style="--h: 92%"></span>
              <span style="--h: 70%"></span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (variant === 'editorial') {
    return html`
      <div class="mock mock-editorial" aria-hidden="true">
        ${chrome}
        <div class="mock-body">
          <span class="mock-eyebrow"></span>
          <h4 class="mock-headline">${p.title.split(' ')[0]}<em>${p.title.split(' ').slice(1).join(' ') || '.'}</em></h4>
          <div class="mock-lines">
            <span></span><span></span><span class="short"></span>
          </div>
          <div class="mock-row end">
            <span class="mock-cta filled"></span>
            <span class="mock-pill ghost"></span>
          </div>
        </div>
      </div>
    `;
  }

  // landing
  return html`
    <div class="mock mock-landing" aria-hidden="true">
      ${chrome}
      <div class="mock-body">
        <div class="mock-topbar">
          <span class="mock-logo"></span>
          <span class="mock-menu"><i></i><i></i><i></i></span>
          <span class="mock-cta sm"></span>
        </div>
        <div class="mock-hero">
          <span class="mock-eyebrow"></span>
          <h4 class="mock-headline">${p.title}</h4>
          <div class="mock-lines">
            <span></span><span class="short"></span>
          </div>
          <div class="mock-row">
            <span class="mock-cta filled"></span>
            <span class="mock-cta ghost"></span>
          </div>
        </div>
        <div class="mock-cards">
          <span></span><span></span><span></span>
        </div>
      </div>
    </div>
  `;
}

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
                target="_blank"
                rel="noopener noreferrer"
                data-reveal
                data-cursor="view"
                data-tag="${p.status === 'live' ? 'View Live' : 'Coming Soon'}"
                style="--hue: ${p.hue};"
              >
                <div class="work-thumb">
                  <span class="mesh" aria-hidden="true"></span>
                  <span class="grid" aria-hidden="true"></span>
                  <span class="index" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
                  <span class="status ${p.status}">
                    <span class="dot" aria-hidden="true"></span>
                    ${p.status === 'live' ? 'Live' : 'Coming soon'}
                  </span>
                  <span class="watermark" aria-hidden="true">${p.symbol}</span>
                  ${Mockup(p)}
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
