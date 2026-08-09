import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { scryptSync } from "node:crypto";
import path from "node:path";

const port = 3210;
const baseUrl = `http://127.0.0.1:${port}`;
const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
const testPassword = "LocalAuditOnly!2026";
const testSalt = Buffer.alloc(16, 7);
const testPasswordHash = scryptSync(testPassword, testSalt, 64, {
  N: 32_768,
  r: 8,
  p: 1,
  maxmem: 64 * 1024 * 1024,
});
const encodedTestPasswordHash = [
  "scrypt",
  "32768",
  "8",
  "1",
  testSalt.toString("base64url"),
  testPasswordHash.toString("base64url"),
].join("$");
const server = spawn(process.execPath, [nextBin, "start", "-p", String(port)], {
  cwd: process.cwd(),
  env: {
    ...process.env,
    ADMIN_PASSWORD: "",
    ADMIN_PASSWORD_HASH: encodedTestPasswordHash,
    ADMIN_SESSION_SECRET:
      "local-audit-session-secret-64-characters-long-not-for-production-0001",
    DATABASE_URL: "postgresql://audit:audit@127.0.0.1:1/audit?sslmode=require",
  },
  stdio: ["ignore", "pipe", "pipe"],
});

let serverOutput = "";
server.stdout.on("data", (chunk) => {
  serverOutput += chunk.toString();
});
server.stderr.on("data", (chunk) => {
  serverOutput += chunk.toString();
});

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return response;
    } catch {
      // Server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`Security test server did not start.\n${serverOutput}`);
}

try {
  const homeResponse = await waitForServer();
  const csp = homeResponse.headers.get("content-security-policy") ?? "";
  const html = await homeResponse.text();
  const nonce = csp.match(/'nonce-([^']+)'/)?.[1];

  assert.ok(nonce, "CSP must include a nonce");
  assert.doesNotMatch(
    csp.match(/script-src[^;]*/)?.[0] ?? "",
    /unsafe-inline/,
    "script-src must not allow unsafe-inline",
  );
  assert.ok(html.includes(`nonce="${nonce}"`), "Rendered scripts must use the CSP nonce");

  const badOriginResponse = await fetch(`${baseUrl}/api/reviews`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: "https://evil.example",
      "Sec-Fetch-Site": "cross-site",
    },
    body: "{}",
  });
  assert.equal(badOriginResponse.status, 403, "Cross-site writes must be rejected");

  const largeBodyResponse = await fetch(`${baseUrl}/api/reviews`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: baseUrl,
      "Sec-Fetch-Site": "same-origin",
    },
    body: JSON.stringify({ name: "a".repeat(5_000) }),
  });
  assert.equal(largeBodyResponse.status, 413, "Oversized writes must be rejected");

  const optionsResponse = await fetch(`${baseUrl}/api/reviews`, { method: "OPTIONS" });
  assert.equal(optionsResponse.status, 405, "Unexpected preflight requests must be rejected");

  const loginResponse = await fetch(`${baseUrl}/api/reviews`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Origin: baseUrl,
      "Sec-Fetch-Site": "same-origin",
    },
    body: JSON.stringify({ password: testPassword }),
  });
  assert.equal(loginResponse.status, 200, "Valid local admin login must succeed");

  const setCookie = loginResponse.headers.get("set-cookie") ?? "";
  assert.match(setCookie, /HttpOnly/i, "Admin cookie must be HttpOnly");
  assert.match(setCookie, /Secure/i, "Admin cookie must be Secure");
  assert.match(setCookie, /SameSite=strict/i, "Admin cookie must use SameSite=Strict");

  const adminResponse = await fetch(`${baseUrl}/api/reviews?scope=admin`, {
    headers: { Cookie: setCookie.split(";", 1)[0] },
  });
  assert.equal(
    adminResponse.status,
    502,
    "A valid signed session must pass authentication before the test database fails",
  );

  process.stdout.write("Security smoke tests passed.\n");
} finally {
  server.kill("SIGTERM");
  const forceKill = setTimeout(() => server.kill("SIGKILL"), 5_000);
  await new Promise((resolve) => server.once("exit", resolve));
  clearTimeout(forceKill);
}
