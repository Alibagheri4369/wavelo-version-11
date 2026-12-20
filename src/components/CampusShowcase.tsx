/**
 * Interactive High Tech Campus 5 (Eindhoven) gallery showcasing the R&D studio
 * interior alongside three campus photographs with animated crossfade transitions,
 * thumbnail navigation, direct Google Maps link, and a keyboard-navigable lightbox.
 */
import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Maximize2,
  X,
} from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import htcOfficeInteriorUrl from '../assets/images/campus/studio-interior.webp';
import htcCampusHqUrl from '../assets/images/campus/waterfront.webp';
import htcCampusBuildingUrl from '../assets/images/campus/building-exterior.webp';
import htcCampusBoardwalkUrl from '../assets/images/campus/boardwalk.webp';

export const HIGH_TECH_CAMPUS_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=High+Tech+Campus+5%2C+5656+AE+Eindhoven%2C+Netherlands';

interface CampusSlide {
  id: string;
  index: string;
  src: string;
  label: string;
  title: string;
  caption: string;
  alt: string;
}

interface CampusShowcaseProps {
  hqTitle: string;
  hqLead: string;
  language?: 'en' | 'nl';
}

const SLIDES_EN: CampusSlide[] = [
  {
    id: 'interior',
    index: '01',
    src: htcOfficeInteriorUrl,
    label: 'Inside the Studio',
    title: 'Eindhoven R&D Studio Interior',
    caption:
      'Daylight optical engineering workspace overlooking the campus pond, where hardware prototyping, firmware calibration, and focus research happen side by side.',
    alt: 'Modern interior of the WaveIoT.tech R&D studio at High Tech Campus Eindhoven with oak desks, optical camera prototypes, glass meeting room, and floor-to-ceiling pond views.',
  },
  {
    id: 'strip',
    index: '02',
    src: htcCampusHqUrl,
    label: 'The Strip & Lake',
    title: 'High Tech Campus Waterfront',
    caption:
      'At the heart of Europe’s smartest square kilometer, where engineers, clinicians, and deep-tech teams meet along The Strip.',
    alt: 'Modern glass building along the water at High Tech Campus Eindhoven with researchers gathered outside on a sunny day.',
  },
  {
    id: 'architecture',
    index: '03',
    src: htcCampusBuildingUrl,
    label: 'Campus Building',
    title: 'HTC 5 & Rooftop Courtyard',
    caption:
      'Sustainable glass-and-concrete architecture with landscaped green terraces connecting our lab directly to the Eindhoven Brainport corridor.',
    alt: 'Aerial view of a modern glass office building with a landscaped rooftop garden at High Tech Campus Eindhoven.',
  },
  {
    id: 'boardwalk',
    index: '04',
    src: htcCampusBoardwalkUrl,
    label: 'Campus Grounds',
    title: 'Boardwalk & Ecosystem',
    caption:
      'Quiet green walking paths and water reflections surrounding our laboratories—designed for focused deep-work between hardware test runs.',
    alt: 'Wooden boardwalk framed by tall reeds leading toward modern office buildings across the lake at High Tech Campus Eindhoven.',
  },
];

