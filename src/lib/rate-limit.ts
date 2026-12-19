const hits = new Map<string, { count: number; resetAt: number }>();

/**
 * Simple in-memory sliding-window rate limiter for public form submissions.
 * For multi-instance production deployments, replace with Upstash Redis or edge KV.
 */
export function checkRateLimit(key: string, maxRequests = 8, windowMs = 60_000): boolean {
  const now = Date.now();
  const existing = hits.get(key);
  if (!existing || now > existing.resetAt) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (existing.count >= maxRequests) return false;
  existing.count += 1;
  return true;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}
