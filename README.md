# CodeKarke AI

Learn by Doing. Build with AI.

CodeKarke AI helps college students, freshers, and job seekers build coding skills and prepare for their first tech role. Start by predicting the output of a Java snippet, then try a debugging exercise or a short quiz.

Core Java, SQL, Spring Boot, and AI-Assisted Development courses are coming soon.

## Run locally

Use Node.js 24 LTS with the npm version that comes with it. Check your version with `node --version`.

1. Run `npm ci` to install the locked dependencies.
2. Run `npm run dev` and open the local URL printed in the terminal.

Run `npm run typecheck` to check TypeScript or `npm run build` to check TypeScript and create the production site in `dist/`.

## Run browser tests

Run `npx playwright install chromium` once, then run `npm test`. Playwright starts and stops a local Vite server automatically.

## Deploy to GitHub Pages

1. In the GitHub repository, open **Settings → Pages** and choose **GitHub Actions** as the source under **Build and deployment**.
2. Once the workflow is on `main`, pull requests targeting `main` run the browser tests and production build. A push to `main` runs the same checks and publishes `dist/` only if they pass.
3. Find the published URL in the deployment job. The expected project URL is [naman-coder.github.io/CodeKarke-AI/](https://naman-coder.github.io/CodeKarke-AI/).

To verify the deployment path locally, run `npm run build` followed by `npm run test:pages`. For a manual preview, run `npm run preview` and open the printed URL under `/CodeKarke-AI/`. Regular development with `npm run dev` still uses `/`.
