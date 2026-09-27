# Ricardo Leal — Portfolio

Personal portfolio: technical leader & software architect, built as a single-page static app.

## Tech stack

- **Vite + React + TypeScript**
- **Tailwind CSS v4** and **Motion** (GSAP + `motion/react`) for animations
- Package manager: **Bun**

## What was done

The portfolio was redesigned and migrated from a Reflex/static-HTML site to a
Vite + React app. Key changes:

- **CI/CD on GitHub Pages**: a `.github/workflows/publish_on_git_pages.yml`
  workflow installs dependencies, runs `vite build`, and publishes the `dist/`
  output to GitHub Pages **on every push to `main`**.
- **Relative asset base** (`base: './'` in `vite.config.ts`) so the build works
  both on the project page (`https://<user>.github.io/portfolio/`) and on a
  custom domain.
- **App photo**: the About section shows the *Gato* photo
  (`src/assets/images/gato.jpeg`), and the favicon shipped in `assets/` is
  restored via `public/favicon.ico`.

## Local development

```bash
bun install        # install dependencies
bun run dev        # start the dev server on http://localhost:3000
bun run build      # production build → dist/
bun run preview    # serve the production build locally
bun run lint       # TypeScript type-check (tsc --noEmit)
```

## Deploy

Every push to `main` triggers the Pages workflow: build → upload `dist/` →
deploy. No manual steps required.