import * as THREE from 'three';
import {
  getMonitorLayoutMetrics,
  MonitorLayoutSpec,
  TRIPLE_MONITOR_LAYOUT,
} from './mouseCursorController';

export interface WorkstationSceneDimensions {
  curveRadius: number;
  arcCenterZ: number;
  monitorStepAngle: number;
  chassisArcAngle: number;
  monitorCenterY: number;
  monitorHeight: number;
  bezelTop: number;
  bezelBot: number;
  cameraMountY: number;
  railHalfX: number;
}

export interface ResponsiveCameraPose {
  position: THREE.Vector3;
  target: THREE.Vector3;
  fov: number;
  isResponsiveMobile: boolean;
}

export const DESKTOP_FOV_DEG = 45;
export const DESKTOP_BEHIND_POS = new THREE.Vector3(0.32, 0.96, 2.04);
export const DESKTOP_BEHIND_TARGET = new THREE.Vector3(0.0, 0.36, -0.16);

export function buildWorkstationDimensionsFromLayout(
  layout: MonitorLayoutSpec = TRIPLE_MONITOR_LAYOUT
): WorkstationSceneDimensions {
  const metrics = getMonitorLayoutMetrics(layout);
  return {
    curveRadius: layout.curveRadius,
    arcCenterZ: layout.arcCenterZ,
    monitorStepAngle: metrics.monitorStepAngle,
    chassisArcAngle: metrics.chassisArcAngle,
    monitorCenterY: layout.screenCenterY,
    monitorHeight: layout.screenHeight,
    bezelTop: layout.bezelTop,
    bezelBot: layout.bezelBot,
    cameraMountY: metrics.cameraMountY,
    railHalfX: layout.railHalfX,
  };
}

export const DEFAULT_WORKSTATION_DIMENSIONS: WorkstationSceneDimensions =
  buildWorkstationDimensionsFromLayout(TRIPLE_MONITOR_LAYOUT);

/**
 * Computes exact world-space bounding corner points for all three curved monitors,
 * overhead aluminum rail, eye-tracker camera rig, hologram banner, and seated operator.
 */
export function buildWorkstationFitPoints(
  dims: WorkstationSceneDimensions = DEFAULT_WORKSTATION_DIMENSIONS
): {
  monitorAndDevicePoints: THREE.Vector3[];
  fullCompositionPoints: THREE.Vector3[];
} {
  const halfArrayAngle = dims.monitorStepAngle + dims.chassisArcAngle * 0.5;
  const outerSin = Math.sin(halfArrayAngle);
  const outerCos = Math.cos(halfArrayAngle);
  const outerX = dims.curveRadius * outerSin;
  const outerZ = dims.arcCenterZ - dims.curveRadius * outerCos;

  const monTopY = dims.monitorCenterY + dims.monitorHeight * 0.5 + dims.bezelTop;
  const monBotY = dims.monitorCenterY - dims.monitorHeight * 0.5 - dims.bezelBot;
  const railTopY = monTopY + 0.012;
  const centerFrontZ = dims.arcCenterZ - dims.curveRadius;
  const eyeTrackerTopY = dims.cameraMountY + 0.14;
  const holoTopY = dims.cameraMountY + 0.22;

  // All 3 monitors + overhead rail + eye-tracking hardware (strictly required inside viewport)
  const monitorAndDevicePoints: THREE.Vector3[] = [
    new THREE.Vector3(-Math.max(outerX, dims.railHalfX), railTopY, outerZ),
    new THREE.Vector3(Math.max(outerX, dims.railHalfX), railTopY, outerZ),
    new THREE.Vector3(-outerX, monBotY, outerZ),
    new THREE.Vector3(outerX, monBotY, outerZ),
    new THREE.Vector3(0, eyeTrackerTopY, centerFrontZ),
    new THREE.Vector3(-0.2, holoTopY, centerFrontZ + 0.03),
    new THREE.Vector3(0.56, holoTopY, centerFrontZ + 0.03),
    new THREE.Vector3(0, monBotY, centerFrontZ),
  ];

  // Include seated character head/shoulders/keyboard & mouse zone for balanced framing
  const fullCompositionPoints: THREE.Vector3[] = [
    ...monitorAndDevicePoints,
    new THREE.Vector3(-0.26, 0.04, 0.44),
    new THREE.Vector3(0.34, 0.04, 0.44),
    new THREE.Vector3(0, 0.57, 0.82),
    new THREE.Vector3(-0.36, -0.05, 0.82),
    new THREE.Vector3(0.36, -0.05, 0.82),
  ];

  return { monitorAndDevicePoints, fullCompositionPoints };
}

const DEFAULT_FIT_POINTS = buildWorkstationFitPoints(DEFAULT_WORKSTATION_DIMENSIONS);

// Pre-allocated scratch math helpers (zero per-frame GC allocation)
const _camForward = new THREE.Vector3();
const _camRight = new THREE.Vector3();
const _camUp = new THREE.Vector3();
const _worldUp = new THREE.Vector3(0, 1, 0);
const _viewDir = new THREE.Vector3();
const _delta = new THREE.Vector3();
const _candidatePos = new THREE.Vector3();

/**
 * Computes the responsive "behind_user" camera position, look target, and FOV.
 * - Preserves wide ergonomic over-the-shoulder desktop framing on desktop viewports.
 * - On mobile/compact/portrait viewports, computes horizontal-FOV-aware vertical FOV and
 *   solves exact bounding-point frustum distance so all three curved monitors, the eye-tracking
 *   device, keyboard/hands, and seated operator remain completely visible and balanced above the HUD.
 */
