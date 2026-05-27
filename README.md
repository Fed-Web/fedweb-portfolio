# Fed.Web — Portfolio

Studio satu orang. Website yang bukan cuma indah, tapi jualan.

## Stack

- **Vite** + **TypeScript** — dev cepat, bundle ramping
- **GSAP + ScrollTrigger** — animasi GPU-accelerated
- **Lenis** — smooth scroll inertial
- **Split-Type** — kinetic text reveal

Tidak pakai framework UI besar. HTML dirender via tagged template literals supaya bundle JS tetap kecil.

## Skrip

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build (dist/)
npm run preview  # serve dist/ lokal
```

## Struktur

```
src/
  behaviors/   # interaksi: cursor, lenis, magnetic, gsap scenes
  components/  # template HTML per section
  config/      # site config (kontak, identitas)
  data/        # konten (services, projects, faq, process, nav)
  styles/      # CSS modular (tokens → base → layout → ...)
  types/       # tipe TypeScript
  utils/       # helper DOM
  main.ts      # entry, mount, init behaviors
```

## Mengubah konten

- Identitas dan kontak → `src/config/site.ts`
- Layanan → `src/data/services.ts`
- Karya → `src/data/projects.ts`
- Proses → `src/data/process.ts`
- FAQ → `src/data/faq.ts`
- Navigasi → `src/data/nav.ts`

## Mengubah look

- Warna, tipografi, spacing → `src/styles/tokens.css`
- Komponen UI → `src/styles/components.css`
- Section layout → `src/styles/sections.css`
- Animasi/efek → `src/styles/effects.css`

## Aksesibilitas

- Honor `prefers-reduced-motion`: smooth scroll, intro, dan animasi otomatis dimatikan.
- Cursor kustom otomatis hidden di device touch (`hover: none`).
- Skip nav semantik via `<header>` & `<main>`.
