import type { PageRoute } from '../i18n/translations';
import { preloadImageAsset } from './assetPreloader';
import productHeroCameraUrl from '../assets/images/product/hero-curved-monitor.webp';
import aboutHeroEindhovenUrl from '../assets/images/about/hero-eindhoven.webp';
import careersHeroOpticsUrl from '../assets/images/careers/hero-optics.webp';
import careersHeroOpticsMobileUrl from '../assets/images/careers/hero-optics-mobile.webp';

// Cached dynamic import promises so repeated prefetches and route renders resolve in 0ms
let productChunkPromise: Promise<{ default: typeof import('../pages/ProductPage').ProductPage }> | null =
  null;
let aboutChunkPromise: Promise<{ default: typeof import('../pages/AboutPage').AboutPage }> | null =
  null;
let careersChunkPromise: Promise<{ default: typeof import('../pages/CareersPage').CareersPage }> | null =
  null;

export function loadProductPage() {
  if (!productChunkPromise) {
    productChunkPromise = import('../pages/ProductPage').then((m) => ({
      default: m.ProductPage,
    }));
  }
  return productChunkPromise;
}

export function loadAboutPage() {
  if (!aboutChunkPromise) {
    aboutChunkPromise = import('../pages/AboutPage').then((m) => ({
      default: m.AboutPage,
    }));
  }
  return aboutChunkPromise;
}

export function loadCareersPage() {
  if (!careersChunkPromise) {
    careersChunkPromise = import('../pages/CareersPage').then((m) => ({
      default: m.CareersPage,
    }));
  }
  return careersChunkPromise;
}

const prefetchedHeroes = new Set<PageRoute>();

function ensurePreloadLink(href: string, type = 'image/webp'): void {
  if (typeof document === 'undefined' || !href) return;
  const selector = `link[rel="preload"][href="${href}"]`;
  if (document.querySelector(selector)) return;
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'image';
  link.type = type;
  link.href = href;
  link.setAttribute('fetchpriority', 'low');
  document.head.appendChild(link);
}

/**
 * Intent-based predictive route prefetcher.
 * Simultaneously fetches the route JS chunk and decodes its hero WebP image
 * on hover, focus, or touch so navigation transitions render instantaneously.
 */
export function prefetchRoute(route: PageRoute): void {
  if (typeof window === 'undefined' || route === 'home') return;

  if (route === 'product') {
    void loadProductPage();
    if (!prefetchedHeroes.has('product')) {
      prefetchedHeroes.add('product');
      ensurePreloadLink(productHeroCameraUrl);
      void preloadImageAsset(productHeroCameraUrl);
    }
    return;
  }

  if (route === 'about') {
    void loadAboutPage();
    if (!prefetchedHeroes.has('about')) {
      prefetchedHeroes.add('about');
      ensurePreloadLink(aboutHeroEindhovenUrl);
      void preloadImageAsset(aboutHeroEindhovenUrl);
    }
    return;
  }

  if (route === 'careers') {
    void loadCareersPage();
    if (!prefetchedHeroes.has('careers')) {
      prefetchedHeroes.add('careers');
      const isMobile = window.matchMedia('(max-width: 767px)').matches;
      const targetHero = isMobile
        ? careersHeroOpticsMobileUrl
        : careersHeroOpticsUrl;
      ensurePreloadLink(targetHero);
      void preloadImageAsset(targetHero);
    }
  }
}

let allPrefetchStarted = false;

/**
 * Gently prefetches secondary page chunks and hero images during browser idle time
 * (respecting Save-Data and slow network conditions).
 */
export function prefetchRoutesOnIdle(): void {
  if (typeof window === 'undefined' || allPrefetchStarted) return;
  allPrefetchStarted = true;

  const conn = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;
  if (
    conn?.saveData ||
    conn?.effectiveType === 'slow-2g' ||
    conn?.effectiveType === '2g'
  ) {
    return;
  }

  const w = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  };
  const schedule = (fn: () => void) => {
    if (typeof w.requestIdleCallback === 'function') {
      w.requestIdleCallback(fn, { timeout: 1400 });
    } else {
      window.setTimeout(fn, 250);
    }
  };

  const startPrefetch = () => {
    schedule(() => {
      prefetchRoute('product');
      schedule(() => {
        prefetchRoute('careers');
        schedule(() => {
          prefetchRoute('about');
        });
      });
    });
  };

  if (document.readyState === 'complete') {
    startPrefetch();
  } else {
    window.addEventListener('load', startPrefetch, { once: true });
  }
}
