import { z } from 'zod';
import { formMessages } from '../content/forms';
import { readServerEnv } from './env';
import {
  createFormTimestampToken,
  releaseFormToken,
  reserveFormToken,
  verifyFormTimestampToken,
  type FormKind,
} from './form-token';
import { checkRateLimit, clientRateLimitKey } from './rate-limit';

export type FormHandlerOptions = {
  kind: FormKind;
  schema: z.ZodTypeAny;
  successRedirect: string;
  backHref: string;
};

type FieldErrors = Record<string, string>;

const MAX_BODY_BYTES = 32_000;
const MAX_FIELDS = 32;
const MAX_TEXT_LINKS = 5;
const PROVIDER_TIMEOUT_MS = 6_000;
const PROVIDER_ATTEMPTS = 2;
const PROVIDER_RETRY_DELAY_MS = 250;

const ALLOWED_CONTENT_TYPES = new Set([
  'application/x-www-form-urlencoded',
  'multipart/form-data',
]);

const SINGLE_LINE_FIELDS = new Set([
  'name',
  'email',
  'business',
  'website',
  'budget',
  'consent',
]);

const TEXT_FIELDS = new Set(['name', 'business', 'painPoints', 'deliverables']);

const DISALLOWED_CONTROL_CHARS =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF]/;
const SINGLE_LINE_BREAKS = /[\r\n\u2028\u2029]/;
const HOST_PATTERN = /^(?:[a-z0-9.-]+|\[[0-9a-f:.]+\])(?::\d{1,5})?$/i;

const BASE_HEADERS: Record<string, string> = {
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
  'x-robots-tag': 'noindex',
  'referrer-policy': 'no-referrer',
};

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...BASE_HEADERS,
      'content-type': 'application/json; charset=utf-8',
      ...extraHeaders,
    },
  });
}

function mediaType(value: string): string {
  return (value.split(';', 1)[0] ?? '').trim().toLowerCase();
}

function acceptsJson(request: Request): boolean {
  const accept = request.headers.get('accept') ?? '';
  return accept.split(',').some((entry) => mediaType(entry) === 'application/json');
}

function sanitizeHost(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const candidate = value.trim().toLowerCase();
  if (!candidate || candidate.length > 255 || !HOST_PATTERN.test(candidate)) return undefined;
  return candidate;
}

function requestHost(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-host')?.split(',')[0];
  const sanitized = sanitizeHost(forwarded);
  if (sanitized) return sanitized;
  return new URL(request.url).host.toLowerCase();
}

function isLoopbackHost(host: string): boolean {
  const hostname = host.replace(/:\d+$/, '').toLowerCase();
  return (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '[::1]' ||
    hostname === '::1'
  );
}

function matchesHost(value: string, host: string): boolean {
  try {
    const parsed = new URL(value);
    if (parsed.username || parsed.password) return false;
    const allowHttp = isLoopbackHost(host);
    if (parsed.protocol !== 'https:' && !(allowHttp && parsed.protocol === 'http:')) {
      return false;
    }
    return parsed.host.toLowerCase() === host;
  } catch {
    return false;
  }
}

function isSameOrigin(request: Request): boolean {
  const fetchSite = request.headers.get('sec-fetch-site');
  if (fetchSite === 'cross-site' || fetchSite === 'same-site') return false;

  const host = requestHost(request);
  const origin = request.headers.get('origin');
  const referer = request.headers.get('referer');

  if (origin) return matchesHost(origin, host);
  if (referer) return matchesHost(referer, host);
  return false;
}

function mapZodErrors(issues: z.ZodIssue[]): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of issues) {
    const field = issue.path[0]?.toString() ?? 'form';
    if (!(field in errors)) errors[field] = issue.message;
  }
  return errors;
}

function hasUnsafeContent(values: Record<string, string>): boolean {
  let linkCount = 0;

  for (const [key, value] of Object.entries(values)) {
    if (DISALLOWED_CONTROL_CHARS.test(value)) return true;
    if (SINGLE_LINE_FIELDS.has(key) && SINGLE_LINE_BREAKS.test(value)) return true;
    if (TEXT_FIELDS.has(key)) {
      const matches = value.match(/https?:\/\/\S+|\bwww\.\S+/gi);
      if (matches) linkCount += matches.length;
    }
  }

  return linkCount > MAX_TEXT_LINKS;
}

