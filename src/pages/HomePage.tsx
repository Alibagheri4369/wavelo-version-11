/**
 * Landing page orchestrating the full-viewport hero, capability marquee,
 * lazy-loaded interactive 3D EyeTrackerScene viewport, 3-pillar spotlights,
 * OpticalAsciiTiles, System Breakdown accordion, motion tips, and newsletter bar.
 */
import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, ChevronDown, Info } from 'lucide-react';
import {
  PageRoute,
  SectionAnchor,
  TranslationContent,
} from '../i18n/translations';
import { isValidClientEmail, submitWebsiteForm } from '../utils/formClient';
import { prefetchRoute } from '../utils/routePrefetch';
import type {
  CameraPresetId,
  EyeTrackerSceneCopy,
  RequestedCameraView,
  SceneModeId,
} from '../components/EyeTrackerScene';
import { PrecisionButton } from '../components/PrecisionButton';
import { KinematicMarquee } from '../components/KinematicMarquee';
import { SpotlightCard } from '../components/SpotlightCard';
import { OpticalAsciiTiles } from '../components/OpticalAsciiTiles';
import { EngineeringAccordion } from '../components/EngineeringAccordion';
import { EyeTrackingLoader } from '../components/EyeTrackingLoader';
import { ErrorBoundary } from '../components/ErrorBoundary';
import homeCameraMonitorUrl from '../assets/images/home/hero-workstation.webp';
import pupilScanningUrl from '../assets/images/product/pupil-scanning.webp';
import monitorCameraCleanUrl from '../assets/images/product/monitor-camera-clean.webp';
import liveGazeWorkstationUrl from '../assets/images/product/live-gaze-workstation.webp';
import alpineForestUrl from '../assets/images/scene-3d/alpine-forest.webp';
import tipCameraOrbitUrl from '../assets/images/home/tip-camera-orbit.webp';
import tipMotionPresetsUrl from '../assets/images/home/tip-motion-presets.webp';

const PILLAR_BACKDROPS = [
  pupilScanningUrl,
  monitorCameraCleanUrl,
  liveGazeWorkstationUrl,
];

const TIP_BACKDROPS = [
  tipCameraOrbitUrl,
  tipMotionPresetsUrl,
  liveGazeWorkstationUrl,
];

const loadEyeTrackerScene = () =>
  import('../components/EyeTrackerScene').then((m) => ({
    default: m.EyeTrackerScene,
  }));

const EyeTrackerScene = lazy(loadEyeTrackerScene);

interface HomePageProps {
  copy: TranslationContent['home'];
  scene3dCopy: EyeTrackerSceneCopy;
  loaderCopy: TranslationContent['loader'];
  formsCopy: TranslationContent['forms'];
  language: 'en' | 'nl';
  onNavigate: (page: PageRoute, targetSection?: SectionAnchor) => void;
  pendingSection?: SectionAnchor | null;
  onAnchorHandled?: () => void;
}

const HOME_HERO_IMAGE = homeCameraMonitorUrl;

