import { cp, mkdir, readFile, rm, writeFile, access } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createHash } from "node:crypto";
import { build, transform } from "esbuild";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { site } from "../app/site.mjs";

const projectRoot = path.resolve(import.meta.dirname, "..");
const outputDir = path.join(projectRoot, "github-pages-dist");
const scratchDir = path.join(projectRoot, "outputs", "static-build");
const pagesBase = "/Portofolio/";
if (path.dirname(outputDir) !== projectRoot || path.basename(outputDir) !== "github-pages-dist") {
  throw new Error("The build output must stay inside portfolio/github-pages-dist.");
}
try {
  await access(path.join(outputDir, ".git"));
  throw new Error("Refusing to replace a Git checkout with build output.");
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
await mkdir(scratchDir, { recursive: true });
const renderEntry = path.join(scratchDir, "page.mjs");
await build({
  entryPoints: [path.join(projectRoot, "app/page.tsx")],
  outfile: renderEntry,
  bundle: true,
  platform: "node",
  format: "esm",
  packages: "external",
  jsx: "automatic",
});
const { default: Home } = await import(pathToFileURL(renderEntry).href + "?v=" + Date.now());
let markup = renderToStaticMarkup(createElement(Home));
markup = markup.replace(/((?:href|src)=["'])\/(?!\/|Portofolio\/)/g, "$1" + pagesBase);
const preflight = await readFile(path.join(projectRoot, "node_modules/tailwindcss/preflight.css"), "utf8");
const globals = (await readFile(path.join(projectRoot, "app/globals.css"), "utf8")).replace('@import "tailwindcss";', "");
const opening = await readFile(path.join(projectRoot, "app/opening.css"), "utf8");
const fonts = `@font-face{font-family:Geist;font-style:normal;font-weight:100 900;font-display:swap;src:url("${pagesBase}fonts/geist-latin.woff2") format("woff2")}@font-face{font-family:"Geist Mono";font-style:normal;font-weight:100 900;font-display:swap;src:url("${pagesBase}fonts/geist-mono-latin.woff2") format("woff2")}:root{--font-geist-sans:Geist;--font-geist-mono:"Geist Mono"}`;
const css = (await transform(fonts + preflight + globals + opening, { loader: "css", minify: true })).code;
const motion = await build({
  stdin: { contents: 'import { initMotion } from "./app/motion"; initMotion();', resolveDir: projectRoot, loader: "ts" },
  bundle: true,
  minify: true,
  format: "iife",
  target: ["es2020"],
  write: false,
});
const js = motion.outputFiles[0].text;
const hash = (value) => createHash("sha256").update(value).digest("hex").slice(0, 10);
const cssName = "portfolio-" + hash(css) + ".css";
const jsName = "motion-" + hash(js) + ".js";
const escape = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const meta = (key, value, property = false) => `<meta ${property ? "property" : "name"}="${key}" content="${escape(value)}">`;
const html = `<!doctype html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(site.title)}</title>
${meta("description", site.description)}
<link rel="canonical" href="${site.url}">
${meta("robots", "index, follow")}
${meta("theme-color", "#f6f8fb")}
${meta("og:title", site.title, true)}
${meta("og:description", site.description, true)}
${meta("og:url", site.url, true)}
${meta("og:type", "website", true)}
${meta("og:site_name", "Mufli Agnal Portfolio", true)}
${meta("og:locale", "en_US", true)}
${meta("og:image", site.image, true)}
${meta("og:image:width", "1200", true)}
${meta("og:image:height", "627", true)}
${meta("og:image:type", "image/png", true)}
${meta("og:image:alt", site.imageAlt, true)}
${meta("twitter:card", "summary_large_image")}
${meta("twitter:title", site.title)}
${meta("twitter:description", site.description)}
${meta("twitter:image", site.image)}
${meta("twitter:image:alt", site.imageAlt)}
<link rel="preload" href="${pagesBase}fonts/geist-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${pagesBase}${cssName}">
<script src="${pagesBase}${jsName}" defer></script>
</head><body>${markup}</body></html>`;
await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });
await cp(path.join(projectRoot, "public"), outputDir, { recursive: true, filter: (source) => !source.endsWith("github-pages-motion.js") });
await writeFile(path.join(outputDir, cssName), css);
await writeFile(path.join(outputDir, jsName), js);
await writeFile(path.join(outputDir, "index.html"), html);
await writeFile(path.join(outputDir, "404.html"), html);
await writeFile(path.join(outputDir, ".nojekyll"), "");
console.log(`GitHub Pages build ready: ${outputDir}\nHTML ${Math.round(Buffer.byteLength(html) / 1024)} KB | CSS ${Math.round(Buffer.byteLength(css) / 1024)} KB | JS ${Math.round(Buffer.byteLength(js) / 1024)} KB\nBuilt from local source; no server or external hosting required.`);
