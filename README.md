# JS/TS Interview Prep

Scenario-based interview practice for **JavaScript and TypeScript** developers. Run timed-feeling quizzes by track, review weak spots after each attempt, and browse thousands of company-flavored interview prompts — all in the browser, with no backend.

Installable as a **PWA** for offline use.

## Features

- **Track quizzes** — pick a topic (or Mixed), difficulty (Junior / Mid / Senior / All), and length (20 / 40 / 60 / all); keyboard-friendly (`1`–`4` / `A`–`D`, `Enter`, `←`, `Esc`) with focus and live feedback for accessibility. “All levels” balances junior/mid/senior when sampling.
- **Weak-spot scoring** — per-topic accuracy after every run, with missed questions and explanations
- **Spaced weak-spot practice** — misses add subjects to a home-screen list with a due schedule (`localStorage`). Correct reviews push the next due date out (1d → 3d → ease-based); three successes graduate a topic off the list. **Practice due** drills what’s ready; **Practice all** forces a full refresh. Length follows your quiz setting. **Reset list** clears without quizzing.
- **Attempt history** — recent runs stored in `localStorage`
- **Company prompts** — large filterable bank (company + topic + search); practice themes, not leaked confidential banks
- **PWA** — installable app shell + cached assets, with install/update toasts via `vite-plugin-pwa`

## Quiz tracks

| Track | Focus | Bank size (approx.) |
| --- | ---: | ---: |
| JavaScript | Language mechanics, async, quirks | 56 |
| TypeScript | Types, utilities, real-world TS | 56 |
| Angular | Modern Angular patterns | 103 |
| RxJS | Streams, operators, composition | 50 |
| NgRx | Store patterns, Signal Store-adjacent ideas | 50 |
| Performance | Web Vitals, runtime cost | 53 |
| Git | Day-to-day + interview Git | 58 |
| Accessibility | Practical a11y for UI engineers | 56 |
| Frontend system design | Scoping, APIs, client architecture | 54 |
| Frontend DDD | Strategic design, verticals, matrix | 62 |
| Networking / HTTP & APIs | HTTP, caching, CORS, API design | 58 |
| Rendering strategies | CSR, SSR, SSG, hydration, hybrids | 55 |
| Frontend security | XSS, CSRF, CSP, auth on the client | 56 |
| Browser / Web Platform | Event loop, storage, workers, observers | 56 |
| Design tokens / theming | Primitives, semantics, modes, DS delivery | 55 |
| Testing | Unit/integration/e2e, RTL, mocks, CI | 54 |
| HTML semantics | Landmarks, forms, media, document structure | 60 |
| CSS | Layout, selectors, modern CSS | 100 |
| **Mixed** | Cross-track shuffle | — |

**~1,090+** scored quiz questions total, plus **~3,800+** company interview prompts.

## Quick start

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

### Regenerate company prompts

```bash
npm run generate:company-prompts
```

## How to use

1. Choose a **track** and **length**, then start the quiz.
2. Answer scenario questions (some include short code snippets).
3. On results, study **weak topics** and missed explanations.
4. Optionally browse **Company interview prompts** for open-ended drill themes.

History lives only on your device (`localStorage`). Clearing site data clears attempts.

## PWA / offline

```bash
npm run build
npm run preview
```

Use a secure context (localhost or HTTPS). An **Install** toast appears when the browser allows installation; an **Update available** toast appears when a new build is waiting (Reload to apply). The service worker caches the app shell and quiz assets (including the large company-prompt pack) for offline use.

## Stack

- **Vite 8** + **TypeScript**
- Vanilla UI (`src/ui/render.ts` + `src/styles.css`) — no React/Angular runtime in the app itself
- **`vite-plugin-pwa`** for manifest + Workbox service worker

## Project layout

```text
src/
  main.ts                 # boot
  styles.css              # UI
  ui/render.ts            # screens: home, quiz, results, company list
  lib/
    types.ts              # tracks, question/result shapes
    quiz-engine.ts        # build + score quizzes
    storage.ts            # localStorage attempts
    company-types.ts      # company prompt types/labels
  data/
    questions.ts          # aggregates all quiz banks
    extras/               # per-track question packs
    company-interview-prompts*.ts
scripts/
  generate-company-prompts.mjs
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | `tsc` + production bundle |
| `npm run preview` | Serve the production build |
| `npm run generate:company-prompts` | Rebuild the generated company prompt pack |

## Notes

- Company prompts are **practice themes** inspired by common interview loops — not official or confidential question banks.
- Angular is the primary framework track today; the app branding stays **JS/TS**-wide so React (and other) tracks can land later without a rename.
- Prefer adding questions under `src/data/extras/<track>.ts` and exporting them from `src/data/questions.ts`.

## License

Private / personal study project unless you add an explicit license.
