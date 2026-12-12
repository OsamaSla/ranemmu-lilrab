# Firebase Hosting Deployment

> **Current reality:** The app deploys to Firebase Hosting from `dist/` via GitHub Actions
> (`.github/workflows/firebase.yml`). Manual `firebase deploy` is a fallback only.

## What runs in CI

```yaml
# .github/workflows/firebase.yml
- npm ci
- npm run build:web       # exports Expo app to dist/
- firebase deploy --only hosting
```

The Firebase project is `ranemmu-lilrab`. `firebase.json`:
```json
{
  "hosting": {
    "public": "dist",
    "cleanUrls": true,
    "headers": [
      { "source": "**", "headers": [{ "key": "Cache-Control", "value": "no-cache" }] },
      { "source": "/_expo/**", "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }] },
      { "source": "/assets/**", "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }] }
    ]
  }
}
```

## Local deploy (fallback)

```powershell
npm run build:web        # requires .env.local with EXPO_PUBLIC_FIREBASE_*
firebase deploy --only hosting
```

## Environment

The app reads `EXPO_PUBLIC_FIREBASE_*` at build time. Copy `.env.example` to
`.env.local` (gitignored) and fill in the values from Firebase Console →
Project Settings → Your apps → Web app config. The GitHub Actions workflows
inject these from repository secrets.

## Firestore

Rules are in `firestore.rules` at the repo root. Deploy with:

```bash
npx firebase deploy --only firestore:rules
```

## Admin access

Admin editing requires a signed-in user with the `admin: true` custom claim.
Grant it via:

```bash
npx firebase auth:set-custom-claims <UID> '{"admin": true}'
```

The app checks this in `useCanEdit` hook.

---

For a full setup walkthrough (project creation, web app registration, auth,
Firestore, migration script), see **`FIREBASE_SETUP.md`**.