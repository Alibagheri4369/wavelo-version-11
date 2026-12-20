/**
 * Product and technical architecture page combining the full-viewport optical hero,
 * dual-axis DOF bento showcase, interactive cognitive feature tabs, 4-card hardware
 * specification matrix, 6-layer software architecture view, and enterprise pilot CTA.
 */
import React, { useRef, useState } from 'react';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import {
  PageRoute,
  SectionAnchor,
  TranslationContent,
} from '../i18n/translations';
import { PrecisionButton } from '../components/PrecisionButton';
import { KinematicMarquee } from '../components/KinematicMarquee';
import { ProductDofBento } from '../components/ProductDofBento';
import { CognitiveFeatureTabs } from '../components/CognitiveFeatureTabs';
import { ProductSpecMatrix } from '../components/ProductSpecMatrix';
import { WebsiteSystemArchitecture } from '../components/WebsiteSystemArchitecture';
import { ProductReleaseDossierCard } from '../components/ProductReleaseDossierCard';
import { prefetchRoute } from '../utils/routePrefetch';
import productHeroCameraUrl from '../assets/images/product/hero-curved-monitor.webp';
import monitorCameraCleanUrl from '../assets/images/product/monitor-camera-clean.webp';
import liveGazeWorkstationUrl from '../assets/images/product/live-gaze-workstation.webp';
import alpineForestUrl from '../assets/images/scene-3d/alpine-forest.webp';

interface ProductPageProps {
  copy: TranslationContent['product'];
  formsCopy: TranslationContent['forms'];
  marqueeItems: string[];
  marqueeAriaLabel: string;
  language: 'en' | 'nl';
  onNavigate: (page: PageRoute, targetSection?: SectionAnchor) => void;
}

const PRODUCT_HERO_IMAGE = productHeroCameraUrl;

