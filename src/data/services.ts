import type { Service } from '../types';

export const SERVICES: readonly Service[] = [
  {
    id: 'landing',
    num: '01',
    title: 'Website High-Converting',
    icon: 'landing',
    description:
      'Bukan sekadar desain cantik. Kami merancang landing page & website premium yang dioptimalkan khusus untuk memandu pengunjung langsung mengontak bisnismu atau membeli produk.',
    features: [
      'Desain kustom siap konversi',
      'Kecepatan super (Mobile-first)',
      'Integrasi conversion tracking & analytics',
      'Copywriting persuasif & to-the-point',
    ],
  },
  {
    id: 'company',
    num: '02',
    title: 'Digital Ads Campaign',
    icon: 'company',
    description:
      'Jangkau pembeli potensial yang siap transaksi hari ini. Kami kelola kampanye iklan berbayar (Paid Ads) di platform digital dengan targeting presisi demi memaksimalkan omzet dan menekan budget bocor.',
    features: [
      'Riset audiens & kompetitor',
      'Copywriting & visual creative iklan',
      'Setup conversion API & event tracking',
      'Monitoring & optimasi budget berkala',
    ],
  },
  {
    id: 'shop',
    num: '03',
    title: 'E-Commerce & Sales Funnels',
    icon: 'shop',
    description:
      'Etalase digital 24 jam yang memudahkan pelanggan checkout langsung. Kami menyusun jalur funnel untuk merubah pengunjung pasif menjadi pembeli berulang.',
    features: [
      'Katalog produk interaktif',
      'Checkout WhatsApp instan & cepat',
      'Optimasi jalur belanja customer',
      'Analitik funnel penjualan',
    ],
  },
  {
    id: 'webapp',
    num: '04',
    title: 'Sistem Bisnis Custom',
    icon: 'webapp',
    description:
      'Automasi operasional bisnismu dari dashboard custom. Mulai dari manajemen lead, inventory toko, integrasi payment gateway, hingga custom CRM.',
    features: [
      'Automasi workflow operasional',
      'Dashboard analitik performa bisnis',
      'Integrasi API & database skala tinggi',
      'Akses aman & performa tangguh',
    ],
  },
];
