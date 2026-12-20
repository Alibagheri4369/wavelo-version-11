import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SubsystemChapter } from '../i18n/translations';
import { CameraPresetId, SceneModeId } from './EyeTrackerScene';
import { PrecisionButton } from './PrecisionButton';
import { ResilientImage } from './ResilientImage';

interface EngineeringAccordionProps {
  chapters: SubsystemChapter[];
  onInspect: (preset: CameraPresetId, mode?: SceneModeId) => void;
}

/**
 * 21st.dev / ReactBits-inspired Expanding Architectural Image Accordion.
 * Desktop renders interactive side-by-side panels that smoothly unfold at a
 * calm natural pace via GPU-composited transforms and hover-intent buffering;
 * mobile renders clean collapsible accordion rows.
 */
export const EngineeringAccordion: React.FC<EngineeringAccordionProps> = ({
  chapters,
  onInspect,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearHoverTimer = () => {
    if (hoverTimerRef.current !== null) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearHoverTimer();
  }, []);

  const handlePanelSelect = (idx: number) => {
    clearHoverTimer();
    setActiveIndex(idx);
  };

  const handlePanelHover = (idx: number) => {
    clearHoverTimer();
    if (idx === activeIndex) return;
    hoverTimerRef.current = setTimeout(() => {
      setActiveIndex(idx);
      hoverTimerRef.current = null;
    }, 75);
  };

  return (
    <div className="space-y-4">
      {/* Desktop Expanding Horizontal Image Accordion */}
      <div
        className="hidden lg:flex items-stretch gap-3 h-[470px]"
        onMouseLeave={clearHoverTimer}
      >
        {chapters.map((chapter, idx) => {
          const isOpen = idx === activeIndex;
          return (
            <div
              key={chapter.index}
              onMouseEnter={() => handlePanelHover(idx)}
              className={`group relative overflow-hidden rounded-xl border [contain:layout_paint] transform-gpu transition-[flex-grow,border-color,box-shadow] duration-[720ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[flex-grow] ${
                isOpen
                  ? 'flex-[3.4] border-wave-700/70 shadow-[0_24px_48px_-20px_rgba(8,23,38,0.35)]'
                  : 'flex-[1] border-dawn-300 shadow-none'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-label={`${chapter.index} ${chapter.title}`}
                onClick={() => handlePanelSelect(idx)}
                onFocus={() => handlePanelSelect(idx)}
                className="absolute inset-0 z-10 w-full h-full cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-wave-700"
              />
              {/* Constant-width GPU image layer prevents per-frame object-cover re-rasterization */}
              <div
                className={`pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[max(100%,740px)] h-full transform-gpu backface-hidden will-change-transform transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? 'scale-[1.035]' : 'scale-100'
                }`}
              >
                <ResilientImage
                  src={chapter.imageSrc}
                  alt={chapter.imageAlt}
                  aspectClassName="h-full w-full"
                  fallbackTitle={chapter.title}
                  priority
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* GPU-composited dimming scrim replacing expensive CSS filter:brightness */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-[#071320] transform-gpu transition-opacity duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? 'opacity-0' : 'opacity-28'
                }`}
              />

              {/* Directional dark gradient veil for WCAG AA readability */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transform-gpu transition-opacity duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen
                    ? 'bg-gradient-to-t from-[#071320]/95 via-[#071320]/58 via-50% to-[#071320]/20 opacity-100'
                    : 'bg-gradient-to-t from-[#071320]/90 via-[#071320]/45 to-[#071320]/25 opacity-95'
                }`}
              />

              {/* Panel Top Index */}
              <div className="pointer-events-none absolute top-5 left-5 right-5 z-10 flex items-center justify-between gap-2 text-xs font-medium text-wave-200">
                <span className="tabular-nums">{chapter.index}</span>
                <span
                  className={`truncate text-white/80 transition-opacity ease-out ${
                    isOpen
                      ? 'opacity-100 duration-[480ms] delay-[140ms]'
                      : 'opacity-0 duration-[220ms] delay-0'
                  }`}
                >
                  {chapter.eyebrow}
                </span>
              </div>

              {/* Persistent Crossfading Collapsed Label */}
              <div
                aria-hidden={isOpen}
                className={`pointer-events-none absolute inset-x-5 bottom-6 z-10 transition-opacity ease-out ${
                  isOpen
                    ? 'opacity-0 duration-[240ms] delay-0'
                    : 'opacity-100 duration-[420ms] delay-[140ms]'
                }`}
              >
                <h3 className="font-display text-base font-semibold text-white leading-snug line-clamp-2">
                  {chapter.title}
                </h3>
              </div>

              {/* Fixed-width Expanded Readout prevents text-wrap layout thrashing during flex resize */}
              <div
                aria-hidden={!isOpen}
                className={`pointer-events-none absolute left-6 bottom-6 z-20 w-[460px] xl:w-[540px] max-w-[calc(100%-3rem)] space-y-3.5 transform-gpu will-change-[opacity,transform] transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen
                    ? 'opacity-100 translate-y-0 duration-[560ms] delay-[140ms]'
                    : 'opacity-0 translate-y-3 duration-[240ms] delay-0'
                }`}
              >
                <h3 className="font-display text-2xl font-semibold tracking-tight text-white headline-balance">
                  {chapter.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/85">
                  {chapter.description}
                </p>
                <p className="pt-2.5 border-t border-white/15 text-xs leading-relaxed text-wave-100">
                  {chapter.motionDetail}
                </p>
                <div className="pt-1">
                  <PrecisionButton
                    variant="primary"
                    tabIndex={isOpen ? 0 : -1}
                    className={isOpen ? 'pointer-events-auto' : 'pointer-events-none'}
                    onClick={() => onInspect(chapter.preset, chapter.mode)}
                  >
                    <span>{chapter.inspectLabel}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </PrecisionButton>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile & Tablet Clean Interactive Dark Glass Accordion */}
      <div className="lg:hidden space-y-3">
        {chapters.map((chapter, idx) => {
          const isOpen = idx === activeIndex;
          return (
            <div
              key={chapter.index}
              className={`rounded-2xl border overflow-hidden transition-colors duration-200 ${
                isOpen
                  ? 'border-sky-300/40 bg-[#0d243a]/92 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.7)]'
                  : 'border-white/12 bg-[#081726]/82 hover:border-white/25'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setActiveIndex(idx)}
                className="w-full min-h-[54px] px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4 text-left"
              >
                <div className="flex items-baseline gap-3 min-w-0">
                  <span className="font-mono text-xs font-semibold text-sky-300 tabular-nums shrink-0">
                    {chapter.index}
                  </span>
                  <span className="font-display text-base font-semibold text-white line-clamp-2 leading-snug">
                    {chapter.title}
                  </span>
                </div>
                <span className="text-sm font-medium text-sky-300 shrink-0">
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              {isOpen && (
                <div className="px-4 sm:px-5 pb-4 sm:pb-5 space-y-4">
                  <div className="overflow-hidden rounded-xl border border-white/14">
                    <ResilientImage
                      src={chapter.imageSrc}
                      alt={chapter.imageAlt}
                      aspectClassName="aspect-[16/9]"
                      fallbackTitle={chapter.title}
                      className="w-full aspect-[16/9] object-cover object-center block"
                    />
                  </div>
                  <p className="text-sm leading-relaxed text-white/82">
                    {chapter.description}
                  </p>
                  <p className="text-xs leading-relaxed text-wave-200/85 pt-2 border-t border-white/12">
                    {chapter.motionDetail}
                  </p>
                  <PrecisionButton
                    variant="primary"
                    className="w-full sm:w-auto"
                    onClick={() => onInspect(chapter.preset, chapter.mode)}
                  >
                    <span>{chapter.inspectLabel}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </PrecisionButton>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
