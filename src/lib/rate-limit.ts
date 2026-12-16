type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
};

const WINDOW_MS = 60_000;
const LIMIT = 5;
const MAX_BUCKETS = 5_000;

const buckets = new Map<string, number[]>();

function pruneExpired(now: number): void {
  const cutoff = now - WINDOW_MS;
  for (const [key, timestamps] of buckets) {
    const active = timestamps.filter((value) => value > cutoff);
    if (active.length === 0) {
      buckets.delete(key);
    } else if (active.length !== timestamps.length) {
      buckets.set(key, active);
    }
  }
}

export function checkRateLimit(key: string, now = Date.now()): RateLimitResult {
  if (buckets.size > MAX_BUCKETS) pruneExpired(now);

  const cutoff = now - WINDOW_MS;
  const current = (buckets.get(key) ?? []).filter((value) => value > cutoff);

  if (current.length >= LIMIT) {
    const oldest = current[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + WINDOW_MS - now) / 1000));
    buckets.set(key, current);
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  current.push(now);
  buckets.set(key, current);

  if (buckets.size > MAX_BUCKETS) {
    const oldestKey = buckets.keys().next().value;
    if (typeof oldestKey === 'string') buckets.delete(oldestKey);
  }

  return { allowed: true, remaining: LIMIT - current.length, retryAfterSeconds: 0 };
}

function hashIdentifier(value: string): string {
  let left = 0xdeadbeef ^ value.length;
  let right = 0x41c6ce57 ^ value.length;
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    left = Math.imul(left ^ code, 2654435761);
    right = Math.imul(right ^ code, 1597334677);
  }
  left = Math.imul(left ^ (left >>> 16), 2246822507) ^ Math.imul(right ^ (right >>> 13), 3266489909);
  right = Math.imul(right ^ (right >>> 16), 2246822507) ^ Math.imul(left ^ (left >>> 13), 3266489909);
  return `${(right >>> 0).toString(16).padStart(8, '0')}${(left >>> 0).toString(16).padStart(8, '0')}`;
}

export function clientRateLimitKey(request: Request, scope: string): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  const forwardedParts = forwarded?.split(',').map((part) => part.trim()).filter(Boolean) ?? [];
  const raw = realIp?.trim() || forwardedParts.at(-1) || 'unknown';
  return `${scope}:${hashIdentifier(raw)}`;
}
