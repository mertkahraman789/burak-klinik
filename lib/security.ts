import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { isIP } from "node:net";

export const ADMIN_SESSION_COOKIE = "__Host-burak_admin";
const SESSION_DURATION_SECONDS = 60 * 60 * 4;
const MIN_PASSWORD_LENGTH = 10;
const MIN_SESSION_SECRET_LENGTH = 32;
const MAX_RATE_LIMIT_ENTRIES = 10_000;
const SCRYPT_COST = 32_768;
const SCRYPT_BLOCK_SIZE = 8;
const SCRYPT_PARALLELIZATION = 1;
const SCRYPT_KEY_LENGTH = 64;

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

function verifyPasswordHash(candidate: string, encodedHash: string) {
  const [algorithm, cost, blockSize, parallelization, saltValue, hashValue, extra] =
    encodedHash.split("$");
  if (
    extra !== undefined ||
    algorithm !== "scrypt" ||
    Number(cost) !== SCRYPT_COST ||
    Number(blockSize) !== SCRYPT_BLOCK_SIZE ||
    Number(parallelization) !== SCRYPT_PARALLELIZATION
  ) {
    return false;
  }

  try {
    const salt = Buffer.from(saltValue, "base64url");
    const expectedHash = Buffer.from(hashValue, "base64url");
    if (salt.length !== 16 || expectedHash.length !== SCRYPT_KEY_LENGTH) return false;

    const candidateHash = scryptSync(candidate, salt, SCRYPT_KEY_LENGTH, {
      N: SCRYPT_COST,
      r: SCRYPT_BLOCK_SIZE,
      p: SCRYPT_PARALLELIZATION,
      maxmem: 64 * 1024 * 1024,
    });
    return timingSafeEqual(candidateHash, expectedHash);
  } catch {
    return false;
  }
}

function sign(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

function getSessionSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  return typeof secret === "string" && secret.length >= MIN_SESSION_SECRET_LENGTH
    ? secret
    : null;
}

export function isValidAdminPassword(candidate: unknown) {
  if (
    typeof candidate !== "string" ||
    candidate.length < MIN_PASSWORD_LENGTH ||
    candidate.length > 256
  ) {
    return false;
  }

  const configuredHash = process.env.ADMIN_PASSWORD_HASH;
  if (typeof configuredHash === "string" && configuredHash.length > 0) {
    return verifyPasswordHash(candidate, configuredHash);
  }

  const configuredPassword = process.env.ADMIN_PASSWORD;

  return (
    typeof configuredPassword === "string" &&
    configuredPassword.length >= MIN_PASSWORD_LENGTH &&
    safeEqual(candidate, configuredPassword)
  );
}

export function createAdminSession() {
  const secret = getSessionSecret();
  if (!secret) return null;

  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_DURATION_SECONDS;
  const payload = `${expiresAt}.${randomBytes(16).toString("base64url")}`;
  return {
    token: `${payload}.${sign(payload, secret)}`,
    maxAge: SESSION_DURATION_SECONDS,
  };
}

export function hasValidAdminSession(request: Request) {
  const secret = getSessionSecret();
  if (!secret) return false;

  const cookieHeader = request.headers.get("cookie") ?? "";
  const cookie = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${ADMIN_SESSION_COOKIE}=`));

  const token = cookie?.slice(ADMIN_SESSION_COOKIE.length + 1);
  if (!token) return false;

  const [expiresAtRaw, sessionId, signature, extra] = token.split(".");
  const expiresAt = Number(expiresAtRaw);
  const payload = `${expiresAtRaw}.${sessionId}`;

  return (
    extra === undefined &&
    Number.isInteger(expiresAt) &&
    expiresAt > Math.floor(Date.now() / 1000) &&
    typeof sessionId === "string" &&
    /^[a-zA-Z0-9_-]{22}$/.test(sessionId) &&
    typeof signature === "string" &&
    safeEqual(signature, sign(payload, secret))
  );
}

export function isSameOriginRequest(request: Request) {
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  if (!origin || (fetchSite && fetchSite !== "same-origin")) return false;

  const requestUrl = new URL(request.url);
  const forwardedHost = request.headers
    .get("x-forwarded-host")
    ?.split(",")[0]
    ?.trim();
  const forwardedProtocol = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();
  const expectedOrigin = `${forwardedProtocol || requestUrl.protocol.replace(":", "")}://${forwardedHost || requestUrl.host}`;

  try {
    return new URL(origin).origin === expectedOrigin;
  } catch {
    return false;
  }
}

export function getClientIp(request: Request) {
  const candidate =
    request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "";

  return isIP(candidate) ? candidate : "unknown";
}

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
) {
  const now = Date.now();
  const existing = rateLimits.get(key);

  if (!existing || existing.resetAt <= now) {
    if (rateLimits.size >= MAX_RATE_LIMIT_ENTRIES) {
      for (const [entryKey, entry] of rateLimits) {
        if (entry.resetAt <= now) rateLimits.delete(entryKey);
      }

      if (rateLimits.size >= MAX_RATE_LIMIT_ENTRIES) {
        const oldestKey = rateLimits.keys().next().value;
        if (typeof oldestKey === "string") rateLimits.delete(oldestKey);
      }
    }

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
