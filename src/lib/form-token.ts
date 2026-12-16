import { readServerEnv } from './env';

export type FormKind = 'contact' | 'waitlist';

const TOKEN_VERSION = 'v2';
const MIN_FILL_MS = 1_200;
const MAX_TOKEN_AGE_MS = 2 * 60 * 60 * 1000;
const MAX_CONSUMED_TOKENS = 10_000;
const DEV_FALLBACK_SECRET = 'advegen-local-development-signing-secret';
const NONCE_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const encoder = new TextEncoder();
const consumedTokens = new Map<string, number>();

function signingSecret(): string {
  const secret = readServerEnv('FORM_SIGNING_SECRET');
  if (secret) return secret;
  if (import.meta.env.DEV) return DEV_FALLBACK_SECRET;
  return '';
}

function toHex(bytes: ArrayBuffer): string {
  return Array.from(new Uint8Array(bytes))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

async function signatureFor(
  kind: FormKind,
  timestamp: number,
  nonce: string,
  secret: string,
): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const signature = await crypto.subtle.sign(
    'HMAC',
    key,
    encoder.encode(`${kind}:${timestamp}:${nonce}`),
  );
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

function pruneConsumed(now: number): void {
  if (consumedTokens.size < MAX_CONSUMED_TOKENS) return;
  const cutoff = now - MAX_TOKEN_AGE_MS;
  for (const [id, usedAt] of consumedTokens) {
    if (usedAt <= cutoff) consumedTokens.delete(id);
  }
  while (consumedTokens.size >= MAX_CONSUMED_TOKENS) {
    const oldest = consumedTokens.keys().next().value;
    if (typeof oldest !== 'string') return;
    consumedTokens.delete(oldest);
  }
}

export async function createFormTimestampToken(kind: FormKind, now = Date.now()): Promise<string> {
  const secret = signingSecret();
  if (!secret) return '';
  const nonce = crypto.randomUUID();
  const signature = await signatureFor(kind, now, nonce, secret);
  return `${TOKEN_VERSION}.${now}.${nonce}.${signature}`;
}

export type TimestampCheck =
  | { ok: true; id: string }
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
  if (!secret) return { ok: false, reason: 'signature' };

  const parts = raw.split('.');
  if (parts.length !== 4 || parts[0] !== TOKEN_VERSION) {
    return { ok: false, reason: 'format' };
  }

  const timestamp = Number(parts[1]);
  if (!Number.isSafeInteger(timestamp) || timestamp <= 0) {
    return { ok: false, reason: 'format' };
  }

  const nonce = parts[2];
  if (!NONCE_PATTERN.test(nonce)) {
    return { ok: false, reason: 'format' };
  }

  const expected = await signatureFor(kind, timestamp, nonce, secret);
  if (!constantTimeEqual(parts[3], expected)) {
    return { ok: false, reason: 'signature' };
  }

  const age = now - timestamp;
  if (age < MIN_FILL_MS || age > MAX_TOKEN_AGE_MS) {
    return { ok: false, reason: 'timing' };
  }

  return { ok: true, id: `${kind}:${timestamp}:${nonce.toLowerCase()}` };
}

export function reserveFormToken(id: string, now = Date.now()): boolean {
  pruneConsumed(now);
  if (consumedTokens.has(id)) return false;
  consumedTokens.set(id, now);
  return true;
}

export function releaseFormToken(id: string): void {
  consumedTokens.delete(id);
}
