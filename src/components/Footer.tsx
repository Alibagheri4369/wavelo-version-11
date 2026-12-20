/**
 * Site footer providing mirrored route navigation with prefetch handlers,
 * bilingual EN/NL selector, company studio identity, and external LinkedIn link.
 */
import React from 'react';
import { BrandLogo } from './BrandLogo';
import { Language, PageRoute, TranslationContent } from '../i18n/translations';

interface FooterProps {
  currentPage?: PageRoute | 'not-found';
  onNavigate: (page: PageRoute) => void;
  onPrefetch?: (page: PageRoute) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  navCopy: TranslationContent['nav'];
  footerCopy: TranslationContent['footer'];
}

const LINKEDIN_URL =
  'https://www.linkedin.com/company/waveiot-tech/?viewAsMember=true';

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onPrefetch,
  language,
  onLanguageChange,
  navCopy,
  footerCopy,
}) => {
  return (
    <footer className="border-t border-dawn-200 bg-white">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-dawn-300">
          <div className="space-y-2 min-w-0">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="WaveIoT.tech"
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 rounded-md"
            >
              <BrandLogo size="footer" />
            </button>
            <p className="text-sm text-dawn-600 max-w-sm">{footerCopy.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 sm:gap-x-6 text-sm text-dawn-600">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="py-1 hover:text-dawn-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 rounded-sm"
            >
              {navCopy.home}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('product')}
              onMouseEnter={() => onPrefetch?.('product')}
              onFocus={() => onPrefetch?.('product')}
              className="py-1 hover:text-dawn-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 rounded-sm"
            >
              {navCopy.product}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              onMouseEnter={() => onPrefetch?.('about')}
              onFocus={() => onPrefetch?.('about')}
              className="py-1 hover:text-dawn-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 rounded-sm"
            >
              {navCopy.about}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('careers')}
              onMouseEnter={() => onPrefetch?.('careers')}
              onFocus={() => onPrefetch?.('careers')}
              className="py-1 hover:text-dawn-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 rounded-sm"
            >
              {navCopy.careers}
            </button>
            <span aria-hidden="true" className="text-dawn-400">
              ·
            </span>
            <div className="inline-flex items-center gap-2.5" dir="ltr">
              {(
                [
                  { code: 'en', label: 'EN' },
                  { code: 'nl', label: 'NL' },
                ] as { code: Language; label: string }[]
              ).map(({ code, label }) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLanguageChange(code)}
                  aria-pressed={language === code}
                  className={`py-1 px-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 rounded-sm ${
                    language === code
                      ? 'text-wave-700 font-semibold'
                      : 'text-dawn-600 hover:text-dawn-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-dawn-600">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 min-w-0">
            <span className="shrink-0">{footerCopy.rights}</span>
            <span className="hidden sm:inline text-dawn-400" aria-hidden="true">
              ·
            </span>
            <span className="break-words">{footerCopy.studioIdentity}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
            <a
              href="mailto:info@waveiot.tech"
              className="bidi-ltr py-1 text-dawn-700 hover:text-wave-800 transition-colors underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 rounded-sm break-all sm:break-normal"
            >
              info@waveiot.tech
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={footerCopy.linkedinAriaLabel}
              className="group inline-flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 rounded-lg border border-dawn-300 bg-white text-[#0A66C2] shadow-xs hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(10,102,194,0.24)] active:translate-y-0 transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A66C2]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="w-[17px] h-[17px] transition-transform duration-200 ease-out group-hover:scale-105"
              >
                <circle cx="4.85" cy="5.35" r="2.15" fill="currentColor" />
                <rect
                  x="2.95"
                  y="9.1"
                  width="3.8"
                  height="11.9"
                  rx="0.5"
                  fill="currentColor"
                />
                <path
                  d="M9.35 9.1H13.05V10.7C13.7 9.65 14.95 8.75 16.85 8.75C20.15 8.75 21.25 10.95 21.25 14.35V21H17.45V15.1C17.45 13.65 17.35 12.05 15.45 12.05C13.55 12.05 13.15 13.5 13.15 15V21H9.35V9.1Z"
                  fill="currentColor"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
