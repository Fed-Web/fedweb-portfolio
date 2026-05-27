import type { NavItem } from '../types';

export const NAV: readonly NavItem[] = [
  { id: 'about', label: 'Cerita' },
  { id: 'services', label: 'Layanan' },
  { id: 'process', label: 'Proses' },
  { id: 'works', label: 'Karya' },
  { id: 'testimonials', label: 'Klien' },
  { id: 'faq', label: 'FAQ' },
] as const;
