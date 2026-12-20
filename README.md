# WaveIoT.tech

Bilingual (`EN` / `NL`) marketing and product website for **WaveIoT.tech**, built with React 19, TypeScript, Vite 8, Tailwind CSS v4, Three.js, Motion, and an Express server.

Headquarters: **High Tech Campus 5, 5656 AE Eindhoven, Netherlands**.

## Key Features

- **Bilingual SPA (`EN` / `NL`)**: Strongly typed copy in `src/i18n/translations.ts`, dynamic per-route SEO metadata, canonical/hreflang links, and `localStorage` language persistence.
- **Interactive 3D Workstation (`EyeTrackerScene.tsx`)**: Real-time Three.js scene (`public/models/operator.glb` plus modular animation, texture, camera, cursor, typing, and mobile touch controllers) with Web Speech API narration and synchronized lip visemes.
- **Multi-Page Experience**: Home (`/`), Product (`/product`), About (`/about` with campus gallery and location map), and Careers (`/careers` plus 3 detailed role pages).
- **Hardened Express Server (`server.ts`)**: `Host` header allowlist, Content Security Policy (CSP), HSTS, sensitive-path blocking, Brotli/Gzip compression cache, and validated, rate-limited form endpoints (`/api/health`, `/api/contact`, `/api/newsletter`, `/api/product-release`).

## Tech Stack

- **Languages**: TypeScript, TSX, HTML5, CSS3, XML
- **Frontend**: React 19, Vite 8, Tailwind CSS v4, Motion (`motion/react`), Lucide React
- **3D Engine**: Three.js (`three@^0.187.0`)
- **Backend**: Node.js 22, Express 4, `dotenv`, `tsx` (Resend REST API for outbound form emails)

## Project Structure

```text
├── index.html                      # HTML entry point, SEO & JSON-LD schema
├── package.json                    # Dependencies and npm scripts
├── tsconfig.json                   # TypeScript compiler configuration
├── vite.config.ts                  # Vite 8 build config, CSP & chunk splitting
├── server.ts                       # Express server, security headers & REST API
├── .env.example                    # Environment variable template
├── PROJECT_DOCUMENTATION_EN.html   # Complete English client documentation
├── public/
│   ├── models/operator.glb         # 3D operator avatar (4.50 MB)
│   ├── assets/media/               # 7 section-organized static WebP media & logos (~293 KB)
│   ├── _headers                    # Security & caching rules for static hosts
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── main.tsx                    # React root entry wrapped in ErrorBoundary
    ├── App.tsx                     # Shell, routing, EN/NL state & SEO sync
    ├── index.css                   # Tailwind v4 theme tokens & base styles
    ├── pages/                      # HomePage, ProductPage, AboutPage, CareersPage
    ├── components/                 # 31 UI, showcase & Three.js 3D engine modules
    ├── data/careersData.ts         # Bilingual EN/NL job listings
    ├── i18n/translations.ts        # Bilingual EN/NL copy & metadata
    ├── utils/                      # assetPreloader, routePrefetch, formClient
    └── assets/images/              # 26 section-organized bundled WebP images (1.78 MB)
```

## Scripts

```bash
npm ci              # Install dependencies cleanly
npm run dev         # Start development server (Express + Vite middleware on port 3000)
npm run lint        # TypeScript strict check (noEmit, noUnusedLocals/Parameters)
npm run build       # Build production bundle into dist/
npm run preview     # Preview built static assets
```

## Environment Variables

Copy `.env.example` to `.env` before deploying to production (never commit `.env`):

| Variable | Purpose |
| --- | --- |
| `PORT` | HTTP port for the Express server (defaults to `3000`) |
| `NODE_ENV` | Set to `production` in deployed environments |
| `APP_URL` | Public canonical origin (e.g. `https://waveiot.tech`) |
| `ALLOWED_HOSTS` | Comma-separated allowed `Host` headers in production |
| `RESEND_API_KEY` | Enables live outbound email delivery for contact/newsletter/release forms |
| `CONTACT_RECIPIENT_EMAIL` | Destination inbox for form submissions |
| `CONTACT_FROM_EMAIL` | Verified sender identity in Resend |

## Production Deployment (Ubuntu 24.04 + Nginx + PM2)

```bash
npm ci
npm run lint && npm run build
pm2 start "npx tsx server.ts" --name waveiot-web --env production
pm2 save
```

Recommended server specs: **4 vCPU, 4 GB RAM, 80 GB NVMe SSD, Node.js 22 LTS** (all 3D rendering executes client-side via WebGL, so no server GPU is required).

## Full Client Documentation

Open [`PROJECT_DOCUMENTATION_EN.html`](PROJECT_DOCUMENTATION_EN.html) in any web browser for the complete, offline-ready English technical handover guide covering the architecture, every source file, all dependencies, media assets, API contracts, security headers, and deployment checklist.
