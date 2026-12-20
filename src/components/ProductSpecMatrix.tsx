import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  GraduationCap,
  Lock,
  MessageSquareCode,
} from 'lucide-react';
import { CapabilityMatrixItem } from '../i18n/translations';
import { SpotlightCard } from './SpotlightCard';
import tipMotionPresetsUrl from '../assets/images/home/tip-motion-presets.webp';
import pupilScanningUrl from '../assets/images/product/pupil-scanning.webp';
import productBlueprintArchUrl from '../assets/images/product/blueprint-architecture.webp';
import productOpticsPrivacyUrl from '../assets/images/product/optics-privacy.webp';

const CAPABILITY_BACKDROPS = [
  tipMotionPresetsUrl,
  pupilScanningUrl,
  productBlueprintArchUrl,
  productOpticsPrivacyUrl,
];

interface ProductSpecMatrixProps {
  eyebrow: string;
  heading: string;
  topRightHint: string;
  interfaceNote: string;
  capabilities: CapabilityMatrixItem[];
}

const ASCII_MODES = [
  ['·', '∘', '+', '◦', '◎', '◉', '╋'],
  ['─', '╲', '╱', '┼', '╳', '◈', '╬'],
  ['.', ':', '∗', '◈', '◉', '❖', '✦'],
  ['░', '▒', '▓', '▪', '■', '◆', '❖'],
];

/**
 * Interactive System Capabilities Matrix.
 * Clicking any of the four capability cards updates the dark feature banner above it
 * (eyebrow, metric, subtext, and right-side status pill) while preserving the optical ASCII wave canvas.
 */
