import React, { useState } from 'react';
import { BrainCircuit, Compass, Monitor, Sliders } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';
import monitorCameraCleanUrl from '../assets/images/product/monitor-camera-clean.webp';
import pupilScanningUrl from '../assets/images/product/pupil-scanning.webp';
import productBlueprintArchUrl from '../assets/images/product/blueprint-architecture.webp';

interface DofCardItem {
  index: string;
  title: string;
  axisLabel: string;
  description: string;
  widgetLabel: string;
}

interface ProductDofBentoProps {
  kinematicsEyebrow: string;
  kinematicsTitle: string;
  kinematicsBody: string;
  ergonomicSpanLabel: string;
  dofCards: DofCardItem[];
  language?: 'en' | 'nl';
}

type DisplayZoneId = 'LEFT' | 'CENTER' | 'RIGHT';
type ReadingTopicId = 'code' | 'math' | 'specs';

const ZONE_META: Record<
  DisplayZoneId,
  { mm: number; labelEn: string; labelNl: string }
> = {
  LEFT: { mm: -380, labelEn: 'LEFT', labelNl: 'LINKS' },
  CENTER: { mm: 0, labelEn: 'CENTER', labelNl: 'MIDDEN' },
  RIGHT: { mm: 380, labelEn: 'RIGHT', labelNl: 'RECHTS' },
};

const TOPIC_DEMO: Record<
  ReadingTopicId,
  { labelEn: string; labelNl: string; demoScore: string; focusBar: number }
> = {
  code: { labelEn: 'Code', labelNl: 'Code', demoScore: '92 / 100', focusBar: 92 },
  math: {
    labelEn: 'Math',
    labelNl: 'Wiskunde',
    demoScore: '86 / 100',
    focusBar: 86,
  },
  specs: {
    labelEn: 'Specs',
    labelNl: 'Specs',
    demoScore: '95 / 100',
    focusBar: 95,
  },
};

/**
 * Cognitive & Kinematic Architecture Cards.
 * Restores both the continuous +/-540 mm linear rail range slider + X-AXIS carriage
 * AND the interactive 2-axis gimbal pointer crosshair alongside the Display Zone
 * and Reading Analytics selectors.
 */
