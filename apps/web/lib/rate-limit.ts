const hits = new Map<string, { count: number; resetAt: number }>();

export function assertRateLimit(key: string, limit = 10, windowMs = 60_000) {
  const now = Date.now();
  const existing = hits.get(key);

  if (!existing || existing.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return;
  }

  if (existing.count >= limit) {
    throw new Error("Rate limit exceeded. Please wait a moment and try again.");
  }

  existing.count += 1;
  hits.set(key, existing);
}
