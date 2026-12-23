# Websazino Creative Studio

**Ideas into Digital Experiences**

A Persian-first, RTL showcase for web design, landing pages, UI/UX concepts, digital products, and visual design experiments.

## About

Websazino Creative Studio is the creative portfolio companion to [Websazino](https://websazino.ir). It presents independent design concepts and practical front-end experiments. Concept projects are clearly labeled and are not represented as client commissions.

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
- `src/styles/global.css`: design system and responsive styles
- `.github/workflows/deploy.yml`: automatic GitHub Pages deployment

## Publishing

Push to `main`. The GitHub Actions workflow builds the Astro site and deploys it to GitHub Pages.

The repository is a **project site**, so its current base path is `/websazino-portfolio.github.io/`. Update `astro.config.mjs` if the repository name or custom-domain setup changes.

## Content note

Initial portfolio entries are fictional/concept demonstrations created to showcase design directions. They are not client work and do not imply an association with any brand used as design inspiration.

## License

The source code is provided for portfolio demonstration. Replace or review assets and project content before reusing this starter for commercial work.
