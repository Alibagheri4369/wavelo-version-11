/**
 * Full-stack Express server entry point for WaveIoT.tech.
 *
 * Responsibilities:
 * - Enforces Host header allowlist, CSP, HSTS, and restrictive security headers.
 * - Blocks direct HTTP exposure of dotfiles, configs, lockfiles, and markdown docs.
 * - Exposes validated, rate-limited form APIs (/api/contact, /api/newsletter, /api/product-release)
 *   backed by the Resend REST API with HTML escaping and honeypot spam protection.
 * - Mounts Vite middleware in development; in production serves pre-compressed
 *   Brotli/Gzip static assets with immutable caching and an explicit SPA route allowlist.
 */
import 'dotenv/config';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import zlib from 'zlib';

export interface FormEmailPayload {
  kind: 'contact' | 'newsletter' | 'product-release';
  email: string;
  name?: string;
  message?: string;
  locale: 'en' | 'nl';
}

export type EmailDeliveryResult =
  | { status: 'sent'; providerId?: string }
  | { status: 'not_configured' }
  | { status: 'failed'; reason: string };

export type EmailSenderFn = (
  payload: FormEmailPayload
) => Promise<EmailDeliveryResult>;

export interface AppServerOptions {
  isProd?: boolean;
  rootDir?: string;
  emailSender?: EmailSenderFn;
}

const MAX_EMAIL_LEN = 254;
const MAX_NAME_LEN = 120;
const MIN_NAME_LEN = 2;
const MAX_MESSAGE_LEN = 2000;
const MIN_MESSAGE_LEN = 10;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;
const DUPLICATE_WINDOW_MS = 24 * 60 * 60 * 1000;
const MAX_TRACKED_ENTRIES = 5000;

