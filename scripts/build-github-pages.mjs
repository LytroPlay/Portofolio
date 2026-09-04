import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const projectRoot = path.resolve(import.meta.dirname, "..");
const clientDir = path.join(projectRoot, "dist", "client");
const outputDir = path.join(projectRoot, "github-pages-dist");
const sourceUrl = "https://mufli-portfolio.pages.dev/";
const pagesBase = "/Portofolio/";
const publicUrl = "https://lytroplay.github.io/Portofolio";

if (!outputDir.startsWith(projectRoot + path.sep)) {
  throw new Error("Refusing to write outside the portfolio project.");
}

const response = await fetch(sourceUrl, {
  headers: { "user-agent": "MufliPortfolioStaticExport/1.0" },
});
if (!response.ok) throw new Error(`Unable to fetch ${sourceUrl}: ${response.status}`);

let html = await response.text();
const stylesheetPaths = Array.from(
  html.matchAll(/<link\b[^>]*rel=(["'])stylesheet\1[^>]*href=(["'])(\/[^"]+\.css)\2[^>]*>/gi),
  (match) => match[3],
);
html = html
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
  .replaceAll("https://mufli-portfolio.pages.dev", publicUrl)
  .replace(/((?:href|src|content)=(["']))\/(?!\/|Portofolio\/)/gi, `$1${pagesBase}`)
  .replace("</body>", `  <script src="${pagesBase}github-pages-motion.js" defer></script>\n</body>`);

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });
await cp(clientDir, outputDir, { recursive: true });
await cp(path.join(projectRoot, "public", "github-pages-motion.js"), path.join(outputDir, "github-pages-motion.js"));

for (const stylesheetPath of stylesheetPaths) {
  const stylesheetResponse = await fetch(new URL(stylesheetPath, sourceUrl));
  if (!stylesheetResponse.ok) {
    throw new Error(`Unable to fetch stylesheet ${stylesheetPath}: ${stylesheetResponse.status}`);
  }
  const destination = path.join(outputDir, stylesheetPath.replace(/^\//, ""));
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, await stylesheetResponse.text(), "utf8");
}

await writeFile(path.join(outputDir, "index.html"), html, "utf8");
await writeFile(path.join(outputDir, "404.html"), html, "utf8");
await writeFile(path.join(outputDir, ".nojekyll"), "", "utf8");

const cssDir = path.join(outputDir, "_next", "static", "css");
for (const fileName of await readdir(cssDir)) {
  if (!fileName.endsWith(".css")) continue;
  const cssPath = path.join(cssDir, fileName);
  let css = await readFile(cssPath, "utf8");
  css = css.replace(/url\(\/(?!\/|Portofolio\/)/g, `url(${pagesBase}`);
  await writeFile(cssPath, css, "utf8");
}

console.log(`GitHub Pages export created at ${outputDir}`);