export const ProductSpecMatrix: React.FC<ProductSpecMatrixProps> = ({
  eyebrow,
  heading,
  topRightHint,
  interfaceNote,
  capabilities,
}) => {
  const canvasBoxRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.65, y: 0.5, inside: false });
  const activeIdxRef = useRef(0);

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    activeIdxRef.current = selectedIdx;
  }, [selectedIdx]);

  useEffect(() => {
    const el = canvasBoxRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => setVisible(entries.some((e) => e.isIntersecting)),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = canvasBoxRef.current;
    if (!canvas || !box) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let fx = 0.65;
    let fy = 0.5;

    const resize = () => {
      const rect = box.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const draw = (ms: number) => {
      const t = ms * 0.001;
      const modeIdx = activeIdxRef.current % ASCII_MODES.length;
      const glyphs = ASCII_MODES[modeIdx];

      const tx = pointerRef.current.inside
        ? pointerRef.current.x
        : 0.55 + Math.sin(t * 0.8 + modeIdx) * 0.25;
      const ty = pointerRef.current.inside
        ? pointerRef.current.y
        : 0.5 + Math.cos(t * 1.1) * 0.18;

      fx += (tx - fx) * (prefersReduced ? 1 : 0.14);
      fy += (ty - fy) * (prefersReduced ? 1 : 0.14);

      ctx.clearRect(0, 0, width, height);

      const cell = width < 640 ? 22 : 24;
      const cols = Math.ceil(width / cell);
      const rows = Math.ceil(height / cell);
      const cx = fx * width;
      const cy = fy * height;
      const radius = Math.min(width, height) * 0.56;

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '600 13px "Plus Jakarta Sans", monospace';

      for (let r = 0; r < rows; r++) {
        const py = r * cell + cell * 0.5;
        for (let c = 0; c < cols; c++) {
          const px = c * cell + cell * 0.5;
          const dist = Math.hypot(px - cx, py - cy);
          const prox = Math.max(0, 1 - dist / radius);
          const wave = 0.5 + 0.5 * Math.sin(dist * 0.05 - t * 2.5 + modeIdx);
          const e = Math.min(1, prox * 0.8 + prox * wave * 0.3);
          const g =
            glyphs[Math.min(glyphs.length - 1, Math.floor(e * glyphs.length))];

          if (prox > 0.58) {
            ctx.fillStyle =
              modeIdx === 1
                ? `rgba(125, 211, 252, ${0.46 + prox * 0.54})`
                : modeIdx === 2
                  ? `rgba(251, 191, 36, ${0.42 + prox * 0.55})`
                  : `rgba(92, 184, 245, ${0.46 + prox * 0.54})`;
          } else if (prox > 0.18) {
            ctx.fillStyle = `rgba(43, 113, 168, ${0.26 + prox * 0.5})`;
          } else {
            ctx.fillStyle = 'rgba(200, 218, 232, 0.2)';
          }

          ctx.fillText(g, px, py);
        }
      }

      if (visible && !prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    if (prefersReduced) {
      draw(0);
    } else if (visible) {
      rafId = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [visible]);

  const icons = [GraduationCap, MessageSquareCode, Activity, Lock];
  const barPcts = [100, 92, 88, 100];
  const activeCap = capabilities[selectedIdx] ?? capabilities[0];

  if (!activeCap) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1 max-w-2xl min-w-0">
          <p className="text-xs font-medium text-wave-700">{eyebrow}</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-dawn-900 headline-balance">
            {heading}
          </h2>
        </div>

        <span className="text-xs font-medium text-dawn-600">
          {topRightHint}
        </span>
      </div>

      {/* Dark Feature Banner — Active Spec */}
      <div
        ref={canvasBoxRef}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          pointerRef.current = {
            x: Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)),
            y: Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)),
            inside: true,
          };
        }}
        onPointerLeave={() => {
          pointerRef.current.inside = false;
        }}
        className="relative overflow-hidden rounded-2xl border border-wave-900/30 bg-[#081624] text-white cursor-crosshair"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#081624]/95 via-[#081624]/80 to-[#081624]/55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-transparent via-sky-300/12 to-transparent animate-scan-line"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/55 to-transparent"
        />

        <div className="relative z-10 p-5 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-6">
          <div className="space-y-1.5 max-w-xl min-w-0">
            <p className="text-xs font-mono font-semibold text-sky-300 tabular-nums break-words">
              {activeCap.bannerEyebrow}
            </p>
            <p className="font-display text-xl sm:text-2xl lg:text-[1.85rem] font-semibold tracking-tight text-white tabular-nums break-words">
              {activeCap.bigMetric}
            </p>
            <p className="text-sm text-white/82 leading-relaxed">
              {activeCap.subtext}
            </p>
          </div>

          {activeCap.rightPill && (
            <div className="flex flex-wrap items-center gap-2 max-w-full sm:shrink-0">
              <div className="px-4 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-sky-300/30 text-xs font-medium text-wave-100 tabular-nums max-w-full break-words">
                {activeCap.rightPill}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Four Clickable Bottom Capability Cards — Rich Dark & Wave Optical Glass */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {capabilities.map((cap, idx) => {
          const Icon = icons[idx % icons.length];
          const isSelected = idx === selectedIdx;
          const pct = barPcts[idx % barPcts.length];
          return (
            <button
              key={cap.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              aria-pressed={isSelected}
              className="w-full h-full min-w-0 flex text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 rounded-2xl"
            >
              <SpotlightCard
                variant={isSelected ? 'wave' : 'dark'}
                backgroundImage={CAPABILITY_BACKDROPS[idx % CAPABILITY_BACKDROPS.length]}
                backdropOpacity={isSelected ? 0.56 : 0.36}
                scrimStyle="deep"
                className={`w-full p-4 sm:p-5 min-h-[185px] h-full flex flex-col justify-between gap-4 transition-all duration-200 ${
                  isSelected
                    ? 'ring-2 ring-sky-300/70 -translate-y-0.5 shadow-[0_20px_42px_-16px_rgba(22,70,109,0.6)]'
                    : 'hover:-translate-y-0.5'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-xl border transition-colors ${
                        isSelected
                          ? 'bg-sky-300/20 border-sky-300/60 text-sky-200'
                          : 'bg-white/8 border-white/15 text-wave-200'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-wave-200/85 tabular-nums">
                      {cap.index}
                    </span>
                  </div>

                  <span className="block font-display text-base font-semibold text-white break-words">
                    {cap.cardTitle}
                  </span>

                  <p className="text-xs leading-relaxed text-white/78">
                    {cap.cardDescription}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/12">
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#38bdf8] via-[#7dd3fc] to-[#bae6fd]'
                          : 'bg-wave-200/40'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </SpotlightCard>
            </button>
          );
        })}
      </div>

      <p className="text-xs text-dawn-600">{interfaceNote}</p>
    </div>
  );
};
