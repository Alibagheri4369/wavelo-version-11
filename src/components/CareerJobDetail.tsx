import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Globe,
  Mail,
  MapPin,
} from 'lucide-react';
import {
  CAREERS_EMAIL,
  CareerJobContent,
  CareerSlug,
  CareersCopy,
  buildCareerMailto,
} from '../data/careersData';
import { PrecisionButton } from './PrecisionButton';
import careersHeroOpticsUrl from '../assets/images/careers/hero-optics.webp';
import careersEmbeddedFirmwareUrl from '../assets/images/careers/embedded-firmware.webp';
import careersHardwareGrowthUrl from '../assets/images/careers/hardware-growth.webp';
import productBlueprintArchUrl from '../assets/images/product/blueprint-architecture.webp';
import greenWaterfallUrl from '../assets/images/scene-3d/green-waterfall.webp';

const JOB_BACKDROPS = {
  robotics: productBlueprintArchUrl,
  embedded: careersEmbeddedFirmwareUrl,
  electronics: careersHardwareGrowthUrl,
  all: careersHeroOpticsUrl,
} as const;

interface CareerJobDetailProps {
  job: CareerJobContent;
  allJobs: CareerJobContent[];
  copy: CareersCopy['detail'];
  viewPositionCta: string;
  onBack: () => void;
  onSelectJob: (slug: CareerSlug) => void;
}