const SAFE_EMAIL_RE =
  /^[^\s@<>()[\]\\,;:"']{1,64}@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

// Control characters (excluding standard tab/newline for message bodies)
const CONTROL_CHAR_SINGLE_LINE_RE = /[\r\n\0\x01-\x08\x0b\x0c\x0e-\x1f\x7f]/;
const CONTROL_CHAR_BODY_RE = /[\0\x01-\x08\x0b\x0c\x0e-\x1f\x7f]/;

const SENSITIVE_PATH_PATTERNS = [
  /^\/\.env(?:\.|$)/i,
  /^\/\.git(?:\/|$)/i,
  /^\/\.aistudio(?:\/|$)/i,
  /^\/\.gitignore$/i,
  /^\/package(?:-lock)?\.json$/i,
  /^\/bun\.lockb?$/i,
  /^\/tsconfig\.json$/i,
  /^\/metadata\.json$/i,
  /^\/vite\.config\.[jt]s$/i,
  /^\/server\.[jt]s$/i,
  /^\/_headers$/i,
  /^\/data(?:\/|$)/i,
  /^\/[^/]+\.md$/i,
];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripCrlf(value: string): string {
  return value.replace(/[\r\n\0]+/g, ' ').trim();
}

function isAllowedHostHeader(hostHeader: string | undefined): boolean {
  if (!hostHeader) return false;
  const hostname = hostHeader
    .split(':')[0]
    .replace(/^\[|\]$/g, '')
    .trim()
    .toLowerCase();
  if (!hostname) return false;

  if (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '0.0.0.0' ||
    hostname === '::1' ||
    hostname.endsWith('.run.app')
  ) {
    return true;
  }

  const appUrlRaw = process.env.APP_URL?.trim();
  if (appUrlRaw) {
    try {
      const parsed = new URL(appUrlRaw);
      if (parsed.hostname.toLowerCase() === hostname) return true;
    } catch {
      // Ignore malformed APP_URL
    }
  }

  const extraHosts = process.env.ALLOWED_HOSTS?.split(',') ?? [];
  for (const h of extraHosts) {
    const clean = h.trim().toLowerCase();
    if (clean && clean === hostname) return true;
  }

  return false;
}

function isSensitiveRequestPath(rawPath: string, isProd = true): boolean {
  let decoded = rawPath;
  try {
    decoded = decodeURIComponent(rawPath);
  } catch {
    return true;
  }

  if (decoded.includes('\0') || decoded.includes('\\') || decoded.includes('..')) {
    return true;
  }

  const normalized =
    decoded.replace(/\/+/g, '/').replace(/\/+$/, '') || '/';

  if (normalized.startsWith('/@fs/')) {
    const base = path.posix.basename(normalized);
    if (
      /^\.env(?:\.|$)/i.test(base) ||
      /^(?:package(?:-lock)?\.json|bun\.lockb?|tsconfig\.json|metadata\.json|\.gitignore|_headers)$/i.test(
        base
      ) ||
      /^(?:vite\.config|server)\.[jt]s$/i.test(base) ||
      /\.md$/i.test(base) ||
      /\/(?:\.git|data)(?:\/|$)/i.test(normalized)
    ) {
      return true;
    }
  }

  if (
    normalized.startsWith('/node_modules/') &&
    !normalized.startsWith('/node_modules/.vite/') &&
    (isProd || normalized !== '/node_modules/vite/dist/client/env.mjs')
  ) {
    return true;
  }

  return SENSITIVE_PATH_PATTERNS.some((re) => re.test(normalized));
}

function validateAndNormalizeEmail(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  if (CONTROL_CHAR_SINGLE_LINE_RE.test(raw)) return null;
  const normalized = raw.trim().toLowerCase();
  if (normalized.length < 5 || normalized.length > MAX_EMAIL_LEN) return null;
  if (!SAFE_EMAIL_RE.test(normalized)) return null;
  return normalized;
}

function validateLocale(raw: unknown): 'en' | 'nl' {
  return raw === 'nl' ? 'nl' : 'en';
}

function isHoneypotTripped(body: Record<string, unknown>): boolean {
  const trap = body._website;
  return typeof trap === 'string' && trap.trim().length > 0;
}

export async function sendEmailViaResend(
  payload: FormEmailPayload
): Promise<EmailDeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? '';
  if (!apiKey || apiKey === 'MY_RESEND_API_KEY') {
    return { status: 'not_configured' };
  }

  const recipient = stripCrlf(
    process.env.CONTACT_RECIPIENT_EMAIL?.trim() || 'info@waveiot.tech'
  );
  const fromAddress = stripCrlf(
    process.env.CONTACT_FROM_EMAIL?.trim() ||
      'WaveIoT.tech <onboarding@resend.dev>'
  );

  const safeEmail = stripCrlf(payload.email);
  const safeName = payload.name ? stripCrlf(payload.name) : '';

  let subject = '';
  let text = '';
  let html = '';

  if (payload.kind === 'contact') {
    subject = `[WaveIoT.tech Contact] Inquiry from ${safeName}`;
    text = [
      'WaveIoT.tech Website — Contact Form',
      `Locale: ${payload.locale}`,
      `Name: ${safeName}`,
      `Email: ${safeEmail}`,
      '',
      'Message:',
      payload.message ?? '',
    ].join('\n');
    html = `
      <h2>WaveIoT.tech Website — Contact Form</h2>
      <p><strong>Locale:</strong> ${escapeHtml(payload.locale)}</p>
      <p><strong>Name:</strong> ${escapeHtml(safeName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>
      <hr />
      <p style="white-space: pre-wrap;">${escapeHtml(payload.message ?? '')}</p>
    `;
  } else if (payload.kind === 'product-release') {
    subject = `[WaveIoT.tech Enterprise Dossier] Request from ${safeEmail}`;
    text = [
      'WaveIoT.tech Website — Enterprise Pilots & SDK Dossier Request',
      `Locale: ${payload.locale}`,
      `Work Email: ${safeEmail}`,
    ].join('\n');
    html = `
      <h2>WaveIoT.tech — Enterprise Pilots & SDK Dossier Request</h2>
      <p><strong>Locale:</strong> ${escapeHtml(payload.locale)}</p>
      <p><strong>Work Email:</strong> ${escapeHtml(safeEmail)}</p>
    `;
  } else {
    subject = `[WaveIoT.tech Updates] Subscription from ${safeEmail}`;
    text = [
      'WaveIoT.tech Website — Release & Updates Subscription',
      `Locale: ${payload.locale}`,
      `Email: ${safeEmail}`,
    ].join('\n');
    html = `
      <h2>WaveIoT.tech — Release & Updates Subscription</h2>
      <p><strong>Locale:</strong> ${escapeHtml(payload.locale)}</p>
      <p><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>
    `;
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [recipient],
        reply_to: safeEmail,
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => '');
      return {
        status: 'failed',
        reason: `Provider HTTP ${response.status}${errText ? `: ${errText.slice(0, 120)}` : ''}`,
      };
    }

    const json = (await response.json().catch(() => ({}))) as { id?: string };
    return { status: 'sent', providerId: json.id };
  } catch (err) {
    return {
      status: 'failed',
      reason: err instanceof Error ? err.message : 'Network error',
    };
  }
}

