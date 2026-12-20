import React from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Box,
  Cpu,
  Globe,
  Layers,
  Package,
  Palette,
  Sparkles,
} from 'lucide-react';
import { ArchitectureLayerItem } from '../i18n/translations';
import { SpotlightCard } from './SpotlightCard';
import tipCameraOrbitUrl from '../assets/images/home/tip-camera-orbit.webp';
import tipMotionPresetsUrl from '../assets/images/home/tip-motion-presets.webp';
import productBlueprintArchUrl from '../assets/images/product/blueprint-architecture.webp';
import pupilScanningUrl from '../assets/images/product/pupil-scanning.webp';
import netherlandsOfficeUrl from '../assets/images/about/netherlands-office.webp';
import careersEmbeddedFirmwareUrl from '../assets/images/careers/embedded-firmware.webp';

const LAYER_BACKDROPS = [
  tipCameraOrbitUrl,
  tipMotionPresetsUrl,
  productBlueprintArchUrl,
  pupilScanningUrl,
  netherlandsOfficeUrl,
  careersEmbeddedFirmwareUrl,
];

interface WebsiteSystemArchitectureProps {
  eyebrow: string;
  heading: string;
  lead: string;
  layers: ArchitectureLayerItem[];
  transparencyHeading: string;
  transparencyLead: string;
  notImplementedItems: string[];
  connectsToLayerPrefix?: string;
}

const LAYER_ICONS = [Layers, Palette, Box, Sparkles, Globe, Package];

/**
 * Verified Website Software Architecture Section.
 * Documents the exact 6 frontend software layers present in this repository
 * and explicitly distinguishes them from unimplemented Edge-AI / backend systems.
 */
export const WebsiteSystemArchitecture: React.FC<
  WebsiteSystemArchitectureProps
> = ({
  eyebrow,
  heading,
  lead,
  layers,
  transparencyHeading,
  transparencyLead,
  notImplementedItems,
  connectsToLayerPrefix = '→ Connects to layer ',
}) => {
  return (
    <div className="space-y-9">
      <div className="max-w-3xl space-y-2.5">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-300">
          <Cpu className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white headline-balance">
          {heading}
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-white/75">
          {lead}
        </p>
      </div>

      {/* Connected Six-Layer Architecture Grid — Alternating Dark & Wave Blueprint Glass */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {layers.map((layer, idx) => {
          const Icon = LAYER_ICONS[idx % LAYER_ICONS.length];
          const variant = idx % 2 === 0 ? 'dark' : 'wave';
          return (
            <motion.div
              key={layer.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.4,
                delay: (idx % 3) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="min-w-0"
            >
              <SpotlightCard
                variant={variant}
                backgroundImage={LAYER_BACKDROPS[idx % LAYER_BACKDROPS.length]}
                backdropOpacity={0.34}
                scrimStyle="deep"
                className="p-5 sm:p-6 min-h-[210px] h-full"
              >
                <div className="h-full flex flex-col justify-between gap-4">
                  <div className="space-y-3 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-sky-400/12 border border-sky-300/25 text-sky-200 shrink-0">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-sky-300 tabular-nums">
                        {layer.index}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-display text-base font-semibold text-white break-words">
                        {layer.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-wave-200 break-words">
                        {layer.technology}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed text-white/78 break-words">
                      {layer.responsibility}
                    </p>
                  </div>

                  {idx < layers.length - 1 && (
                    <div className="pt-2.5 border-t border-white/12 text-[11px] font-mono text-sky-200/80 tabular-nums">
                      {connectsToLayerPrefix}0{idx + 2}
                    </div>
                  )}
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>

      {/* Architecture Transparency Boundary Panel — Dark Frosted Slate */}
      <div className="relative overflow-hidden rounded-2xl border border-amber-300/25 bg-[#061320]/90 backdrop-blur-md p-5 sm:p-7 space-y-3.5 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.75)] optical-corner-frame">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 optical-grid-dark opacity-25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/55 to-transparent"
        />
        <div className="relative z-10 flex items-center gap-2.5 text-xs font-semibold text-amber-200">
          <AlertCircle className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
          <span>{transparencyHeading}</span>
        </div>
        <p className="relative z-10 text-xs sm:text-sm text-white/80 leading-relaxed max-w-3xl">
          {transparencyLead}
        </p>
        <ul className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1">
          {notImplementedItems.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 min-w-0 break-words rounded-xl bg-white/[0.05] border border-white/10 px-3.5 py-2.5 text-xs text-white/85"
            >
              <span
                aria-hidden="true"
                className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-300/75 shrink-0"
              />
              <span className="min-w-0 break-words">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
