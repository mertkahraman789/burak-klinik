import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  checkRateLimit,
  createAdminSession,
  getClientIp,
  hasValidAdminSession,
  isValidAdminPassword,
} from "@/lib/security";

export const dynamic = "force-dynamic";

const JSON_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
};
const MAX_BODY_BYTES = 4_096;
const MAX_UPSTREAM_BYTES = 512_000;
const UPSTREAM_TIMEOUT_MS = 7_000;
const VALID_ID = /^[a-zA-Z0-9_-]{1,64}$/;
const CONTROL_CHARACTERS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g;

type JsonObject = Record<string, unknown>;
type Review = {
  id: string;
  name: string;
  comment: string;
  rating: string;
  isApproved: boolean;
};
type JsonBodyResult =
  | { ok: true; body: JsonObject }
  | { ok: false; status: 400 | 413 | 415 };

function jsonError(message: string, status: number, extraHeaders = {}) {
  return NextResponse.json(
    { error: message },
    { status, headers: { ...JSON_HEADERS, ...extraHeaders } },
  );
}

function getApiUrl() {
  const configuredUrl = process.env.MOCK_API_URL;
  if (!configuredUrl) return null;

  try {
    const url = new URL(configuredUrl);
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.search ||
      url.hash
    ) {
      return null;
    }

    return url.toString().replace(/\/$/, "");
  } catch {
    return null;
  }
}

function getReviewId(request: Request) {
  const id = new URL(request.url).searchParams.get("id") ?? "";
  return VALID_ID.test(id) ? id : null;
}

function unauthorized() {
  return jsonError("Yetkisiz.", 401);
}

function forbidden() {
  return jsonError("İsteğin kaynağı doğrulanamadı.", 403);
}

function isSameOriginRequest(request: Request) {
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

async function readJsonObject(request: Request): Promise<JsonBodyResult> {
  const contentType = request.headers
    .get("content-type")
    ?.split(";", 1)[0]
    ?.trim()
    .toLowerCase();
  if (contentType !== "application/json") return { ok: false, status: 415 };

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const contentLength = Number(contentLengthHeader);
    if (!Number.isInteger(contentLength) || contentLength < 0) {
      return { ok: false, status: 400 };
    }
    if (contentLength > MAX_BODY_BYTES) return { ok: false, status: 413 };
  }

  if (!request.body) return { ok: false, status: 400 };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let receivedBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      receivedBytes += value.byteLength;
      if (receivedBytes > MAX_BODY_BYTES) {
        await reader.cancel();
        return { ok: false, status: 413 };
      }
      chunks.push(value);
    }

    const parsed: unknown = JSON.parse(
      Buffer.concat(chunks.map((chunk) => Buffer.from(chunk))).toString("utf8"),
    );
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, status: 400 };
    }
    return { ok: true, body: parsed as JsonObject };
  } catch {
    return { ok: false, status: 400 };
  } finally {
    reader.releaseLock();
  }
}

function jsonBodyError(status: 400 | 413 | 415) {
  if (status === 413) return jsonError("İstek çok büyük.", 413);
  if (status === 415) return jsonError("Yalnızca JSON istekleri kabul edilir.", 415);
  return jsonError("Geçersiz istek.", 400);
}

function cleanText(value: unknown) {
  return typeof value === "string"
    ? value.normalize("NFC").replace(CONTROL_CHARACTERS, "").trim()
    : "";
}

function sanitizeReview(value: unknown): Review | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const item = value as JsonObject;
  const id = String(item.id ?? "");
  const name = cleanText(item.name);
  const comment = cleanText(item.comment);
  const rating = Number(item.rating);

  if (
    !VALID_ID.test(id) ||
    name.length < 1 ||
    name.length > 80 ||
    comment.length < 1 ||
    comment.length > 1_000 ||
    !Number.isInteger(rating) ||
    rating < 1 ||
    rating > 5
  ) {
    return null;
  }

  return {
    id,
    name,
    comment,
    rating: String(rating),
    isApproved: item.isApproved === true,
  };
}

