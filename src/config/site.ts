import type { SiteConfig } from '../types';

export const SITE: SiteConfig = {
  name: 'Fed.Web',
  tagline: 'Studio satu orang. Website yang bukan cuma indah, tapi jualan.',
  description:
    'Fed.Web adalah studio independen yang fokus pada pembuatan website jualan, landing page, dan aplikasi web yang ringan, cepat, dan konversinya tinggi.',
  author: {
    name: 'Fedricko Irawan',
    role: 'Independent Web Designer & Developer',
    location: 'Indonesia · Remote',
    age: 17,
  },
  contact: {
    whatsapp: '6282275187275',
    whatsappFormatted: '+62 822-7518-7275',
    instagram: 'fed.web',
    email: 'hello@fed.web',
  },
};

export const buildWhatsAppUrl = (message: string): string => {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE.contact.whatsapp}?text=${encoded}`;
};

export const INSTAGRAM_URL = `https://instagram.com/${SITE.contact.instagram}`;
export const EMAIL_URL = `mailto:${SITE.contact.email}`;