const SLIDES_NL: CampusSlide[] = [
  {
    id: 'interior',
    index: '01',
    src: htcOfficeInteriorUrl,
    label: 'Binnen in de Studio',
    title: 'Interieur R&D-studio Eindhoven',
    caption:
      'Daglichtwerkplaats met uitzicht op de campusvijver, waar optische prototyping, firmware-kalibratie en focusonderzoek samenkomen.',
    alt: 'Modern interieur van de WaveIoT.tech R&D-studio op High Tech Campus Eindhoven met eiken bureaus, optische prototypes en uitzicht over de vijver.',
  },
  {
    id: 'strip',
    index: '02',
    src: htcCampusHqUrl,
    label: 'De Strip & Vijver',
    title: 'Waterfront High Tech Campus',
    caption:
      'In het hart van de slimste vierkante kilometer van Europa, waar ingenieurs en onderzoekers elkaar ontmoeten langs The Strip.',
    alt: 'Modern glazen gebouw aan het water op High Tech Campus Eindhoven met bezoekers buiten op een zonnige dag.',
  },
  {
    id: 'architecture',
    index: '03',
    src: htcCampusBuildingUrl,
    label: 'Campusgebouw',
    title: 'HTC 5 & Groene Daktuin',
    caption:
      'Duurzame architectuur met groene terrassen die ons laboratorium direct verbinden met de Brainport-regio in Eindhoven.',
    alt: 'Luchtfoto van een modern glazen kantoorgebouw met een aangelegde daktuin op High Tech Campus Eindhoven.',
  },
  {
    id: 'boardwalk',
    index: '04',
    src: htcCampusBoardwalkUrl,
    label: 'Campusomgeving',
    title: 'Vlonderpad & Ecosysteem',
    caption:
      'Rustige groene wandelpaden en waterpartijen rondom onze labs—ideaal voor diep geconcentreerd werk tussen testrondes door.',
    alt: 'Houten vlonderpad tussen riet met uitzicht op moderne kantoorgebouwen aan het water op High Tech Campus Eindhoven.',
  },
];

