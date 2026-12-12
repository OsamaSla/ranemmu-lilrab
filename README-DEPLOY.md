# 🚀 Deployment — ranemmu-lilrab

The web app is deployed via **Expo static export** (`npm run build:web`), not hand-generated pages.

## Quick deploy commands

### GitHub Pages (subpath `/ranemmu-lilrab`)

```powershell
npm run build:web        # typecheck + lint + corpus + export + post steps
# The build:web script automatically uses DEPLOY=1 for Pages routing
git add .
git commit -m "chore: deploy"
git push          # triggers GitHub Actions (pages.yml + firebase.yml)
```

The `.github/workflows/pages.yml` workflow runs `npm run build:web` with `DEPLOY=1`,
then `gh-pages -d dist` to publish at `https://osamsla.github.io/ranemmu-lilrab/`.

### Firebase Hosting (root domain `https://ranemmu-lilrab.web.app`)

```powershell
npm run build:web        # exports to dist/ (Firebase `public: "dist"`)
git add .
git commit -m "chore: deploy"
git push          # triggers GitHub Actions (firebase.yml)
```

The `.github/workflows/firebase.yml` workflow runs `npm run build:web`,
then `firebase deploy --only hosting`.

Both workflows run on every push to `main`. Firebase hosts the full app from
`dist/` (1824 hymn pages + library + reader). GitHub Pages mirrors at a
subpath with base `/ranemmu-lilrab`.

See `PROJECT_NOTES.md` §12 for full details on PWA, canonical URLs, service
workers, and known gotchas.