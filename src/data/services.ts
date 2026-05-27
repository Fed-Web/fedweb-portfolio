import type { Service } from '../types';

export const SERVICES: readonly Service[] = [
  {
    id: 'landing',
    num: '01',
    title: 'Landing Page',
    icon: 'landing',
    description:
      'Satu halaman, satu misi: ubah scroll jadi pesan WhatsApp masuk. Cocok buat campaign, peluncuran produk, atau personal brand.',
    features: [
      'Desain kustom dari nol',
      'Skor performa 90+ di mobile',
      'Tombol WhatsApp yang nempel',
      'Struktur SEO siap pakai',
    ],
  },
  {
    id: 'company',
    num: '02',
    title: 'Company Profile',
    icon: 'company',
    description:
      'Wajah resmi bisnismu di internet. Bangun trust dari klik pertama, tanpa perlu kartu nama.',
    features: [
      'Multi halaman profesional',
      'Showcase produk & layanan',
      'Form kontak dan peta lokasi',
      'Optimasi mesin pencari',
    ],
  },
  {
    id: 'shop',
    num: '03',
    title: 'Toko Online',
    icon: 'shop',
    description:
      'Etalase 24 jam tanpa lelah. Pelanggan tinggal pilih, sistem yang ngurus.',
    features: [
      'Katalog produk tanpa batas',
      'Checkout via WhatsApp',
      'Panel admin yang manusiawi',
      'Manajemen stok & order',
    ],
  },
  {
    id: 'webapp',
    num: '04',
    title: 'Web Application',
    icon: 'webapp',
    description:
      'Tools internal, dashboard, atau platform custom yang jalan persis cara kerjamu, bukan sebaliknya.',
    features: [
      'Fitur sesuai kebutuhan',
      'Integrasi database & API',
      'Dashboard analitik',
      'Skalabel & maintainable',
    ],
  },
];