export const CareerJobDetail: React.FC<CareerJobDetailProps> = ({
  job,
  allJobs,
  copy,
  viewPositionCta,
  onBack,
  onSelectJob,
}) => {
  const [copied, setCopied] = useState(false);
  const mailtoHref = buildCareerMailto(job.englishSubjectTitle);
  const otherJobs = allJobs.filter((item) => item.slug !== job.slug);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CAREERS_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div className="min-h-screen bg-dawn-100 text-dawn-900">
      {/* Top Dark Architectural Header Band (matches transparent light header contrast) */}
      <section className="relative bg-[#071320] text-white pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden">
        <img
          src={careersHeroOpticsUrl}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06121e]/86 via-[#07182a]/82 to-[#06121e]/96"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 optical-grid-dark opacity-30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(29,91,140,0.38),transparent_60%)]"
        />
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-8 space-y-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-wave-200 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm py-1"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.backToCareers}</span>
          </button>

          <div className="space-y-4 max-w-4xl">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-wave-200">
              <span className="font-mono tabular-nums">{job.index}</span>
              <span aria-hidden="true">·</span>
              <span>{job.employmentType}</span>
              <span aria-hidden="true">·</span>
              <span>{job.levelOrDuration}</span>
              {job.workingHours && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{job.workingHours}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{job.location}</span>
            </div>

            <h1
              className="font-display font-semibold tracking-tight text-white headline-balance leading-[1.14] break-words"
              style={{ fontSize: 'clamp(1.7rem, 3.4vw, 2.85rem)' }}
            >
              {job.title}
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-white/80 max-w-3xl">
              {job.shortDescription}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-wave-200/90 bidi-ltr justify-start">
              {job.tags.map((tag, idx) => (
                <React.Fragment key={tag}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-white/30">
                      /
                    </span>
                  )}
                  <span className="font-medium tracking-wide">{tag}</span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Split */}
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Primary Full Job Description Column */}
          <article className="lg:col-span-8 space-y-12 min-w-0">
            {/* About WaveIoT.tech */}
            <section className="space-y-4">
              <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-dawn-900">
                {job.aboutTitle}
              </h2>
              {job.aboutParagraphs.map((para) => (
                <p
                  key={para}
                  className="text-sm sm:text-base leading-[1.8] text-dawn-700"
                >
                  {para}
                </p>
              ))}
            </section>

            {/* The Role / Graduation Challenge */}
            <section className="space-y-4 pt-8 border-t border-dawn-300">
              <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-dawn-900">
                {job.overviewTitle}
              </h2>
              {job.overviewParagraphs.map((para) => (
                <p
                  key={para}
                  className="text-sm sm:text-base leading-[1.8] text-dawn-700"
                >
                  {para}
                </p>
              ))}
            </section>

            {/* Key Responsibilities */}
            <section className="space-y-6 pt-8 border-t border-dawn-300">
              <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-dawn-900">
                {job.responsibilitiesTitle}
              </h2>
              <div className="space-y-6">
                {job.responsibilities.map((group) => (
                  <div
                    key={group.title}
                    className="rounded-xl border border-dawn-300 bg-white p-4 sm:p-6 space-y-3 min-w-0"
                  >
                    <h3 className="font-display text-base sm:text-lg font-semibold text-dawn-900 leading-snug">
                      {group.title}
                    </h3>
                    <ul className="space-y-2.5 text-sm sm:text-[15px] leading-[1.75] text-dawn-700 list-disc ps-5 marker:text-wave-700">
                      {group.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Your Profile / Required Qualifications */}
            <section className="space-y-5 pt-8 border-t border-dawn-300">
              <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-dawn-900">
                {job.profileTitle}
              </h2>

              {job.profileBullets && (
                <ul className="space-y-3 text-sm sm:text-[15px] leading-[1.75] text-dawn-700 list-disc ps-5 marker:text-wave-700">
                  {job.profileBullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              {job.qualificationGroups && (
                <dl className="divide-y divide-dawn-300 border-y border-dawn-300">
                  {job.qualificationGroups.map((group) => (
                    <div
                      key={group.title}
                      className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6"
                    >
                      <dt className="md:col-span-4 font-display text-sm sm:text-[15px] font-semibold text-dawn-900">
                        {group.title}
                      </dt>
                      <dd className="md:col-span-8 text-sm sm:text-[15px] leading-[1.75] text-dawn-700">
                        {group.body}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </section>

            {/* Nice-to-Have Skills (Job 02) */}
            {job.niceToHaveTitle && job.niceToHaveBullets && (
              <section className="space-y-4 pt-8 border-t border-dawn-300">
                <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-dawn-900">
                  {job.niceToHaveTitle}
                </h2>
                <ul className="space-y-2.5 text-sm sm:text-[15px] leading-[1.75] text-dawn-700 list-disc ps-5 marker:text-wave-700">
                  {job.niceToHaveBullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* What We Offer */}
            <section className="space-y-5 pt-8 border-t border-dawn-300">
              <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-dawn-900">
                {job.offerTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {job.offers.map((offer) => (
                  <div
                    key={offer.label}
                    className="rounded-xl border border-dawn-300 bg-white p-5 space-y-1.5"
                  >
                    <h3 className="font-display text-sm sm:text-[15px] font-semibold text-dawn-900">
                      {offer.label}
                    </h3>
                    <p className="text-sm leading-relaxed text-dawn-600">
                      {offer.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* How to Apply (Full Bottom Banner) */}
            <section
              id="apply-section"
              className="relative overflow-hidden rounded-2xl border border-sky-300/25 bg-[#071320] text-white p-5 sm:p-8 lg:p-10 space-y-5 min-w-0 optical-corner-frame shadow-[0_24px_60px_-24px_rgba(7,19,32,0.65)]"
            >
              <img
                src={greenWaterfallUrl}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-24"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#06121e]/92 via-[#091e33]/84 to-[#06121e]/94"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-sky-200/12 to-transparent animate-sheen-sweep"
              />
              <div className="relative z-10 space-y-2">
                <p className="text-xs font-medium text-wave-200 tracking-wide">
                  {copy.applySectionTitle}
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
                  {job.howToApplyTitle}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-white/85 max-w-2xl">
                  {job.howToApplyText}
                </p>
              </div>

              <dl className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/15 text-sm">
                <div className="space-y-1 min-w-0">
                  <dt className="text-xs text-wave-200">
                    {job.howToApplyEmailLabel}
                  </dt>
                  <dd>
                    <a
                      href={mailtoHref}
                      className="bidi-ltr inline-flex items-center gap-2 font-medium text-white hover:text-wave-200 underline underline-offset-4 transition-colors break-all sm:break-normal"
                    >
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{CAREERS_EMAIL}</span>
                    </a>
                  </dd>
                </div>

                <div className="space-y-1 min-w-0">
                  <dt className="text-xs text-wave-200">
                    {job.howToApplyLocationLabel}
                  </dt>
                  <dd className="bidi-ltr inline-flex items-start gap-2 text-white/90 break-words">
                    <MapPin
                      className="w-4 h-4 shrink-0 mt-0.5 text-wave-200"
                      aria-hidden="true"
                    />
                    <span>{job.howToApplyLocationValue}</span>
                  </dd>
                </div>

                {job.howToApplyWebLabel && job.howToApplyWebValue && (
                  <div className="space-y-1 min-w-0">
                    <dt className="text-xs text-wave-200">
                      {job.howToApplyWebLabel}
                    </dt>
                    <dd>
                      <a
                        href="https://www.waveiot.tech"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bidi-ltr inline-flex items-center gap-2 text-white/90 hover:text-white underline underline-offset-4 transition-colors break-all sm:break-normal"
                      >
                        <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{job.howToApplyWebValue}</span>
                      </a>
                    </dd>
                  </div>
                )}
              </dl>

              <div className="relative z-10 pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href={mailtoHref}
                  className="group/btn relative w-full sm:w-auto inline-flex items-center justify-center gap-2.5 overflow-hidden px-5 py-2.5 rounded-lg text-sm font-medium text-center bg-wave-700 text-white border border-wave-600/80 hover:bg-wave-600 transition-colors whitespace-normal sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white min-h-[44px]"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{job.applyButtonLabel}</span>
                </a>

                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-center text-white border border-white/25 hover:bg-white/10 transition-colors whitespace-normal sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white min-h-[44px]"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 shrink-0 text-emerald-300" aria-hidden="true" />
                      <span>{copy.copiedEmailLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{copy.copyEmailLabel}</span>
                    </>
                  )}
                </button>
              </div>

              <p className="relative z-10 text-xs leading-relaxed text-white/75">
                {copy.applyNote}
              </p>
            </section>
          </article>

          {/* Right/Side Summary Rail */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24 min-w-0">
            <div className="rounded-2xl border border-dawn-300 bg-white p-5 sm:p-6 space-y-5">
              <h2 className="font-display text-base font-semibold text-dawn-900">
                {copy.summaryHeading}
              </h2>

              <dl className="divide-y divide-dawn-200 text-sm">
                {job.metadataFields.map((field) => (
                  <div key={field.label} className="py-3 first:pt-0 last:pb-0 space-y-1 min-w-0">
                    <dt className="text-xs font-medium text-dawn-600">
                      {field.label}
                    </dt>
                    <dd
                      className={`text-dawn-900 font-medium leading-snug break-words ${
                        field.ltr ? 'bidi-ltr text-start' : ''
                      }`}
                    >
                      {field.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="pt-2 space-y-2.5 border-t border-dawn-200">
                <a
                  href={mailtoHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-center bg-wave-700 text-white hover:bg-wave-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 min-h-[44px]"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.applyPrimaryCta}</span>
                </a>
                <p className="text-xs text-dawn-600 text-center bidi-ltr break-all">
                  {CAREERS_EMAIL}
                </p>
              </div>
            </div>

            <div className="flex justify-start">
              <PrecisionButton
                variant="surface"
                onClick={onBack}
                className="w-full sm:w-auto lg:w-full"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{copy.backToCareers}</span>
              </PrecisionButton>
            </div>
          </aside>
        </div>

        {/* Other Open Positions */}
        <section className="mt-16 pt-12 border-t border-dawn-300 space-y-6">
          <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-dawn-900">
            {copy.otherPositionsHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {otherJobs.map((other) => {
              const otherImg =
                JOB_BACKDROPS[other.category] ?? careersHeroOpticsUrl;
              return (
              <button
                key={other.slug}
                type="button"
                onClick={() => onSelectJob(other.slug)}
                className="group relative overflow-hidden min-w-0 text-start rounded-2xl border border-sky-300/20 bg-[#071320] p-5 sm:p-6 hover:border-sky-300/50 hover:-translate-y-0.5 transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 flex flex-col justify-between gap-4 shadow-[0_18px_44px_-22px_rgba(7,19,32,0.55)]"
              >
                <img
                  src={otherImg}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-32 transition-transform duration-700 ease-out group-hover:scale-106"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06121e]/94 via-[#091e33]/78 to-[#06121e]/68"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/65 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
                />
                <div className="relative z-10 space-y-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-wave-200">
                    <span className="font-mono tabular-nums text-sky-300 font-semibold">
                      {other.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{other.employmentType}</span>
                    <span aria-hidden="true">·</span>
                    <span>{other.location}</span>
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-white group-hover:text-sky-200 transition-colors leading-snug">
                    {other.title}
                  </h3>
                </div>
                <span className="relative z-10 inline-flex items-center gap-1.5 text-sm font-medium text-sky-300">
                  <span>{viewPositionCta}</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
