import { execFileSync } from "node:child_process";
import { access, mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

// Publish only the generated public site, keeping the source checkout and index intact.
const root = path.resolve(import.meta.dirname, "..");
const site = path.join(root, "github-pages-dist");
const git = (args, options = {}) =>
  execFileSync("git", args, { cwd: root, encoding: "utf8", ...options }).trim();

const remote = git(["remote", "get-url", "origin"]);
if (remote !== "https://github.com/LytroPlay/Portofolio.git") {
  throw new Error("Unexpected portfolio deployment repository.");
}

await access(path.join(site, ".nojekyll"));
const html = await readFile(path.join(site, "index.html"), "utf8");
if (
  !html.includes('class="hero-poster-name"') ||
  !html.includes("https://lytroplay.github.io/Portofolio/")
) {
  throw new Error("Build the updated GitHub Pages site before publishing.");
}

git(["fetch", "origin", "gh-pages"]);
const parent = git(["rev-parse", "origin/gh-pages"]);
const indexDirectory = await mkdtemp(path.join(os.tmpdir(), "portfolio-pages-publish-"));

try {
  const environment = { ...process.env, GIT_INDEX_FILE: path.join(indexDirectory, "index") };
  const staged = (args, options = {}) =>
    git(["--git-dir=" + path.join(root, ".git"), "--work-tree=" + site, ...args], {
      cwd: site,
      env: environment,
      ...options,
    });

  staged(["read-tree", "--empty"]);
  staged(["add", "--all", "--", "."]);
  const tree = staged(["write-tree"]);

  if (tree === git(["rev-parse", parent + "^{tree}"])) {
    console.log("GitHub Pages already matches the local build.");
  } else {
    console.log(staged(["diff", "--cached", "--stat", parent]));
    const commit = staged([
      "commit-tree",
      tree,
      "-p",
      parent,
      "-m",
      "Publish Volcanic Signal portfolio redesign",
    ]);
    // No force: a concurrent deployment makes this push fail safely.
    git(["push", "origin", commit + ":refs/heads/gh-pages"]);
    console.log("Published GitHub Pages commit: " + commit);
  }
} finally {
  await rm(indexDirectory, { recursive: true, force: true });
}