function logFormEvent(kind: FormKind, status: number, code: string): void {
  console.warn(JSON.stringify({ event: 'form_request', form: kind, status, code }));
}

function htmlErrorResponse(
  status: number,
  message: string,
  options: FormHandlerOptions,
  extraHeaders: Record<string, string> = {},
): Response {
  const links = formMessages.fallback.links
    .map((link) => `<li><a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a></li>`)
    .join('');
  const backLabel =
    options.kind === 'contact' ? formMessages.htmlError.backContact : formMessages.htmlError.backWaitlist;
  const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${escapeHtml(formMessages.htmlError.title)} | Advegen</title>
</head>
<body>
<main>
<h1>${escapeHtml(formMessages.htmlError.heading)}</h1>
<p>${escapeHtml(message)}</p>
<p><a href="${escapeHtml(options.backHref)}">${escapeHtml(backLabel)}</a></p>
<h2>${escapeHtml(formMessages.fallback.intro)}</h2>
<ul>${links}</ul>
</main>
</body>
</html>`;
  return new Response(html, {
    status,
    headers: {
      ...BASE_HEADERS,
      'content-type': 'text/html; charset=utf-8',
      'content-security-policy':
        "default-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
      ...extraHeaders,
    },
  });
}

export function methodNotAllowed(): Response {
  return new Response(
    JSON.stringify({ ok: false, error: 'method_not_allowed', message: 'Method not allowed' }),
    {
      status: 405,
      headers: {
        ...BASE_HEADERS,
        'content-type': 'application/json; charset=utf-8',
        allow: 'POST',
      },
    },
  );
}

async function readLimitedFormData(
  request: Request,
  contentType: string,
): Promise<{ ok: true; formData: FormData } | { ok: false; tooLarge: boolean }> {
  if (!request.body) return { ok: false, tooLarge: false };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > MAX_BODY_BYTES) {
        await reader.cancel().catch(() => undefined);
        return { ok: false, tooLarge: true };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, tooLarge: false };
  }

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    const formData = await new Response(bytes, {
      headers: { 'content-type': contentType },
    }).formData();
    return { ok: true, formData };
  } catch {
    return { ok: false, tooLarge: false };
  }
}

function parseProviderUrl(raw: string): URL | undefined {
  try {
    const url = new URL(raw);
    if (url.username || url.password) return undefined;
    if (url.protocol === 'https:') return url;
    const devLoopback =
      import.meta.env.DEV &&
      url.protocol === 'http:' &&
      ['127.0.0.1', 'localhost', '[::1]', '::1'].includes(url.hostname.toLowerCase());
    return devLoopback ? url : undefined;
  } catch {
    return undefined;
  }
}

async function forwardToProvider(
  endpoint: URL,
  token: string | undefined,
  kind: FormKind,
  data: unknown,
  tokenId: string,
): Promise<boolean> {
  const payload = JSON.stringify({
    form: kind,
    submittedAt: new Date().toISOString(),
    data,
  });
  const headers: Record<string, string> = {
    'content-type': 'application/json',
    accept: 'application/json',
    'idempotency-key': tokenId,
    ...(token ? { authorization: `Bearer ${token}` } : {}),
  };

  for (let attempt = 1; attempt <= PROVIDER_ATTEMPTS; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), PROVIDER_TIMEOUT_MS);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: payload,
        signal: controller.signal,
        redirect: 'error',
      });
      if (response.ok) {
        const result: unknown = await response.json().catch(() => null);
        return (
          typeof result === 'object' &&
          result !== null &&
          (result as { ok?: unknown }).ok === true
        );
      }
      if (response.status < 500 || attempt >= PROVIDER_ATTEMPTS) return false;
    } catch {
      if (attempt >= PROVIDER_ATTEMPTS) return false;
    } finally {
      clearTimeout(timeout);
    }
    await new Promise((resolve) => setTimeout(resolve, PROVIDER_RETRY_DELAY_MS));
  }

  return false;
}

async function processFormRequest(
  request: Request,
  options: FormHandlerOptions,
): Promise<Response> {
  const wantsJson = acceptsJson(request);
  const contentType = request.headers.get('content-type') ?? '';

  const fail = (
    status: number,
    error: string,
    message: string,
    errors?: FieldErrors,
    extraHeaders: Record<string, string> = {},
  ): Response => {
    logFormEvent(options.kind, status, error);
    if (!wantsJson) return htmlErrorResponse(status, message, options, extraHeaders);
    const hasFieldErrors = errors ? Object.keys(errors).length > 0 : false;
    return jsonResponse(
      {
        ok: false,
        error,
        message: hasFieldErrors ? formMessages.errors.checkForm : message,
        errors,
      },
      status,
      extraHeaders,
    );
  };

  if (!ALLOWED_CONTENT_TYPES.has(mediaType(contentType))) {
    return fail(415, 'validation', formMessages.errors.invalidRequest);
  }

  if (!isSameOrigin(request)) {
    return fail(403, 'origin', formMessages.errors.origin);
  }

  const contentLength = Number(request.headers.get('content-length') ?? '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return fail(413, 'validation', formMessages.errors.tooLarge);
  }

  const limit = checkRateLimit(await clientRateLimitKey(request, options.kind));
  if (!limit.allowed) {
    return fail(429, 'rate_limit', formMessages.errors.rateLimit, undefined, {
      'retry-after': String(limit.retryAfterSeconds),
    });
  }

  const body = await readLimitedFormData(request, contentType);
  if (!body.ok) {
    return fail(
      body.tooLarge ? 413 : 400,
      'validation',
      body.tooLarge ? formMessages.errors.tooLarge : formMessages.errors.invalidRequest,
    );
  }

  const values: Record<string, string> = Object.create(null);
  let fieldCount = 0;
  for (const [key, value] of body.formData.entries()) {
    if (typeof value !== 'string') {
      return fail(400, 'validation', formMessages.errors.invalidRequest);
    }
    fieldCount += 1;
    if (fieldCount > MAX_FIELDS) {
      return fail(400, 'spam', formMessages.errors.spam);
    }
    if (Object.hasOwn(values, key)) {
      return fail(400, 'spam', formMessages.errors.spam);
    }
    values[key] = value;
  }

  if (values.companyFax?.trim()) {
    return fail(400, 'spam', formMessages.errors.spam);
  }

  const timestampCheck = await verifyFormTimestampToken(values.startedAt, options.kind);
  if (!timestampCheck.ok) {
    return fail(400, 'spam', formMessages.errors.spam);
  }

  if (hasUnsafeContent(values)) {
    return fail(400, 'spam', formMessages.errors.spam);
  }

  delete values.companyFax;
  delete values.startedAt;

  const parsed = options.schema.safeParse(values);
  if (!parsed.success) {
    const errors = mapZodErrors(parsed.error.issues);
    const message = Object.values(errors)[0] ?? formMessages.errors.checkForm;
    return fail(400, 'validation', message, errors);
  }

  const providerUrl = readServerEnv('FORM_PROVIDER_URL');
  if (!providerUrl) {
    return fail(503, 'provider', formMessages.errors.provider);
  }

  const providerEndpoint = parseProviderUrl(providerUrl);
  if (!providerEndpoint) {
    return fail(503, 'provider', formMessages.errors.provider);
  }

  if (!reserveFormToken(timestampCheck.id)) {
    return fail(400, 'spam', formMessages.errors.spam);
  }

  const providerToken = readServerEnv('FORM_PROVIDER_TOKEN');
  const accepted = await forwardToProvider(
    providerEndpoint,
    providerToken,
    options.kind,
    parsed.data,
    timestampCheck.id,
  );
  if (!accepted) {
    releaseFormToken(timestampCheck.id);
    return fail(502, 'provider', formMessages.errors.provider);
  }

  if (wantsJson) {
    const nextToken = await createFormTimestampToken(options.kind);
    return jsonResponse(
      { ok: true, message: formMessages.success[options.kind], token: nextToken },
      200,
    );
  }

  return new Response(null, {
    status: 303,
    headers: {
      ...BASE_HEADERS,
      location: options.successRedirect,
    },
  });
}

export async function handleFormRequest(
  request: Request,
  options: FormHandlerOptions,
): Promise<Response> {
  try {
    return await processFormRequest(request, options);
  } catch {
    logFormEvent(options.kind, 500, 'server');
    if (acceptsJson(request)) {
      return jsonResponse(
        { ok: false, error: 'server', message: formMessages.errors.server },
        500,
      );
    }
    return htmlErrorResponse(500, formMessages.errors.server, options);
  }
}
