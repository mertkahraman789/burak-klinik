import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { request as httpRequest } from "node:http";
import path from "node:path";

const port = 3211;
const baseUrl = `http://127.0.0.1:${port}`;
const canonicalBase = "https://dtburakbozkurt.com.tr";
const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
const indexablePaths = [
  "/",
  "/dt-burak-bozkurt",
  "/tedaviler/implant-tedavisi-nizip",
  "/tedaviler/kanal-tedavisi-nizip",
  "/tedaviler/zirkonyum-kaplama-nizip",
  "/tedaviler/dis-beyazlatma-nizip",
  "/tedaviler/gulus-tasarimi-nizip",
  "/tedaviler/yaprak-porselen-nizip",
  "/gizlilik-politikasi",
];

const server = spawn(process.execPath, [nextBin, "start", "-p", String(port)], {
  cwd: process.cwd(),
  env: { ...process.env, DATABASE_URL: "" },
  stdio: ["ignore", "pipe", "pipe"],
});

let serverOutput = "";
server.stdout.on("data", (chunk) => { serverOutput += chunk.toString(); });
server.stderr.on("data", (chunk) => { serverOutput += chunk.toString(); });

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {
      // Server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`SEO test server did not start.\n${serverOutput}`);
}

function getTagContent(html, pattern, label) {
  const value = html.match(pattern)?.[1]?.trim() ?? "";
  assert.ok(value, `${label} must be present`);
  return value;
}

function requestWithHost(host) {
  return new Promise((resolve, reject) => {
    const request = httpRequest(
      {
        hostname: "127.0.0.1",
        port,
        path: "/",
        method: "GET",
        headers: { Host: host },
      },
      (response) => {
        response.resume();
        response.on("end", () => resolve(response));
      },
    );
    request.on("error", reject);
    request.end();
  });
}

try {
  await waitForServer();
  const titles = new Set();
  const descriptions = new Set();

  for (const pagePath of indexablePaths) {
    const response = await fetch(`${baseUrl}${pagePath}`);
    assert.equal(response.status, 200, `${pagePath} must return 200`);
    assert.doesNotMatch(
      response.headers.get("x-robots-tag") ?? "",
      /noindex/i,
      `${pagePath} must not send noindex`,
    );

    const html = await response.text();
    const title = getTagContent(html, /<title[^>]*>(.*?)<\/title>/is, `${pagePath} title`);
    const description = getTagContent(
      html,
      /<meta[^>]+name="description"[^>]+content="([^"]+)"/i,
      `${pagePath} description`,
    );
    const canonical = getTagContent(
      html,
      /<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i,
      `${pagePath} canonical`,
    );

    assert.ok(title.length <= 70, `${pagePath} title is too long (${title.length})`);
    assert.ok(description.length >= 50 && description.length <= 200, `${pagePath} description length is unsuitable`);
    assert.equal(canonical, `${canonicalBase}${pagePath === "/" ? "" : pagePath}`, `${pagePath} canonical must be absolute and exact`);
    assert.equal((html.match(/<h1(?:\s|>)/gi) ?? []).length, 1, `${pagePath} must contain exactly one H1`);
    assert.doesNotMatch(html, /<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i, `${pagePath} must be indexable`);
    assert.ok(!titles.has(title), `${pagePath} title must be unique`);
    assert.ok(!descriptions.has(description), `${pagePath} description must be unique`);
    titles.add(title);
    descriptions.add(description);

    const structuredData = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gis)];
    assert.ok(structuredData.length > 0, `${pagePath} must include structured data`);
    for (const match of structuredData) {
      assert.doesNotThrow(() => JSON.parse(match[1]), `${pagePath} structured data must be valid JSON`);
    }
  }

  const homeHtml = await (await fetch(baseUrl)).text();
  for (const pagePath of indexablePaths.filter((value) => value.includes("/tedaviler/") || value === "/dt-burak-bozkurt")) {
    assert.ok(homeHtml.includes(`href="${pagePath}"`), `Home page must link to ${pagePath}`);
  }

  const sitemapResponse = await fetch(`${baseUrl}/sitemap.xml`);
  assert.equal(sitemapResponse.status, 200, "Sitemap must return 200");
  const sitemap = await sitemapResponse.text();
  for (const pagePath of indexablePaths) {
    assert.ok(
      sitemap.includes(`<loc>${canonicalBase}${pagePath === "/" ? "" : pagePath}</loc>`),
      `Sitemap must include ${pagePath}`,
    );
  }
  assert.doesNotMatch(sitemap, /\/yonetim|\/tesekkurler|\/api\//, "Sitemap must exclude private routes");

  const robotsResponse = await fetch(`${baseUrl}/robots.txt`);
  assert.equal(robotsResponse.status, 200, "robots.txt must return 200");
  const robots = await robotsResponse.text();
  assert.match(robots, /Allow: \//, "robots.txt must allow public crawling");
  assert.match(robots, /Disallow: \/yonetim/, "robots.txt must block the admin route");
  assert.match(robots, new RegExp(`Sitemap: ${canonicalBase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\/sitemap\\.xml`), "robots.txt must advertise the sitemap");

  const duplicateHostResponse = await requestWithHost("www.dtburakbozkurt.com.tr");
  assert.ok([301, 308].includes(duplicateHostResponse.statusCode), "www host must permanently redirect");
  assert.ok(
    [canonicalBase, `${canonicalBase}/`].includes(duplicateHostResponse.headers.location),
    "www host must redirect to the canonical host",
  );

  process.stdout.write("SEO smoke tests passed.\n");
} finally {
  server.kill("SIGTERM");
  const forceKill = setTimeout(() => server.kill("SIGKILL"), 5_000);
  await new Promise((resolve) => server.once("exit", resolve));
  clearTimeout(forceKill);
}
