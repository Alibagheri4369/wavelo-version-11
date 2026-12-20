/** Supported server-side form endpoints implemented in server.ts. */
export type FormEndpoint = 'contact' | 'newsletter' | 'product-release';

/** Payload accepted by submitWebsiteForm before forwarding to /api/*. */
export interface FormSubmitInput {
  endpoint: FormEndpoint;
  email: string;
  name?: string;
  message?: string;
  locale: 'en' | 'nl';
  /** Hidden honeypot field mirrored as `_website` for spam trapping. */
  honeypot?: string;
}

/** Normalized discriminated union returned for all client-side form outcomes. */
export type FormSubmitOutcome =
  | { status: 'sent'; id: string | null }
  | { status: 'validation_error'; code: string; message: string }
  | { status: 'duplicate' }
  | { status: 'rate_limited' }
  | { status: 'unavailable' }
  | { status: 'failed'; message: string };

/** Client-side email format check aligned with server.ts validation rules. */
const SAFE_EMAIL_RE =
  /^[^\s@<>()[\]\\,;:"']{1,64}@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

/**
 * Validates trimmed email length (5..254) and rejects disallowed syntax before
 * sending a network request.
 */
export function isValidClientEmail(raw: string): boolean {
  const trimmed = raw.trim();
  if (trimmed.length < 5 || trimmed.length > 254) return false;
  return SAFE_EMAIL_RE.test(trimmed);
}

/**
 * Submits contact, newsletter, or enterprise dossier requests to the Express
 * backend and maps HTTP status codes (400, 409, 429, 503) to UI outcomes.
 */
export async function submitWebsiteForm(
  input: FormSubmitInput
): Promise<FormSubmitOutcome> {
  const body: Record<string, unknown> = {
    email: input.email.trim(),
    locale: input.locale,
    _website: input.honeypot ?? '',
  };

  if (input.endpoint === 'contact') {
    body.name = (input.name ?? '').trim();
    body.message = (input.message ?? '').trim();
  }

  try {
    const res = await fetch(`/api/${input.endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      code?: string;
      id?: string | null;
      error?: string;
    };

    if (res.ok && data.ok) {
      return { status: 'sent', id: data.id ?? null };
    }

    if (res.status === 409 || data.code === 'DUPLICATE_SUBMISSION') {
      return { status: 'duplicate' };
    }

    if (res.status === 429 || data.code === 'RATE_LIMITED') {
      return { status: 'rate_limited' };
    }

    if (res.status === 503 || data.code === 'DELIVERY_NOT_CONFIGURED') {
      return { status: 'unavailable' };
    }

    if (res.status === 400) {
      return {
        status: 'validation_error',
        code: data.code ?? 'INVALID_PAYLOAD',
        message: data.error ?? 'Invalid form input.',
      };
    }

    return {
      status: 'failed',
      message: data.error ?? 'Unable to submit form right now.',
    };
  } catch {
    return {
      status: 'failed',
      message: 'Network connection failed.',
    };
  }
}
