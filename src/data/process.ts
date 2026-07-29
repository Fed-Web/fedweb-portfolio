import type { ProcessStep } from '../types';

export const PROCESS: readonly ProcessStep[] = [
  {
    num: '01',
    title: 'Riset Strategi Funnel',
    description:
      'Menganalisis kompetitor, audiens, dan produk bisnismu untuk menentukan struktur penawaran website dan budget iklan awal.',
  },
  {
    num: '02',
    title: 'Copywriting & Desain',
    description:
      'Menulis copywriting yang menjual (headline s/d tombol aksi) dan mendesain layout kustom yang representatif untuk brand-mu.',
  },
  {
    num: '03',
    title: 'Web Dev & Tracking Setup',
    description:
      'Men-coding website agar super ringan diakses handphone, serta memasang pixel iklan untuk merekam data customer.',
  },
  {
    num: '04',
    title: 'Setup Campaign Iklan',
    description:
      'Merancang materi visual iklan, menyusun target audiens di platform iklan digital, dan meluncurkan iklan mengarah ke website baru.',
  },
  {
    num: '05',
    title: 'Optimasi & Scale Up',
    description:
      'Memantau data harian iklan dan website, melakukan penyesuaian copywriting / kreatif iklan demi menaikkan penjualan dan menurunkan biaya iklan.',
  },
];