export function createAppServer(options: AppServerOptions = {}) {
  const isProd = options.isProd ?? process.env.NODE_ENV === 'production';
  const rootDir = options.rootDir ?? import.meta.dirname;
  const emailSender = options.emailSender ?? sendEmailViaResend;

  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  const prodCsp = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob:",
    "connect-src 'self' data: blob:",
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');

  const devCsp = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.jsdelivr.net",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob: https://fonts.gstatic.com",
    "connect-src 'self' data: blob: ws: wss: https://cdn.jsdelivr.net",
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');

  // 1. Host header allowlist + security headers on every response
  app.use((req: Request, res: Response, next: NextFunction) => {
    if (!isAllowedHostHeader(req.headers.host)) {
      res.status(403).type('text/plain').send('Forbidden: invalid host header');
      return;
    }

    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader(
      'Permissions-Policy',
      'camera=(), microphone=(), geolocation=(), payment=(), usb=()'
    );
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    res.setHeader('Content-Security-Policy', isProd ? prodCsp : devCsp);

    if (isProd || req.secure || req.headers['x-forwarded-proto'] === 'https') {
      res.setHeader(
        'Strict-Transport-Security',
        'max-age=31536000; includeSubDomains'
      );
    }

    next();
  });

  // 2. Block sensitive workspace configs, dotfiles, and markdown docs from HTTP exposure
  app.use((req: Request, res: Response, next: NextFunction) => {
    if (isSensitiveRequestPath(req.path, isProd)) {
      res.status(403).type('text/plain').send('Forbidden');
      return;
    }
    next();
  });

  // 3. Rate limiter and duplicate tracking stores (scoped per app instance)
  const rateBuckets = new Map<string, number[]>();
  const duplicateRecords = new Map<string, number>();

  const checkRateLimit = (clientIp: string): number | null => {
    const now = Date.now();
    const existing = rateBuckets.get(clientIp) ?? [];
    const recent = existing.filter((ts) => now - ts < RATE_WINDOW_MS);
    if (recent.length >= RATE_MAX_REQUESTS) {
      const oldest = recent[0] ?? now;
      return Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));
    }
    recent.push(now);
    if (rateBuckets.size >= MAX_TRACKED_ENTRIES) {
      const firstKey = rateBuckets.keys().next().value;
      if (firstKey) rateBuckets.delete(firstKey);
    }
    rateBuckets.set(clientIp, recent);
    return null;
  };

  const hasRecentDuplicate = (key: string): boolean => {
    const now = Date.now();
    const seenAt = duplicateRecords.get(key);
    if (seenAt !== undefined && now - seenAt < DUPLICATE_WINDOW_MS) {
      return true;
    }
    if (seenAt !== undefined) {
      duplicateRecords.delete(key);
    }
    return false;
  };

  const markSubmitted = (key: string) => {
    if (duplicateRecords.size >= MAX_TRACKED_ENTRIES) {
      const firstKey = duplicateRecords.keys().next().value;
      if (firstKey) duplicateRecords.delete(firstKey);
    }
    duplicateRecords.set(key, Date.now());
  };

  // 4. API middleware (strict JSON payload parsing + size guard)
  app.use('/api', express.json({ limit: '16kb', strict: true }));
  app.use(
    '/api',
    (err: unknown, _req: Request, res: Response, next: NextFunction) => {
      if (err && typeof err === 'object' && 'type' in err) {
        res.status(400).json({
          ok: false,
          code: 'INVALID_JSON',
          error: 'Malformed or oversized JSON request payload.',
        });
        return;
      }
      next(err);
    }
  );

  app.get('/api/health', (_req: Request, res: Response) => {
    const key = process.env.RESEND_API_KEY?.trim() ?? '';
    res.json({
      ok: true,
      formsDeliveryConfigured: Boolean(key && key !== 'MY_RESEND_API_KEY'),
    });
  });

  const handleSubmission = async (
    req: Request,
    res: Response,
    kind: FormEmailPayload['kind']
  ) => {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      res.status(400).json({
        ok: false,
        code: 'INVALID_PAYLOAD',
        error: 'Request body must be a JSON object.',
      });
      return;
    }

    const body = req.body as Record<string, unknown>;
    if (isHoneypotTripped(body)) {
      res.status(400).json({
        ok: false,
        code: 'SPAM_REJECTED',
        error: 'Submission could not be accepted.',
      });
      return;
    }

    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const retryAfterSec = checkRateLimit(clientIp);
    if (retryAfterSec !== null) {
      res.setHeader('Retry-After', String(retryAfterSec));
      res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Too many requests. Please wait before trying again.',
      });
      return;
    }

    const email = validateAndNormalizeEmail(body.email);
    if (!email) {
      res.status(400).json({
        ok: false,
        code: 'INVALID_EMAIL',
        error: 'Please enter a valid email address.',
      });
      return;
    }

    const locale = validateLocale(body.locale);
    let cleanName: string | undefined;
    let cleanMessage: string | undefined;

    if (kind === 'contact') {
      if (
        typeof body.name !== 'string' ||
        CONTROL_CHAR_SINGLE_LINE_RE.test(body.name)
      ) {
        res.status(400).json({
          ok: false,
          code: 'INVALID_NAME',
          error: 'Please enter a valid name without control characters.',
        });
        return;
      }
      cleanName = body.name.trim();
      if (cleanName.length < MIN_NAME_LEN || cleanName.length > MAX_NAME_LEN) {
        res.status(400).json({
          ok: false,
          code: 'INVALID_NAME',
          error: `Name must be between ${MIN_NAME_LEN} and ${MAX_NAME_LEN} characters.`,
        });
        return;
      }

      if (
        typeof body.message !== 'string' ||
        CONTROL_CHAR_BODY_RE.test(body.message)
      ) {
        res.status(400).json({
          ok: false,
          code: 'INVALID_MESSAGE',
          error: 'Please enter a valid message.',
        });
        return;
      }
      cleanMessage = body.message.trim();
      if (
        cleanMessage.length < MIN_MESSAGE_LEN ||
        cleanMessage.length > MAX_MESSAGE_LEN
      ) {
        res.status(400).json({
          ok: false,
          code: 'INVALID_MESSAGE',
          error: `Message must be between ${MIN_MESSAGE_LEN} and ${MAX_MESSAGE_LEN} characters.`,
        });
        return;
      }
    }

    const dedupeKey =
      kind === 'contact'
        ? `${kind}:${email}:${cleanMessage}`
        : `${kind}:${email}`;

    if (hasRecentDuplicate(dedupeKey)) {
      res.status(409).json({
        ok: false,
        code: 'DUPLICATE_SUBMISSION',
        error: 'This request has already been submitted recently.',
      });
      return;
    }

    const result = await emailSender({
      kind,
      email,
      name: cleanName,
      message: cleanMessage,
      locale,
    });

    if (result.status === 'not_configured') {
      res.status(503).json({
        ok: false,
        code: 'DELIVERY_NOT_CONFIGURED',
        error:
          'Automated email delivery is not configured on this server yet. Please email info@waveiot.tech directly.',
      });
      return;
    }

    if (result.status === 'failed') {
      console.error(`[WaveIoT API] Delivery failed for ${kind}:`, result.reason);
      res.status(502).json({
        ok: false,
        code: 'DELIVERY_FAILED',
        error:
          'Unable to send right now via the delivery provider. Please contact info@waveiot.tech.',
      });
      return;
    }

    markSubmitted(dedupeKey);
    res.status(200).json({
      ok: true,
      code: 'SENT',
      id: result.providerId ?? null,
    });
  };

  app.post('/api/contact', (req: Request, res: Response) => {
    void handleSubmission(req, res, 'contact');
  });

  app.post('/api/newsletter', (req: Request, res: Response) => {
    void handleSubmission(req, res, 'newsletter');
  });

  app.post('/api/product-release', (req: Request, res: Response) => {
    void handleSubmission(req, res, 'product-release');
  });

  // Explicit 404 JSON for unknown /api routes (never leak SPA HTML)
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({
      ok: false,
      code: 'NOT_FOUND',
      error: 'API endpoint not found.',
    });
  });

  return { app, isProd, rootDir };
}

