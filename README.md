<div align="center">
  <br />
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/assets/media/brand/waveiot-logo-white.webp" />
    <source media="(prefers-color-scheme: light)" srcset="public/assets/media/brand/waveiot-logo-dark.webp" />
    <img src="public/assets/media/brand/waveiot-logo-dark.webp" alt="WaveIoT.tech Logo" width="280" />
  </picture>
  <br /><br />

  <h3>Precision Eye-Tracking Optics &amp; Offline Edge-AI Reading Intelligence</h3>
  <p>
    Official bilingual (<code>EN</code> / <code>NL</code>) product showcase and interactive 3D engineering platform for <strong>WaveIoT.tech B.V.</strong><br />
    <strong>High Tech Campus 5, 5656 AE Eindhoven, Netherlands</strong>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=071320" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Three.js-WebGL_3D-000000?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js" />
    <img src="https://img.shields.io/badge/Express-4-111C28?style=flat-square&logo=express&logoColor=white" alt="Express 4" />
    <img src="https://img.shields.io/badge/i18n-EN%20%7C%20NL-1D5B8C?style=flat-square" alt="Bilingual EN / NL" />
  </p>
</div>

---

## Overview

**WaveIoT.tech** develops rail-mounted dual-axis (2-DOF) eye-tracking optical hardware and offline Edge-AI human-sensing software engineered for multi-display research, clinical, and enterprise workstations.

This repository contains the complete production web application—combining a bilingual (`English` / `Dutch`) marketing experience, an interactive real-time Three.js 3D hardware simulation, technical product architecture breakdowns, High Tech Campus 5 studio galleries, a careers portal, and a security-hardened Node.js + Express backend for outbound email forms.

<p align="center">
  <img src="public/assets/media/seo/og-preview.webp" alt="WaveIoT.tech Eye-Tracking Workstation Preview" width="840" />
</p>

---

## Key Capabilities

- **Interactive 3D Eye-Tracking Stage (`EyeTrackerScene.tsx`)**
  - Real-time Three.js / WebGL workstation featuring a full 3D operator avatar (`public/models/operator.glb`), triple-display desk geometry, horizontal aluminum rail carriage, and gimbal-mounted 850 nm corneal optics.
  - Multiple camera inspection presets (`Behind User`, `Camera Chase`, `Macro Camera`, `Desk Overview`) and interactive operating modes (`Calibration`, `Exploded`, `Gaze`, `Speech`).
  - Synchronized Web Speech API voice synthesis with phoneme-driven lip visemes (`speechVisemes.ts`), realistic multi-screen live desktop textures, and viewport-proximity hydration via `IntersectionObserver`.

- **Bilingual Architecture (`EN` / `NL`)**
  - Strongly typed bilingual copy (`src/i18n/translations.ts` and `src/data/careersData.ts`) with persistent `localStorage` state and `?lang=en|nl` URL synchronization.
  - Dynamic per-route SEO meta tags, Open Graph / Twitter social cards, canonical URLs, `hreflang` alternates, and embedded Schema.org JSON-LD (`Organization` & `Product`).

- **Multi-Page Experience & Handcrafted UI**
  - **Home (`/`)**: Full-viewport hero, kinematic marquee, interactive 3D hardware viewport, 3-pillar spotlights, optical ASCII field visualizer, synchronized subsystem walkthrough accordion, and release newsletter form.
  - **Product (`/#product`)**: Interactive 2-DOF bento showcase, accessible WAI-ARIA cognitive feature tabs, live specification matrix, 6-layer software stack overview, and enterprise pilot dossier request.
  - **About Us (`/#about`)**: Eindhoven studio narrative, interactive High Tech Campus 5 photo gallery (`CampusShowcase.tsx`) with keyboard-accessible lightbox, leadership scroll gallery, Google Maps locator card, and validated studio contact form.
  - **Careers (`/careers` & `/careers/:slug`)**: Discipline-filterable roles (`Robotics`, `Embedded`, `Electronics`) with dedicated detail pages and one-click application mailto builders.

- **Security-Hardened Express Backend (`server.ts`)**
  - Strict `Host` header allowlist, production Content Security Policy (`CSP`), `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy`.
  - Automatic blocking of dotfiles, configuration files, lockfiles, and internal directories.
  - Validated, honeypot-protected, duplicate-guarded, IP rate-limited REST endpoints (`/api/health`, `/api/contact`, `/api/newsletter`, `/api/product-release`) powered by the Resend REST API.
  - In-memory Brotli / Gzip compression cache with immutable `Cache-Control` headers for hashed build assets.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **UI & Framework** | React 19, TypeScript, Vite 8, Tailwind CSS v4, Motion (`motion/react`), Lucide React |
| **3D & Graphics** | Three.js (`three@^0.187.0`), GLTFLoader, OrbitControls, RoomEnvironment, procedural CanvasTextures |
| **Backend & API** | Node.js 22 LTS, Express 4, `dotenv`, `tsx`, Resend REST API |
| **Performance** | Route-level code splitting, WebP section-optimized assets, idle chunk & image preloading, Brotli/Gzip serving |

---

## Project Structure

