import { access, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const projectRoot = path.resolve(import.meta.dirname, "..");
const outputDir = path.join(projectRoot, "github-pages-dist");
const ssrDir = path.join(projectRoot, ".ssr-build");

if (path.dirname(outputDir) !== projectRoot || path.basename(outputDir) !== "github-pages-dist") {
  throw new Error("The build output must stay inside portfolio/github-pages-dist.");
}

try {
  await access(path.join(outputDir, ".git"));
  throw new Error("Refusing to replace a Git checkout with build output.");
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

// 1. Build client bundle with Vite (base: "/Portofolio/")
await build({
  root: projectRoot,
  configFile: path.join(projectRoot, "vite.config.ts"),
  logLevel: "warn",
});

// 2. Build SSR entry to pre-render full static HTML for crawlers, OG tags, and zero-JS fallback
await build({
  root: projectRoot,
  configFile: path.join(projectRoot, "vite.config.ts"),
  logLevel: "warn",
  build: {
    ssr: path.join(projectRoot, "src/entry-server.tsx"),
    outDir: ssrDir,
    emptyOutDir: true,
    rollupOptions: {
      output: {
        entryFileNames: "entry-server.mjs",
      },
    },
  },
});

const serverEntry = path.join(ssrDir, "entry-server.mjs");
const { render } = await import(pathToFileURL(serverEntry).href + "?v=" + Date.now());
const appHtml = render();

const indexPath = path.join(outputDir, "index.html");
const template = await readFile(indexPath, "utf8");
if (!template.includes("<!--app-html-->")) {
  throw new Error("Missing <!--app-html--> placeholder in built index.html.");
}

const finalHtml = template.replace("<!--app-html-->", appHtml);
await writeFile(indexPath, finalHtml, "utf8");
await writeFile(path.join(outputDir, "404.html"), finalHtml, "utf8");
await writeFile(path.join(outputDir, ".nojekyll"), "", "utf8");
await rm(ssrDir, { recursive: true, force: true });

console.log(
  `GitHub Pages pre-rendered build ready: ${outputDir}\n` +
    `HTML ${Math.round(Buffer.byteLength(finalHtml) / 1024)} KB | Static SSG + React 19 Hydration + Local Fonts`,
);
