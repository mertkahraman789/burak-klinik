import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_SESSION_COOKIE = "__Host-burak_admin";
const SESSION_DURATION_SECONDS = 60 * 60 * 8;

type RateLimitEntry = { count: number; resetAt: number };

const globalRateLimitStore = globalThis as typeof globalThis & {
  __burakRateLimits?: Map<string, RateLimitEntry>;
};

const rateLimits =
  globalRateLimitStore.__burakRateLimits ??
  (globalRateLimitStore.__burakRateLimits = new Map<string, RateLimitEntry>());

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);

  return (
    leftBuffer.length === rightBuffer.length &&
    timingSafeEqual(leftBuffer, rightBuffer)
  );
}

function sign(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

export function isValidAdminPassword(candidate: unknown) {
  const configuredPassword = process.env.ADMIN_PASSWORD;

  return (
    typeof candidate === "string" &&
    typeof configuredPassword === "string" &&
    configuredPassword.length > 0 &&
    safeEqual(candidate, configuredPassword)
  );
}

export function createAdminSession() {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret) return null;

  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_DURATION_SECONDS;
  const payload = String(expiresAt);
  return {
    token: `${payload}.${sign(payload, secret)}`,
    maxAge: SESSION_DURATION_SECONDS,
  };
}

export function hasValidAdminSession(request: Request) {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret) return false;

  const cookieHeader = request.headers.get("cookie") ?? "";
  const cookie = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${ADMIN_SESSION_COOKIE}=`));

  const token = cookie?.slice(ADMIN_SESSION_COOKIE.length + 1);
  if (!token) return false;

  const [expiresAtRaw, signature] = token.split(".");
  const expiresAt = Number(expiresAtRaw);

  return (
    Number.isInteger(expiresAt) &&
    expiresAt > Math.floor(Date.now() / 1000) &&
    typeof signature === "string" &&
    safeEqual(signature, sign(expiresAtRaw, secret))
  );
}

export function getClientIp(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
) {
  const now = Date.now();
  const existing = rateLimits.get(key);

  if (!existing || existing.resetAt <= now) {
    rateLimits.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfter: 0 };
  }

  if (existing.count >= limit) {
    return {
      allowed: false,
      retryAfter: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { allowed: true, retryAfter: 0 };
}
