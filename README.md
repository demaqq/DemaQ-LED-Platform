# DemaQ LED Platform

React, TypeScript, and Vite frontend with an Express server, Firebase integration, and optional Gemini-powered features.

## Run locally

Install [Bun](https://bun.sh/), then run:

```sh
bun install --frozen-lockfile
bun run dev
```

Set `GEMINI_API_KEY` in a local `.env` file to enable Gemini features. Do not commit `.env` files.

Before opening a pull request, run the same checks as CI:

```sh
bun run lint
bun run build
```

## CI/CD

GitHub Actions type-checks, builds the frontend and production container, and smoke-tests the container on pull requests targeting `main`. A successful push to `main` builds a container, pushes it to Artifact Registry, and deploys it to Cloud Run. Firestore and Storage rules are not deployed by this workflow; review and deploy rules separately.

### Firebase production checklist

- Enable only the Firebase Authentication providers the site uses. Create administrator accounts for the exact verified email addresses listed in `firestore.rules`; never grant admin access through a user-editable profile or a client-side session flag.
- Keep the server-side administrator allowlist in `src/lib/adminAccess.ts` synchronized with `firestore.rules`. The Cloud Run server verifies Firebase ID tokens for admin-only generation, synchronization, and logo-upload routes.
- Deploy Firestore rules before publishing the site. Public users can read only published articles and case studies; verified administrators can review drafts. Public quote and maintenance submissions require an App Check token, while only verified administrators may manage those records.
- Deploy `storage.rules` as well; the admin logo editor stores the shared logo in Firebase Storage and publishes its URL through the public `siteSettings/brand` Firestore document.
- Register a reCAPTCHA v3 site key in Firebase App Check and set the GitHub Actions variable `VITE_RECAPTCHA_V3_SITE_KEY`. The key is public and is embedded in the frontend at image-build time. Verify App Check traffic and enforce it in Firebase before launch; lead submissions are intentionally rejected by the rules without a valid App Check token.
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
