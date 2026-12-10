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
