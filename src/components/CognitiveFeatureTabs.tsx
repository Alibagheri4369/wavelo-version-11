import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { CognitiveTabItem } from '../i18n/translations';
import pupilScanningUrl from '../assets/images/product/pupil-scanning.webp';
import liveGazeWorkstationUrl from '../assets/images/product/live-gaze-workstation.webp';
import monitorCameraCleanUrl from '../assets/images/product/monitor-camera-clean.webp';
import productOpticsPrivacyUrl from '../assets/images/product/optics-privacy.webp';

interface CognitiveFeatureTabsProps {
  eyebrow: string;
  heading: string;
  body: string;
  tabs: CognitiveTabItem[];
}

const TAB_BACKDROPS = [
  pupilScanningUrl,
  liveGazeWorkstationUrl,
  monitorCameraCleanUrl,
  productOpticsPrivacyUrl,
];

/**
 * Interactive Feature Strip with WAI-ARIA compliant tablist (COACH, ONBOARDING, ATTENTION, PRIVACY).
 * Supports click selection as well as ArrowLeft / ArrowRight / Home / End keyboard navigation.
 */
export const CognitiveFeatureTabs: React.FC<CognitiveFeatureTabsProps> = ({
  eyebrow,
  heading,
  body,
  tabs,
}) => {
  const [activeId, setActiveId] = useState<CognitiveTabItem['id']>(
    tabs[0]?.id ?? 'coach'
  );
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeIndex = Math.max(
    0,
    tabs.findIndex((t) => t.id === activeId)
  );
  const activeTab = tabs[activeIndex] ?? tabs[0];
  const activeBackdrop = TAB_BACKDROPS[activeIndex % TAB_BACKDROPS.length];

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + tabs.length) % tabs.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = tabs.length - 1;
    }
    if (nextIdx !== null && tabs[nextIdx]) {
      e.preventDefault();
      setActiveId(tabs[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  if (!activeTab) return null;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-7 space-y-2.5">
          <p className="text-xs font-semibold tracking-wide text-sky-300">
            {eyebrow}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white headline-balance">
            {heading}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-white/75 max-w-2xl">
            {body}
          </p>
        </div>

        {/* Accessible Dark Glass Segmented Tablist with Sliding Pill */}
        <div className="lg:col-span-5 min-w-0 flex lg:justify-end">
          <div
            role="tablist"
            aria-label={heading}
            className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center gap-1.5 sm:gap-1 p-1.5 w-full sm:w-auto rounded-xl bg-white/6 backdrop-blur-md border border-white/15"
          >
            {tabs.map((tab, idx) => {
              const selected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`feature-tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`feature-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`relative min-h-[40px] sm:min-h-[38px] min-w-0 px-3 sm:px-3.5 py-2 rounded-lg text-xs font-semibold tracking-wide transition-colors whitespace-normal sm:whitespace-nowrap text-center leading-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                    selected
                      ? 'text-white'
                      : 'text-wave-200/80 hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="cognitive-active-tab-pill"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#1d5b8c] to-[#2b71a8] border border-sky-300/45 shadow-[0_8px_22px_-8px_rgba(56,189,248,0.65)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Image-Backed Dark Optical Tabpanel */}
      <div
        id={`feature-panel-${activeTab.id}`}
        role="tabpanel"
        aria-labelledby={`feature-tab-${activeTab.id}`}
        className="relative overflow-hidden rounded-2xl border border-sky-300/20 bg-[#081624] min-h-[290px] sm:min-h-[310px] shadow-[0_28px_70px_-28px_rgba(0,0,0,0.85)] optical-corner-frame"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activeTab.id}
            src={activeBackdrop}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.42, scale: 1.01 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Measured contrast scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06121e]/94 via-[#091e33]/84 to-[#06121e]/78"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 optical-grid-dark opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-sky-300/12 to-transparent animate-scan-line"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/60 to-transparent"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 p-5 sm:p-9 lg:p-11 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center"
          >
            <div className="lg:col-span-6 min-w-0 space-y-3.5">
              <div className="flex items-center gap-3 text-xs font-mono font-semibold text-sky-300 tracking-wide">
                <span className="tabular-nums">0{activeIndex + 1}</span>
                <span aria-hidden="true" className="h-px w-8 bg-sky-300/50 shrink-0" />
                <span className="break-words">{activeTab.label}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-[1.65rem] font-semibold text-white headline-balance leading-snug break-words">
                {activeTab.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-white/82">
                {activeTab.summary}
              </p>
            </div>

            <ul className="lg:col-span-6 min-w-0 space-y-3">
              {activeTab.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 min-w-0 break-words rounded-xl bg-white/[0.06] backdrop-blur-md border border-white/12 px-4 py-3 text-sm text-white/90 hover:bg-white/[0.1] hover:border-sky-300/30 transition-colors"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-sky-300 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 break-words">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