export const ProductDofBento: React.FC<ProductDofBentoProps> = ({
  kinematicsEyebrow,
  kinematicsTitle,
  kinematicsBody,
  ergonomicSpanLabel,
  dofCards,
  language = 'en',
}) => {
  const [railMm, setRailMm] = useState<number>(0);
  const [activeTopic, setActiveTopic] = useState<ReadingTopicId>('code');
  const [gimbal, setGimbal] = useState<{ yaw: number; pitch: number }>({
    yaw: 0,
    pitch: -8,
  });

  const isNl = language === 'nl';
  const card1 = dofCards[0];
  const card2 = dofCards[1];
  const topicInfo = TOPIC_DEMO[activeTopic];

  const spanPct = Math.round(((railMm + 540) / 1080) * 100);
  const activeZone: DisplayZoneId =
    railMm <= -180 ? 'LEFT' : railMm >= 180 ? 'RIGHT' : 'CENTER';

  const handleZoneClick = (zone: DisplayZoneId) => {
    setRailMm(ZONE_META[zone].mm);
  };

  const handleGimbalMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.max(
      -1,
      Math.min(1, ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1)
    );
    const ny = Math.max(
      -1,
      Math.min(1, ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1)
    );
    setGimbal({
      yaw: Math.round(nx * 32),
      pitch: Math.round(-11 - ny * 11),
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
      {/* Left Architectural Thesis Column */}
      <div className="lg:col-span-4 min-w-0 flex flex-col justify-between gap-6 lg:pr-6 lg:border-r lg:border-wave-200/80">
        <div className="space-y-3.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-wave-700">
            <Sliders className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{kinematicsEyebrow}</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-dawn-900 headline-balance leading-tight">
            {kinematicsTitle}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-dawn-700">
            {kinematicsBody}
          </p>
        </div>

        {/* Multi-Screen Ergonomic Span Indicator — Dark Optical Readout */}
        <div className="relative overflow-hidden rounded-2xl optical-glass-dark p-4 sm:p-5 space-y-3.5 text-white optical-corner-frame">
          <img
            src={productBlueprintArchUrl}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#06121e]/92 via-[#091e33]/82 to-[#06121e]/92"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 optical-grid-dark opacity-30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/60 to-transparent"
          />
          <div className="relative z-10 flex items-start justify-between gap-2 text-xs">
            <span className="font-medium text-wave-100 leading-snug">
              {ergonomicSpanLabel}
            </span>
          </div>
          <div className="relative z-10 h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#1d5b8c] via-[#3ea0e8] to-[#7dd3fc] transition-all duration-150"
              style={{ width: `${Math.max(4, spanPct)}%` }}
            />
          </div>
          <div className="relative z-10 flex items-center justify-between text-[11px] text-wave-200/85 tabular-nums">
            <span>-540 mm</span>
            <span className="font-semibold text-sky-200">
              {railMm > 0 ? `+${railMm}` : railMm} mm ({isNl ? 'Demo' : 'Demo'})
            </span>
            <span>+540 mm</span>
          </div>
        </div>
      </div>

      {/* Right Connected Architecture Cards */}
      <div className="lg:col-span-8 min-w-0 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 01: Mechanical Multi-Screen Tracking (Zone Selector + Tactile +/-540 mm Linear Rail Slider) */}
        {card1 && (
          <SpotlightCard
            variant="dark"
            backgroundImage={monitorCameraCleanUrl}
            className="p-5 sm:p-6 min-w-0 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono font-semibold text-sky-300 tabular-nums">
                  {card1.index}
                </span>
                <span className="text-[11px] font-medium text-wave-200 tabular-nums break-words">
                  {card1.axisLabel}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-white break-words">
                {card1.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/80">
                {card1.description}
              </p>
            </div>

            <div className="rounded-xl bg-[#050f19]/82 backdrop-blur-md border border-white/14 p-3.5 sm:p-4 space-y-3.5 min-w-0">
              <div className="flex items-center justify-between gap-2 text-[11px] text-wave-200 min-w-0">
                <span className="inline-flex items-center gap-1.5 font-medium min-w-0">
                  <Monitor className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
                  <span className="truncate">{card1.widgetLabel}</span>
                </span>
                <span className="font-semibold text-sky-200 tabular-nums shrink-0">
                  {railMm > 0 ? `+${railMm}` : railMm} mm
                </span>
              </div>

              {/* Zone quick-jump buttons */}
              <div className="grid grid-cols-3 gap-1.5" role="group" aria-label={card1.widgetLabel}>
                {(['LEFT', 'CENTER', 'RIGHT'] as DisplayZoneId[]).map((zone) => {
                  const selected = activeZone === zone;
                  const meta = ZONE_META[zone];
                  return (
                    <button
                      key={zone}
                      type="button"
                      onClick={() => handleZoneClick(zone)}
                      aria-pressed={selected}
                      className={`py-1.5 px-1.5 sm:px-2 min-h-[38px] min-w-0 truncate rounded-lg text-[10.5px] sm:text-[11px] font-semibold border transition-colors ${
                        selected
                          ? 'bg-[#1D5B8C] border-sky-300/75 text-white shadow-[0_0_16px_-4px_rgba(91,176,240,0.6)]'
                          : 'bg-white/6 border-white/15 text-wave-200 hover:bg-white/12'
                      }`}
                    >
                      {isNl ? meta.labelNl : meta.labelEn}
                    </button>
                  );
                })}
              </div>

              {/* Restored Tactile Mechanical Linear Rail Track + Moving CNC Carriage */}
              <div className="space-y-2 pt-0.5">
                <div className="relative h-9 rounded-lg bg-[#0d2236]/90 border border-white/12 px-3 flex items-center overflow-hidden">
                  <div className="h-1.5 w-full rounded-full bg-slate-700/80 relative">
                    <div
                      aria-hidden="true"
                      className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-[#1D5B8C] border border-sky-300/80 text-[9px] font-semibold text-white tracking-wide shadow-[0_0_12px_rgba(91,176,240,0.55)] transition-all duration-100 pointer-events-none select-none"
                      style={{ left: `${Math.max(10, Math.min(90, spanPct))}%` }}
                    >
                      X-AXIS
                    </div>
                  </div>
                </div>

                <label htmlFor="dof-linear-rail-slider" className="sr-only">
                  {isNl
                    ? 'Schuif lineaire railpositie van -540 tot +540 mm'
                    : 'Slide linear rail position from -540 to +540 mm'}
                </label>
                <input
                  id="dof-linear-rail-slider"
                  type="range"
                  min={-540}
                  max={540}
                  step={10}
                  value={railMm}
                  onChange={(e) => setRailMm(Number(e.target.value))}
                  className="w-full accent-[#5bb0f0] cursor-pointer h-1.5 bg-slate-700 rounded-lg"
                />
              </div>

              <p className="text-[10px] text-wave-200/75">
                {isNl
                  ? 'Interactieve raildemonstratie · geen live hardwaremeting'
                  : 'Interactive rail demonstration · not a live hardware measurement'}
              </p>
            </div>
          </SpotlightCard>
        )}

        {/* Card 02: Cognitive Intelligence & Reading Analytics + Interactive 2-Axis Gimbal Dial */}
        {card2 && (
          <SpotlightCard
            variant="wave"
            backgroundImage={pupilScanningUrl}
            className="p-5 sm:p-6 min-w-0 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono font-semibold text-sky-300 tabular-nums">
                  {card2.index}
                </span>
                <span className="text-[11px] font-medium text-wave-200 tabular-nums break-words">
                  {card2.axisLabel}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-white break-words">
                {card2.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/80">
                {card2.description}
              </p>
            </div>

            <div className="rounded-xl bg-[#050f19]/82 backdrop-blur-md border border-white/14 p-3.5 sm:p-4 space-y-3 min-w-0">
              <div className="flex items-center justify-between gap-2 text-[11px] text-wave-200 tabular-nums min-w-0">
                <span className="inline-flex items-center gap-1.5 font-medium min-w-0">
                  <BrainCircuit className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
                  <span className="truncate">{card2.widgetLabel}</span>
                </span>
                <span className="font-semibold text-sky-200 shrink-0 break-words">
                  {topicInfo.demoScore}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-1.5" role="group" aria-label={card2.widgetLabel}>
                {(['code', 'math', 'specs'] as ReadingTopicId[]).map((topic) => {
                  const selected = activeTopic === topic;
                  const meta = TOPIC_DEMO[topic];
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setActiveTopic(topic)}
                      aria-pressed={selected}
                      className={`py-1.5 px-1.5 sm:px-2 min-h-[38px] min-w-0 truncate rounded-lg text-[10.5px] sm:text-[11px] font-semibold border transition-colors ${
                        selected
                          ? 'bg-[#1D5B8C] border-sky-300/70 text-white'
                          : 'bg-white/5 border-white/15 text-wave-200 hover:bg-white/10'
                      }`}
                    >
                      {isNl ? meta.labelNl : meta.labelEn}
                    </button>
                  );
                })}
              </div>

              <div className="h-1.5 w-full rounded-full bg-slate-700 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#1d5b8c] to-[#6ec4ff] transition-all duration-300"
                  style={{ width: `${topicInfo.focusBar}%` }}
                />
              </div>

              {/* Restored Interactive 2-Axis Gimbal Crosshair Dial */}
              <div
                tabIndex={0}
                role="slider"
                aria-valuemin={-32}
                aria-valuemax={32}
                aria-valuenow={gimbal.yaw}
                aria-valuetext={`${isNl ? 'Pan' : 'Yaw'} ${gimbal.yaw}°, Tilt ${gimbal.pitch}°`}
                onPointerMove={handleGimbalMove}
                onPointerDown={handleGimbalMove}
                onPointerLeave={() => setGimbal({ yaw: 0, pitch: -8 })}
                onKeyDown={(e) => {
                  const step = 4;
                  if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    setGimbal((g) => ({ ...g, yaw: Math.min(32, g.yaw + step) }));
                  } else if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    setGimbal((g) => ({ ...g, yaw: Math.max(-32, g.yaw - step) }));
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setGimbal((g) => ({ ...g, pitch: Math.min(0, g.pitch + 2) }));
                  } else if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setGimbal((g) => ({ ...g, pitch: Math.max(-22, g.pitch - 2) }));
                  } else if (e.key === 'Home') {
                    e.preventDefault();
                    setGimbal({ yaw: 0, pitch: -8 });
                  }
                }}
                aria-label={
                  isNl
                    ? 'Interactieve 2-assige gimbal richtzone (±32 graden / -22 graden)'
                    : 'Interactive 2-axis gimbal aim pad (±32 degrees / -22 degrees)'
                }
                className="relative h-20 rounded-lg border border-white/12 bg-[#0d2236] overflow-hidden cursor-crosshair select-none flex items-center justify-between gap-2 px-2.5 sm:px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <div className="relative z-10 min-w-0 space-y-0.5 pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-sky-200">
                    <Compass className="w-3 h-3 text-sky-300 shrink-0" aria-hidden="true" />
                    <span className="truncate">{isNl ? 'Richt Gimbal-as' : 'Aim Gimbal Axis'}</span>
                  </span>
                  <div className="text-[11px] font-semibold text-white tabular-nums break-words">
                    {isNl ? 'Pan' : 'Yaw'}{' '}
                    {gimbal.yaw > 0 ? `+${gimbal.yaw}` : gimbal.yaw}° · Tilt{' '}
                    {gimbal.pitch}°
                  </div>
                </div>

                {/* Live moving target reticle */}
                <div
                  aria-hidden="true"
                  className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-sky-300/35 bg-[#091827]/70 flex items-center justify-center shrink-0 pointer-events-none"
                >
                  <div className="absolute inset-x-0 h-px bg-sky-300/20" />
                  <div className="absolute inset-y-0 w-px bg-sky-300/20" />
                  <div
                    className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(91,176,240,0.85)] transition-transform duration-75"
                    style={{
                      transform: `translate(${(gimbal.yaw / 32) * 18}px, ${((-gimbal.pitch - 11) / 11) * 18}px)`,
                    }}
                  />
                </div>
              </div>

              <p className="text-[10px] text-wave-300/80">
                {isNl
                  ? 'Illustratieve simulatieweergave · ±32° / -22° gimbalbereik'
                  : 'Illustrative simulation preview · ±32° / -22° gimbal span'}
              </p>
            </div>
          </SpotlightCard>
        )}
      </div>
    </div>
  );
};
