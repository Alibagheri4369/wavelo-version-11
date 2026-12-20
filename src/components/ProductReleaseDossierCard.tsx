import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FileCode2,
  Info,
  ShieldCheck,
} from 'lucide-react';
import { TranslationContent } from '../i18n/translations';
import { isValidClientEmail, submitWebsiteForm } from '../utils/formClient';
import { PrecisionButton } from './PrecisionButton';

interface ProductReleaseDossierCardProps {
  eyebrow: string;
  title: string;
  body: string;
  badge: string;
  emailLabel: string;
  placeholder: string;
  submitLabel: string;
  errorText: string;
  unavailableTitle: string;
  unavailableBody: string;
  language: 'en' | 'nl';
  formsCopy: TranslationContent['forms'];
}

/**
 * Enterprise Pilots, Onboarding & SDK CTA Banner.
 * Submits requests via POST /api/product-release with loading & duplicate prevention,
 * real delivery confirmation when configured, or an honest unavailable fallback.
 */
export const ProductReleaseDossierCard: React.FC<
  ProductReleaseDossierCardProps
> = ({
  eyebrow,
  title,
  body,
  badge,
  emailLabel,
  placeholder,
  submitLabel,
  errorText,
  unavailableTitle,
  unavailableBody,
  language,
  formsCopy,
}) => {
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!isValidClientEmail(email)) {
      setError(errorText);
      setSent(false);
      setUnavailable(false);
      return;
    }

    setError('');
    setSent(false);
    setUnavailable(false);
    setIsSubmitting(true);

    const outcome = await submitWebsiteForm({
      endpoint: 'product-release',
      email,
      locale: language,
      honeypot,
    });

    setIsSubmitting(false);

    if (outcome.status === 'sent') {
      setSent(true);
      setEmail('');
      return;
    }

    if (outcome.status === 'unavailable') {
      setUnavailable(true);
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
      setError(errorText);
      return;
    }

    setError(formsCopy.networkError);
  };

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setGlow({
          x: e.clientX - r.left,
          y: e.clientY - r.top,
          active: true,
        });
      }}
      onPointerLeave={() => setGlow((g) => ({ ...g, active: false }))}
      className="relative overflow-hidden rounded-2xl border border-sky-300/25 bg-[#081523]/88 backdrop-blur-md text-white p-5 sm:p-10 lg:p-12 shadow-[0_28px_70px_-28px_rgba(0,0,0,0.85)] optical-corner-frame"
    >
      {/* Dynamic cursor illumination mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glow.active ? 1 : 0.4,
          background: `radial-gradient(460px circle at ${glow.x}px ${glow.y}px, rgba(56, 189, 248, 0.18), rgba(29, 91, 140, 0.1) 45%, transparent 75%)`,
        }}
      />

      {/* Animated light sheen sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-sky-200/12 to-transparent animate-sheen-sweep"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/65 to-transparent"
      />

      {/* Fine optical dot matrix texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 optical-dots-dark opacity-50"
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-6 min-w-0 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-300">
            <FileCode2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white headline-balance break-words">
            {title}
          </h2>

          <p className="text-sm sm:text-base leading-relaxed text-white/80 max-w-lg">
            {body}
          </p>

          <div className="pt-1 flex flex-wrap gap-3 text-xs text-wave-100">
            <span className="inline-flex items-center gap-1.5 max-w-full px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 break-words">
              <ShieldCheck
                className="w-3.5 h-3.5 text-sky-300 shrink-0"
                aria-hidden="true"
              />
              <span className="min-w-0 break-words">{badge}</span>
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 min-w-0 space-y-3">
          <form onSubmit={handleSubmit} noValidate className="space-y-3">
            {/* Hidden anti-spam honeypot */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="enterprise-company-website">Website</label>
              <input
                id="enterprise-company-website"
                name="_website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <label
              htmlFor="enterprise-work-email"
              className="block text-xs font-medium text-wave-100"
            >
              {emailLabel}
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id="enterprise-work-email"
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
                  if (sent) setSent(false);
                  if (unavailable) setUnavailable(false);
                }}
                placeholder={placeholder}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'enterprise-email-error' : undefined}
                className="flex-1 min-w-0 px-4 py-2.5 rounded-lg bg-white/10 border border-white/25 text-sm text-white placeholder:text-white/55 focus:outline-none focus:border-sky-300 focus:ring-1 focus:ring-sky-300 disabled:opacity-60"
              />
              <PrecisionButton
                type="submit"
                variant="primary"
                disabled={isSubmitting}
                className="w-full sm:w-auto"
              >
                <span>
                  {isSubmitting ? formsCopy.submittingLabel : submitLabel}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </PrecisionButton>
            </div>
            {error && (
              <p
                id="enterprise-email-error"
                role="alert"
                className="text-xs text-rose-300"
              >
                {error}
              </p>
            )}
          </form>

          {sent && (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-xl bg-emerald-950/60 border border-emerald-400/40 px-4 py-3.5 text-xs sm:text-sm text-emerald-100"
            >
              <CheckCircle2
                className="w-4 h-4 text-emerald-300 mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="font-semibold text-white">
                  {formsCopy.sentTitle}
                </p>
                <p className="text-emerald-100/90 leading-relaxed">
                  {formsCopy.sentProductBody}
                </p>
              </div>
            </div>
          )}

          {unavailable && (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-xl bg-amber-950/60 border border-amber-400/40 px-4 py-3.5 text-xs sm:text-sm text-amber-100"
            >
              <Info
                className="w-4 h-4 text-amber-300 mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="font-semibold text-white">{unavailableTitle}</p>
                <p className="text-amber-100/90 leading-relaxed">
                  {unavailableBody}
                </p>
                <a
                  href="mailto:info@waveiot.tech"
                  className="inline-block font-medium text-sky-300 underline underline-offset-4 hover:text-sky-200 break-all"
                >
                  info@waveiot.tech
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
