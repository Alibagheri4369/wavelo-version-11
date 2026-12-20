import React, { useEffect, useRef, useState } from 'react';
import { Building2, Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import htcCampusHqHdUrl from '../assets/images/campus/waterfront.webp';

interface InteractiveLocationCardProps {
  mapTitle: string;
  mapCta: string;
  hqImageAlt: string;
  hqImageCaption: string;
  mapTabLabel: string;
  hqTabLabel: string;
  copyAddressLabel: string;
  copiedAddressLabel: string;
}

const LOCATION_ADDRESS_FULL =
  'High Tech Campus 5, 5656 AE Eindhoven, Netherlands';
const LOCATION_MAP_IMAGE = '/assets/media/campus/eindhoven-map.webp';
const LOCATION_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=High+Tech+Campus+5%2C+5656+AE+Eindhoven%2C+Netherlands';

/**
 * Interactive Location Photo & Google Maps Card for High Tech Campus 5, Eindhoven, Netherlands.
 */
export const InteractiveLocationCard: React.FC<
  InteractiveLocationCardProps
> = ({
  mapTitle,
  mapCta,
  hqImageAlt,
  hqImageCaption,
  mapTabLabel,
  hqTabLabel,
  copyAddressLabel,
  copiedAddressLabel,
}) => {
  const [viewMode, setViewMode] = useState<'hq' | 'map'>('map');
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(LOCATION_ADDRESS_FULL);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-2xl border border-dawn-300/90 bg-white overflow-hidden shadow-xs">
      {/* Top Interactive Mode Header */}
      <div className="px-4 sm:px-6 py-3 border-b border-dawn-200 bg-dawn-50 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-dawn-900 min-w-0">
          <MapPin className="w-3.5 h-3.5 text-wave-700 shrink-0" aria-hidden="true" />
          <span className="truncate">{mapTitle}</span>
        </div>

        <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-dawn-200 border border-dawn-300">
          <button
            type="button"
            onClick={() => setViewMode('map')}
            aria-pressed={viewMode === 'map'}
            className={`min-h-[36px] px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'map'
                ? 'bg-white text-wave-800 shadow-xs'
                : 'text-dawn-600 hover:text-dawn-900'
            }`}
          >
            {mapTabLabel}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('hq')}
            aria-pressed={viewMode === 'hq'}
            className={`inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'hq'
                ? 'bg-white text-wave-800 shadow-xs'
                : 'text-dawn-600 hover:text-dawn-900'
            }`}
          >
            <Building2 className="w-3 h-3" aria-hidden="true" />
            <span>{hqTabLabel}</span>
          </button>
        </div>
      </div>

      {/* Viewport: Architectural Campus Locator Map or High Tech Campus Photo */}
      {viewMode === 'hq' ? (
        <div className="relative h-64 sm:h-72 lg:h-[320px] bg-dawn-200 overflow-hidden">
          <ResilientImage
            src={htcCampusHqHdUrl}
            alt={hqImageAlt}
            aspectClassName="h-full w-full"
            fallbackTitle="WaveIoT.tech B.V."
            className="w-full h-full object-cover block"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06121e]/88 via-[#06121e]/55 to-transparent px-4 sm:px-6 py-3">
            <p className="text-[11px] leading-snug text-white/90">
              {hqImageCaption}
            </p>
          </div>
        </div>
      ) : (
        <a
          href={LOCATION_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${mapTitle} — ${mapCta}`}
          className="group relative block h-64 sm:h-72 lg:h-[320px] bg-[#EDF3F8] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700"
        >
          <ResilientImage
            src={LOCATION_MAP_IMAGE}
            alt="Google Maps — High Tech Campus 5, 5656 AE Eindhoven, Netherlands"
            aspectClassName="h-full w-full"
            fallbackTitle="High Tech Campus 5, Eindhoven"
            className="w-full h-full object-cover object-center block transition-transform duration-700 ease-out group-hover:scale-105"
          />

          <div className="absolute bottom-3 left-3 right-3 max-w-[calc(100%-1.5rem)] w-fit truncate rounded-md bg-white/95 backdrop-blur-sm border border-dawn-300 px-2.5 py-1 text-[11px] font-medium text-dawn-800 tabular-nums shadow-xs">
            51.4112° N · 5.4581° E · High Tech Campus 5, Eindhoven
          </div>
        </a>
      )}

      {/* Footer Actions */}
      <div className="px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 border-t border-dawn-200 bg-white">
        <button
          type="button"
          onClick={handleCopyAddress}
          className="inline-flex items-center gap-1.5 min-h-[36px] text-xs text-dawn-700 hover:text-wave-800 transition-colors"
        >
          {copied ? (
            <>
              <Check
                className="w-3.5 h-3.5 text-emerald-700"
                aria-hidden="true"
              />
              <span className="font-medium text-emerald-700">
                {copiedAddressLabel}
              </span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-dawn-500" aria-hidden="true" />
              <span>{copyAddressLabel}</span>
            </>
          )}
        </button>

        <a
          href={LOCATION_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 min-h-[36px] text-xs font-medium text-wave-700 hover:text-wave-900 whitespace-nowrap shrink-0"
        >
          <span>{mapCta}</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
