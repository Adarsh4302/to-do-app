# FlowState Taskroom

A small React + Vite todo app.

## Build & Deploy to GitHub Pages

1. Ensure the project is committed to a GitHub repo.
2. Install dependencies:

```bash
npm install
```

3. To build and deploy to GitHub Pages (uses `gh-pages`):

```bash
npm run deploy
```

This runs `npm run build` then publishes the `dist` folder to the `gh-pages` branch.

If you prefer automatic deploys, create a GitHub Actions workflow to run `npm run deploy` on push.
