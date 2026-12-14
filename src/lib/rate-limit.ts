const memoryStore = new Map<string, { count: number; resetAt: number }>();

export async function checkRateLimit(
  key: string,
  limit = 10,
  windowMs = 60_000
): Promise<{ allowed: boolean; remaining: number }> {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (upstashUrl && upstashToken) {
    try {
      const windowSec = Math.ceil(windowMs / 1000);
      const res = await fetch(`${upstashUrl}/incr/${encodeURIComponent(key)}`, {
        headers: { Authorization: `Bearer ${upstashToken}` },
        cache: "no-store",
      });
      const data = (await res.json()) as { result: number };
      if (data.result === 1) {
        await fetch(
          `${upstashUrl}/expire/${encodeURIComponent(key)}/${windowSec}`,
          {
            headers: { Authorization: `Bearer ${upstashToken}` },
            cache: "no-store",
          }
        );
      }
      return {
        allowed: data.result <= limit,
        remaining: Math.max(0, limit - data.result),
      };
    } catch {
      // Fallback en memoria si Redis no responde
    }
  }

  const now = Date.now();
  const entry = memoryStore.get(key);
  if (!entry || entry.resetAt <= now) {
    memoryStore.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1 };
  }

  entry.count += 1;
  memoryStore.set(key, entry);
  return {
    allowed: entry.count <= limit,
    remaining: Math.max(0, limit - entry.count),
  };
}
