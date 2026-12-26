# Ricardo Leal — Portfolio

[portfolio.ricardoleal20.dev](https://portfolio.ricardoleal20.dev) presents my software leadership, applied AI work and computational physics research. The site uses React, TypeScript, Vite and a Canvas 2D animation. It ships as static files and has no API keys or external font requests.

## Development

Use Bun and a current Node.js LTS release.

```sh
bun install --frozen-lockfile
bun run dev
```

The development server runs at http://localhost:3000. Before opening a pull request, run the following checks.

```sh
bun run lint
bun test
bun run build
bun run preview
```

## Editing the portfolio

- Edit `selectedProjects` in `src/projects.ts` to curate the personal projects. Set each project’s `github` and optional `website` URLs for its dialog. Professional case studies open from Experience. Research links to the paper, interactive SDAO demo and source code.
- The introduction, time zone, experience, paper, biography and contact information live under `src/components/`. The hourglass shows Ricardo’s UTC−6 offset for every visitor.
- The project icons in `public/assets/projects/` come from [MODENA](https://github.com/ricardoleal20/modena/blob/main/assets/brand/modena-icon-256.png), [ChopFlow](https://github.com/ricardoleal20/ChopFlow/blob/main/assets/icons/Assets.xcassets/AppIcon.appiconset/256.png) and [Research Core](https://github.com/ricardoleal20/research-core/blob/main/assets/icons/Assets.xcassets/AppIcon.appiconset/256.png). The same icons identify the projects in their dialogs.
- The palette and responsive layout are in `src/index.css`. The icons, engraved illustrations, project covers, fonts and font licenses are under `public/`. Switch themes in the header.

## Playing with the illustration

Move over the scene to guide the cat's gaze and draw particles toward the pointer. Tap the wave to send out a burst, or touch her head to make her blink and flick her tail. Drag the blue sphere and release it so she bats it back. The **play with gravity** button also tosses the sphere using a keyboard, mouse or touch.

The six-second loop uses a layered engraving, articulated joints, projected orbits and a seeded particle ribbon. It is a choreographed illustration. No GIF or video player is required.

- `src/animation/scene.js` draws the pose and particles using a shared clock.
- `src/animation/interaction.ts` tracks gestures and aims a released sphere at the moving paw.
- `src/animation/controller.ts` manages input, themes, rendering and lifecycle. The animation runs continuously. Offscreen frames are skipped and the clock catches up on return. Reduced motion slows the loop. Vertical scrolling remains available outside the draggable sphere.
- `tests/scene.test.js` checks loop continuity, limb lengths, contacts, taps, dragging, release, recovery and the keyboard action.

## Deployment

The existing Pages workflow builds and publishes `dist/` on pushes to `main`. A feature branch or pull request alone does not change the live site. Vite's relative base supports both the custom domain and the GitHub Pages project path.