export function computeBehindUserCameraPose(
  viewportWidth: number,
  viewportHeight: number,
  gazeTargetX = 0,
  outPose?: ResponsiveCameraPose,
  _dims: WorkstationSceneDimensions = DEFAULT_WORKSTATION_DIMENSIONS,
  fitPoints: {
    monitorAndDevicePoints: THREE.Vector3[];
    fullCompositionPoints: THREE.Vector3[];
  } = DEFAULT_FIT_POINTS
): ResponsiveCameraPose {
  const safeW = Math.max(viewportWidth, 240);
  const safeH = Math.max(viewportHeight, 220);
  const aspect = safeW / safeH;

  const result: ResponsiveCameraPose = outPose ?? {
    position: new THREE.Vector3(),
    target: new THREE.Vector3(),
    fov: DESKTOP_FOV_DEG,
    isResponsiveMobile: false,
  };

  // Wide desktop viewports: clean over-the-right-shoulder framing with full 3-monitor & mouse visibility
  const isDesktopViewport = safeW >= 1024 && aspect >= 1.15;
  if (isDesktopViewport) {
    const safeGaze = THREE.MathUtils.clamp(gazeTargetX, -0.8, 0.8);
    result.position.set(0.32 - safeGaze * 0.12, 0.96, 2.04);
    result.target.set(safeGaze * 0.14, 0.36, -0.16);
    result.fov = DESKTOP_FOV_DEG;
    result.isResponsiveMobile = false;
    return result;
  }

  result.isResponsiveMobile = true;
  const isPortrait = aspect < 1.0;

  // Slightly wider horizontal FOV on portrait mobile (~51° hFOV) keeps the workstation
  // large and legible in the center of the screen while showing all 3 curved monitors end-to-end.
  const portraitTargetTanHalfH = Math.tan(THREE.MathUtils.degToRad(25.5));
  const rawPortraitVOriginDeg = THREE.MathUtils.radToDeg(
    2 * Math.atan(portraitTargetTanHalfH / Math.max(aspect, 0.35))
  );
  const fovDeg = isPortrait
    ? THREE.MathUtils.clamp(rawPortraitVOriginDeg, 52, 76)
    : THREE.MathUtils.clamp(44 + Math.max(0, 1.4 - aspect) * 10, 44, 52);

  const halfVRad = THREE.MathUtils.degToRad(fovDeg * 0.5);
  const tanHalfV = Math.tan(halfVRad);
  const tanHalfH = tanHalfV * aspect;

  // Over-the-right-shoulder target & elevation so all 3 screens, hands on keyboard/mouse,
  // and character sit clearly above the bottom HUD bar and below the top glass hint.
  const targetY = isPortrait
    ? THREE.MathUtils.lerp(0.24, 0.3, THREE.MathUtils.clamp((aspect - 0.48) / 0.52, 0, 1))
    : 0.35;
  const targetZ = isPortrait ? -0.02 : -0.1;
  const targetX = THREE.MathUtils.clamp(gazeTargetX, -0.6, 0.6) * 0.06;
  result.target.set(targetX, targetY, targetZ);

  const dirX = isPortrait
    ? THREE.MathUtils.lerp(0.14, 0.19, THREE.MathUtils.clamp((aspect - 0.48) / 0.52, 0, 1))
    : 0.22;
  const dirY = isPortrait ? 0.34 : 0.31;
  const dirZ = 1.0;
  _viewDir.set(dirX, dirY, dirZ).normalize();

  // Orthonormal camera basis matching camera.lookAt(target)
  _camForward.copy(_viewDir).negate().normalize();
  _camRight.crossVectors(_camForward, _worldUp).normalize();
  _camUp.crossVectors(_camRight, _camForward).normalize();

  // Strict frustum margin bounds: clear of side edges, top glass hint, and bottom HUD bar
  const maxAbsNdcX = isPortrait ? 0.93 : 0.91;
  const maxTopNdcY = isPortrait ? 0.78 : 0.86;
  const minBotNdcY = isPortrait ? -0.58 : -0.64;

  let requiredDist = isPortrait ? 2.35 : 1.95;
  const checkPoints = isPortrait
    ? fitPoints.fullCompositionPoints
    : fitPoints.monitorAndDevicePoints;

  for (let i = 0; i < checkPoints.length; i++) {
    const pt = checkPoints[i];
    _delta.subVectors(pt, result.target);
    const px = _delta.dot(_camRight);
    const py = _delta.dot(_camUp);
    const pForward = _delta.dot(_camForward);

    const needH = Math.abs(px) / (maxAbsNdcX * tanHalfH) - pForward;
    const needTop = py > 0 ? py / (maxTopNdcY * tanHalfV) - pForward : 0;
    const needBot = py < 0 ? -py / (Math.abs(minBotNdcY) * tanHalfV) - pForward : 0;

    if (needH > requiredDist) requiredDist = needH;
    if (needTop > requiredDist) requiredDist = needTop;
    if (needBot > requiredDist) requiredDist = needBot;
  }

  const clampedDist = THREE.MathUtils.clamp(requiredDist, 1.82, 3.85);
  _candidatePos.copy(result.target).addScaledVector(_viewDir, clampedDist);

  result.position.copy(_candidatePos);
  result.fov = fovDeg;
  return result;
}
