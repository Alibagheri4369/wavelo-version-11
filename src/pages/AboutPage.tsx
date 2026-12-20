/**
 * Company overview and contact page featuring the studio hero, key facts strip,
 * interactive High Tech Campus 5 Eindhoven gallery (CampusShowcase), solution cards,
 * leadership showcase (TeamScrollGallery), location map card, and validated contact form.
 */
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ChevronDown, Info } from 'lucide-react';
import {
  SectionAnchor,
  TranslationContent,
} from '../i18n/translations';
import { isValidClientEmail, submitWebsiteForm } from '../utils/formClient';
import { PrecisionButton } from '../components/PrecisionButton';
import { SpotlightCard } from '../components/SpotlightCard';
import { TeamScrollGallery } from '../components/TeamScrollGallery';
import { InteractiveLocationCard } from '../components/InteractiveLocationCard';
import { CampusShowcase } from '../components/CampusShowcase';
import aboutHeroUrl from '../assets/images/about/hero-eindhoven.webp';
import pupilScanningUrl from '../assets/images/product/pupil-scanning.webp';
import liveGazeWorkstationUrl from '../assets/images/product/live-gaze-workstation.webp';
import netherlandsOfficeUrl from '../assets/images/about/netherlands-office.webp';
import tipCameraOrbitUrl from '../assets/images/home/tip-camera-orbit.webp';
import productOpticsPrivacyUrl from '../assets/images/product/optics-privacy.webp';
import productBlueprintArchUrl from '../assets/images/product/blueprint-architecture.webp';

const FACT_BACKDROPS = [
  netherlandsOfficeUrl,
  tipCameraOrbitUrl,
  productOpticsPrivacyUrl,
];

const SOLUTION_BACKDROPS = [
  pupilScanningUrl,
  liveGazeWorkstationUrl,
  productBlueprintArchUrl,
];

interface AboutPageProps {
  copy: TranslationContent['about'];
  formsCopy: TranslationContent['forms'];
  language?: 'en' | 'nl';
  pendingSection?: SectionAnchor | null;
  onAnchorHandled?: () => void;
}

const ABOUT_HERO_IMAGE = aboutHeroUrl;

