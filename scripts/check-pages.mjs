import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PACKAGE || "playwright");
const base = process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:4173/Portofolio/";
const output = path.resolve(import.meta.dirname, "../outputs/qa");
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true, channel: "msedge" });
const errors = [];
const results = [];
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => { if (response.status() >= 400 && response.url().startsWith(base)) errors.push(`${response.status()} ${response.url()}`); });
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForTimeout(1600);
  assert.equal(await page.locator("h1").getAttribute("aria-label"), "Mufli Agnal Noorshodiq");
  assert.equal(await page.locator(".opening-story").getAttribute("data-opening"), "pinned");
  await page.screenshot({ path: path.join(output, "01-desktop-intro.png") });
  const travel = await page.locator(".opening-story").evaluate((el) => el.offsetHeight - window.innerHeight);
  for (const [name, fraction] of [["02-transition", .43], ["03-hero-reveal", .7], ["04-desktop-hero", 1]]) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), travel * fraction);
    await page.waitForTimeout(160);
    await page.screenshot({ path: path.join(output, name + ".png") });
  }
  assert.equal(await page.locator(".hero-stage").evaluate((el) => el.inert), false);
  assert.equal(await page.locator(".hero-stage").evaluate((el) => getComputedStyle(el).opacity), "1");
  await page.locator(".hero-actions a[href='#work']").click();
  await page.waitForTimeout(1100);
  assert.ok(await page.locator("#work").evaluate((el) => Math.abs(el.getBoundingClientRect().top - 94) < 10));
  await page.screenshot({ path: path.join(output, "05-work.png") });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(150);
  assert.equal(await page.locator(".hero-stage").evaluate((el) => el.inert), true);
  await page.locator(".scroll-invitation").click();
  await page.waitForTimeout(1100);
  assert.equal(await page.locator(".hero-stage").evaluate((el) => el.inert), false);
  results.push("Desktop: intro, reversible scroll transition, hero and navigation work.");

  for (const [width, height] of [[1280, 720], [768, 1024], [390, 844], [360, 740]]) {
    await page.setViewportSize({ width, height });
    await page.goto(base, { waitUntil: "networkidle" });
    await page.waitForTimeout(1400);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `Horizontal overflow at ${width}px`);
    await page.screenshot({ path: path.join(output, `intro-${width}.png`) });
    await page.locator(".scroll-invitation").click();
    await page.waitForTimeout(1100);
    assert.ok(await page.locator(".hero-stage").evaluate((el) => !el.inert));
    await page.screenshot({ path: path.join(output, `hero-${width}.png`) });
    results.push(`Layout and intro link verified at ${width} × ${height}.`);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(base, { waitUntil: "networkidle" });
  assert.equal(await page.locator("html").getAttribute("data-motion"), "reduced");
  assert.equal(await page.locator(".opening-story").getAttribute("data-opening"), null);
  await page.locator(".scroll-invitation").click();
  assert.ok(await page.locator(".hero-stage").evaluate((el) => !el.inert));
  results.push("Reduced motion: normal document flow and direct navigation.");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.waitForTimeout(200);
  assert.equal(await page.locator(".opening-story").getAttribute("data-opening"), "pinned");
  results.push("Changing the system motion preference reconfigures the animation.");

  const noJs = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  await noJs.goto(base);
  assert.equal(await noJs.locator("h1").getAttribute("aria-label"), "Mufli Agnal Noorshodiq");
  assert.equal(await noJs.locator("meta[property='og:image']").getAttribute("content"), "https://lytroplay.github.io/Portofolio/og.png");
  assert.equal(await noJs.locator("link[rel='canonical']").getAttribute("href"), "https://lytroplay.github.io/Portofolio/");
  await noJs.locator(".scroll-invitation").click();
  await noJs.waitForTimeout(1000);
  assert.ok(await noJs.locator("#hero-title").isVisible());
  results.push("JavaScript disabled: name, hero, links and social metadata remain in the HTML.");
  assert.deepEqual(errors, []);
  results.push("No browser errors or missing local assets.");
  await writeFile(path.join(output, "results.json"), JSON.stringify({ base, results, errors }, null, 2));
  console.log(results.join("\n"));
} finally { await browser.close(); }
