export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  checkRateLimit,
  createAdminSession,
  getClientIp,
  hasValidAdminSession,
  isValidAdminPassword,
} from "@/lib/security";

const JSON_HEADERS = { "Cache-Control": "no-store" };
const MAX_BODY_BYTES = 4_096;
const VALID_ID = /^[a-zA-Z0-9_-]{1,64}$/;

function getApiUrl() {
  const configuredUrl = process.env.MOCK_API_URL;
  if (!configuredUrl) return null;

  try {
    const url = new URL(configuredUrl);
    return url.protocol === "https:" ? url.toString().replace(/\/$/, "") : null;
  } catch {
    return null;
  }
}

function getReviewId(request: Request) {
  const id = new URL(request.url).searchParams.get("id") ?? "";
  return VALID_ID.test(id) ? id : null;
}

function unauthorized() {
  return NextResponse.json(
    { error: "Yetkisiz." },
    { status: 401, headers: JSON_HEADERS },
  );
}

export async function GET(request: Request) {
  const apiUrl = getApiUrl();
  if (!apiUrl) {
    return NextResponse.json(
      { error: "Hizmet geçici olarak kullanılamıyor." },
      { status: 503, headers: JSON_HEADERS },
    );
  }

  try {
    const response = await fetch(apiUrl, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error("Review service unavailable");

    const data: unknown = await response.json();
    if (!Array.isArray(data)) {
      return NextResponse.json([], { headers: JSON_HEADERS });
    }

    if (hasValidAdminSession(request)) {
      return NextResponse.json(data, { headers: JSON_HEADERS });
    }

    const approvedReviews = data
      .filter((item) => item && item.isApproved === true)
      .map((item) => ({
        id: String(item.id ?? ""),
        name: String(item.name ?? "").slice(0, 80),
        comment: String(item.comment ?? "").slice(0, 1_000),
        rating: String(item.rating ?? "5"),
      }));

    return NextResponse.json(approvedReviews, { headers: JSON_HEADERS });
  } catch {
    return NextResponse.json(
      { error: "Yorumlar şu anda yüklenemiyor." },
      { status: 502, headers: JSON_HEADERS },
    );
  }
}

// Parola yalnızca bu istekte kullanılır; başarılı girişte HttpOnly oturum çerezi verilir.
export async function PATCH(request: Request) {
  const rateLimit = checkRateLimit(
    `admin-login:${getClientIp(request)}`,
    5,
    15 * 60 * 1_000,
  );

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Çok fazla giriş denemesi. Lütfen daha sonra tekrar deneyin." },
      {
        status: 429,
        headers: { ...JSON_HEADERS, "Retry-After": String(rateLimit.retryAfter) },
      },
    );
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json(
      { error: "Geçersiz istek." },
      { status: 415, headers: JSON_HEADERS },
    );
  }

  const body = await request.json().catch(() => null);
  if (!isValidAdminPassword(body?.password)) return unauthorized();

  const session = createAdminSession();
  if (!session) {
    return NextResponse.json(
      { error: "Yönetim parolası en az 12 karakter olmalıdır." },
      { status: 503, headers: JSON_HEADERS },
    );
  }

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
  if (!hasValidAdminSession(request)) return unauthorized();

  const apiUrl = getApiUrl();
  const id = getReviewId(request);
  if (!apiUrl || !id) {
    return NextResponse.json(
      { error: "Geçersiz istek." },
      { status: 400, headers: JSON_HEADERS },
    );
  }

  try {
    const response = await fetch(`${apiUrl}/${encodeURIComponent(id)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isApproved: true }),
    });
    if (!response.ok) throw new Error("Review update failed");

    return NextResponse.json(await response.json(), { headers: JSON_HEADERS });
  } catch {
    return NextResponse.json(
      { error: "Yorum güncellenemedi." },
      { status: 502, headers: JSON_HEADERS },
    );
  }
}

export async function DELETE(request: Request) {
  if (!hasValidAdminSession(request)) return unauthorized();

  const apiUrl = getApiUrl();
  const id = getReviewId(request);
  if (!apiUrl || !id) {
    return NextResponse.json(
      { error: "Geçersiz istek." },
      { status: 400, headers: JSON_HEADERS },
    );
  }

  try {
    const response = await fetch(`${apiUrl}/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error("Review delete failed");

    return NextResponse.json(await response.json(), { headers: JSON_HEADERS });
  } catch {
    return NextResponse.json(
      { error: "Yorum silinemedi." },
      { status: 502, headers: JSON_HEADERS },
    );
  }
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "İstek çok büyük." },
      { status: 413, headers: JSON_HEADERS },
    );
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json(
      { error: "Geçersiz istek." },
      { status: 415, headers: JSON_HEADERS },
    );
  }

  const rateLimit = checkRateLimit(
    `review-submit:${getClientIp(request)}`,
    5,
    30 * 60 * 1_000,
  );
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Çok fazla yorum gönderildi. Lütfen daha sonra tekrar deneyin." },
      {
        status: 429,
        headers: { ...JSON_HEADERS, "Retry-After": String(rateLimit.retryAfter) },
      },
    );
  }

  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const comment = typeof body?.comment === "string" ? body.comment.trim() : "";
  const rating = Number(body?.rating);
  const honeypot = typeof body?.website === "string" ? body.website.trim() : "";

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
    body?.consent !== true
  ) {
    return NextResponse.json(
      { error: "Lütfen ad, yorum ve puan alanlarını geçerli biçimde doldurun." },
      { status: 400, headers: JSON_HEADERS },
    );
  }

  const apiUrl = getApiUrl();
  if (!apiUrl) {
    return NextResponse.json(
      { error: "Hizmet geçici olarak kullanılamıyor." },
      { status: 503, headers: JSON_HEADERS },
    );
  }

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, comment, rating: String(rating), isApproved: false }),
    });
    if (!response.ok) throw new Error("Review create failed");

    return NextResponse.json({ ok: true }, { status: 201, headers: JSON_HEADERS });
  } catch {
    return NextResponse.json(
      { error: "Yorum gönderilemedi. Lütfen daha sonra tekrar deneyin." },
      { status: 502, headers: JSON_HEADERS },
    );
  }
}
