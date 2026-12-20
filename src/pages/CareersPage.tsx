/**
 * Careers directory and job-detail switcher displaying a full-viewport (100dvh) hero,
 * four culture pillar cards, category-filterable open positions, and CareerJobDetail
 * when a specific job slug route (/careers/:slug) is active.
 */
import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  Cpu,
  Layers,
  Mail,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  CAREERS_COPY,
  CAREERS_EMAIL,
  CareerCategory,
  CareerSlug,
  buildGeneralCareerMailto,
} from '../data/careersData';
import { Language, PageRoute, SectionAnchor } from '../i18n/translations';
import { PrecisionButton } from '../components/PrecisionButton';
import { SpotlightCard } from '../components/SpotlightCard';
import { CareerJobDetail } from '../components/CareerJobDetail';
import { prefetchRoute } from '../utils/routePrefetch';
import careersHeroOpticsUrl from '../assets/images/careers/hero-optics.webp';
import careersHeroOpticsMobileUrl from '../assets/images/careers/hero-optics-mobile.webp';
import netherlandsOfficeUrl from '../assets/images/about/netherlands-office.webp';
import studioAtelierUrl from '../assets/images/about/studio-atelier.webp';
import greenWaterfallUrl from '../assets/images/scene-3d/green-waterfall.webp';
import careersEmbeddedFirmwareUrl from '../assets/images/careers/embedded-firmware.webp';
import careersHardwareGrowthUrl from '../assets/images/careers/hardware-growth.webp';
import productBlueprintArchUrl from '../assets/images/product/blueprint-architecture.webp';
import tipCameraOrbitUrl from '../assets/images/home/tip-camera-orbit.webp';

const PILLAR_BACKDROPS = [
  netherlandsOfficeUrl,
  careersEmbeddedFirmwareUrl,
  studioAtelierUrl,
  careersHardwareGrowthUrl,
];

const JOB_CATEGORY_BACKDROPS: Record<CareerCategory, string> = {
  all: tipCameraOrbitUrl,
  robotics: productBlueprintArchUrl,
  embedded: careersEmbeddedFirmwareUrl,
  electronics: careersHardwareGrowthUrl,
};

interface CareersPageProps {
  language: Language;
  selectedJobSlug: CareerSlug | null;
  onSelectJob: (slug: CareerSlug) => void;
  onBackToCareers: () => void;
  onNavigate: (page: PageRoute, targetSection?: SectionAnchor) => void;
}

const PILLAR_ICONS = [Cpu, Layers, Users, TrendingUp];
const FILTER_ORDER: CareerCategory[] = [
  'all',
  'robotics',
  'embedded',
  'electronics',
];

