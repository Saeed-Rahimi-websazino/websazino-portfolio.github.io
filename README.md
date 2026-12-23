# Websazino Creative Studio

**Ideas into Digital Experiences**

A Persian-first, RTL showcase for web design, landing pages, UI/UX concepts, digital products, and visual design experiments.

## About

Websazino Creative Studio is the creative portfolio companion to [Websazino](https://websazino.ir). It presents independent design concepts and practical front-end experiments. Concept projects are clearly labeled and are not represented as client commissions.

The personal introduction is published on the About page. It describes the owner's industrial-engineering background and practical work with WordPress, Elementor, WooCommerce, HTML, CSS, JavaScript, content structure, and responsive websites without claiming unverified credentials or client outcomes.

## Technology

- Astro (static site generation)
- HTML, CSS, and lightweight JavaScript
- GitHub Actions + GitHub Pages

## Local development

```bash
npm install
npm run dev
```

Build the site:

```bash
npm run build
npm run preview
```

## Project structure

- `src/data/projects.js`: portfolio content
- `src/pages/`: homepage, about, projects, and contact pages
- `src/components/`: reusable portfolio components
- `src/styles/global.v1.css`: versioned global design system and responsive styles
- `public/js/projects-filter.v1.js`: versioned project-filter interaction
- `.github/workflows/deploy.yml`: automatic GitHub Pages deployment

## CSS and JavaScript cache policy

CSS and JavaScript filenames are versioned so browsers can request a new URL after an asset changes. **Do not overwrite a published versioned asset.**

For a change to an existing asset:
1. Create a new filename with the next version number, for example `global.v2.css` or `projects-filter.v2.js`.
2. Update every import or script reference to point to the new filename.
3. Include the old-file removal, new file, and all reference changes in the same commit.

This keeps related changes atomic and prevents stale browser caches from serving an older file under an unchanged URL.

## Commit convention

Group all files related to one task into **one commit**. Avoid separate commits for individual files that are part of the same requested change.

## Publishing

Push to `main`. The GitHub Actions workflow builds the Astro site and deploys it to GitHub Pages.

The repository is a **project site**, so its current base path is `/websazino-portfolio.github.io/`. Update `astro.config.mjs` if the repository name or custom-domain setup changes.

## Content note

Initial portfolio entries are fictional/concept demonstrations created to showcase design directions. They are not client work and do not imply an association with any brand used as design inspiration.

## License

The source code is provided for portfolio demonstration. Replace or review assets and project content before reusing this starter for commercial work.
