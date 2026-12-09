# UserDashboard

A compact React dashboard UI built with Vite and Tailwind CSS.

## Live Demo

https://mrchandrayee.github.io/userdashboard/

## Tech Stack

- React
- Vite
- Tailwind CSS

## Local Development

```bash
npm ci
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

The production build is generated in `dist/`. Vite is configured to use the GitHub Pages project-site base path, `/userdashboard/`, only for production builds. The generated `dist/index.html` must reference bundled files under `/userdashboard/assets/`; it must never reference the source entry `/src/main.jsx`.

## GitHub Pages Deployment

Deployment is automated by [Deploy UserDashboard to GitHub Pages](.github/workflows/deploy.yml).

1. Repository **Settings → Pages → Build and deployment → Source** must be set to **GitHub Actions**.
2. Push changes to `main`, or manually run the deployment workflow from the Actions tab.
3. The workflow installs dependencies, runs lint, builds the Vite app, adds an SPA fallback, uploads the `dist/` artifact, and deploys it to GitHub Pages.
4. Confirm that the latest **Deploy UserDashboard to GitHub Pages** run has completed successfully.

## Troubleshooting a stale `/src/main.jsx` 404

If the browser requests `https://mrchandrayee.github.io/src/main.jsx`, it is loading an old/unbuilt HTML entry point. The correct production HTML must load JavaScript and CSS from paths beginning with:

```text
/userdashboard/assets/
```

After a successful deployment:

- Open the site in an Incognito window, or hard-refresh with `Cmd + Shift + R` (macOS).
- Inspect the page source. The production HTML should contain `/userdashboard/assets/...`, not `/src/main.jsx`.
- If the old path remains in Incognito too, check the latest Pages deployment run and confirm that it deployed the artifact produced by this repository's `deploy.yml` workflow.

The `?utm_source=...` query string is only a tracking parameter; it does not cause the incorrect asset path.
