/**
 * Kayan pencereli, bellek içi hız sınırı (IP başına).
 *
 * Not: Sunucusuz ortamda her örneğin kendi belleği olur; bu sınır tek örnek
 * içinde geçerlidir. Gerçek trafik için Upstash/Redis gibi paylaşımlı bir
 * depoya taşınmalıdır. Demo için yeterli ve testle doğrulanır.
 */
export function createRateLimiter({
  limit,
  windowMs,
}: {
  limit: number;
  windowMs: number;
}) {
  const hits = new Map<string, number[]>();

  return function check(key: string, now = Date.now()) {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= limit) {
      hits.set(key, recent);
      const retryAfterMs = windowMs - (now - recent[0]);
      return {
        ok: false as const,
        retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
      };
    }
    recent.push(now);
    hits.set(key, recent);
    // Bellek şişmesin: arada eski anahtarları temizle.
    if (hits.size > 5000) {
      for (const [k, ts] of hits)
        if (ts.every((t) => now - t >= windowMs)) hits.delete(k);
    }
    return { ok: true as const, remaining: limit - recent.length };
  };
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}