export const CareersPage: React.FC<CareersPageProps> = ({
  language,
  selectedJobSlug,
  onSelectJob,
  onBackToCareers,
  onNavigate,
}) => {
  const copy = CAREERS_COPY[language];
  const positionsRef = useRef<HTMLElement | null>(null);
  const [activeFilter, setActiveFilter] = useState<CareerCategory>('all');
  const [heroCursor, setHeroCursor] = useState({
    x: 65,
    y: 45,
    active: false,
  });

  const selectedJob = selectedJobSlug
    ? copy.jobs.find((item) => item.slug === selectedJobSlug) ?? null
    : null;

  if (selectedJob) {
    return (
      <CareerJobDetail
        job={selectedJob}
        allJobs={copy.jobs}
        copy={copy.detail}
        viewPositionCta={copy.positions.viewPositionCta}
        onBack={onBackToCareers}
        onSelectJob={onSelectJob}
      />
    );
  }

  const visibleJobs =
    activeFilter === 'all'
      ? copy.jobs
      : copy.jobs.filter((job) => job.category === activeFilter);

  const handleScrollToPositions = () => {
    positionsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="overflow-x-clip bg-dawn-100 text-dawn-900">
      {/* Section 1: Atmospheric European Deep-Tech Hero */}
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
        className="relative w-full min-h-dvh flex flex-col justify-end overflow-hidden bg-[#071320]"
      >
        <picture className="pointer-events-none absolute inset-0 block w-full h-full overflow-hidden">
          <source
            media="(max-width: 767px)"
            srcSet={careersHeroOpticsMobileUrl}
            type="image/webp"
          />
          <img
            src={careersHeroOpticsUrl}
            alt={copy.hero.imageAlt}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center select-none transition-transform duration-500 ease-out"
            style={{
              transform: heroCursor.active
                ? `scale(1.03) translate3d(${(50 - heroCursor.x) * 0.14}px, ${(50 - heroCursor.y) * 0.14}px, 0)`
                : 'scale(1.01) translate3d(0, 0, 0)',
            }}
          />
        </picture>

        {/* Directional dark scrims for WCAG AA legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06121e]/76 via-[#06121e]/28 to-[#06121e]/92"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06121e]/92 via-[#06121e]/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: heroCursor.active ? 0.85 : 0.25,
            background: `radial-gradient(520px circle at ${heroCursor.x}% ${heroCursor.y}%, rgba(91, 176, 240, 0.14), transparent 65%)`,
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-4 sm:px-8 pt-28 pb-12 sm:pt-32 sm:pb-16">
          <div className="max-w-2xl space-y-5">
            <p className="text-xs font-medium text-wave-200 tracking-wide">
              {copy.hero.eyebrow}
            </p>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-semibold tracking-tight text-white headline-balance leading-[1.08]"
              style={{ fontSize: 'clamp(2.15rem, 4.2vw, 3.65rem)' }}
            >
              {copy.hero.title}
            </motion.h1>

            <p className="text-base sm:text-lg leading-relaxed text-white/90 max-w-xl">
              {copy.hero.description}
            </p>

            <p className="text-sm sm:text-[15px] leading-relaxed text-white/75 max-w-xl">
              {copy.hero.supportingMessage}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-6">
              <PrecisionButton
                variant="primary"
                onClick={handleScrollToPositions}
                className="min-h-[44px]"
              >
                <span>{copy.hero.primaryCta}</span>
                <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </PrecisionButton>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                onMouseEnter={() => prefetchRoute('about')}
                onFocus={() => prefetchRoute('about')}
                className="min-h-[44px] py-2 text-sm font-medium text-white/90 hover:text-white transition-colors whitespace-normal sm:whitespace-nowrap text-left underline underline-offset-4 decoration-white/40 hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
              >
                {copy.hero.secondaryCta}
              </button>
            </div>
          </div>

          {/* Unboxed quiet hero metadata bar */}
          <div className="mt-10 pt-5 border-t border-white/15 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-wave-200/90">
            <span>{copy.hero.metaLocation}</span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span className="tabular-nums">{copy.hero.metaCount}</span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span>{copy.hero.metaFocus}</span>
          </div>
        </div>
      </section>

      {/* Section 2: Where Engineering Meets Human Intelligence (Mist Band) */}
      <section className="relative overflow-hidden optical-band-mist border-b border-wave-200/75">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 optical-grid-bg opacity-50"
        />
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-8 py-14 sm:py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4 min-w-0">
              <p className="text-xs font-semibold text-wave-700 tracking-wide">
                {copy.culture.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-dawn-900 headline-balance leading-[1.15] break-words">
                {copy.culture.title}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base leading-[1.8] text-dawn-700 min-w-0">
              {copy.culture.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {copy.culture.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? Cpu;
              const bgImg = PILLAR_BACKDROPS[idx % PILLAR_BACKDROPS.length];
              const variant =
                idx === 1 ? 'wave' : idx === 3 ? 'wave' : 'dark';
              return (
                <motion.div
                  key={pillar.index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.44,
                    delay: idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="min-w-0"
                >
                  <SpotlightCard
                    variant={variant}
                    backgroundImage={bgImg}
                    backdropOpacity={0.56}
                    scrimStyle="editorial"
                    className="p-5 sm:p-8 min-h-[210px] sm:min-h-[235px] h-full flex flex-col justify-between gap-6"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs font-semibold text-sky-300 tabular-nums">
                        {pillar.index}
                      </span>
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 shrink-0">
                        <Icon
                          className="w-5 h-5 text-wave-200 shrink-0"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                    <div className="space-y-2 min-w-0">
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-white break-words">
                        {pillar.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-white/80">
                        {pillar.description}
                      </p>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Explore Our Open Positions (Deep Optical Navy Band) */}
      <section
        id="open-positions"
        ref={positionsRef}
        className="relative scroll-mt-20 overflow-hidden optical-band-deep text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 optical-dots-dark opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-20 w-96 h-96 rounded-full bg-wave-600/20 blur-3xl animate-orb-float"
        />
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-8 py-14 sm:py-16 md:py-24 space-y-8 sm:space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl min-w-0">
              <p className="text-xs font-semibold text-sky-300 tracking-wide">
                {copy.positions.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white headline-balance break-words">
                {copy.positions.title}
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                {copy.positions.subtitle}
              </p>
            </div>

            {/* Interactive discipline filter controls */}
            <div
              role="group"
              aria-label={copy.positions.eyebrow}
              className="flex flex-wrap sm:inline-flex items-center gap-1 p-1.5 rounded-xl bg-white/8 backdrop-blur-md border border-white/15 self-stretch sm:self-start max-w-full"
            >
              {FILTER_ORDER.map((category) => {
                const isActive = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveFilter(category)}
                    aria-pressed={isActive}
                    className={`flex-1 sm:flex-initial min-h-[40px] sm:min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg transition-colors text-center leading-tight whitespace-normal sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                      isActive
                        ? 'bg-wave-700 text-white border border-sky-300/45 shadow-xs'
                        : 'text-wave-200/80 hover:text-white border border-transparent'
                    }`}
                  >
                    {copy.positions.filters[category]}
                  </button>
                );
              })}
            </div>
          </div>

          {visibleJobs.length === 0 ? (
            <div className="rounded-2xl optical-glass-dark p-6 sm:p-10 text-center space-y-4">
              <p className="text-sm sm:text-base text-white/80">
                {copy.positions.emptyFilterText}
              </p>
              <PrecisionButton
                variant="primary"
                onClick={() => setActiveFilter('all')}
              >
                {copy.positions.resetFilterLabel}
              </PrecisionButton>
            </div>
          ) : (
            <div className="space-y-4 sm:space-y-5">
              {visibleJobs.map((job) => {
                const jobBackdrop =
                  JOB_CATEGORY_BACKDROPS[job.category] ?? tipCameraOrbitUrl;
                return (
                <article
                  key={job.slug}
                  className="group relative overflow-hidden rounded-2xl optical-glass-dark hover:border-sky-300/50 hover:-translate-y-0.5 transition-all duration-250 p-5 sm:p-8"
                >
                  <img
                    src={jobBackdrop}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-26 transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06121e]/94 via-[#091e33]/84 to-[#06121e]/90"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/70 to-transparent opacity-45 group-hover:opacity-100 transition-opacity duration-250"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 optical-grid-dark opacity-26"
                  />
                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
                    <div className="lg:col-span-9 space-y-3.5 sm:space-y-4 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] text-wave-200/80">
                        <span className="font-mono font-semibold text-sky-300 tabular-nums">
                          {job.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-white">
                          {job.employmentType}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{job.levelOrDuration}</span>
                        {job.workingHours && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{job.workingHours}</span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span>{job.location}</span>
                      </div>

                      <h3 className="font-display text-lg sm:text-2xl font-semibold tracking-tight text-white group-hover:text-sky-200 transition-colors leading-snug headline-balance break-words">
                        <button
                          type="button"
                          onClick={() => onSelectJob(job.slug)}
                          className="text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 rounded-sm"
                        >
                          {job.title}
                        </button>
                      </h3>

                      <p className="text-sm sm:text-[15px] leading-[1.75] text-white/78 max-w-3xl break-words">
                        {job.shortDescription}
                      </p>

                      {/* Clean unboxed typographic technical tags */}
                      <div className="pt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-wave-200 bidi-ltr justify-start">
                        {job.tags.map((tag, idx) => (
                          <React.Fragment key={tag}>
                            {idx > 0 && (
                              <span aria-hidden="true" className="text-white/30">
                                /
                              </span>
                            )}
                            <span className="font-medium text-wave-100">
                              {tag}
                            </span>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-3 flex flex-col items-stretch sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-end lg:justify-start gap-3 sm:gap-4 w-full min-w-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/12">
                      <span className="text-xs font-medium text-sky-300 leading-snug lg:text-right">
                        {job.accentLabel}
                      </span>

                      <PrecisionButton
                        variant="primary"
                        onClick={() => onSelectJob(job.slug)}
                        className="w-full sm:w-auto min-h-[44px]"
                      >
                        <span>{copy.positions.viewPositionCta}</span>
                        <ArrowRight
                          className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </PrecisionButton>
                    </div>
                  </div>
                </article>
                );
              })}
            </div>
          )}

          {/* Section 4: Recruitment Team Contact */}
          <div className="pt-6 sm:pt-8">
            <div className="relative overflow-hidden rounded-2xl border border-sky-300/25 bg-[#071320] text-white p-5 sm:p-12 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)] optical-corner-frame">
              <img
                src={greenWaterfallUrl}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-32"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06121e]/94 via-[#082036]/86 to-[#06121e]/90"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 optical-grid-dark opacity-45"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-sky-200/12 to-transparent animate-sheen-sweep"
              />
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
                <div className="space-y-3 max-w-2xl min-w-0">
                  <p className="text-xs font-medium text-sky-300 tracking-wide">
                    {copy.spontaneous.eyebrow}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white headline-balance break-words">
                    {copy.spontaneous.title}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-white/80">
                    {copy.spontaneous.body}
                  </p>
                  <p className="text-xs text-wave-200/85 bidi-ltr text-start break-words">
                    {CAREERS_EMAIL} · {copy.spontaneous.locationLabel}
                  </p>
                </div>

                <div className="w-full sm:w-auto shrink-0">
                  <a
                    href={buildGeneralCareerMailto(language)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3 rounded-lg text-sm font-medium text-center bg-wave-700 text-white border border-sky-300/40 hover:bg-wave-600 transition-colors whitespace-normal sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white min-h-[46px]"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{copy.spontaneous.ctaLabel}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
