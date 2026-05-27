import type { ServiceIcon } from '../types';

const stroke = `stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" fill="none"`;

const ICONS: Record<ServiceIcon, string> = {
  landing: `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="6" y="8" width="36" height="32" rx="3" ${stroke} />
      <path d="M6 16h36" ${stroke} />
      <path d="M14 24h20" ${stroke} />
      <path d="M14 30h14" ${stroke} />
      <circle cx="11" cy="12" r="1.2" fill="currentColor" />
      <circle cx="15" cy="12" r="1.2" fill="currentColor" />
      <path d="M30 36l4-4-4-4" ${stroke} />
    </svg>
  `,
  company: `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M8 40V14l12-6 12 6v26" ${stroke} />
      <path d="M8 40h32" ${stroke} />
      <path d="M32 40V22l8 4v14" ${stroke} />
      <rect x="14" y="20" width="4" height="4" ${stroke} />
      <rect x="22" y="20" width="4" height="4" ${stroke} />
      <rect x="14" y="28" width="4" height="4" ${stroke} />
      <rect x="22" y="28" width="4" height="4" ${stroke} />
    </svg>
  `,
  shop: `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M10 14h28l-3 18a3 3 0 0 1-3 2H16a3 3 0 0 1-3-2z" ${stroke} />
      <path d="M17 14a7 7 0 0 1 14 0" ${stroke} />
      <circle cx="19" cy="40" r="2" ${stroke} />
      <circle cx="31" cy="40" r="2" ${stroke} />
    </svg>
  `,
  webapp: `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="6" y="10" width="36" height="28" rx="3" ${stroke} />
      <path d="M6 18h36" ${stroke} />
      <path d="M18 26l-4 4 4 4" ${stroke} />
      <path d="M30 26l4 4-4 4" ${stroke} />
      <path d="M26 24l-4 12" ${stroke} />
    </svg>
  `,
};

export const renderIcon = (name: ServiceIcon): string => ICONS[name];
