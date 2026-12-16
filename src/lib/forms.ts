import { z } from 'zod';
import { formMessages } from '../content/forms';

export type FormKind = 'contact' | 'waitlist';

export type FormHandlerOptions = {
  kind: FormKind;
  schema: z.ZodTypeAny;
  successRedirect: string;
  backHref: string;
};

type FieldErrors = Record<string, string>;

const MAX_BODY_BYTES = 32_000;
const PROVIDER_TIMEOUT_MS = 8_000;

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

function readEnv(name: string): string | undefined {
  const runtime = globalThis as typeof globalThis & {
    process?: { env?: Record<string, string | undefined> };
  };
  const value = runtime.process?.env?.[name];
  if (value) return value;
  const buildEnv = import.meta.env as unknown as Record<string, string | undefined>;
  return buildEnv[name];
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host;
    const forwardedHost = request.headers.get('x-forwarded-host');
    const requestHost = forwardedHost ?? new URL(request.url).host;
    return originHost === requestHost;
  } catch {
    return false;
  }
}

function mapZodErrors(issues: z.ZodIssue[]): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of issues) {
    const field = issue.path[0]?.toString() ?? 'form';
    if (!(field in errors)) errors[field] = issue.message;
  }
  return errors;
}

function htmlErrorResponse(status: number, message: string, options: FormHandlerOptions): Response {
  const links = formMessages.fallback.links
    .map((link) => `<li><a href="${link.href}">${link.label}</a></li>`)
    .join('');
  const backLabel =
    options.kind === 'contact' ? formMessages.htmlError.backContact : formMessages.htmlError.backWaitlist;
  const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${formMessages.htmlError.title} | Advegen</title>
</head>
<body>
<main>
<h1>${formMessages.htmlError.heading}</h1>
<p>${message}</p>
<p><a href="${options.backHref}">${backLabel}</a></p>
<h2>${formMessages.fallback.intro}</h2>
<ul>${links}</ul>
</main>
</body>
</html>`;
  return new Response(html, {
    status,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
  });
}

export function methodNotAllowed(): Response {
  return new Response(
    JSON.stringify({ ok: false, error: 'method_not_allowed', message: 'Method not allowed' }),
    {
      status: 405,
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store',
        allow: 'POST',
      },
    },
  );
}

export async function handleFormRequest(
  request: Request,
  options: FormHandlerOptions,
): Promise<Response> {
  const acceptsJson = (request.headers.get('accept') ?? '').includes('application/json');
  const contentType = request.headers.get('content-type') ?? '';

  const fail = (
    status: number,
    error: string,
    message: string,
    errors?: FieldErrors,
  ): Response => {
    if (!acceptsJson) return htmlErrorResponse(status, message, options);
    const hasFieldErrors = errors ? Object.keys(errors).length > 0 : false;
    return jsonResponse(
      {
        ok: false,
        error,
        message: hasFieldErrors ? formMessages.errors.checkForm : message,
        errors,
      },
      status,
    );
  };

  const contentLength = Number(request.headers.get('content-length') ?? '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return fail(413, 'validation', formMessages.errors.tooLarge);
  }

  if (
    !contentType.includes('application/x-www-form-urlencoded') &&
    !contentType.includes('multipart/form-data')
  ) {
    return fail(415, 'validation', formMessages.errors.invalidRequest);
  }

  if (!isSameOrigin(request)) {
    return fail(403, 'origin', formMessages.errors.origin);
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return fail(400, 'validation', formMessages.errors.invalidRequest);
  }

  const values: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === 'string') values[key] = value;
  }

  if (values.companyFax?.trim()) {
    return fail(400, 'spam', formMessages.errors.spam);
  }

  if (values.startedAt) {
    const startedAt = Number(values.startedAt);
    if (!Number.isFinite(startedAt) || Date.now() - startedAt < 1200) {
      return fail(400, 'spam', formMessages.errors.spam);
    }
  }

  delete values.companyFax;
  delete values.startedAt;

  const parsed = options.schema.safeParse(values);
  if (!parsed.success) {
    const errors = mapZodErrors(parsed.error.issues);
    const message = Object.values(errors)[0] ?? formMessages.errors.checkForm;
    return fail(400, 'validation', message, errors);
  }

  const providerUrl = readEnv('FORM_PROVIDER_URL');
  if (!providerUrl) {
    return fail(503, 'provider', formMessages.errors.provider);
  }

  const providerToken = readEnv('FORM_PROVIDER_TOKEN');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), PROVIDER_TIMEOUT_MS);

  try {
    const providerResponse = await fetch(providerUrl, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json',
        ...(providerToken ? { authorization: `Bearer ${providerToken}` } : {}),
      },
      body: JSON.stringify({
        form: options.kind,
        submittedAt: new Date().toISOString(),
        data: parsed.data,
      }),
      signal: controller.signal,
    });

    if (!providerResponse.ok) {
      return fail(502, 'provider', formMessages.errors.provider);
    }
  } catch {
    return fail(502, 'provider', formMessages.errors.provider);
  } finally {
    clearTimeout(timeout);
  }

  if (acceptsJson) {
    return jsonResponse({ ok: true, message: formMessages.success[options.kind] }, 200);
  }

  return new Response(null, {
    status: 303,
    headers: { Location: new URL(options.successRedirect, request.url).toString() },
  });
}
