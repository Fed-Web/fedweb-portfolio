import type { Project } from '../types';

export const PROJECTS: readonly Project[] = [
  {
    id: 'v1-esports',
    title: 'V1 Esports',
    category: 'Landing Page',
    year: 2025,
    description:
      'Halaman tim Mobile Legends pelajar yang sudah ngangkut belasan trofi. Showcase achievement, roster, dan sponsor dengan vibe yang serius.',
    tags: ['Esports', 'Mobile Legends', 'Brand'],
    status: 'live',
    symbol: 'V',
    href: 'https://v1.fedweb.site',
    hue: '#ff5c4d',
  },
  {
    id: 'cyber-arena',
    title: 'Cyber Arena',
    category: 'Web Application',
    year: 2025,
    description:
      'Landing modern untuk warnet gaming. Sistem booking, daftar paket, dan suasana arena yang bikin gamer langsung pengen reservasi.',
    tags: ['Booking', 'Gaming', 'React'],
    status: 'live',
    symbol: 'C',
    href: 'https://cyber-arena.fedweb.site',
    hue: '#d4ff3a',
  },
  {
    id: 'serenity-spa',
    title: 'Serenity Spa',
    category: 'Company Profile',
    year: 2025,
    description:
      'Profil spa premium dengan transisi sinematik dan tone yang menenangkan. Booking treatment dan paket member ditampilkan elegan.',
    tags: ['Wellness', 'Next.js', 'Editorial'],
    status: 'live',
    symbol: 'S',
    href: 'https://serenity-spa.fedweb.site',
    hue: '#c9a87c',
  },
  {
    id: 'serenity-yoga',
    title: 'Serenity Yoga',
    category: 'Landing Page',
    year: 2025,
    description:
      'Studio yoga boutique. Jadwal kelas, profil instruktur, dan paket membership disusun dengan ritme yang tenang dan terkurasi.',
    tags: ['Wellness', 'Yoga', 'Booking'],
    status: 'live',
    symbol: 'Y',
    href: 'https://serenity-yoga.fedweb.site',
    hue: '#9bbf8a',
  },
];
