import React, { useRef, useState } from 'react';

export type SpotlightVariant = 'light' | 'dark' | 'wave' | 'frosted';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  enableTilt?: boolean;
  variant?: SpotlightVariant;
  backgroundImage?: string;
  backgroundAlt?: string;
  backgroundPosition?: string;
  backdropOpacity?: number;
  scrimStyle?: 'editorial' | 'deep';
}

const VARIANT_CLASSES: Record<SpotlightVariant, string> = {
  light:
    'border-dawn-300/90 bg-gradient-to-br from-white via-dawn-50 to-wave-50/75 hover:border-wave-600/60 hover:shadow-[0_20px_44px_-22px_rgba(29,91,140,0.3)]',
  frosted:
    'border-wave-200/70 bg-gradient-to-br from-wave-50/90 via-white/85 to-dawn-100/90 backdrop-blur-md hover:border-wave-600/55 hover:shadow-[0_20px_44px_-22px_rgba(29,91,140,0.28)]',
  wave:
    'border-wave-600/40 bg-gradient-to-br from-[#0f3454] via-[#0b253d] to-[#071320] text-white hover:border-sky-300/50 hover:shadow-[0_24px_48px_-20px_rgba(7,19,32,0.68)]',
  dark:
    'border-white/15 bg-[#071320] text-white hover:border-sky-300/45 hover:shadow-[0_24px_50px_-18px_rgba(7,19,32,0.75)]',
};

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  enableTilt = true,
  variant = 'light',
  backgroundImage,
  backgroundAlt = '',
  backgroundPosition = 'center',
  backdropOpacity = 0.56,
  scrimStyle = 'editorial',
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState<{
    x: number;
    y: number;
    rx: number;
    ry: number;
    active: boolean;
  }>({
    x: 0,
    y: 0,
    rx: 0,
    ry: 0,
    active: false,
  });

  const isDarkSurface = variant === 'dark' || variant === 'wave' || Boolean(backgroundImage);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const nx = (px / Math.max(rect.width, 1)) * 2 - 1;
    const ny = (py / Math.max(rect.height, 1)) * 2 - 1;
    setCoords({
      x: px,
      y: py,
      rx: enableTilt ? -ny * 3.8 : 0,
      ry: enableTilt ? nx * 3.8 : 0,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() =>
        setCoords((prev) => ({ ...prev, rx: 0, ry: 0, active: false }))
      }
      style={{
        transform: coords.active
          ? `perspective(960px) rotateX(${coords.rx}deg) rotateY(${coords.ry}deg) translateY(-3px)`
          : 'perspective(960px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      }}
      className={`group/card relative overflow-hidden rounded-2xl border transition-[transform,border-color,box-shadow] duration-250 ease-out will-change-transform ${
        VARIANT_CLASSES[backgroundImage ? (variant === 'wave' ? 'wave' : 'dark') : variant]
      } ${className}`}
    >
      {/* Optional atmospheric background photography with gentle hover zoom */}
      {backgroundImage && (
        <>
          <img
            src={backgroundImage}
            alt={backgroundAlt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            aria-hidden={backgroundAlt === '' ? true : undefined}
            style={{ objectPosition: backgroundPosition, opacity: backdropOpacity }}
            className="pointer-events-none absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-106"
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 transition-opacity duration-300 group-hover/card:opacity-92 ${
              scrimStyle === 'deep'
                ? 'bg-gradient-to-br from-[#06121e]/92 via-[#081c30]/82 to-[#06121e]/92'
                : 'bg-gradient-to-t from-[#06121e]/95 via-[#071626]/74 to-[#071626]/42'
            }`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 optical-grid-dark opacity-22"
          />
        </>
      )}

      {/* Subtle optical grid texture on non-photo dark/wave surfaces */}
      {!backgroundImage && isDarkSurface && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 optical-grid-dark opacity-50"
        />
      )}

      {/* Subtle corner accent hairline on light/frosted & dark/wave cards */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent transition-opacity duration-300 ${
          isDarkSurface
            ? 'via-sky-300/65 opacity-65 group-hover/card:opacity-100'
            : 'via-wave-600/40 opacity-60 group-hover/card:opacity-100'
        }`}
      />

      {/* Subtle hover sheen sweep on dark/photo cards */}
      {isDarkSurface && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full group-hover/card:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-sky-200/8 to-transparent"
        />
      )}

      {/* Dynamic cursor border sheen & radial optical illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: isDarkSurface
            ? `radial-gradient(380px circle at ${coords.x}px ${coords.y}px, rgba(110, 188, 250, 0.24), rgba(43, 113, 168, 0.09) 42%, transparent 72%)`
            : `radial-gradient(380px circle at ${coords.x}px ${coords.y}px, rgba(29, 91, 140, 0.13), rgba(91, 176, 240, 0.05) 40%, transparent 72%)`,
        }}
      />

      <div className="relative z-10 h-full min-w-0">{children}</div>
    </div>
  );
};