export const AboutPage: React.FC<AboutPageProps> = ({
  copy,
  formsCopy,
  language = 'en',
  pendingSection,
  onAnchorHandled,
}) => {
  const factsRef = useRef<HTMLElement | null>(null);
  const contactAnchorRef = useRef<HTMLElement | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentNotice, setSentNotice] = useState(false);
  const [unavailableNotice, setUnavailableNotice] = useState(false);

  useEffect(() => {
    if (pendingSection !== 'about-contact') return;
    let cancelled = false;
    const raf1 = window.requestAnimationFrame(() => {
      const raf2 = window.requestAnimationFrame(() => {
        if (cancelled) return;
        const el =
          contactAnchorRef.current ?? document.getElementById('about-contact');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          onAnchorHandled?.();
        }
      });
      return () => window.cancelAnimationFrame(raf2);
    });
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(raf1);
    };
  }, [pendingSection, onAnchorHandled]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const cleanName = name.trim();
    const cleanMessage = message.trim();
    const validEmail = isValidClientEmail(email);

    if (
      cleanName.length < 2 ||
      cleanName.length > 120 ||
      !validEmail ||
      cleanMessage.length < 10 ||
      cleanMessage.length > 2000
    ) {
      setError(copy.validationError);
      setSentNotice(false);
      setUnavailableNotice(false);
      return;
    }

    setError('');
    setSentNotice(false);
    setUnavailableNotice(false);
    setIsSubmitting(true);

    const outcome = await submitWebsiteForm({
      endpoint: 'contact',
      name: cleanName,
      email,
      message: cleanMessage,
      locale: language,
      honeypot,
    });

    setIsSubmitting(false);

    if (outcome.status === 'sent') {
      setSentNotice(true);
      setName('');
      setEmail('');
      setMessage('');
      return;
    }

    if (outcome.status === 'unavailable') {
      setUnavailableNotice(true);
      return;
    }

    if (outcome.status === 'duplicate') {
      setError(formsCopy.duplicateError);
      return;
    }

    if (outcome.status === 'rate_limited') {
      setError(formsCopy.rateLimitError);
      return;
    }

    if (outcome.status === 'validation_error') {
      setError(copy.validationError);
      return;
    }

    setError(formsCopy.networkError);
  };

  const handleScrollToFacts = () => {
    factsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* Full-Viewport 100svh Studio Hero */}
      <section className="relative w-full min-h-screen min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#071320]">
        <img
          src={ABOUT_HERO_IMAGE}
          alt={copy.studioImageAlt}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-[58%_35%] sm:object-center select-none"
        />

        {/* Calibrated dark atmospheric scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06121e]/78 via-[#06121e]/28 to-[#06121e]/92"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06121e]/86 via-[#06121e]/42 to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-4 sm:px-8 pt-28 pb-10 sm:pb-16 flex items-end justify-between gap-6">
          <div className="max-w-2xl min-w-0 space-y-5">
            <p className="text-xs font-medium text-wave-200 tracking-wide">
              {copy.meta}
            </p>
            <h1
              className="font-display font-semibold tracking-tight text-white headline-balance leading-[1.06] break-words"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.6rem)' }}
            >
              {copy.titleLine1}
              <br />
              {copy.titleLine2}
            </h1>
            <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-white/85 max-w-xl">
              {copy.lead}
            </p>
          </div>

          <button
            type="button"
            onClick={handleScrollToFacts}
            aria-label={copy.scrollToProfileAriaLabel}
            className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      <div className="relative overflow-hidden optical-band-mist border-b border-wave-200/75">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 optical-grid-bg opacity-45"
        />
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-8">
          {/* Studio Facts Strip */}
          <section
            ref={factsRef}
            className="scroll-mt-16 py-10 md:py-12 border-b border-wave-200/70 grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {copy.facts.map((fact, idx) => (
              <SpotlightCard
                key={fact.label}
                variant={idx === 1 ? 'wave' : 'dark'}
                backgroundImage={FACT_BACKDROPS[idx % FACT_BACKDROPS.length]}
                backdropOpacity={0.38}
                scrimStyle="deep"
                className="px-5 py-6 min-w-0"
              >
                <div className="space-y-1.5">
                  <span className="block text-xs font-medium text-sky-200">{fact.label}</span>
                  <span className="block font-display text-base font-semibold text-white tabular-nums break-words">
                    {fact.value}
                  </span>
                </div>
              </SpotlightCard>
            ))}
          </section>

          {/* Why we build eye trackers + Illustrative WaveIoT.tech Netherlands Campus Visual */}
          <section className="py-14 md:py-20 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-4 min-w-0">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-dawn-900">
                  {copy.storyTitle}
                </h2>
              </div>
              <div className="lg:col-span-8 min-w-0 space-y-5 max-w-2xl">
                {copy.storyParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-dawn-700">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <CampusShowcase
              hqTitle={copy.hqTitle}
              hqLead={copy.hqLead}
              language={language}
            />
          </section>
        </div>
      </div>

      {/* Our Solutions (Deep Optical Navy Gallery Band) */}
      <section className="relative overflow-hidden optical-band-deep text-white border-b border-wave-600/25">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 optical-grid-dark opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-16 w-96 h-96 rounded-full bg-wave-600/20 blur-3xl animate-orb-float"
        />
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-8 py-16 md:py-22 space-y-8">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            {copy.solutionsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {copy.solutions.map((solution, idx) => (
              <motion.div
                key={solution.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.44,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="min-w-0"
              >
                <SpotlightCard
                  backgroundImage={SOLUTION_BACKDROPS[idx % SOLUTION_BACKDROPS.length]}
                  className="p-6 sm:p-7 min-h-[215px] h-full flex flex-col justify-end"
                >
                  <div className="space-y-2.5 pt-8">
                    <span className="font-mono text-xs font-semibold text-sky-300 tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {solution.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-white/82">
                      {solution.description}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Expanding Architectural Leadership & Engineering Showcase */}
      <TeamScrollGallery
        eyebrow={copy.teamEyebrow}
        title={copy.teamTitle}
        lead={copy.teamLead}
        members={copy.teamMembers}
        labLabel={copy.teamLabLabel}
        language={language}
      />

      <div className="relative overflow-hidden optical-band-steel border-t border-wave-200/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 optical-dots-bg opacity-45"
        />
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-8">
        {/* Contact Section */}
        <section
          id="about-contact"
          ref={contactAnchorRef}
          className="scroll-mt-20 py-12 md:py-16"
        >
          <div className="space-y-6 lg:space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              <div className="lg:col-span-5 min-w-0">
                <div className="h-full flex flex-col justify-between gap-6 rounded-2xl border border-dawn-300/90 bg-white/95 p-6 sm:p-8 shadow-xs">
                  <div className="space-y-2.5">
                    <h2 className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-dawn-900 leading-tight">
                      {copy.contactTitle}
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed text-dawn-600">
                      {copy.contactBody}
                    </p>
                  </div>

                  <dl className="pt-5 border-t border-dawn-200 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-5 text-sm">
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-dawn-600">
                        {copy.addressLabel}
                      </dt>
                      <dd className="text-dawn-900 font-medium mt-1 space-y-0.5 leading-snug">
                        {copy.addressLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-dawn-600">
                        {copy.directEmailLabel}
                      </dt>
                      <dd className="text-wave-700 font-medium mt-1">
                        <a
                          href="mailto:info@waveiot.tech"
                          className="hover:underline underline-offset-4 break-all sm:break-normal"
                        >
                          info@waveiot.tech
                        </a>
                      </dd>
                    </div>
                    <div className="min-w-0">
                      <dt className="text-xs font-medium text-dawn-600">
                        {copy.phoneLabel}
                      </dt>
                      <dd className="text-dawn-900 font-medium mt-1 tabular-nums">
                        <a
                          href="tel:+31647200179"
                          className="hover:text-wave-700 transition-colors break-all sm:break-normal"
                        >
                          +31647200179
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-dawn-600">
                        {copy.registrationLabel}
                      </dt>
                      <dd className="text-dawn-900 font-medium mt-1 tabular-nums space-y-0.5">
                        <span className="block">BTW: 862410897B01</span>
                        <span className="block">KVK: 82284148</span>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="lg:col-span-7 min-w-0">
                <div className="relative h-full flex flex-col overflow-hidden rounded-2xl border border-wave-600/35 bg-gradient-to-br from-[#0b233a] via-[#08192a] to-[#06121e] p-6 sm:p-8 gap-5 shadow-[0_24px_60px_-24px_rgba(7,19,32,0.55)]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 optical-grid-dark opacity-45"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-16 w-72 h-72 rounded-full bg-wave-600/20 blur-3xl"
                  />
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="relative z-10 flex-1 flex flex-col gap-5"
                  >
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="about-company-website">Website</label>
                      <input
                        id="about-company-website"
                        name="_website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="about-name"
                          className="block text-xs font-medium text-wave-200"
                        >
                          {copy.nameLabel}
                        </label>
                        <input
                          id="about-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          maxLength={120}
                          required
                          disabled={isSubmitting}
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (error) setError('');
                            if (sentNotice) setSentNotice(false);
                            if (unavailableNotice) setUnavailableNotice(false);
                          }}
                          placeholder={copy.namePlaceholder}
                          aria-invalid={Boolean(error)}
                          aria-describedby={error ? 'about-form-error' : undefined}
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-wave-200 focus:ring-1 focus:ring-wave-200 disabled:opacity-60"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="about-email"
                          className="block text-xs font-medium text-wave-200"
                        >
                          {copy.emailLabel}
                        </label>
                        <input
                          id="about-email"
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          maxLength={254}
                          required
                          disabled={isSubmitting}
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (error) setError('');
                            if (sentNotice) setSentNotice(false);
                            if (unavailableNotice) setUnavailableNotice(false);
                          }}
                          placeholder={copy.emailPlaceholder}
                          aria-invalid={Boolean(error)}
                          aria-describedby={error ? 'about-form-error' : undefined}
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-wave-200 focus:ring-1 focus:ring-wave-200 disabled:opacity-60"
                        />
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col gap-1.5">
                      <label
                        htmlFor="about-message"
                        className="block text-xs font-medium text-wave-200"
                      >
                        {copy.messageLabel}
                      </label>
                      <textarea
                        id="about-message"
                        name="message"
                        rows={4}
                        maxLength={2000}
                        required
                        disabled={isSubmitting}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (error) setError('');
                          if (sentNotice) setSentNotice(false);
                          if (unavailableNotice) setUnavailableNotice(false);
                        }}
                        placeholder={copy.messagePlaceholder}
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? 'about-form-error' : undefined}
                        className="w-full flex-1 min-h-[140px] px-3.5 py-2.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-wave-200 focus:ring-1 focus:ring-wave-200 resize-y disabled:opacity-60"
                      />
                    </div>

                    {error && (
                      <p
                        id="about-form-error"
                        role="alert"
                        className="text-xs text-red-300"
                      >
                        {error}
                      </p>
                    )}

                    <div className="pt-1">
                      <PrecisionButton
                        type="submit"
                        variant="primary"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto"
                      >
                        {isSubmitting ? formsCopy.submittingLabel : copy.submitLabel}
                      </PrecisionButton>
                    </div>
                  </form>

                  {sentNotice && (
                    <div
                      role="status"
                      className="relative z-10 flex items-start gap-3 rounded-lg bg-emerald-950/80 border border-emerald-400/35 px-4 py-4 text-sm text-emerald-100"
                    >
                      <CheckCircle2
                        className="w-5 h-5 text-emerald-300 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <p className="font-semibold text-emerald-50">
                          {formsCopy.sentTitle}
                        </p>
                        <p>{formsCopy.sentContactBody}</p>
                      </div>
                    </div>
                  )}

                  {unavailableNotice && (
                    <div
                      role="status"
                      className="relative z-10 flex items-start gap-3 rounded-lg bg-amber-950/80 border border-amber-400/35 px-4 py-4 text-sm text-amber-100"
                    >
                      <Info
                        className="w-5 h-5 text-amber-300 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <p>{copy.unavailableMessage}</p>
                        <a
                          href="mailto:info@waveiot.tech"
                          className="inline-block font-medium text-wave-200 underline underline-offset-4 hover:text-white break-all"
                        >
                          info@waveiot.tech
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <InteractiveLocationCard
              mapTitle={copy.mapTitle}
              mapCta={copy.mapCta}
              hqImageAlt={copy.hqImageAlt}
              hqImageCaption={copy.hqImageCaption}
              mapTabLabel={copy.mapTabLabel}
              hqTabLabel={copy.hqTabLabel}
              copyAddressLabel={copy.copyAddressLabel}
              copiedAddressLabel={copy.copiedAddressLabel}
            />
          </div>
        </section>
        </div>
      </div>
    </div>
  );
};