export const HomePage: React.FC<HomePageProps> = ({
  copy,
  scene3dCopy,
  loaderCopy,
  formsCopy,
  language,
  onNavigate,
  pendingSection,
  onAnchorHandled,
}) => {
  const sceneAnchorRef = useRef<HTMLDivElement | null>(null);
  const [shouldMountScene, setShouldMountScene] = useState(
    () => pendingSection === 'scene-3d'
  );
  const [requestedView, setRequestedView] =
    useState<RequestedCameraView | null>(null);
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentNotice, setSentNotice] = useState(false);
  const [unavailableNotice, setUnavailableNotice] = useState(false);

  // Progressive viewport-proximity hydration: keep Hero FCP/LCP instant, then mount
  // the Three.js scene as soon as the user scrolls near #scene-3d (or clicks an inspect cue).
  useEffect(() => {
    if (shouldMountScene) return;
    const el = sceneAnchorRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldMountScene(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMountScene(true);
          observer.disconnect();
        }
      },
      { rootMargin: '500px 0px', threshold: 0.01 }
    );
    observer.observe(el);

    // Warm only the JS module chunk quietly after window load so scrolling feels instantaneous
    const warmChunk = () => {
      const w = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      };
      if (typeof w.requestIdleCallback === 'function') {
        w.requestIdleCallback(() => void loadEyeTrackerScene(), { timeout: 3000 });
      } else {
        window.setTimeout(() => void loadEyeTrackerScene(), 1200);
      }
    };
    if (document.readyState === 'complete') {
      warmChunk();
    } else {
      window.addEventListener('load', warmChunk, { once: true });
    }

    return () => {
      observer.disconnect();
      window.removeEventListener('load', warmChunk);
    };
  }, [shouldMountScene]);

  useEffect(() => {
    if (pendingSection !== 'scene-3d') return;
    setShouldMountScene(true);
    let cancelled = false;
    const raf1 = window.requestAnimationFrame(() => {
      const raf2 = window.requestAnimationFrame(() => {
        if (cancelled) return;
        const el =
          sceneAnchorRef.current ?? document.getElementById('scene-3d');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          onAnchorHandled?.();
        }
      });
      return () => window.cancelAnimationFrame(raf2);
    });
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(raf1);
    };
  }, [pendingSection, onAnchorHandled]);

  const handleInspectSubsystem = (
    preset: CameraPresetId,
    mode?: SceneModeId
  ) => {
    setShouldMountScene(true);
    setRequestedView({ preset, mode, nonce: Date.now() });
    sceneAnchorRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  };

  const handleScrollToStage = () => {
    setShouldMountScene(true);
    sceneAnchorRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleNotifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!isValidClientEmail(email)) {
      setError(copy.notifyError);
      setSentNotice(false);
      setUnavailableNotice(false);
      return;
    }

    setError('');
    setSentNotice(false);
    setUnavailableNotice(false);
    setIsSubmitting(true);

    const outcome = await submitWebsiteForm({
      endpoint: 'newsletter',
      email,
      locale: language,
      honeypot,
    });

    setIsSubmitting(false);

    if (outcome.status === 'sent') {
      setSentNotice(true);
      setEmail('');
      return;
    }

    if (outcome.status === 'unavailable') {
      setUnavailableNotice(true);
      return;
    }

    if (outcome.status === 'duplicate') {
      setError(formsCopy.duplicateError);
      return;
    }

    if (outcome.status === 'rate_limited') {
      setError(formsCopy.rateLimitError);
      return;
    }

    if (outcome.status === 'validation_error') {
      setError(copy.notifyError);
      return;
    }

    setError(formsCopy.networkError);
  };

  return (
    <div>
      {/* Full-Viewport 100svh Dark Atmospheric Hero */}
      <section className="relative w-full min-h-screen min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#071320]">
        <img
          src={HOME_HERO_IMAGE}
          alt={copy.heroTitle}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[74%_42%] sm:object-center select-none"
        />

        {/* Calibrated dark atmospheric scrims matching About & Product heroes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06121e]/82 via-[#06121e]/38 to-[#06121e]/94"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06121e]/92 via-[#06121e]/56 to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-4 sm:px-8 pt-28 pb-10 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
            <div className="lg:col-span-7 min-w-0 max-w-2xl space-y-5">
              <p className="text-xs font-medium text-wave-200 tracking-wide">
                {copy.kicker}
              </p>

              <h1
                className="font-display font-semibold tracking-tight text-white headline-balance leading-[1.06] break-words"
                style={{ fontSize: 'clamp(2.05rem, 4vw, 3.55rem)' }}
              >
                {copy.heroTitle}
              </h1>

              <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-white/85 max-w-xl">
                {copy.heroBody}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-5">
                <PrecisionButton
                  variant="primary"
                  onClick={() => onNavigate('product')}
                  onMouseEnter={() => prefetchRoute('product')}
                  onFocus={() => prefetchRoute('product')}
                >
                  <span>{copy.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </PrecisionButton>

                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  onMouseEnter={() => prefetchRoute('about')}
                  onFocus={() => prefetchRoute('about')}
                  className="min-h-[44px] py-2 text-sm font-medium text-white/90 hover:text-white transition-colors duration-150 whitespace-normal sm:whitespace-nowrap text-left underline underline-offset-4 decoration-white/40 hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                >
                  {copy.heroSecondaryCta}
                </button>

                <button
                  type="button"
                  onClick={handleScrollToStage}
                  aria-label={copy.scrollToSceneAriaLabel}
                  className="sm:ml-auto inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seamless Kinematic Specification Strip */}
      <KinematicMarquee
        items={copy.marqueeItems}
        ariaLabel={copy.marqueeAriaLabel}
      />

      {/* Full-Width / Full-Viewport Interactive 3D Workspace Scene */}
      <section className="w-full">
        <div
          id="scene-3d"
          ref={sceneAnchorRef}
          className="scroll-mt-16 w-full"
        >
          <ErrorBoundary
            fallbackTitle={scene3dCopy.fallbackTitle}
            fallbackMessage={scene3dCopy.fallbackBody}
          >
            {shouldMountScene ? (
              <Suspense
                fallback={
                  <div className="relative w-full h-[calc(100svh-4rem)] min-h-[540px] bg-[#081523] overflow-hidden">
                    <EyeTrackingLoader
                      variant="viewport"
                      progress={32}
                      title={loaderCopy.sceneTitle}
                      subtitle={loaderCopy.sceneSubtitle}
                    />
                  </div>
                }
              >
                <EyeTrackerScene
                  copy={scene3dCopy}
                  loaderCopy={{
                    title: loaderCopy.sceneTitle,
                    subtitle: loaderCopy.sceneSubtitle,
                  }}
                  requestedView={requestedView}
                />
              </Suspense>
            ) : (
              <div className="relative w-full h-[calc(100svh-4rem)] min-h-[540px] bg-[#081523] overflow-hidden">
                <EyeTrackingLoader
                  variant="viewport"
                  progress={18}
                  title={loaderCopy.sceneTitle}
                  subtitle={loaderCopy.sceneSubtitle}
                />
              </div>
            )}
          </ErrorBoundary>
        </div>
      </section>

      {/* 3-Pillar Mechanical & Spatial Spotlight Summary + Optical Field (Mist Band) */}
      <section className="relative overflow-hidden optical-band-mist border-b border-wave-200/75">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 optical-grid-bg opacity-50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-12 w-96 h-96 rounded-full bg-sky-400/16 blur-3xl animate-orb-float"
        />
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-8 pt-12 pb-16 md:pt-16 md:pb-22">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {copy.pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="min-w-0"
              >
                <SpotlightCard
                  backgroundImage={PILLAR_BACKDROPS[idx % PILLAR_BACKDROPS.length]}
                  className="p-6 sm:p-7 min-h-[220px] h-full flex flex-col justify-end"
                >
                  <div className="space-y-3 pt-10">
                    <div className="flex items-center justify-between gap-2.5">
                      <span className="font-mono text-xs font-semibold text-wave-200 tabular-nums tracking-wider">
                        {pillar.index}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px flex-1 bg-gradient-to-r from-wave-200/40 to-transparent"
                      />
                    </div>
                    <h2 className="font-display text-lg font-semibold text-white">
                      {pillar.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-white/82">
                      {pillar.description}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          <div className="mt-10">
            <OpticalAsciiTiles
              eyebrow={copy.opticalField.eyebrow}
              title={copy.opticalField.title}
              description={copy.opticalField.description}
              hint={copy.opticalField.hint}
              modeLabels={{
                ariaLabel: copy.opticalField.modesAriaLabel,
                reticle: copy.opticalField.modeReticle,
                iris: copy.opticalField.modeIris,
                vectors: copy.opticalField.modeVectors,
              }}
            />
          </div>
        </div>
      </section>

      {/* Synchronized Subsystem Walkthrough Chapters (Deep Optical Navy Gallery Band) */}
      <section className="relative overflow-hidden optical-band-deep text-white border-b border-wave-600/25">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 optical-dots-dark opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-16 w-[28rem] h-[28rem] rounded-full bg-wave-600/20 blur-3xl animate-orb-float-delayed"
        />
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-8 py-16 md:py-22 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6 space-y-2">
              <p className="text-xs font-medium text-sky-300">
                {copy.walkthroughEyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white headline-balance">
                {copy.walkthroughTitle}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm sm:text-base leading-relaxed text-white/75">
                {copy.walkthroughLead}
              </p>
            </div>
          </div>

          <EngineeringAccordion
            chapters={copy.chapters}
            onInspect={handleInspectSubsystem}
          />
        </div>
      </section>

      {/* Interactive Motion & Operation Tips + Release Strip (Steel Mist Band) */}
      <div className="relative overflow-hidden optical-band-steel">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 optical-dots-bg opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 -left-24 w-96 h-96 rounded-full bg-wave-600/12 blur-3xl animate-beam-drift"
        />
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-8">
          <section className="py-14 md:py-20 space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium text-wave-700">
                {copy.tipsEyebrow}
              </p>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-dawn-900 headline-balance">
                {copy.tipsTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {copy.tips.map((tip, idx) => {
                const variant =
                  idx === 0 ? 'dark' : idx === 1 ? 'wave' : 'dark';
                return (
                  <motion.div
                    key={tip.index}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.42,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="min-w-0"
                  >
                    <SpotlightCard
                      variant={variant}
                      backgroundImage={TIP_BACKDROPS[idx % TIP_BACKDROPS.length]}
                      backdropOpacity={0.54}
                      scrimStyle="editorial"
                      className="p-6 sm:p-7 min-h-[210px] h-full flex flex-col justify-end"
                    >
                      <div className="space-y-3 pt-10">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-block font-mono text-xs font-semibold tabular-nums text-sky-300 tracking-wider">
                            {tip.index}
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-px flex-1 bg-gradient-to-r from-sky-300/45 to-transparent"
                          />
                        </div>
                        <h3 className="font-display text-lg font-semibold text-white">
                          {tip.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-white/84">
                          {tip.description}
                        </p>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* Release Availability & Direct Contact Strip */}
          <section className="pb-16 md:pb-20 pt-4">
            <div className="relative overflow-hidden rounded-2xl border border-sky-300/25 bg-[#071320] p-5 sm:p-12 shadow-[0_24px_60px_-24px_rgba(7,19,32,0.65)] optical-corner-frame">
              <img
                src={alpineForestUrl}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06121e]/94 via-[#0a233b]/85 to-[#06121e]/92"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 optical-grid-dark opacity-45"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-sky-200/12 to-transparent animate-sheen-sweep"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-10 w-80 h-80 rounded-full bg-wave-600/25 blur-3xl animate-beam-drift"
              />
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="space-y-2.5 max-w-md min-w-0">
                  <h2 className="font-display text-2xl font-semibold text-white">
                    {copy.notifyTitle}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-white/80">
                    {copy.notifyBody}
                  </p>
                </div>

                <div className="w-full lg:max-w-md space-y-3">
                  <form
                    onSubmit={handleNotifySubmit}
                    noValidate
                    className="space-y-2"
                  >
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="home-notify-website">Website</label>
                      <input
                        id="home-notify-website"
                        name="_website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <label htmlFor="home-notify-email" className="sr-only">
                        {copy.notifyPlaceholder}
                      </label>
                      <input
                        id="home-notify-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        maxLength={254}
                        required
                        disabled={isSubmitting}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError('');
                          if (sentNotice) setSentNotice(false);
                          if (unavailableNotice) setUnavailableNotice(false);
                        }}
                        placeholder={copy.notifyPlaceholder}
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? 'home-notify-error' : undefined}
                        className="flex-1 min-w-0 px-4 py-2.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/25 text-sm text-white placeholder:text-white/55 focus:outline-none focus:border-wave-200 focus:ring-1 focus:ring-wave-200 disabled:opacity-60"
                      />
                      <PrecisionButton
                        type="submit"
                        variant="primary"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto"
                      >
                        {isSubmitting ? formsCopy.submittingLabel : copy.notifySubmit}
                      </PrecisionButton>
                    </div>
                    {error && (
                      <p id="home-notify-error" role="alert" className="text-xs text-red-300">
                        {error}
                      </p>
                    )}
                  </form>

                  {sentNotice && (
                    <div
                      role="status"
                      className="flex items-start gap-2.5 rounded-lg bg-emerald-950/80 border border-emerald-400/35 px-4 py-3 text-xs sm:text-sm text-emerald-100"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-300 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <p>{formsCopy.sentNewsletterBody}</p>
                    </div>
                  )}

                  {unavailableNotice && (
                    <div
                      role="status"
                      className="flex items-start gap-2.5 rounded-lg bg-amber-950/80 border border-amber-400/35 px-4 py-3 text-xs sm:text-sm text-amber-100"
                    >
                      <Info
                        className="w-4 h-4 text-amber-300 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <p>{copy.notifyUnavailable}</p>
                        <a
                          href="mailto:info@waveiot.tech"
                          className="inline-block font-medium text-wave-200 underline underline-offset-4 hover:text-white break-all"
                        >
                          info@waveiot.tech
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