async function fetchUpstreamJson(url: string, init?: RequestInit) {
  const response = await fetch(url, {
    ...init,
    cache: "no-store",
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error("Review service unavailable");

  const contentLength = Number(response.headers.get("content-length") ?? 0);
  if (contentLength > MAX_UPSTREAM_BYTES) {
    throw new Error("Review service response too large");
  }

  const text = await response.text();
  if (Buffer.byteLength(text, "utf8") > MAX_UPSTREAM_BYTES) {
    throw new Error("Review service response too large");
  }

  return JSON.parse(text) as unknown;
}

export async function GET(request: Request) {
  const apiUrl = getApiUrl();
  if (!apiUrl) return jsonError("Hizmet geçici olarak kullanılamıyor.", 503);

  const adminView = new URL(request.url).searchParams.get("scope") === "admin";
  const hasAdminSession = hasValidAdminSession(request);
  if (adminView && !hasAdminSession) return unauthorized();

  try {
    const data = await fetchUpstreamJson(apiUrl, {
      headers: { Accept: "application/json" },
    });
    if (!Array.isArray(data)) {
      return NextResponse.json([], { headers: JSON_HEADERS });
    }

    const reviews = data
      .map(sanitizeReview)
      .filter((item): item is Review => item !== null);
    if (adminView) {
      return NextResponse.json(reviews, { headers: JSON_HEADERS });
    }

    return NextResponse.json(
      reviews
        .filter((item) => item.isApproved)
        .map(({ id, name, comment, rating }) => ({ id, name, comment, rating })),
      { headers: JSON_HEADERS },
    );
  } catch {
    return jsonError("Yorumlar şu anda yüklenemiyor.", 502);
  }
}

export async function PATCH(request: Request) {
  if (!isSameOriginRequest(request)) return forbidden();

  const parsed = await readJsonObject(request);
  if (!parsed.ok) return jsonBodyError(parsed.status);

  if (parsed.body.action === "logout") {
    const response = NextResponse.json({ ok: true }, { headers: JSON_HEADERS });
    response.cookies.set(ADMIN_SESSION_COOKIE, "", {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      path: "/",
      maxAge: 0,
    });
    return response;
  }

  const rateLimit = checkRateLimit(
    `admin-login:${getClientIp(request)}`,
    5,
    15 * 60 * 1_000,
  );

  if (!rateLimit.allowed) {
    return jsonError("Çok fazla giriş denemesi. Lütfen daha sonra tekrar deneyin.", 429, {
      "Retry-After": String(rateLimit.retryAfter),
    });
  }

  if (!isValidAdminPassword(parsed.body.password)) return unauthorized();

  const session = createAdminSession();
  if (!session) return jsonError("Yönetim oturumu yapılandırılamadı.", 503);

  const response = NextResponse.json({ ok: true }, { headers: JSON_HEADERS });
  response.cookies.set(ADMIN_SESSION_COOKIE, session.token, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/",
    maxAge: session.maxAge,
  });
  return response;
}

export async function PUT(request: Request) {
  if (!isSameOriginRequest(request)) return forbidden();
  if (!hasValidAdminSession(request)) return unauthorized();

  const apiUrl = getApiUrl();
  const id = getReviewId(request);
  if (!apiUrl || !id) {
    return jsonError("Geçersiz istek.", 400);
  }

  try {
    const data = await fetchUpstreamJson(`${apiUrl}/${encodeURIComponent(id)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isApproved: true }),
    });
    const review = sanitizeReview(data);
    if (!review) throw new Error("Invalid review response");
    return NextResponse.json(review, { headers: JSON_HEADERS });
  } catch {
    return jsonError("Yorum güncellenemedi.", 502);
  }
}

export async function DELETE(request: Request) {
  if (!isSameOriginRequest(request)) return forbidden();
  if (!hasValidAdminSession(request)) return unauthorized();

  const apiUrl = getApiUrl();
  const id = getReviewId(request);
  if (!apiUrl || !id) {
    return jsonError("Geçersiz istek.", 400);
  }

  try {
    await fetchUpstreamJson(`${apiUrl}/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { Accept: "application/json" },
    });
    return NextResponse.json({ ok: true }, { headers: JSON_HEADERS });
  } catch {
    return jsonError("Yorum silinemedi.", 502);
  }
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) return forbidden();

  const rateLimit = checkRateLimit(
    `review-submit:${getClientIp(request)}`,
    5,
    30 * 60 * 1_000,
  );
  if (!rateLimit.allowed) {
    return jsonError("Çok fazla yorum gönderildi. Lütfen daha sonra tekrar deneyin.", 429, {
      "Retry-After": String(rateLimit.retryAfter),
    });
  }

  const parsed = await readJsonObject(request);
  if (!parsed.ok) return jsonBodyError(parsed.status);

  const name = cleanText(parsed.body.name);
  const comment = cleanText(parsed.body.comment);
  const rating = Number(parsed.body.rating);
  const honeypot = cleanText(parsed.body.website);

  if (honeypot) {
    return NextResponse.json({ ok: true }, { status: 201, headers: JSON_HEADERS });
  }

  if (
    name.length < 2 ||
    name.length > 80 ||
    comment.length < 10 ||
    comment.length > 1_000 ||
    !Number.isInteger(rating) ||
    rating < 1 ||
    rating > 5 ||
    parsed.body.consent !== true
  ) {
    return jsonError("Lütfen ad, yorum ve puan alanlarını geçerli biçimde doldurun.", 400);
  }

  const apiUrl = getApiUrl();
  if (!apiUrl) return jsonError("Hizmet geçici olarak kullanılamıyor.", 503);

  try {
    await fetchUpstreamJson(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, comment, rating: String(rating), isApproved: false }),
    });

    return NextResponse.json({ ok: true }, { status: 201, headers: JSON_HEADERS });
  } catch {
    return jsonError("Yorum gönderilemedi. Lütfen daha sonra tekrar deneyin.", 502);
  }
}

export function OPTIONS() {
  return new Response(null, {
    status: 405,
    headers: {
      ...JSON_HEADERS,
      Allow: "GET, POST, PATCH, PUT, DELETE",
    },
  });
}
