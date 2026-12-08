# DemaQ LED Platform

React, TypeScript, and Vite frontend with an Express server, Firebase integration, and optional Gemini-powered features.

## Run locally

Install [Bun](https://bun.sh/) (1.4+) and Node.js 22+, then run:

```sh
bun install --frozen-lockfile
cp .env.example .env   # optional: add GEMINI_API_KEY, VITE_RECAPTCHA_V3_SITE_KEY
bun run dev            # Express + Vite dev middleware on http://localhost:8080
```

Without `GEMINI_API_KEY`, the chat, venue architect, and diagnosis endpoints answer from the built-in engineering rules. Admin article generation needs the key.

To submit quote or maintenance forms against Firebase locally, App Check needs a debug token. Set `VITE_APPCHECK_DEBUG_TOKEN="true"`, copy the token the browser console prints, and register it in Firebase Console → App Check.

### Production build

```sh
bun run build   # vite build → dist/, server bundle → dist-server/server.mjs
bun run start   # NODE_ENV=production node dist-server/server.mjs
```

The runtime needs only the production dependencies, `dist/`, `dist-server/`, and `firebase-applet-config.json`. The `Dockerfile` builds exactly that into a non-root `node:22-alpine` image with a health check:

```sh
docker build --build-arg VITE_RECAPTCHA_V3_SITE_KEY=... -t demaq-led .
docker run -p 8080:8080 -e GEMINI_API_KEY=... demaq-led
```

The server trusts one proxy hop (Cloud Run's front end) when reading the client IP for rate limits. If it is exposed directly, set `TRUST_PROXY_HOPS=0`; behind more proxies, set it to their number. Otherwise clients can fake `X-Forwarded-For` to get around the limits.

### Images

Bundled photos live in `src/assets/images/`. After adding or replacing one, regenerate the
responsive variants (320/640/960 px WebP, served automatically via `srcset`):

```sh
python3 scripts/generate-responsive-images.py
```

### Checks

Before opening a pull request, run the same checks as CI:

```sh
bun run check   # tsc --noEmit, vitest, production build
```

### Project layout

| Path | Purpose |
| --- | --- |
| `server.ts` | Express app: API routes, admin token verification, static hosting, graceful shutdown |
| `server/` | Server modules: HTTP hardening (CSP, rate limits, JSON errors), input validation, venue-architect rules, prompts |
| `src/` | React SPA (sections lazy-loaded from `App.tsx`), Firebase client in `src/lib/firebase.ts` |
| `firestore.rules`, `storage.rules` | Security rules (deploy separately, see below) |
| `.github/workflows/ci.yml` | CI (type-check, tests, build, container smoke test) and Cloud Run deploy |

### API

| Route | Access | Notes |
| --- | --- | --- |
| `POST /api/chat` | Public, 20 req / 15 min per IP | Falls back to the verified chatbot engine |
| `POST /api/ai-architect` | Public, 8 req / 15 min | Model output is validated; otherwise engineering rules are used |
| `POST /api/ai-diagnose` | Public, 8 req / 15 min | |
| `POST /api/generate-realtime-blog` | Verified admin | Requires Gemini + search grounding |
| `POST /api/generate-realtime-case-study` | Verified admin | Builds a draft from admin-supplied facts only |
| `POST /api/sync-realtime-feed` | Verified admin | Requires Gemini + search grounding |
| `GET /api/health` | Public | Liveness / readiness |

## CI/CD

`.github/workflows/ci.yml` type-checks, runs the tests, builds the frontend and production container, and smoke-tests the container on pull requests targeting `main`. A successful push to `main` also builds a container, pushes it to Artifact Registry, and deploys it to Cloud Run. The deploy job is skipped until the `GCP_PROJECT_ID` repository variable is set. It runs in the `production` GitHub environment, so you can add required reviewers there. Firestore and Storage rules are not deployed by this workflow; review and deploy rules separately.

### Firebase production checklist

- Enable only the Firebase Authentication providers the site uses. Create administrator accounts for the exact verified email addresses listed in `firestore.rules`; never grant admin access through a user-editable profile or a client-side session flag.
- Keep the server-side administrator allowlist in `src/lib/adminAccess.ts` synchronized with `firestore.rules`. The Cloud Run server verifies Firebase ID tokens for admin-only generation, synchronization, and logo-upload routes.
- Deploy Firestore rules before publishing the site. Public users can read only published articles and case studies; verified administrators can review drafts. Public quote and maintenance submissions require an App Check token, while only verified administrators may manage those records.
- Deploy `storage.rules` as well; the admin logo editor stores the shared logo in Firebase Storage and publishes its URL through the public `siteSettings/brand` Firestore document.
- Register a reCAPTCHA v3 site key in Firebase App Check and set the GitHub Actions variable `VITE_RECAPTCHA_V3_SITE_KEY`. The key is public and is embedded in the frontend at image-build time. Verify App Check traffic and enforce it in Firebase before launch; lead submissions are intentionally rejected by the rules without a valid App Check token.
- Set `GEMINI_MODEL` if you need a model other than the default (`gemini-3.8-flash`). If the primary model errors or hits its quota, the server retries once with `GEMINI_FALLBACK_MODEL` (default `gemini-3.1-flash-lite`; set it to an empty string to disable).
- Configure a distributed rate limit (for example Cloud Armor) for public lead and Gemini endpoints; the in-process API limits are per-instance only. Set Gemini quotas and usage alerts.
- Configure Firestore backups/point-in-time recovery for the production database, verify its region, and test a restore before relying on it for customer records.
- Configure and verify the production Google OAuth authorized domains. Keep `.env` and service credentials out of the repository.

Deploy the configured Firestore and Storage rules to the Firebase project with:

```sh
firebase deploy --only firestore:rules,storage --project graphic-catwalk-283d0
```

### One-time Google Cloud setup

1. Enable the Cloud Run, Artifact Registry, and Secret Manager APIs in your Google Cloud project.
2. Create a Docker-format Artifact Registry repository in the region you will use.
3. Create a Secret Manager secret containing the Gemini API key. Grant the Cloud Run runtime service account access to that secret.
4. Configure Workload Identity Federation for GitHub Actions, restricted to this repository and the `main` branch. Grant its deployment service account `roles/artifactregistry.writer` on the repository, `roles/run.admin` on the project, `roles/iam.serviceAccountUser` on the Cloud Run runtime service account, and `roles/serviceusage.serviceUsageConsumer` on the project. Grant the runtime service account `roles/secretmanager.secretAccessor` on the Gemini secret.
5. In GitHub, open **Settings → Secrets and variables → Actions** and add these repository variables:

   - `GCP_PROJECT_ID`
   - `GCP_REGION`
   - `ARTIFACT_REGISTRY_REPOSITORY`
   - `CLOUD_RUN_SERVICE`
   - `CLOUD_RUN_RUNTIME_SERVICE_ACCOUNT`
   - `GEMINI_SECRET_NAME`
   - `VITE_RECAPTCHA_V3_SITE_KEY`

   Add these repository secrets:

   - `GCP_WIF_PROVIDER`: the full Workload Identity Provider resource name
   - `GCP_DEPLOYER_SERVICE_ACCOUNT`: the deployment service account email

The workflow deploys publicly (`--allow-unauthenticated`). Change that setting if the entire website should require Google Cloud authentication. For production releases, protect `main` with required pull-request reviews and passing CI checks.
