# Firebase Setup Guide

This document walks through setting up Firebase for the Arabic Assembly Hymns app (ranemmu-lilrab).

---

## 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **Add project** → enter a name (e.g., `ranemmu-lilrab`)
3. Disable Google Analytics (not used) → **Create project**

---

## 2. Add a Web App

1. In Project Settings (gear icon) → **General** → **Your apps** → click **Web** (</> icon)
2. App nickname: `ranemmu-lilrab-web`
3. Check **Also set up Firebase Hosting** (optional, for `firebase deploy`)
4. Click **Register app**
5. **Copy the config object** — you need these values for `.env.local`:

```js
// Example (replace with your values):
apiKey: "AIzaSy...",
authDomain: "your-project.firebaseapp.com",
projectId: "your-project",
storageBucket: "your-project.firebasestorage.app",
messagingSenderId: "123456789",
appId: "1:123456789:web:abcdef..."
```

---

## 3. Enable Authentication

1. **Build** → **Authentication** → **Get started**
2. **Sign-in method** → **Email/Password** → **Enable**
3. **Users** → **Add user** (admin):
   - Email: your admin email
   - Password: strong password
   - This account will be used to run migration scripts and access admin screens.

---

## 4. Enable Firestore

1. **Build** → **Firestore Database** → **Create database**
2. **Start in production mode** (we'll deploy rules next)
3. Select location (e.g., `europe-west1` or closest to your users)
4. Click **Enable**

---

## 5. Deploy Firestore Rules

```bash
# From project root
npx firebase deploy --only firestore:rules
```

Rules file: `firestore.rules` (in repo root).

---

## 6. (Optional) Enable Firebase Hosting

For production hosting at `https://your-project.web.app`:

```bash
# Install CLI
npm i -g firebase-tools

# Login
firebase login

# Initialize (if not already)
firebase init hosting
# → Use existing project
# → Public directory: dist
# → Single-page app: Yes
# → Automatic builds: No

# Build web app
npm run build:web

# Deploy
firebase deploy --only hosting
```

---

## 7. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
# Edit .env.local with your Firebase config
```

**Never commit `.env.local`** — it's gitignored.

---

## 8. Run Migration (One-time)

After rules are deployed and admin user exists:

```bash
# In project root (PowerShell / CMD)
$env:EXPO_PUBLIC_FIREBASE_API_KEY="..."
$env:EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN="..."
$env:EXPO_PUBLIC_FIREBASE_PROJECT_ID="..."
$env:EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET="..."
$env:EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="..."
$env:EXPO_PUBLIC_FIREBASE_APP_ID="..."
$env:ADMIN_EMAIL="your-admin@example.com"
$env:ADMIN_PASSWORD="your-admin-password"
node scripts/migrate-to-firestore.mjs
```

This uploads all 1,824 bundled hymns to Firestore with `translationStatus: 'AI_DRAFT'`.

---

## 9. Verify in Console

1. Firestore → **Data** → `hymns` collection → should see 1,824 documents
2. Check a document: has `id` like `h0001`, `book: "main"`, `translationStatus: "AI_DRAFT"`

---

## 10. Deploy Rules Updates

When you modify `firestore.rules`:

```bash
npx firebase deploy --only firestore:rules
```

---

## Firestore Data Model

| Collection | Document ID | Key Fields |
|------------|-------------|------------|
| `hymns` | `h0001`, `tr0001`, `b30001` | `title`, `verses`, `verses_he`, `verses_en`, `verses_de`, `book`, `number`, `updatedAt`, `translationStatus` |
| `feedback` | auto-ID | `kind`, `rating`, `category`, `comment`, `status`, `createdAt` |
| `meta` | `deleted` | `ids: string[]` (tombstones for admin deletions) |

---

## Security Rules Summary

- **`hymns`**: Authenticated users can read; only admin (custom claim `admin: true`) can write
- **`feedback`**: Authenticated users can create; admin can read/update/delete
- **`meta/deleted`**: Admin only

See `firestore.rules` for full rules.

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| `Permission denied` on read | Check rules deployed; user must be authenticated |
| `Permission denied` on write | User must have `admin: true` custom claim (set via Admin SDK or Console) |
| Migration script fails | Verify all env vars set; admin user exists; rules allow write |
| Build fails with "Firebase not configured" | Ensure `.env.local` has all `EXPO_PUBLIC_FIREBASE_*` vars |

---

## Admin Custom Claim

To grant admin access to a user:

```bash
# Using firebase-tools (run locally)
npx firebase auth:set-custom-claims <UID> '{"admin": true}'
```

Or in Node:

```js
const admin = require('firebase-admin');
admin.initializeApp();
await admin.auth().setCustomUserClaims(uid, { admin: true });
```

The app checks this claim in `useCanEdit` hook.