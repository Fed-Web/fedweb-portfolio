import type { SiteConfig } from '../types';

export const SITE: SiteConfig = {
  name: 'FedWeb',
  tagline: 'Solusi Bisnis Digital: Web Premium & Iklan High-Converting.',
  description:
    'FedWeb membantu business owner mendatangkan leads & sales dengan memadukan pembuatan Website Premium dan setup Kampanye Iklan Digital yang berorientasi hasil.',
  author: {
    name: 'FedWeb Founder',
    role: 'Growth Partner (Web Developer & Ads Specialist)',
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
