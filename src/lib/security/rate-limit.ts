import crypto from "crypto";

interface RateBucket {
  count: number;
  resetAt: number;
}

const memoryBuckets = new Map<string, RateBucket>();
const recentFingerprints = new Map<string, number>();

export function checkMemoryDuplicate(
  fingerprint: string,
  windowMs = 10 * 60 * 1000
): boolean {
  const now = Date.now();
  const expiresAt = recentFingerprints.get(fingerprint);
  if (expiresAt && expiresAt > now) {
    return true;
  }
  recentFingerprints.set(fingerprint, now + windowMs);
  return false;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

/**
 * In-memory sliding-window rate limiter per server instance.
 * Note: For multi-instance edge deployments, supplement with database
 * duplicate-submission checks (implemented in the enquiry endpoint).
 */
export function checkRateLimit(
  key: string,
  maxRequests = 5,
  windowMs = 15 * 60 * 1000
): RateLimitResult {
  const now = Date.now();
  const existing = memoryBuckets.get(key);

  if (!existing || existing.resetAt <= now) {
    const next: RateBucket = { count: 1, resetAt: now + windowMs };
    memoryBuckets.set(key, next);
    return { allowed: true, remaining: maxRequests - 1, resetAt: next.resetAt };
  }

  if (existing.count >= maxRequests) {
    return { allowed: false, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: maxRequests - existing.count,
    resetAt: existing.resetAt,
  };
}

export function hashIdentifier(raw: string): string {
  const salt = process.env.RATE_LIMIT_SALT || "kalaa-default-salt";
  return crypto.createHmac("sha256", salt).update(raw).digest("hex");
}

export function buildSubmissionFingerprint(params: {
  enquiryType: string;
  email: string;
  selectedItem: string;
  description: string;
}): string {
  const normalized = [
    params.enquiryType,
    params.email.trim().toLowerCase(),
    params.selectedItem.trim().toLowerCase(),
    params.description.trim().toLowerCase().replace(/\s+/g, " "),
  ].join("|");

  return crypto.createHash("sha256").update(normalized).digest("hex");
}

export function extractClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return headers.get("x-real-ip") || "unknown";
}
