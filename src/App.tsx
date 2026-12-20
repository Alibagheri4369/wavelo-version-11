/**
 * Root application shell managing bilingual state (EN/NL), client-side routing
 * (hash routes for Home/Product/About plus pathname routes for /careers/:slug),
 * dynamic SEO metadata synchronization, route transitions, and lazy page chunks.
 */
import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import {
  Language,
  PageRoute,
  SectionAnchor,
  translations,
} from './i18n/translations';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { EyeTrackingLoader } from './components/EyeTrackingLoader';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PrecisionButton } from './components/PrecisionButton';
import {
  preloadImageAsset,
  warmSiteAssetsInBackground,
} from './utils/assetPreloader';
import {
  loadAboutPage,
  loadCareersPage,
  loadProductPage,
  prefetchRoute,
  prefetchRoutesOnIdle,
} from './utils/routePrefetch';
import { CAREERS_COPY, CareerSlug, isCareerSlug } from './data/careersData';
import homeCameraMonitorUrl from './assets/images/home/hero-workstation.webp';

const ProductPage = lazy(loadProductPage);
const AboutPage = lazy(loadAboutPage);
const CareersPage = lazy(loadCareersPage);

type ActiveView = PageRoute | 'not-found';

const LANGUAGE_STORAGE_KEY = 'waveiot_language';

const SEO_META: Record<
  Language,
  Record<ActiveView, { title: string; description: string }>
> = {
  en: {
    home: {
      title: 'WaveIoT.tech — Eye-Tracking Optics',
      description:
        'WaveIoT.tech — Offline Edge-AI eye-tracking optics and natural multi-screen human-sensing intelligence.',
    },
    product: {
      title: 'Product & Architecture — WaveIoT.tech',
      description:
        'Dual-axis linear rail, 850 nm corneal optics, and offline Edge-AI reading intelligence for triple-display desks.',
    },
    about: {
      title: 'About Us — WaveIoT.tech Eindhoven Studio',
      description:
        'WaveIoT.tech B.V. at High Tech Campus 5, Eindhoven builds rail-mounted eye-tracking hardware and offline AI coaching.',
    },
    careers: {
      title: CAREERS_COPY.en.seoTitle,
      description: CAREERS_COPY.en.seoDescription,
    },
    'not-found': {
      title: 'Page Not Found — WaveIoT.tech',
      description:
        'The requested page could not be found on WaveIoT.tech.',
    },
  },
  nl: {
    home: {
      title: 'WaveIoT.tech — Eye-Tracking Optiek',
      description:
        'WaveIoT.tech — Offline Edge-AI eye-tracking optiek en natuurlijke multi-screen aandachtsanalyse.',
    },
    product: {
      title: 'Product & Architectuur — WaveIoT.tech',
      description:
        'Twee-assige lineaire rail, 850 nm cornea-optiek en offline Edge-AI leesintelligentie voor meerdere schermen.',
    },
    about: {
      title: 'Over ons — WaveIoT.tech Eindhoven Studio',
      description:
        'WaveIoT.tech B.V. op High Tech Campus 5, Eindhoven ontwikkelt rail-gemonteerde eye-tracking hardware en offline AI-coaching.',
    },
    careers: {
      title: CAREERS_COPY.nl.seoTitle,
      description: CAREERS_COPY.nl.seoDescription,
    },
    'not-found': {
      title: 'Pagina niet gevonden — WaveIoT.tech',
      description:
        'De opgevraagde pagina is niet gevonden op WaveIoT.tech.',
    },
  },
};

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const paramLang = new URLSearchParams(window.location.search).get('lang');
    if (paramLang === 'nl' || paramLang === 'en') {
      return paramLang;
    }
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored === 'nl' || stored === 'en') {
      return stored;
    }
  } catch {
    // Ignore storage/URL access failures
  }
  return 'en';
}

interface ParsedRoute {
  view: ActiveView;
  careerSlug: CareerSlug | null;
}