export const ProductPage: React.FC<ProductPageProps> = ({
  copy,
  formsCopy,
  marqueeItems,
  marqueeAriaLabel,
  language,
  onNavigate,
}) => {
  const detailsRef = useRef<HTMLElement | null>(null);
  const [heroCursor, setHeroCursor] = useState({ x: 60, y: 40, active: false });

  const handleScrollToSpecs = () => {
    detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="overflow-x-clip">
      {/* Section 1: Full-Viewport 100svh Product Hero + Four Hero Spec Badges */}
      <section
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setHeroCursor({
            x: ((e.clientX - r.left) / Math.max(r.width, 1)) * 100,
            y: ((e.clientY - r.top) / Math.max(r.height, 1)) * 100,
            active: true,
          });
        }}
        onPointerLeave={() => setHeroCursor((p) => ({ ...p, active: false }))}
        className="relative w-full min-h-screen min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#071320]"
      >
        <img
          src={PRODUCT_HERO_IMAGE}
          alt={copy.heroImageAlt}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[66%_42%] sm:object-center select-none transition-transform duration-500 ease-out"
          style={{
            transform: heroCursor.active
              ? `scale(1.025) translate3d(${(50 - heroCursor.x) * 0.14}px, ${(50 - heroCursor.y) * 0.14}px, 0)`
              : 'scale(1.01) translate3d(0, 0, 0)',
          }}
        />

        {/* Directional dark scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06121e]/78 via-[#06121e]/25 to-[#06121e]/92"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06121e]/90 via-[#06121e]/45 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 optical-grid-dark opacity-30"
        />
        {/* Subtle animated optical scan beam across hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-sky-300/10 to-transparent animate-scan-line"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: heroCursor.active ? 0.9 : 0.25,
            background: `radial-gradient(520px circle at ${heroCursor.x}% ${heroCursor.y}%, rgba(91, 176, 240, 0.14), transparent 65%)`,
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-4 sm:px-8 pt-24 pb-8 sm:pt-28 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-8">
            <div className="lg:col-span-7 min-w-0 max-w-2xl space-y-4 sm:space-y-5">
              <p className="text-xs font-medium text-wave-200 tracking-wide">
                {copy.statusMeta}
              </p>

              <h1
                className="font-display font-semibold tracking-tight text-white headline-balance leading-[1.06] break-words"
                style={{ fontSize: 'clamp(1.95rem, 4vw, 3.55rem)' }}
              >
                {copy.title}
              </h1>

              <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-white/85 max-w-xl">
                {copy.lead}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5 sm:gap-5">
                <PrecisionButton
                  variant="primary"
                  className="w-full sm:w-auto"
                  onClick={() => onNavigate('home', 'scene-3d')}
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.backToDemoCta}</span>
                </PrecisionButton>

                <button
                  type="button"
                  onClick={() => onNavigate('about', 'about-contact')}
                  onMouseEnter={() => prefetchRoute('about')}
                  onFocus={() => prefetchRoute('about')}
                  className="min-h-[44px] py-2 text-sm font-medium text-white/90 hover:text-white transition-colors whitespace-normal sm:whitespace-nowrap text-left underline underline-offset-4 decoration-white/40 hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                >
                  {copy.contactStudioCta}
                </button>
              </div>
            </div>

            {/* Right Architectural Four Hero Spec Badges (untruncated) + Scroll Trigger */}
            <div className="lg:col-span-5 flex flex-col items-stretch sm:items-end justify-end gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full lg:max-w-md">
                {copy.heroSpecs.map((sp) => (
                  <div
                    key={sp.label}
                    className="relative overflow-hidden rounded-xl border border-white/20 bg-[#081624]/68 backdrop-blur-md px-3.5 py-3 min-w-0 hover:border-sky-300/50 hover:bg-[#0d243a]/78 transition-colors duration-200"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/60 to-transparent"
                    />
                    <span className="block text-[11px] text-wave-200 leading-tight">
                      {sp.label}
                    </span>
                    <span className="block font-display text-sm font-semibold text-white mt-1 tabular-nums leading-snug break-words">
                      {sp.value}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleScrollToSpecs}
                aria-label={copy.scrollToArchitectureAriaLabel}
                className="self-start sm:self-end inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shrink-0"
              >
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <KinematicMarquee items={marqueeItems} ariaLabel={marqueeAriaLabel} />

      {/* Section 2: Cognitive & Kinematic Architecture Band (Mist + Optical Grid + Ambient Glow) */}
      <section
        ref={detailsRef}
        className="relative scroll-mt-16 overflow-hidden optical-band-mist border-b border-wave-200/70"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 optical-grid-bg opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sky-400/18 blur-3xl animate-orb-float"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-wave-700/14 blur-3xl animate-orb-float-delayed"
        />
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-8 py-16 md:py-22">
          <ProductDofBento
            kinematicsEyebrow={copy.kinematicsEyebrow}
            kinematicsTitle={copy.kinematicsTitle}
            kinematicsBody={copy.kinematicsBody}
            ergonomicSpanLabel={copy.ergonomicSpanLabel}
            dofCards={copy.dofCards}
            language={language}
          />
        </div>
      </section>

      {/* Section 3: Interactive Feature Strip Band (Deep Optical Navy + Photographic Atmosphere) */}
      <section className="relative overflow-hidden bg-[#06121e] text-white border-b border-wave-600/25">
        <img
          src={monitorCameraCleanUrl}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-18 scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06121e]/94 via-[#081c30]/86 to-[#06121e]/96"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 optical-grid-dark opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 -right-24 w-[28rem] h-[28rem] rounded-full bg-wave-600/22 blur-3xl animate-orb-float"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-20 w-[24rem] h-[24rem] rounded-full bg-sky-400/12 blur-3xl animate-orb-float-delayed"
        />
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-8 py-16 md:py-22">
          <CognitiveFeatureTabs
            eyebrow={copy.featureStrip.eyebrow}
            heading={copy.featureStrip.heading}
            body={copy.featureStrip.body}
            tabs={copy.featureStrip.tabs}
          />
        </div>
      </section>

      {/* Section 4: System Capabilities Matrix Band (Steel Mist + Dot Matrix) */}
      <section className="relative overflow-hidden optical-band-steel border-b border-wave-200/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 optical-dots-bg opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-12 w-96 h-96 rounded-full bg-wave-600/14 blur-3xl animate-beam-drift"
        />
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-8 py-16 md:py-22">
          <ProductSpecMatrix
            eyebrow={copy.capabilitiesMatrix.eyebrow}
            heading={copy.capabilitiesMatrix.heading}
            topRightHint={copy.capabilitiesMatrix.topRightHint}
            interfaceNote={copy.capabilitiesMatrix.interfaceNote}
            capabilities={copy.capabilitiesMatrix.items}
          />
        </div>
      </section>

      {/* Section 5: Verified Website Software Architecture Band (Deep Blueprint Navy) */}
      <section className="relative overflow-hidden optical-band-deep text-white border-b border-wave-600/25">
        <img
          src={liveGazeWorkstationUrl}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-12"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071524]/92 via-[#091e33]/88 to-[#06121e]/96"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 optical-dots-dark opacity-50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/4 w-[30rem] h-[30rem] rounded-full bg-wave-600/18 blur-3xl animate-orb-float"
        />
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-8 py-16 md:py-22">
          <WebsiteSystemArchitecture
            eyebrow={copy.systemArchitecture.eyebrow}
            heading={copy.systemArchitecture.heading}
            lead={copy.systemArchitecture.lead}
            layers={copy.systemArchitecture.layers}
            transparencyHeading={copy.systemArchitecture.transparencyHeading}
            transparencyLead={copy.systemArchitecture.transparencyLead}
            notImplementedItems={copy.systemArchitecture.notImplementedItems}
            connectsToLayerPrefix={copy.systemArchitecture.connectsToLayerPrefix}
          />
        </div>
      </section>

      {/* Section 6: Enterprise Pilots CTA Band (Atmospheric Landscape Backdrop) */}
      <section className="relative overflow-hidden bg-[#071320]">
        <img
          src={alpineForestUrl}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-26"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06121e]/92 via-[#0a2138]/78 to-[#06121e]/95"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 optical-grid-dark opacity-30"
        />
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-8 py-16 md:py-20">
          <ProductReleaseDossierCard
            eyebrow={copy.notifyEyebrow}
            title={copy.notifyTitle}
            body={copy.notifyBody}
            badge={copy.notifyBadge}
            emailLabel={copy.notifyEmailLabel}
            placeholder={copy.notifyPlaceholder}
            submitLabel={copy.notifySubmit}
            errorText={copy.notifyError}
            unavailableTitle={copy.notifyUnavailableTitle}
            unavailableBody={copy.notifyUnavailableBody}
            language={language}
            formsCopy={formsCopy}
          />
        </div>
      </section>
    </div>
  );
};
