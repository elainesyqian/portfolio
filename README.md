# portfolio

personal website! A single-page React app built with Vite, deployed on Vercel.

## Stack

- [React 19](https://react.dev) + [React Router 7](https://reactrouter.com) (client-side routing: `/` and `/notes`)
- [Vite 8](https://vite.dev) for the dev server and production build
- [`@vercel/analytics`](https://vercel.com/docs/analytics) and [`@vercel/speed-insights`](https://vercel.com/docs/speed-insights) (only report data when deployed on Vercel; harmless locally)
- ESLint 9 (flat config in `eslint.config.js`)

## Prerequisites

- **Node.js 20.19+ or 22.12+** (Vite 8's minimum). Developed on Node 24.
- **npm** (ships with Node; the repo uses `package-lock.json`)

Check your versions:

```bash
node -v
```

```bash
npm -v
```

If you need Node, install it from [nodejs.org](https://nodejs.org) or with a version manager such as [nvm](https://github.com/nvm-sh/nvm):

```bash
nvm install 24
```

No environment variables or API keys are needed.

## Getting started

1. Clone and enter the repo:

   ```bash
   git clone <repo-url> portfolio && cd portfolio
   ```

2. Install dependencies exactly as pinned in the lockfile:

   ```bash
   npm ci
   ```

   (`npm install` also works, but may update `package-lock.json`.)

3. Start the dev server:

   ```bash
   npm run dev
   ```

   Open http://localhost:5173. Edits hot-reload.

## Scripts

| Command           | What it does                                             |
| ----------------- | -------------------------------------------------------- |
| `npm run dev`     | Start the Vite dev server on port 5173                   |
| `npm run build`   | Build for production into `dist/`                        |
| `npm run preview` | Serve the production build locally (port 4173)           |
| `npm run lint`    | Run ESLint over the project                              |

## Project layout

```
index.html              Vite entry HTML (title, favicon)
src/
  main.jsx              React root
  App.jsx               Router + routes
  Home.jsx              Home page (/)
  Notes.jsx             Course notes page (/notes)
  Navigation.jsx        Top nav
  BackgroundGradientAnimation.jsx
  *.css                 Styles
public/                 Static files served as-is from the site root
  Elaine_Qian_Resume.pdf
  notes/<term>/*.pdf    Course notes linked from /notes
  Noto_Sans*/           Self-hosted fonts
  qian.png              Favicon
vercel.json             SPA rewrite so deep links (e.g. /notes) serve index.html
```

### Adding notes

Drop the PDF into `public/notes/<term>/` and add a link to it in `src/Notes.jsx`.

## Deployment

The site is deployed on [Vercel](https://vercel.com), which auto-detects Vite (build command `npm run build`, output `dist/`). `vercel.json` rewrites every path to `index.html` so client-side routes work on refresh.
