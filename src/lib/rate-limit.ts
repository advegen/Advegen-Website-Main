type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
};

const WINDOW_MS = 60_000;
const LIMIT = 5;
const MAX_BUCKETS = 5_000;
const UNKNOWN_CLIENT = 'unknown';

const IPV4 =
  /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;
const IPV6 = /^(?=[0-9a-f:.]*:[0-9a-f:.]*$)[0-9a-f:.]{2,45}$/i;

const buckets = new Map<string, number[]>();
const encoder = new TextEncoder();

function pruneExpired(now: number): void {
  const cutoff = now - WINDOW_MS;
  for (const [key, timestamps] of buckets) {
    if (timestamps.every((value) => value <= cutoff)) buckets.delete(key);
  }
}

function evictIfNeeded(now: number): void {
  if (buckets.size < MAX_BUCKETS) return;
  pruneExpired(now);
  while (buckets.size >= MAX_BUCKETS) {
    const oldestKey = buckets.keys().next().value;
    if (typeof oldestKey !== 'string') return;
    buckets.delete(oldestKey);
  }
}

export function checkRateLimit(key: string, now = Date.now()): RateLimitResult {
  const cutoff = now - WINDOW_MS;
  const existing = buckets.get(key);
  if (existing) buckets.delete(key);
  const current = existing ? existing.filter((value) => value > cutoff) : [];

  if (current.length >= LIMIT) {
    const oldest = current[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + WINDOW_MS - now) / 1000));
    buckets.set(key, current);
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  if (!existing) evictIfNeeded(now);
  current.push(now);
  buckets.set(key, current);

  return { allowed: true, remaining: LIMIT - current.length, retryAfterSeconds: 0 };
}

function normalizeIp(raw: string | null | undefined): string | undefined {
  if (!raw) return undefined;
  let value = raw.trim();
  if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
  if (value.startsWith('[') && value.endsWith(']')) value = value.slice(1, -1);
  if (value.toLowerCase().startsWith('::ffff:')) {
    const mapped = value.slice(7);
    return IPV4.test(mapped) ? mapped : undefined;
  }
  if (IPV4.test(value)) return value;
  if (IPV6.test(value) && !value.includes(':::')) return value.toLowerCase();
  return undefined;
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const parts = forwarded
      .split(',')
      .map((part) => normalizeIp(part))
      .filter((part): part is string => Boolean(part));
    const rightmost = parts.at(-1);
    if (rightmost) return rightmost;
  }
  const realIp = normalizeIp(request.headers.get('x-real-ip'));
  if (realIp) return realIp;
  return UNKNOWN_CLIENT;
}

async function hashIdentifier(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', encoder.encode(value));
  return Array.from(new Uint8Array(digest).slice(0, 16))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

export async function clientRateLimitKey(request: Request, scope: string): Promise<string> {
  return `${scope}:${await hashIdentifier(clientIp(request))}`;
}
