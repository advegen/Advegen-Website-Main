export type FormKind = 'contact' | 'waitlist';

const TOKEN_VERSION = 'v1';
const MIN_FILL_MS = 1_200;
const MAX_TOKEN_AGE_MS = 24 * 60 * 60 * 1000;

const encoder = new TextEncoder();

function readEnv(name: string): string | undefined {
  const runtime = globalThis as typeof globalThis & {
    process?: { env?: Record<string, string | undefined> };
  };
  const value = runtime.process?.env?.[name];
  if (value) return value;
  const buildEnv = import.meta.env as unknown as Record<string, string | undefined>;
  return buildEnv[name];
}

function signingSecret(): string | undefined {
  const secret = readEnv('FORM_SIGNING_SECRET');
  return secret && secret.length > 0 ? secret : undefined;
}

function toHex(bytes: ArrayBuffer): string {
  return Array.from(new Uint8Array(bytes))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

async function signatureFor(kind: FormKind, timestamp: number, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(`${kind}:${timestamp}`));
  return toHex(signature);
}

function constantTimeEqual(left: string, right: string): boolean {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) {
    difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return difference === 0;
}

export async function createFormTimestampToken(kind: FormKind, now = Date.now()): Promise<string> {
  const secret = signingSecret();
  if (!secret) return String(now);
  return `${TOKEN_VERSION}.${now}.${await signatureFor(kind, now, secret)}`;
}

export type TimestampCheck =
  | { ok: true }
  | { ok: false; reason: 'missing' | 'format' | 'signature' | 'timing' };

export async function verifyFormTimestampToken(
  raw: string | undefined,
  kind: FormKind,
  now = Date.now(),
): Promise<TimestampCheck> {
  if (!raw || raw.length > 256) {
    return { ok: false, reason: 'missing' };
  }

  const secret = signingSecret();
  let timestamp: number;

  if (secret) {
    const parts = raw.split('.');
    if (parts.length !== 3 || parts[0] !== TOKEN_VERSION) {
      return { ok: false, reason: 'format' };
    }
    timestamp = Number(parts[1]);
    if (!Number.isSafeInteger(timestamp) || timestamp <= 0) {
      return { ok: false, reason: 'format' };
    }
    const expected = await signatureFor(kind, timestamp, secret);
    if (!constantTimeEqual(parts[2], expected)) {
      return { ok: false, reason: 'signature' };
    }
  } else {
    if (raw.includes('.')) {
      return { ok: false, reason: 'format' };
    }
    timestamp = Number(raw);
    if (!Number.isSafeInteger(timestamp) || timestamp <= 0) {
      return { ok: false, reason: 'format' };
    }
  }

  const age = now - timestamp;
  if (age < MIN_FILL_MS || age > MAX_TOKEN_AGE_MS) {
    return { ok: false, reason: 'timing' };
  }

  return { ok: true };
}
