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

Netlify project: `intellectify-klkn` (https://intellectify-klkn.netlify.app). It builds with `pnpm build` and
publishes `apps/web/build` (see `netlify.toml`).

The free plan allows about 20 production deploys a month (15 of 300 credits each), so:

- the production branch is `main`, and merging to `main` is the release step;
- branch deploys stay off, so day-to-day pushes to working branches cost nothing, and deploy previews for pull requests are free;
- `netlify.toml` cancels builds when a push changes nothing that ends up on the site (for example docs only). No environment
variables are needed. Add the Netlify domain to Firebase **Authentication → Settings → Authorized domains**
so Google sign-in works there.
