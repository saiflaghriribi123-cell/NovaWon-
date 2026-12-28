# NovaWon

**NovaWon** — Moroccan Web Studio & Digital Portfolio  
**نوفا ون — NovaWon** · Rabat, Morocco · Remote

NovaWon designs professional websites, e-commerce experiences, and web apps that help businesses sell with clarity. The studio works from Rabat and serves clients in Morocco and internationally, in Arabic, French, and English.

![NovaWon studio homepage](./public/screenshots/desktop-ar-hero.png)

## Features

- Trilingual experience: Arabic (RTL), French, and English with an instant language switcher
- Premium dark studio interface, mobile-first and responsive
- Filterable portfolio of live client and product work
- Services overview with a modern web stack
- Transparent packages priced in Moroccan dirhams (DH)
- Contact form that opens a pre-filled WhatsApp inquiry
- Technical SEO: metadata, Open Graph, Twitter cards, `robots.txt`, `sitemap.xml`, and JSON-LD

## Tech stack

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)

- Next.js App Router
- TypeScript
- Tailwind CSS
- `next/font` for Outfit, Manrope, and IBM Plex Sans Arabic

## Portfolio

| Project | Focus |
| --- | --- |
| [Nour Beauty](https://nour-beauty.apps.grok.bot) | Moroccan K-Beauty e-commerce, category packs, admin, AR/FR SEO |
| [Dar Al-Jibs](https://dar-aljibs.apps.grok.bot) | Gypsum craftsman showcase with WhatsApp quote flow |
| [ProPlafond](https://proplafond.apps.grok.bot) | BA13 & Armstrong ceilings with 90–120 DH/m² pricing |
| [Venturely](https://github.com/saiflaghriribi123-cell/venturely) | Real-time crypto dashboard with Binance WebSocket streams |
| [Fashion Zayyan](https://github.com/saiflaghriribi123-cell/fashion-zayyan) | Moroccan fashion storefront with Next.js & Supabase |

## Packages

- **Starter Showcase** — from 1,500 DH
- **Business Pro** — from 3,000 DH
- **E-Commerce & Admin** — from 4,500 DH

## Architecture

```text
src/
  app/
    layout.tsx          # fonts, metadata, JSON-LD, locale boot script
    page.tsx            # studio homepage
    globals.css         # dark studio theme + RTL typography
    robots.ts
    sitemap.ts
    opengraph-image.tsx
    twitter-image.tsx
    icon.tsx
  components/           # header, hero, portfolio, services, packages, contact
  lib/
    i18n.ts             # AR / FR / EN dictionaries
    projects.ts         # portfolio data and filters
    site.ts             # studio identity and contact channels
public/
  projects/             # portfolio visuals
  screenshots/          # README captures
```

## Local setup

```bash
git clone https://github.com/saiflaghriribi123-cell/NovaWon-.git
cd NovaWon-
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Optional: copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` for canonical, sitemap, and Open Graph URLs.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript with no emit |

## Screenshots

### Arabic · RTL · desktop

![Arabic desktop hero](./public/screenshots/desktop-ar-hero.png)

### French · desktop

![French desktop hero](./public/screenshots/desktop-fr-hero.png)

### English · portfolio

![English portfolio](./public/screenshots/desktop-en-portfolio.png)

### Mobile · Arabic

![Arabic mobile hero](./public/screenshots/mobile-ar.png)

## Contact

- Location: Rabat, Morocco — remote for Morocco and international clients
- WhatsApp / phone: [+212 6 93 43 78 25](https://wa.me/212693437825)
- The studio site includes the full contact form, email, and GitHub links

## License

MIT © 2026 NovaWon
