import { createHash } from "node:crypto";
import type { NextRequest } from "next/server";
import {
  createAdminClient,
  isSupabaseAdminConfigured,
} from "@/lib/supabase/admin";

interface RateLimitOptions {
  scope: string;
  key: string;
  maxRequests: number;
  windowSeconds: number;
}

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

// Fallback fixed-window map used only if Postgres RPC is unavailable
const fallbackBuckets = new Map<string, { count: number; resetAt: number }>();

/**
 * Extracts client IP from trusted edge/platform headers first (Netlify, Cloudflare,
 * Vercel) before falling back to x-forwarded-for.
 */
export function getClientIp(request: NextRequest): string {
  const trustedSingleHeaders = [
    "x-nf-client-connection-ip",
    "cf-connecting-ip",
    "x-real-ip",
  ];

  for (const header of trustedSingleHeaders) {
    const value = request.headers.get(header)?.trim();
    if (value) return value;
  }

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    if (parts.length > 0) {
      // Use the rightmost proxy-appended address rather than client-spoofable leftmost value
      return parts[parts.length - 1];
    }
  }

  return "unknown";
}

/**
 * One-way salted hash so raw visitor IPs are never stored in plaintext in Postgres.
 */
export function hashRateLimitKey(scope: string, identifier: string): string {
  const salt =
    process.env.RATE_LIMIT_SALT ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    "huecraft-rate-limit";
  return createHash("sha256")
    .update(`${salt}:${scope}:${identifier}`)
    .digest("hex");
}

function checkFallbackRateLimit(
  hashedKey: string,
  maxRequests: number,
  windowSeconds: number
): RateLimitResult {
  const now = Date.now();
  if (fallbackBuckets.size > 1000) {
    for (const [k, v] of fallbackBuckets.entries()) {
      if (v.resetAt <= now) fallbackBuckets.delete(k);
    }
  }

  const existing = fallbackBuckets.get(hashedKey);
  if (!existing || existing.resetAt <= now) {
    fallbackBuckets.set(hashedKey, {
      count: 1,
      resetAt: now + windowSeconds * 1000,
    });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

/**
 * Enforces persistent distributed rate limiting via Postgres RPC `public.check_rate_limit`
 * (service_role only) with graceful in-memory fallback when DB RPC is not yet deployed.
 */
export async function enforceRateLimit(
  options: RateLimitOptions
): Promise<RateLimitResult> {
  const { scope, key, maxRequests, windowSeconds } = options;
  const hashedKey = hashRateLimitKey(scope, key);

  if (isSupabaseAdminConfigured()) {
    try {
      const admin = createAdminClient();
      const { data, error } = await admin.rpc("check_rate_limit", {
        p_key: hashedKey,
        p_max: maxRequests,
        p_window_seconds: windowSeconds,
      });

      if (!error && typeof data === "boolean") {
        return {
          allowed: data,
          retryAfterSeconds: data ? 0 : windowSeconds,
        };
      }
    } catch {
      // Fall back to per-process limiter if RPC is unavailable during rollout
    }
  }

  return checkFallbackRateLimit(hashedKey, maxRequests, windowSeconds);
}