```text
├── index.html                      # HTML entry point, OG/Twitter tags & JSON-LD schema
├── package.json                    # Scripts & dependency manifest
├── package-lock.json               # Deterministic npm lockfile
├── tsconfig.json                   # TypeScript compiler configuration
├── vite.config.ts                  # Vite 8 config, chunk splitting & production CSP
├── server.ts                       # Hardened Express server, static cache & REST APIs
├── .env.example                    # Environment variable template
├── public/
│   ├── _headers                    # Security & caching headers for edge/static hosts
│   ├── robots.txt                  # Crawler directives
│   ├── sitemap.xml                 # Bilingual sitemap with hreflang alternates
│   ├── models/
│   │   └── operator.glb            # 3D operator avatar & skeletal rig (4.50 MB)
│   └── assets/media/               # Section-organized static WebP media (~293 KB)
│       ├── brand/                  # Light & dark WaveIoT.tech logos
│       ├── campus/                 # High Tech Campus Eindhoven locator map
│       ├── seo/                    # Open Graph / social share preview image
│       └── walkthrough/            # Hardware subsystem breakdown photography
└── src/
    ├── main.tsx                    # React root entry wrapped in ErrorBoundary
    ├── App.tsx                     # App shell, routing, EN/NL state & SEO sync
    ├── index.css                   # Tailwind v4 @theme tokens & custom animations
    ├── pages/                      # HomePage, ProductPage, AboutPage, CareersPage
    ├── components/                 # 31 UI, showcase & Three.js 3D engine modules
    ├── data/careersData.ts         # Typed EN/NL job listings & detail views
    ├── i18n/translations.ts        # Complete EN/NL copy, specs & navigation
    ├── utils/                      # assetPreloader, routePrefetch, formClient
    └── assets/images/              # 26 section-organized bundled WebP images (1.78 MB)
        ├── about/                  # Studio hero, atelier & Netherlands office visuals
        ├── campus/                 # 4 high-resolution High Tech Campus 5 slides
        ├── careers/                # Careers hero & engineering discipline backdrops
        ├── home/                   # Landing hero & viewport interaction tips
        ├── product/                # Optical hardware, pupil scan & architecture cards
        ├── scene-3d/               # Landscape backdrop textures for 3D environment
        └── team/                   # Leadership & engineering team portraits
```

---

## Getting Started

### Prerequisites

- **Node.js 22 LTS** (or `>= 20.19`)
- **npm 10+**

### Installation & Local Development

```bash
# 1. Install dependencies from package-lock.json
npm ci

# 2. Configure environment variables (optional for local UI preview; required for email delivery)
cp .env.example .env

# 3. Start full-stack development server (Express + Vite on http://localhost:3000)
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Express + Vite development server on port `3000` |
| `npm run lint` | Runs strict TypeScript typechecking (`tsc --noEmit --noUnusedLocals --noUnusedParameters`) |
| `npm run build` | Compiles optimized production bundle and WebP assets into `dist/` |
| `npm run preview` | Serves the production static bundle locally via Vite preview |
| `npm start` | Runs `server.ts` directly (Node.js production entry point) |
| `npm run clean` | Removes generated `dist/` build artifacts |

---

## Environment Variables

Create a `.env` file from `.env.example` before deploying to production (never commit `.env`):

| Variable | Required | Description |
| :--- | :---: | :--- |
| `PORT` | No | HTTP listening port for Express (defaults to `3000`) |
| `NODE_ENV` | Yes (prod) | Set to `production` to enable Brotli/Gzip cache & strict production CSP |
| `APP_URL` | Recommended | Public canonical URL (e.g. `https://waveiot.tech`) |
| `ALLOWED_HOSTS` | Recommended | Comma-separated allowed `Host` headers in production (`waveiot.tech,www.waveiot.tech`) |
| `RESEND_API_KEY` | For forms | Server-side Resend API key for outbound form emails |
| `CONTACT_RECIPIENT_EMAIL` | For forms | Destination inbox for contact, newsletter & dossier requests (`info@waveiot.tech`) |
| `CONTACT_FROM_EMAIL` | For forms | Verified sender identity in Resend |

---

## Backend API Endpoints

| Endpoint | Method | Rate Limit | Purpose |
| :--- | :---: | :---: | :--- |
| `/api/health` | `GET` | — | Health check and email delivery configuration status |
| `/api/contact` | `POST` | 8 req / 10 min / IP | Validated About Us contact inquiry submission |
| `/api/newsletter` | `POST` | 8 req / 10 min / IP | Home page release & updates subscription |
| `/api/product-release` | `POST` | 8 req / 10 min / IP | Product page enterprise pilot & SDK dossier request |

---

## Production Deployment (Ubuntu 24.04 + Nginx + PM2)

```bash
npm ci
npm run lint && npm run build
NODE_ENV=production pm2 start "npx tsx server.ts" --name waveiot-web
pm2 save
```

- **Recommended Server Specs**: `4 vCPU`, `4 GB RAM`, `80 GB NVMe SSD`, `Node.js 22 LTS`.
- All 3D rendering runs client-side in WebGL, so no server GPU is required.
- Place Nginx or Cloudflare in front with TLS termination forwarding `Host` and `X-Forwarded-Proto` headers to `127.0.0.1:3000`.

---

## Contact

**WaveIoT.tech B.V.**  
High Tech Campus 5, 5656 AE Eindhoven, Netherlands  
Email: [info@waveiot.tech](mailto:info@waveiot.tech) · Tel: `+31 6 4720 0179`
