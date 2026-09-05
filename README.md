# Mufli Agnal — AI & Machine Learning Portfolio

[![Live portfolio](https://img.shields.io/badge/Live%20Portfolio-Open%20Website-172036?style=for-the-badge)](https://lytroplay.github.io/Portofolio/)

![Portfolio preview](https://lytroplay.github.io/Portofolio/og.png)

A modern portfolio presenting my work across machine learning, computer vision, LLM fluency, full-stack development, and real-time software systems.

## Highlights

- Responsive, recruiter-friendly single-page experience.
- Letter-by-letter name introduction and a reversible scroll transition into the portrait hero.
- Direct project navigation, keyboard access, and a static fallback when JavaScript or motion is disabled.
- Animated project case studies with accessible reduced-motion behavior.
- Detailed BatikAI thesis metrics, development process, and deployment links.
- Selected software-engineering projects, professional experience, and certifications.
- Pre-rendered Open Graph and Twitter metadata for reliable social previews.
- Static GitHub Pages deployment with public assets and crawler-friendly HTML.

## Technology

- React 19
- Vinext / Vite
- TypeScript
- Modern CSS
- GitHub Pages
- Cloudflare Workers configuration for the original application build

## Run locally

Requirements: Node.js 22.13 or newer.

```bash
npm install
npm run build:pages
npm run preview:pages
```

Then open `http://127.0.0.1:4173/Portofolio/`. This preview uses the exact static files and repository path served by GitHub Pages.

The build renders `app/page.tsx` directly to HTML, compiles the styles, and bundles `app/motion.ts` into a small standalone script. Fonts and images are served locally. It needs no running server, cloud account, or request to an older deployment.

The original React/Vinext development preview is still available with `npm run dev`.

## Quality checks

```bash
npm run typecheck:pages
npm run test:pages
```

The static checks verify social metadata, the preview image dimensions, local asset paths, navigation targets, and crawler access. `scripts/check-pages.mjs` provides optional browser checks using Playwright and Microsoft Edge; set `PLAYWRIGHT_PACKAGE` to a local Playwright installation if it is not installed in this project.

## GitHub Pages

Publish the **contents** of `github-pages-dist/` to the `gh-pages` branch. The live site is configured to serve that branch from its root. Keep `.nojekyll` in the published output.

With Git authenticated for this repository, `npm run deploy:pages` runs the checks, builds the site, and publishes it to the existing `gh-pages` branch. It uses a separate staging index and a normal fast-forward push, leaving the source checkout intact.

- Public URL: `https://lytroplay.github.io/Portofolio/`
- URL prefix: `/Portofolio/`
- Shared social metadata: `app/site.mjs`
- Shared animation controller: `app/motion.ts`
- No React hydration or Cloudflare runtime is required for the published site.

## Contact

- [Portfolio](https://lytroplay.github.io/Portofolio/)
- [LinkedIn](https://www.linkedin.com/in/mufliagnalnoorshodiq/)
- [Email](mailto:kimimufli@gmail.com)

