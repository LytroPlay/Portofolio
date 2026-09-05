import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../github-pages-dist");
const html = await readFile(path.join(root, "index.html"), "utf8");

test("serves the complete portfolio and social preview metadata without JavaScript", () => {
  assert.match(html, /<h1[^>]+aria-label="Mufli Agnal Noorshodiq"/);
  assert.match(html, /I build/);
  assert.match(html, /Computer Components E-Commerce/);
  assert.match(html, /AI Fluency for Builders/);
  for (const property of ["og:title", "og:description", "og:url", "og:type", "og:image", "og:image:width", "og:image:height"]) {
    assert.match(html, new RegExp(`<meta property="${property}" content="[^"]+"`));
  }
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.match(html, /rel="canonical" href="https:\/\/lytroplay.github.io\/Portofolio\/"/);
  assert.doesNotMatch(html, /workers\.dev|pages\.dev|__next_f|type="module"/);
});

test("every local link, image, script and font resolves under the GitHub repository path", async () => {
  const files = new Set();
  for (const match of html.matchAll(/(?:src|href)="(\/[^"]+)"/g)) {
    assert.ok(match[1].startsWith("/Portofolio/"), `Incorrect GitHub Pages path: ${match[1]}`);
    files.add(match[1].slice("/Portofolio/".length));
  }
  for (const file of files) await access(path.join(root, file));
  const cssPath = [...files].find((file) => file.endsWith(".css"));
  const css = await readFile(path.join(root, cssPath), "utf8");
  for (const match of css.matchAll(/url\(["']?(\/[^)'"]+)/g)) {
    assert.ok(match[1].startsWith("/Portofolio/"));
    await access(path.join(root, match[1].slice("/Portofolio/".length)));
  }
  const image = await readFile(path.join(root, "og.png"));
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 627);
  await access(path.join(root, ".nojekyll"));
});

test("internal navigation targets exist and public crawler access stays enabled", async () => {
  const ids = new Set(Array.from(html.matchAll(/\bid="([^"]+)"/g), (match) => match[1]));
  for (const match of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(match[1]), `Missing #${match[1]}`);
  const robots = await readFile(path.join(root, "robots.txt"), "utf8");
  assert.match(robots, /User-agent: \*[\r\n]+Allow: \//);
});