export const CampusShowcase: React.FC<CampusShowcaseProps> = ({
  hqTitle,
  hqLead,
  language = 'en',
}) => {
  const slides = language === 'nl' ? SLIDES_NL : SLIDES_EN;
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeSlide = slides[activeIndex] ?? slides[0];

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, handleNext, handlePrev]);

  const openMapLabel =
    language === 'nl' ? 'Open in Google Maps' : 'Open in Google Maps';
  const expandLabel =
    language === 'nl' ? 'Vergroot afbeelding' : 'View full size';
  const prevLabel = language === 'nl' ? 'Vorige foto' : 'Previous photo';
  const nextLabel = language === 'nl' ? 'Volgende foto' : 'Next photo';
  const closeLabel = language === 'nl' ? 'Sluiten' : 'Close';

  return (
    <div className="space-y-5">
      {/* Main Interactive Asymmetric Stage + Thumbnail Rail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Widescreen Stage */}
        <div className="lg:col-span-8 min-w-0 relative overflow-hidden rounded-2xl border border-wave-600/30 bg-[#071320] shadow-[0_28px_64px_-24px_rgba(7,19,32,0.55)] aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[470px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0.25, scale: 1.035 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.2, scale: 0.99 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 w-full h-full"
            >
              <ResilientImage
                src={activeSlide.src}
                alt={activeSlide.alt}
                aspectClassName="h-full w-full"
                fallbackTitle={activeSlide.title}
                priority
                className="w-full h-full object-cover object-center block select-none"
              />
            </motion.div>
          </AnimatePresence>

          {/* Subtle optical top hairline + measured contrast scrims */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/65 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06121e]/55 via-transparent to-[#06121e]/92"
          />

          {/* Top Bar: Quiet Index + Action Controls */}
          <div className="absolute top-4 inset-x-4 sm:top-5 sm:inset-x-5 z-10 flex items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-white/92 bg-[#06121e]/60 backdrop-blur-md border border-white/15 rounded-lg px-3 py-1.5">
              <span className="font-mono text-sky-300 tabular-nums">
                {activeSlide.index} / 0{slides.length}
              </span>
              <span aria-hidden="true" className="text-white/35">
                ·
              </span>
              <span className="truncate max-w-[160px] sm:max-w-none">
                {activeSlide.label}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={prevLabel}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#06121e]/60 backdrop-blur-md border border-white/15 text-white hover:bg-white/20 hover:border-white/35 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={nextLabel}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#06121e]/60 backdrop-blur-md border border-white/15 text-white hover:bg-white/20 hover:border-white/35 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={expandLabel}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#06121e]/60 backdrop-blur-md border border-white/15 text-white hover:bg-white/20 hover:border-white/35 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Bottom Caption Overlay */}
          <div className="absolute bottom-0 inset-x-0 z-10 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-xl space-y-1.5 min-w-0"
              >
                <h3 className="font-display text-lg sm:text-2xl font-semibold tracking-tight text-white headline-balance">
                  {activeSlide.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-white/85">
                  {activeSlide.caption}
                </p>
              </motion.div>
            </AnimatePresence>

            <a
              href={HIGH_TECH_CAMPUS_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 shrink-0 self-start sm:self-end text-xs font-medium text-sky-200 hover:text-white underline underline-offset-4 decoration-sky-300/45 hover:decoration-white transition-colors whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{openMapLabel}</span>
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Interactive Thumbnail Rail + HQ Summary Card */}
        <div className="lg:col-span-4 min-w-0 flex flex-col gap-4 justify-between">
          <div
            role="tablist"
            aria-label={hqTitle}
            className="grid grid-cols-2 lg:grid-cols-1 gap-3 flex-1"
          >
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative overflow-hidden rounded-xl border text-left flex items-center gap-3 p-2.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 ${
                    isActive
                      ? 'bg-[#08192a] border-sky-300/60 text-white shadow-[0_14px_30px_-14px_rgba(7,19,32,0.55)]'
                      : 'bg-white/90 border-wave-200 text-dawn-800 hover:border-wave-600/60 hover:bg-white'
                  }`}
                >
                  <div className="relative w-16 h-12 sm:w-20 sm:h-14 shrink-0 overflow-hidden rounded-lg bg-[#071320]">
                    <ResilientImage
                      src={slide.src}
                      alt={slide.alt}
                      aspectClassName="h-full w-full"
                      fallbackTitle={slide.label}
                      className={`w-full h-full object-cover object-center transition-transform duration-500 ease-out ${
                        isActive ? 'scale-105' : 'group-hover:scale-105'
                      }`}
                    />
                  </div>

                  <div className="min-w-0 flex-1 space-y-0.5 pr-1">
                    <div
                      className={`font-mono text-[11px] font-semibold tabular-nums ${
                        isActive ? 'text-sky-300' : 'text-wave-700'
                      }`}
                    >
                      {slide.index}
                    </div>
                    <div
                      className={`font-display text-xs sm:text-sm font-semibold leading-snug truncate ${
                        isActive ? 'text-white' : 'text-dawn-900'
                      }`}
                    >
                      {slide.label}
                    </div>
                  </div>

                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-sky-400 via-wave-600 to-sky-300"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* HQ Identity Footer Block */}
          <div className="relative overflow-hidden rounded-2xl border border-wave-600/35 bg-gradient-to-br from-[#0b233a] via-[#08192a] to-[#06121e] p-5 space-y-2 shadow-[0_18px_40px_-20px_rgba(7,19,32,0.5)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 optical-grid-dark opacity-35"
            />
            <div className="relative z-10 space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-sky-300 tabular-nums">
                <span>51.4112° N · 5.4581° E</span>
                <span>HTC 5 · NL</span>
              </div>
              <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                {hqTitle}
              </h3>
              <p className="text-xs leading-relaxed text-white/80">{hqLead}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeSlide.title}
            className="fixed inset-0 z-[100] bg-[#040c14]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="relative max-w-5xl w-full space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 text-white">
                <div className="min-w-0 space-y-0.5">
                  <p className="font-mono text-xs text-sky-300 tabular-nums">
                    {activeSlide.index} / 0{slides.length} · High Tech Campus 5, Eindhoven
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-semibold truncate">
                    {activeSlide.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label={closeLabel}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#071320] aspect-[16/10]">
                <img
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain sm:object-cover object-center"
                />
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={prevLabel}
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#06121e]/75 border border-white/20 text-white hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={nextLabel}
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#06121e]/75 border border-white/20 text-white hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <p className="text-sm text-white/80 leading-relaxed max-w-3xl">
                {activeSlide.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
