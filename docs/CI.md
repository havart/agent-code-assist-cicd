# CI/CD Pipeline

This project uses **GitHub Actions** for continuous integration and deployment.

## Workflow: `.github/workflows/ci.yml`

| Step    | When              | What it does                          |
|---------|-------------------|----------------------------------------|
| **Lint**  | Every push/PR     | Type-checks with `tsc --noEmit`        |
| **Test**  | Every push/PR     | Runs Vitest (`npm run test:ci`)        |
| **Build** | After lint + test | Builds the app (`npm run build`)       |
| **Deploy**| Push to `main`/`master` | Deploys to GitHub Pages        |

## Enabling deployment (GitHub Pages)

Deployments only run when the workflow runs on a **push to the default branch** (usually `main` or `master`). Pushing other branches (e.g. `m2-completed`) runs lint, test, and build but **not** deploy.

1. In the repo on GitHub: **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions** (not “Deploy from a branch”). Save.
3. Push to `main` (or merge your branch into `main` and push). The **Deploy to GitHub Pages** job will run and publish the site.
4. Optional: run the workflow manually from the **Actions** tab → **CI** → **Run workflow** (choose branch) → **Run workflow**. If you run it from `main`, the deploy job will run.

The site will be available at:

`https://<your-username>.github.io/<repository-name>/`

### Not seeing any deployments?

- **Pages not enabled:** Settings → Pages → Source must be **GitHub Actions**. If it’s “Deploy from a branch” or nothing, switch it to GitHub Actions.
- **Deploy only from default branch:** Deploy runs on push to `main`/`master` (or your repo’s default branch). Pushes to other branches do not deploy.
- **Check the run:** Actions → open the latest workflow run → confirm the **Deploy to GitHub Pages** job ran and is green. If it’s skipped, the run was from a non-default branch. If it failed, open the job logs.

## Running locally

- **Lint:** `npm run lint`
- **Tests:** `npm run test` (watch) or `npm run test:ci` (single run)
- **Build:** `npm run build`