export async function attachFrontendMiddleware(
  app: express.Express,
  isProd: boolean,
  rootDir: string
) {
  if (!isProd) {
    app.use(
      '/models',
      express.static(path.join(rootDir, 'public', 'models'), {
        maxAge: '7d',
      })
    );
    app.use(
      '/assets/media',
      express.static(path.join(rootDir, 'public', 'assets', 'media'), {
        maxAge: '1d',
      })
    );
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      root: rootDir,
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    return;
  }

  const distDir = path.join(rootDir, 'dist');
  const COMPRESSIBLE_EXT_RE = /\.(?:html|js|mjs|css|json|svg|xml|txt|glb|gltf)$/i;
  const compressedFileCache = new Map<string, { br?: Buffer; gzip?: Buffer; mtimeMs: number }>();

  app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    const accept = String(req.headers['accept-encoding'] ?? '');
    const supportsBr = /\bbr\b/i.test(accept);
    const supportsGzip = /\bgzip\b/i.test(accept);
    if (!supportsBr && !supportsGzip) {
      next();
      return;
    }

    const reqPath = req.path === '/' ? '/index.html' : req.path;
    if (!COMPRESSIBLE_EXT_RE.test(reqPath)) {
      next();
      return;
    }

    const safeRel = path.posix.normalize(reqPath).replace(/^\/+/, '');
    const fullPath = path.join(distDir, safeRel);
    if (!fullPath.startsWith(distDir + path.sep)) {
      next();
      return;
    }

    fs.stat(fullPath, (statErr, stat) => {
      if (statErr || !stat.isFile() || stat.size < 1024) {
        next();
        return;
      }

      const sendCompressed = (encoding: 'br' | 'gzip', data: Buffer) => {
        res.setHeader('Content-Encoding', encoding);
        res.setHeader('Vary', 'Accept-Encoding');
        if (reqPath.startsWith('/assets/')) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        } else if (reqPath.startsWith('/models/')) {
          res.setHeader('Cache-Control', 'public, max-age=604800');
        } else if (reqPath === '/index.html') {
          res.setHeader('Cache-Control', 'no-cache');
        } else {
          res.setHeader('Cache-Control', 'public, max-age=3600');
        }
        res.type(path.extname(fullPath));
        res.setHeader('Content-Length', String(data.length));
        if (req.method === 'HEAD') {
          res.end();
        } else {
          res.end(data);
        }
      };

      const cached = compressedFileCache.get(fullPath);
      const encoding: 'br' | 'gzip' = supportsBr ? 'br' : 'gzip';
      if (cached && cached.mtimeMs === stat.mtimeMs && cached[encoding]) {
        sendCompressed(encoding, cached[encoding]!);
        return;
      }

      fs.readFile(fullPath, (readErr, raw) => {
        if (readErr) {
          next();
          return;
        }
        const entry =
          cached && cached.mtimeMs === stat.mtimeMs
            ? cached
            : { mtimeMs: stat.mtimeMs };
        if (encoding === 'br') {
          entry.br = zlib.brotliCompressSync(raw, {
            params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 },
          });
        } else {
          entry.gzip = zlib.gzipSync(raw, { level: 6 });
        }
        if (compressedFileCache.size > 128) {
          const oldestKey = compressedFileCache.keys().next().value;
          if (oldestKey) compressedFileCache.delete(oldestKey);
        }
        compressedFileCache.set(fullPath, entry);
        sendCompressed(encoding, entry[encoding]!);
      });
    });
  });

  app.use(
    '/assets',
    express.static(path.join(distDir, 'assets'), {
      maxAge: '365d',
      immutable: true,
    })
  );
  app.use(
    '/models',
    express.static(path.join(distDir, 'models'), {
      maxAge: '7d',
    })
  );
  app.use(
    express.static(distDir, {
      index: false,
      maxAge: '1h',
    })
  );

  const indexHtmlPath = path.join(distDir, 'index.html');
  app.use((req: Request, res: Response) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.status(405).type('text/plain').send('Method Not Allowed');
      return;
    }
    const validCareersRoutes = new Set([
      '/careers',
      '/careers/',
      '/careers/master-graduation-internship',
      '/careers/master-graduation-internship/',
      '/careers/senior-embedded-engineer',
      '/careers/senior-embedded-engineer/',
      '/careers/electrical-engineering-assistant',
      '/careers/electrical-engineering-assistant/',
    ]);
    const isKnownSpaRoute =
      req.path === '/' ||
      req.path === '/index.html' ||
      validCareersRoutes.has(req.path);
    if (!fs.existsSync(indexHtmlPath)) {
      res.status(503).type('text/plain').send('Production build missing');
      return;
    }
    res.status(isKnownSpaRoute ? 200 : 404).sendFile(indexHtmlPath);
  });
}

async function startServer() {
  const port = Number(process.env.PORT) || 3000;
  const { app, isProd, rootDir } = createAppServer();
  await attachFrontendMiddleware(app, isProd, rootDir);
  app.listen(port, '0.0.0.0', () => {
    console.log(
      `WaveIoT.tech server listening on http://0.0.0.0:${port} (${isProd ? 'production' : 'development'})`
    );
  });
}

const isEntryPoint =
  typeof process.argv[1] === 'string' &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isEntryPoint) {
  void startServer();
}
