# Intellectify

A mastery-based practice platform for WACE ATAR courses: a Khan Academy-style skill tree, an AoPS Alcumus-style
rating engine, and CAS-checked questions from recall up to well beyond the exam. The courses are
Mathematics Specialist, Mathematics Methods, Chemistry, and Physics.

The full specification is in [`docs/SPEC.md`](docs/SPEC.md).

## Layout

| Path | What it is |
|---|---|
| `packages/engine` | Ratings (θ), ranks, gates, roll-ups, question selection, attempt credit, level, the Lemma economy |
| `packages/game` | Change of State rules: orders, battles, alliances, bots, forecasts, and win warnings |
| `packages/checker` | Answer checking: LaTeX parsing, numeric-sampling equivalence, form rules |
| `packages/content` | Content schemas, validation and the JSON bundle build |
| `content/` | Curriculum (skill trees), questions, achievements, the economy (`economy.yaml`) and card sets (`cards/`), as YAML |
| `apps/web` | SvelteKit web app (static SPA) |

## Develop

```bash
pnpm install
```

```bash
pnpm check
```

`pnpm check` runs only the checks your changes need (tests, type checks, the content build, SymPy, the web build), chosen
from the changed files by `scripts/checks-plan.mjs`; CI runs the same, once per push. SymPy checks only the changed
question files, unless the code that checks answers changed. `pnpm check --all` runs everything, and
`pnpm test` runs every test.

```bash
pnpm dev
```

`pnpm dev` builds the content bundles and starts the app at http://localhost:5173.

In Claude Code cloud sessions, `.claude/hooks/session-start.sh` runs first: it fast-forwards the session's branch to
its latest version on GitHub when that's safe (never over local changes or local commits), then installs the Node
packages and SymPy if they're missing or out of date.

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

## Generate Questions

`pnpm generate` drafts practice questions with the Claude Message Batches API (half price, results usually within an
hour). Every draft is checked by the content build and SymPy; the ones that pass are added to the question files for
review, and the rest go to `content/drafts/` with their errors. See [`docs/SPEC.md`](docs/SPEC.md) §11.5. It needs
`ANTHROPIC_API_KEY`, and python3 with sympy and pyyaml.

```bash
pnpm generate plan --fill --unit 2
```

```bash
pnpm generate submit --skill spec.real-complex.induction --tier 3 --count 5
```

```bash
pnpm generate collect --wait
```

The **Generate Questions** workflow (Actions tab) does the same in GitHub and pushes the passing questions to a
`questions/<batch-id>` branch. It needs the repository secret `ANTHROPIC_API_KEY`.

## Deploy

Cloudflare Worker `intellectify` (https://intellectify.net), built by Cloudflare Workers Builds from this
repository with `pnpm build`, then `npx wrangler deploy` (config: `wrangler.jsonc`). See SPEC §17.1a.

- `main` deploys production, and merging to `main` is the release step. Other branches get a Preview at
  `<preview name>.preview.intellectify.net` (preview command `npx wrangler preview`).
- Secrets (Worker → Settings → Variables and Secrets): `GROQ_API_KEY`, `GEMINI_API_KEY`,
  `MYSCRIPT_APPLICATION_KEY`, `MYSCRIPT_HMAC_KEY`, `SIGHTENGINE_API_USER`,
  `SIGHTENGINE_API_SECRET`, for production and again for the Previews Base.
- Firebase **Authentication → Settings → Authorized domains** must list `intellectify.net` and each
  preview hostname you sign in on, so Google sign-in works there.
- Run it locally: `pnpm build`, then `npx wrangler dev --var MARK_SKIP_AUTH:1`.

The old Netlify project (`intellectify-klkn`) only redirects to intellectify.net (`netlify.toml`).
