# Nisa Ünsal — Portfolio

Interactive personal portfolio built with React, TypeScript, Vite, Tailwind CSS and Motion.
Live at **https://unsalnisa.github.io**.

## Develop

```bash
npm install
npm run dev
```

## Edit content

- Personal links (email, GitHub, LinkedIn, CV): `src/data/site.ts`
- Projects, case-study text and screenshots: `src/data/projects.ts`
- Screenshots live in `public/projects/`, the CV in `public/cv.pdf`
- BitLore pixel sprites (exported from the game's own `sprites.ts`): `src/data/bitloreSprites.json`

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`). In the repository settings, set
**Pages → Build and deployment → Source** to **GitHub Actions**.
