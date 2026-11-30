# Intellectify

A mastery-based practice platform for WACE ATAR courses: a Khan Academy-style skill tree, an AoPS Alcumus-style
rating engine, and CAS-checked questions from recall up to well beyond the exam. The pilot course is
Mathematics Specialist.

The full specification is in [`docs/SPEC.md`](docs/SPEC.md).

## Layout

| Path | What it is |
|---|---|
| `packages/engine` | Ratings (θ), ranks, gates, roll-ups, question selection, attempt credit, level, the Lemma economy |
| `packages/checker` | Answer checking: LaTeX parsing, numeric-sampling equivalence, form rules |
| `packages/content` | Content schemas, validation and the JSON bundle build |
| `content/` | Curriculum (skill trees), questions, achievements, the economy (`economy.yaml`) and card sets (`cards/`), as YAML |
| `apps/web` | SvelteKit web app (static SPA) |

## Develop

```bash
pnpm install
```

```bash
pnpm test
```

```bash
pnpm dev
```

`pnpm dev` builds the content bundles and starts the app at http://localhost:5173.

## Firebase

The app uses the Firebase project **intellectify-4357c** (web app "intellectify"):

- **Authentication:** Google and Email/Password sign-in, with password reset by email.
- **Firestore:** `(default)` database in `australia-southeast1`, with the rules in `firestore.rules`.

The web config is in `apps/web/src/lib/firebase.config.ts`. It's public by design; the Firestore rules
protect the data. To deploy rule changes with the Firebase CLI:

```bash
npx firebase-tools deploy --only firestore:rules
```

Local mode (one guest user, progress saved in the browser) is used only if the config is blanked out.

## Content

Run `pnpm content` after editing anything under `content/`. It validates the curriculum (every dot point
covered once, no prerequisite cycles, prerequisites never in a later unit) and every question (schema,
known skills, and each answer key passing its own checker). Nothing is written if there are errors.

## Deploy

Cloudflare Worker `intellectify` (https://intellectify.net), built by Cloudflare Workers Builds from this
repository with `pnpm build`, then `npx wrangler deploy` (config: `wrangler.jsonc`). See SPEC §17.1a.

- `main` deploys production, and merging to `main` is the release step. Other branches get a preview URL.
- Secrets (Worker → Settings → Variables and Secrets): `GROQ_API_KEY`, `GEMINI_API_KEY`,
  `MYSCRIPT_APPLICATION_KEY`, `MYSCRIPT_HMAC_KEY`.
- Firebase **Authentication → Settings → Authorized domains** must list `intellectify.net` (and the
  `workers.dev` address for previews) so Google sign-in works there.
- Run it locally: `pnpm build`, then `npx wrangler dev --var MARK_SKIP_AUTH:1`.

The old Netlify project (`intellectify-klkn`) only redirects to intellectify.net (`netlify.toml`).
