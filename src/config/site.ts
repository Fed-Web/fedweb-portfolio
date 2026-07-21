import type { SiteConfig } from '../types';

export const SITE: SiteConfig = {
  name: 'FedWeb',
  tagline: 'Studio satu orang. Website yang bukan cuma indah, tapi jualan.',
  description:
    'FedWeb adalah studio web profesional di Medan, Sumatera Utara — fokus pada pembuatan landing page, company profile, dan web app modern yang cepat, ringan, dan konversinya tinggi.',
  author: {
    name: 'Fedricko Irawan',
    role: 'Independent Web Designer & Developer',
    location: 'Medan, Sumatera Utara',
    age: 17,
  },
  contact: {
    whatsapp: '6282275187275',
    whatsappFormatted: '+62 822-7518-7275',
    instagram: 'fedweb.site',
    email: 'hello@fedweb.site',
  },
};

export const buildWhatsAppUrl = (message: string): string => {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE.contact.whatsapp}?text=${encoded}`;
};

export const INSTAGRAM_URL = `https://instagram.com/${SITE.contact.instagram}`;
export const EMAIL_URL = `mailto:${SITE.contact.email}`;
