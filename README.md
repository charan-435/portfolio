# Charan / Developer Portfolio

A responsive, editorial-style personal portfolio built with React, TypeScript, Tailwind CSS 4, and Vite. Fonts are self-hosted; the production site makes no third-party asset requests.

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

The browser suite builds and serves the production app. It checks responsive layouts, navigation, theme persistence, project filtering, preview interactions, keyboard focus, reduced motion, console errors, and axe accessibility rules.

## Content & Structure

- `src/data/portfolio.ts`: profile links, projects, skills, and project-based timeline.
- `src/App.tsx`: semantic page structure and static sections.
- `src/components/`: reusable navigation, icons, artwork, project cards/previews, and contact.
- `src/hooks/usePageEffects.ts`: active section tracking and scroll reveals.
- `src/styles.css`: design tokens, custom artwork, components, responsive rules, and motion preferences.
- `tests/portfolio.spec.ts`: browser regression tests.

The portfolio is personalized for Charan. GitHub repositories, education, and contact links come from the public `charan-435` profile. The timeline describes project work, not invented employment. Review skill copy before publishing as a personal resume.

AutoML links to the hosted demo listed in the repository. The other three Live Demo buttons open explicitly labeled local, interactive previews with sample data; they do not pretend to connect to deployed backends. Replace these with real deployment URLs using the optional `demo` field when available. AutoML and GradeOps are labeled as collaborative/forked repositories, without claiming sole authorship.

Project illustrations are custom interface concepts, not screenshots or performance claims. Contact uses the verified public email and LinkedIn URLs; email opens the visitor's mail application, and the copy button uses the Clipboard API with a clear failure message.

Before public deployment, confirm contact/identity details and add absolute social sharing image/URL metadata for the final domain. Hosting-specific security headers and analytics are deliberately not assumed.
