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
