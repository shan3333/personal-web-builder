import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import test from "node:test";

async function render() {
  const html = await readFile(new URL("../out/index.html", import.meta.url));
  const server = createServer((request, response) => {
    if (request.url !== "/") {
      response.writeHead(404).end("Not found");
      return;
    }

    response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    response.end(html);
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();

  try {
    return await fetch(`http://127.0.0.1:${address.port}/`);
  } finally {
    server.close();
  }
}

test("static export renders the portfolio home page", async () => {
  const response = await render();

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Shan Liu/);
  assert.match(html, /Software Engineer/);
  assert.match(html, /Builder/);
  assert.match(html, /The Hague Appointment Alert/);
  assert.match(html, /Authentic Career Network \(ACN\)/);
  assert.match(html, /<h2>Products,<br\s*\/><em>not just projects\.<\/em><\/h2>/);

  const projectCards = html.match(/<article class="project-card[^"]*"[^>]*>[\s\S]*?<\/article>/g) ?? [];
  assert.equal(projectCards.length, 2);
  assert.match(projectCards[0], /class="project-card featured project-card--hague"/);
  assert.match(projectCards[1], /class="project-card featured project-card--acn"/);
  assert.match(projectCards[0], /class="status"[^>]*><i><\/i> (?:<!-- -->)?Live/);
  assert.match(projectCards[1], /class="status"[^>]*><i><\/i> (?:<!-- -->)?Live/);
  assert.match(projectCards[0], /class="project-date">AUG 2026 – PRESENT<\/p>/);
  assert.match(projectCards[1], /class="project-date">SEP 2026 – PRESENT<\/p>/);
  assert.ok(projectCards.every((card) => card.includes("View website")));
  assert.ok(projectCards.every((card) => !card.includes("github.com")));
  assert.match(projectCards[0], /TypeScript/);
  assert.match(projectCards[0], /Playwright/);
  assert.match(projectCards[1], /Cloudflare D1/);
  assert.match(projectCards[1], /Stripe/);
});

test("renders portfolio links and main sections", async () => {
  const response = await render();
  const html = await response.text();

  assert.match(html, /href=["']https:\/\/github\.com\/shan3333["']/);
  assert.match(
    html,
    /href=["']https:\/\/www\.linkedin\.com\/in\/shan-liu-6b5800195\/["']/,
  );
  assert.match(html, /href=["']mailto:sliu10133@gmail\.com["']/);
  assert.match(html, /href=["']\/shan-liu-cv\.pdf["']/);
  assert.match(html, /href=["']https:\/\/appointments\.authenticbecome\.com\/["']/);
  assert.match(html, /href=["']https:\/\/authenticcareernetwork\.com\/mentors\/["']/);

  for (const section of [
    "projects",
    "impact",
    "experience",
    "skills",
    "about",
    "contact",
  ]) {
    assert.match(html, new RegExp(`(?:id=["']${section}["']|href=["']#${section}["'])`, "i"));
  }
});

test("static export includes indexable metadata and structured data", async () => {
  const html = await (await render()).text();

  assert.match(html, /<link rel="canonical" href="https:\/\/shan\.authenticbecome\.com\/?"\/>/);
  assert.match(html, /<title>Shan Liu \| Software Engineer &amp; Builder<\/title>/);
  assert.match(html, /<meta name="description" content="Software Engineer and builder based in the Netherlands,[^"]+"\/>/);
  assert.match(html, /<meta property="og:url" content="https:\/\/shan\.authenticbecome\.com\/?"\/>/);
  assert.match(html, /<meta property="og:image:width" content="1731"\/>/);
  assert.match(html, /<meta property="og:image:height" content="909"\/>/);
  assert.match(html, /<meta name="twitter:card" content="summary_large_image"\/>/);
  assert.doesNotMatch(html, /<meta[^>]+(?:noindex|nofollow)[^>]*>/i);

  const jsonLd = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
  assert.ok(jsonLd);
  const graph = JSON.parse(jsonLd[1])["@graph"];
  const person = graph.find((item) => item["@type"] === "Person");
  const website = graph.find((item) => item["@type"] === "WebSite");

  assert.equal(person.name, "Shan Liu");
  assert.equal(person.url, "https://shan.authenticbecome.com/");
  assert.equal(person.jobTitle, "Software Engineer");
  assert.deepEqual(person.sameAs, [
    "https://www.linkedin.com/in/shan-liu-6b5800195/",
    "https://github.com/shan3333",
  ]);
  assert.equal(website.url, person.url);
  assert.equal(website.publisher["@id"], person["@id"]);
});

test("static export includes a homepage sitemap and crawlable robots file", async () => {
  const sitemap = await readFile(new URL("../out/sitemap.xml", import.meta.url), "utf8");
  const robots = await readFile(new URL("../out/robots.txt", import.meta.url), "utf8");

  assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.match(sitemap, /<loc>https:\/\/shan\.authenticbecome\.com\/<\/loc>/);
  assert.equal((sitemap.match(/<loc>/g) ?? []).length, 1);
  assert.doesNotMatch(sitemap, /#/);
  assert.match(robots, /User-agent: Googlebot\s+Allow: \/\s+/);
  assert.match(robots, /User-agent: \*\s+Allow: \/\s+/);
  assert.match(robots, /Sitemap: https:\/\/shan\.authenticbecome\.com\/sitemap\.xml/);
  assert.doesNotMatch(robots, /Disallow: \/|Noindex:/i);
});
