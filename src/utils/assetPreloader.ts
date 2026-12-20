// Centralized image & 3D asset memory cache + priority idle preloader.
// Ensures cached WebP assets mount smoothly without blocking initial route paint.

export const decodedImageCache = new Set<string>();
const inFlightPreloads = new Map<string, Promise<void>>();

import homeCameraMonitorUrl from '../assets/images/home/hero-workstation.webp';
import productHeroCameraUrl from '../assets/images/product/hero-curved-monitor.webp';
import aboutHeroEindhovenUrl from '../assets/images/about/hero-eindhoven.webp';
import aboutStudioAtelierUrl from '../assets/images/about/studio-atelier.webp';
import waveiotNetherlandsOfficeUrl from '../assets/images/about/netherlands-office.webp';
import waveiotPupilScanningUrl from '../assets/images/product/pupil-scanning.webp';
import waveiotMonitorMountedCameraUrl from '../assets/images/product/monitor-camera-clean.webp';
import waveiotLiveGazeWorkstationUrl from '../assets/images/product/live-gaze-workstation.webp';
import teamMember1Url from '../assets/images/team/member-1.webp';
import teamMember2Url from '../assets/images/team/member-2.webp';
import teamMember3Url from '../assets/images/team/member-3.webp';
import teamMember4Url from '../assets/images/team/member-4.webp';
import careersHeroOpticsUrl from '../assets/images/careers/hero-optics.webp';
import careersHeroOpticsMobileUrl from '../assets/images/careers/hero-optics-mobile.webp';
import tipCameraOrbitUrl from '../assets/images/home/tip-camera-orbit.webp';
import tipMotionPresetsUrl from '../assets/images/home/tip-motion-presets.webp';
import careersEmbeddedFirmwareUrl from '../assets/images/careers/embedded-firmware.webp';
import careersHardwareGrowthUrl from '../assets/images/careers/hardware-growth.webp';
import productOpticsPrivacyUrl from '../assets/images/product/optics-privacy.webp';
import productBlueprintArchUrl from '../assets/images/product/blueprint-architecture.webp';
import htcOfficeInteriorUrl from '../assets/images/campus/studio-interior.webp';
import htcCampusHqUrl from '../assets/images/campus/waterfront.webp';
import htcCampusBuildingUrl from '../assets/images/campus/building-exterior.webp';
import htcCampusBoardwalkUrl from '../assets/images/campus/boardwalk.webp';

export const CRITICAL_ASSETS = [
  homeCameraMonitorUrl,
  '/assets/media/brand/waveiot-logo-white.webp',
  '/assets/media/brand/waveiot-logo-dark.webp',
];

export const SECONDARY_ASSETS = [
  productHeroCameraUrl,
  aboutHeroEindhovenUrl,
  aboutStudioAtelierUrl,
  waveiotNetherlandsOfficeUrl,
  waveiotPupilScanningUrl,
  waveiotMonitorMountedCameraUrl,
  waveiotLiveGazeWorkstationUrl,
  teamMember1Url,
  teamMember2Url,
  teamMember3Url,
  teamMember4Url,
  tipCameraOrbitUrl,
  tipMotionPresetsUrl,
  careersEmbeddedFirmwareUrl,
  careersHardwareGrowthUrl,
  productOpticsPrivacyUrl,
  productBlueprintArchUrl,
  '/assets/media/walkthrough/pupil-optics-lens.webp',
  '/assets/media/walkthrough/rail-hardware-flatlay.webp',
  '/assets/media/walkthrough/triple-monitor-rig.webp',
  htcCampusBuildingUrl,
  htcCampusHqUrl,
  htcCampusBoardwalkUrl,
  '/assets/media/campus/eindhoven-map.webp',
  htcOfficeInteriorUrl,
];

function isConstrainedNetwork(): boolean {
  if (typeof navigator === 'undefined') return false;
  const conn = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;
  if (!conn) return false;
  if (conn.saveData) return true;
  return (
    conn.effectiveType === 'slow-2g' ||
    conn.effectiveType === '2g' ||
    conn.effectiveType === '3g'
  );
}

export function preloadImageAsset(src: string): Promise<void> {
  if (!src || decodedImageCache.has(src)) {
    return Promise.resolve();
  }
  const existing = inFlightPreloads.get(src);
  if (existing) return existing;

  const p = new Promise<void>((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    const finalize = () => {
      decodedImageCache.add(src);
      inFlightPreloads.delete(src);
      resolve();
    };
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(finalize).catch(finalize);
      } else {
        finalize();
      }
    };
    img.onerror = () => {
      inFlightPreloads.delete(src);
      resolve();
    };
    img.src = src;
    if (img.complete && img.naturalWidth > 0) {
      finalize();
    }
  });

  inFlightPreloads.set(src, p);
  return p;
}

let warmStarted = false;

export function warmSiteAssetsInBackground(): void {
  if (typeof window === 'undefined' || warmStarted) return;
  warmStarted = true;

  const criticalTasks = CRITICAL_ASSETS.map((src) => preloadImageAsset(src));

  const scheduleIdle = (fn: () => void) => {
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    if (typeof w.requestIdleCallback === 'function') {
      w.requestIdleCallback(fn, { timeout: 3500 });
    } else {
      window.setTimeout(fn, 800);
    }
  };

  const runAfterPageLoad = (fn: () => void) => {
    if (document.readyState === 'complete') {
      scheduleIdle(fn);
      return;
    }
    window.addEventListener('load', () => scheduleIdle(fn), { once: true });
  };

  void Promise.allSettled(criticalTasks).then(() => {
    if (isConstrainedNetwork()) return;

    runAfterPageLoad(() => {
      const isMobile = window.matchMedia('(max-width: 767px)').matches;
      const assetsToWarm = [
        ...SECONDARY_ASSETS,
        isMobile ? careersHeroOpticsMobileUrl : careersHeroOpticsUrl,
      ];

      // Bounded 2-worker idle queue avoids saturating HTTP/2 while warming fast WebP assets
      let idx = 0;
      const CONCURRENCY = 2;
      const runWorker = () => {
        if (idx >= assetsToWarm.length) return;
        const src = assetsToWarm[idx++];
        void preloadImageAsset(src).finally(() => {
          scheduleIdle(runWorker);
        });
      };
      for (let w = 0; w < CONCURRENCY; w++) {
        runWorker();
      }
    });
  });
}
