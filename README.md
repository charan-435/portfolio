# Charan / Developer Portfolio

A responsive, editorial-style personal portfolio with frosted-glass surfaces, a rotatable Three.js field station with day and night lighting, and twelve searchable projects including four featured builds. Built with React, TypeScript, Tailwind CSS 4, and Vite. Fonts are self-hosted; the production site makes no third-party asset requests.

## Development

Requires Node.js 22.12+ (or a supported newer release) and npm.

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

Deploy the generated `dist/` directory to any static host. No backend, API keys, or environment variables are required. For a subdirectory deployment, set Vite's `base` to the deployment path. The site uses anchor navigation, not client-side routes.

## Checks

```sh
npx playwright install chromium
npm test
```

The browser suite builds and serves the production app. It checks responsive layouts, navigation, theme persistence, combined search/category filtering, preview and project-detail interactions, keyboard focus, pointer effects, reduced motion, console errors, and axe accessibility rules.

## Content & Structure

- `src/data/portfolio.ts`: profile links, projects, skills, and project-based timeline.
- `src/App.tsx`: semantic page structure and static sections.
- `src/components/`: reusable navigation, icons, artwork, project cards/previews, and contact.
- `src/hooks/usePageEffects.ts`: active section tracking and scroll reveals.
- `src/styles.css`: design tokens, custom artwork, components, responsive rules, and motion preferences.
- `src/summit.css` defines the illustrated homepage, navigation, and project highlights. The illustrated fallback uses `public/station-day.webp` and `public/station-night.webp`.
- `src/components/fieldStation.ts` builds the island geometry. `renderStation.ts` handles the camera, lighting and motion. Drag, press the arrow keys on the canvas, or use the rotation buttons. The microphone and weather sensor pins open the corresponding project cards.
- `src/liquid-glass.css`: translucent materials, pearlescent lighting, reflective edges, and reduced-transparency fallbacks.
- `src/dark-projects.css`: native dark palettes for project illustrations, without dimming or inverting the artwork.
- `tests/portfolio.spec.ts`: browser regression tests.

The portfolio is personalized for Charan. GitHub repositories, education, and contact links come from the public `charan-435` profile. The timeline describes project work, not invented employment. Review skill copy before publishing as a personal resume.

AutoML links to the hosted demo listed in the repository. GradeOps, PhishGuard, and Cinematic Lens offer explicitly labeled local, interactive previews with sample data; they do not connect to deployed backends. Brain Tumour Classification, Space Shooter, and Amazon Clone have project-detail dialogs with repository-backed descriptions, not simulated live demos. Add real deployment URLs using the optional `demo` field when available. AutoML and GradeOps are labeled as collaborative/forked repositories, without claiming sole authorship.

The project count is derived from the data, and search matches titles, descriptions, and technologies within the selected category. New projects need a matching cover in `ProjectVisual.tsx`; use `details` for their explanation, and only set `preview: true` when implementing a corresponding local interaction in `ProjectDemo.tsx`. Glass surfaces include an opaque fallback for browsers without backdrop-filter support. Hero tilt is disabled for touch and reduced-motion preferences.

Project illustrations are custom interface concepts, not screenshots or performance claims. Contact uses the verified public email and LinkedIn URLs; email opens the visitor's mail application, and the copy button uses the Clipboard API with a clear failure message.

Before public deployment, confirm contact/identity details and add absolute social sharing image/URL metadata for the final domain. Hosting-specific security headers and analytics are deliberately not assumed.

The GitHub refresh adds AI Meeting Assistant (Team Paradise, with Adith-Sree) and Air Quality Forecasting (Applied Time Series Analysis group project), and updates PhishGuard to reflect its backend, dashboard, and extension. Descriptions were checked against public repository READMEs. The meeting assistant demo uses the deployment URL listed in its repository.