function parseCurrentRoute(): ParsedRoute {
  if (typeof window === 'undefined') {
    return { view: 'home', careerSlug: null };
  }
  const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
  if (cleanPath === '/careers') {
    return { view: 'careers', careerSlug: null };
  }
  if (cleanPath.startsWith('/careers/')) {
    const slug = cleanPath.slice('/careers/'.length);
    if (isCareerSlug(slug)) {
      return { view: 'careers', careerSlug: slug };
    }
    return { view: 'not-found', careerSlug: null };
  }
  if (cleanPath !== '/' && cleanPath !== '/index.html') {
    return { view: 'not-found', careerSlug: null };
  }
  const hash = window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '');
  if (!hash || hash === 'home') return { view: 'home', careerSlug: null };
  if (hash === 'product' || hash === 'about') {
    return { view: hash, careerSlug: null };
  }
  if (hash === 'careers') {
    return { view: 'careers', careerSlug: null };
  }
  if (hash.startsWith('careers/')) {
    const slug = hash.slice('careers/'.length);
    if (isCareerSlug(slug)) {
      return { view: 'careers', careerSlug: slug };
    }
    return { view: 'not-found', careerSlug: null };
  }
  return { view: 'not-found', careerSlug: null };
}

function upsertMetaTag(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
): void {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [initialRoute] = useState<ParsedRoute>(parseCurrentRoute);
  const [page, setPage] = useState<ActiveView>(initialRoute.view);
  const [careerSlug, setCareerSlug] = useState<CareerSlug | null>(
    initialRoute.careerSlug
  );
  const [pendingSection, setPendingSection] = useState<SectionAnchor | null>(
    null
  );
  const [routeSweepKey, setRouteSweepKey] = useState(0);

  const copy = translations[language];

  const handleLanguageChange = useCallback((nextLang: Language) => {
    setLanguage(nextLang);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = 'ltr';
    const baseMeta = SEO_META[language][page];
    const activeJob =
      page === 'careers' && careerSlug
        ? CAREERS_COPY[language].jobs.find((j) => j.slug === careerSlug)
        : undefined;
    const meta = activeJob
      ? {
          title: `${activeJob.title} | WaveIoT.tech`,
          description: activeJob.shortDescription,
        }
      : baseMeta;

    document.title = meta.title;
    upsertMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    upsertMetaTag(
      'meta[property="og:description"]',
      'property',
      'og:description',
      meta.description
    );
    upsertMetaTag(
      'meta[property="og:locale"]',
      'property',
      'og:locale',
      language === 'nl' ? 'nl_NL' : 'en_US'
    );
    upsertMetaTag(
      'meta[name="twitter:title"]',
      'name',
      'twitter:title',
      meta.title
    );
    upsertMetaTag(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      meta.description
    );
    upsertMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      page === 'not-found' ? 'noindex, nofollow' : 'index, follow'
    );

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      const routePath =
        page === 'careers'
          ? careerSlug
            ? `/careers/${careerSlug}`
            : '/careers'
          : '/';
      canonical.href =
        language === 'en'
          ? `https://waveiot.tech${routePath}`
          : `https://waveiot.tech${routePath}?lang=${language}`;
    }
  }, [language, page, careerSlug]);

  // Immediate hero decode + predictive idle prefetch of route chunks & hero WebP assets
  useEffect(() => {
    void preloadImageAsset(homeCameraMonitorUrl);
    void preloadImageAsset('/assets/media/brand/waveiot-logo-white.webp');
    prefetchRoutesOnIdle();
    warmSiteAssetsInBackground();
  }, []);

  useEffect(() => {
    const syncRoute = () => {
      const next = parseCurrentRoute();
      setPage(next.view);
      setCareerSlug(next.careerSlug);
      setPendingSection(null);
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const handleNavigate = useCallback(
    (nextPage: PageRoute, targetSection?: SectionAnchor) => {
      prefetchRoute(nextPage);
      setRouteSweepKey((k) => k + 1);
      setPage(nextPage);
      setCareerSlug(null);
      setPendingSection(targetSection ?? null);
      const nextUrl =
        nextPage === 'careers'
          ? `/careers${window.location.search}`
          : `/${window.location.search}#${nextPage}`;
      const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (currentUrl !== nextUrl) {
        window.history.pushState(null, '', nextUrl);
      }
      if (!targetSection) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    []
  );

  const handleSelectCareerJob = useCallback((slug: CareerSlug) => {
    setRouteSweepKey((k) => k + 1);
    setPage('careers');
    setCareerSlug(slug);
    setPendingSection(null);
    const nextUrl = `/careers/${slug}${window.location.search}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (currentUrl !== nextUrl) {
      window.history.pushState(null, '', nextUrl);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleAnchorHandled = useCallback(() => {
    setPendingSection(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-dawn-100 text-dawn-900 overflow-x-clip">
        {/* Sleek zero-layout-cost optical sweep progress bar on route switches */}
        {routeSweepKey > 0 && (
          <div
            key={routeSweepKey}
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 right-0 z-[120] h-[2px] overflow-hidden"
          >
            <div className="h-full w-full bg-gradient-to-r from-transparent via-wave-600 to-cyan-300 animate-route-sweep" />
          </div>
        )}

        <Header
          currentPage={page}
          onNavigate={handleNavigate}
          onPrefetch={prefetchRoute}
          language={language}
          onLanguageChange={handleLanguageChange}
          copy={copy.nav}
        />

        <main className="relative flex-1 overflow-x-clip">
          <ErrorBoundary
            fallbackTitle={copy.errorBoundary.title}
            fallbackMessage={copy.errorBoundary.message}
            retryLabel={copy.errorBoundary.retryLabel}
          >
            <Suspense
              fallback={
                <div className="min-h-[100svh] flex items-center justify-center bg-[#071320]">
                  <EyeTrackingLoader
                    variant="viewport"
                    progress={82}
                    title={copy.loader.siteTitle}
                    subtitle={copy.loader.siteSubtitle}
                  />
                </div>
              }
            >
              <AnimatePresence mode="sync" initial={false}>
                <motion.div
                  key={`${page}-${careerSlug ?? 'index'}`}
                  initial={{ opacity: 0.01, y: 14, scale: 0.994 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    y: -8,
                    position: 'absolute',
                    insetInline: 0,
                    top: 0,
                    pointerEvents: 'none',
                  }}
                  transition={{
                    duration: 0.34,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ willChange: 'transform, opacity' }}
                >
                  {page === 'home' && (
                    <HomePage
                      copy={copy.home}
                      scene3dCopy={copy.scene3d}
                      loaderCopy={copy.loader}
                      formsCopy={copy.forms}
                      language={language}
                      onNavigate={handleNavigate}
                      pendingSection={pendingSection}
                      onAnchorHandled={handleAnchorHandled}
                    />
                  )}
                  {page === 'product' && (
                    <ProductPage
                      copy={copy.product}
                      formsCopy={copy.forms}
                      marqueeItems={copy.home.marqueeItems}
                      marqueeAriaLabel={copy.home.marqueeAriaLabel}
                      language={language}
                      onNavigate={handleNavigate}
                    />
                  )}
                  {page === 'about' && (
                    <AboutPage
                      copy={copy.about}
                      formsCopy={copy.forms}
                      language={language}
                      pendingSection={pendingSection}
                      onAnchorHandled={handleAnchorHandled}
                    />
                  )}
                  {page === 'careers' && (
                    <CareersPage
                      language={language}
                      selectedJobSlug={careerSlug}
                      onSelectJob={handleSelectCareerJob}
                      onBackToCareers={() => handleNavigate('careers')}
                      onNavigate={handleNavigate}
                    />
                  )}
                  {page === 'not-found' && (
                    <section className="pt-28 pb-20 mx-auto max-w-[1200px] px-5 sm:px-8">
                      <div className="rounded-2xl border border-dawn-300 bg-white p-8 sm:p-12 max-w-2xl space-y-5 shadow-xs">
                        <p className="text-xs font-semibold text-wave-700 tracking-wide">
                          {copy.notFound.eyebrow}
                        </p>
                        <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-dawn-900 headline-balance">
                          {copy.notFound.title}
                        </h1>
                        <p className="text-sm sm:text-base leading-relaxed text-dawn-600">
                          {copy.notFound.body}
                        </p>
                        <div className="pt-1">
                          <PrecisionButton
                            variant="primary"
                            onClick={() => handleNavigate('home')}
                          >
                            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                            <span>{copy.notFound.backHomeCta}</span>
                          </PrecisionButton>
                        </div>
                      </div>
                    </section>
                  )}
                </motion.div>
              </AnimatePresence>
            </Suspense>
          </ErrorBoundary>
        </main>

        <Footer
          currentPage={page}
          onNavigate={handleNavigate}
          onPrefetch={prefetchRoute}
          language={language}
          onLanguageChange={handleLanguageChange}
          navCopy={copy.nav}
          footerCopy={copy.footer}
        />
      </div>
    </MotionConfig>
  );
}
