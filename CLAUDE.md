# Brainfy Languages AI

## Local verification before pushing

There is no CI. Every push to GitHub triggers a Vercel build (a preview for a
branch, production for `main`), so a broken push costs a build. Verify locally
first.

- Run `npm run verify` before every push or PR. It runs, in order:
  `oxlint` → `vitest run` → `tsc -b && vite build`. It stops at the first failure.
- Fix any failure and rerun until it passes. Run the full `verify` on the
  final revision, not just the checks for the file you touched.
- Behaviour changes in the UI also need a browser check against `npm run dev`
  or `npm run preview` (Chromium is available for Playwright).
- Batch related changes into one push. Keep unfinished PRs as drafts. Don't
  push just to rerun a build.
- If something can't be checked locally (no API key, a Vercel-only feature such
  as the Python `/api/stt` and `/api/tts` functions or `vercel.json` rewrites),
  say so and list what went unchecked before pushing.

### Known gaps

- `package-lock.json` is out of sync with `package.json`, so `npm ci` fails.
  Install with `npm install --no-save` until the lockfile is regenerated on
  purpose (that's a separate, reviewed change).
- `/api/*` needs `ANTHROPIC_API_KEY`, Supabase and Stripe env vars; without them
  those endpoints can't be exercised locally. Never point local checks at
  production data.
