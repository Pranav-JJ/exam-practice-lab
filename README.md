# Exam Practice Lab

A static web app for practicing TOEFL, TOEIC, IELTS and GRE questions. It has timed practice sets and mock tests, deterministic grading, explanations, self-review rubrics for speaking and writing, and a local progress dashboard. It runs entirely in the browser and deploys to GitHub Pages with no backend.

> **Independent educational tool.** It is not affiliated with ETS, IELTS, the British Council, IDP, Cambridge University Press & Assessment or any other exam owner. All seeded questions are **original practice content**, not official or past-year questions. Practice results are not official scores.

## Quick start

Requires Node.js 20+ (CI uses Node 22).

```bash
npm install
npm run dev        # http://localhost:5173
```

| Command             | What it does                                        |
| ------------------- | --------------------------------------------------- |
| `npm run dev`       | Start the Vite dev server                           |
| `npm run typecheck` | TypeScript type check (`tsc --noEmit`)              |
| `npm run lint`      | ESLint                                              |
| `npm test`          | Vitest unit, component and content-validation tests |
| `npm run build`     | Type check, then production build into `dist/`      |
| `npm run preview`   | Serve the production build locally                  |
| `npm run validate`  | Typecheck, lint, test and build (same as CI)        |
| `npm run format`    | Prettier                                            |

## Deploying to GitHub Pages

1. Push this project to a GitHub repository on the `main` branch.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`, or run the workflow manually from the **Actions** tab. [.github/workflows/deploy.yml](.github/workflows/deploy.yml) installs dependencies, then runs typecheck, lint, tests and the build, and deploys `dist/`.
4. The site is published at `https://<owner>.github.io/<repository>/`.

**Base path.** You don't need to set the repository name anywhere by hand:

- The workflow sets `BASE_PATH=/${{ github.event.repository.name }}/`, which [vite.config.ts](vite.config.ts) uses as Vite's `base`.
- Without `BASE_PATH`, the build uses a relative base (`./`). Combined with hash routing (`#/exam/toefl`), that works under any subpath, so no `404.html` fallback is needed.
- To hard-code a path, for example for a custom domain at the root, build with `BASE_PATH=/ npm run build`.

No secrets or environment variables are required.

## Project structure

```
src/
  domain/            UI-free assessment engine (pure TypeScript, fully unit-tested)
    types.ts           Question, Blueprint, ContentSource, Rubric, ScoringPolicy
    assessment/        attempt reducer, question selection, normalization, validation
    scoring/           per-question grading and attempt summaries
    timer/             persistable countdown / stopwatch
    progress/          accuracy, weak areas, missed questions, time trends
  content/
    catalog.ts         registers exams; validates content; serves only publishable items
    shared/            sources, rubrics, helpers
    exams/<exam>/      blueprints.ts (versioned formats) and questions.ts (original items)
  services/          localStorage persistence and the app store
  components/        QuestionView, AudioPlayer, TimerDisplay, RubricSelfReview, …
  pages/             Home, ExamSetup, Test, Results, Dashboard, About
docs/CONTENT_AUTHORING.md   how to add questions, blueprints and exams safely
```

### Mock tests and grading

- **Full-length mocks with official timing.** Every exam has original, fixed test forms (`TestForm`) that mirror the official structure item for item. Each timed part uses the exact official limit, for example GRE Verbal 12 questions in 18 minutes, or TOEFL Writing 12 items in 23 minutes. The validator rejects a full-length form whose item counts or minutes differ from the blueprint.
- **Section tests.** These are shorter fixed tests for a single section with that section's official timing.
- **Unseen mocks.** Questions in a full-length form set `reservedForForm`, so random practice never shows them.
- **Score estimates.** These appear only where the exam owner publishes a raw-to-score table:
  - **IELTS** publishes average marks for bands 5–8 in Listening and Academic Reading. After a complete 40-question section the results page shows a labelled _unofficial_ band estimate.
  - **ETS** publishes no raw-to-scale conversion for TOEFL, TOEIC or GRE. Official scores are equated per form, so the app explains this rather than inventing a scaled score.
- **Official practice.** Each exam page links to the owner's free official practice tests (TOEFL Jan 2026 sample tests, the TOEIC sample test, IELTS, British Council and IDP practice, GRE POWERPREP). They are linked, not copied, because official questions cannot be redistributed.

### Paper library and past papers

`#/papers` searches every paper you can take, by text, exam, where it can be solved, year and type:

- **Built-in tests:** the full-length mocks and section tests, solved in the app.
- **Official papers:** free official and past-paper practice published by ETS, IELTS, the British Council and IDP. These open on the owner's site; their questions are copyrighted and are never copied into this app.
- **Imported papers:** a teacher or learner who is licensed to use a paper (including a real past paper) can import it as JSON and solve it here with full grading. Imports use the same provenance checks as built-in content: a past-year paper needs a license, a source link and a date. They stay in the browser. See [docs/PAPER_FORMAT.md](docs/PAPER_FORMAT.md).

### Key behaviors

- **Data-driven rendering.** Questions render from content files through one `QuestionView`, with no exam-specific screens. It supports single choice, multiple answer, true/false/not given, fill in the blank (normalized matching), numeric entry (fractions and decimals), ordering, matching, passages, listening and rubric tasks.
- **Scoring.** `gradeQuestion` is deterministic. Each blueprint has a `ScoringPolicy` covering partial credit, case sensitivity, punctuation and numeric tolerance. Writing and speaking tasks are never auto-scored; learners rate them against a transparent rubric labelled as self-review.
- **Timers.** Limits come from the blueprint, pro-rated from the official minutes per item because sample sets are small. You can also set a custom limit or go untimed.
  - Mock tests use a strict timer that keeps running across refreshes, and each section auto-advances when its time runs out.
  - Practice timers pause while the page is hidden or closed.
  - When time expires, the attempt is submitted automatically.
- **Autosave.** Every action is saved to `localStorage`, so a refresh resumes the attempt exactly. The browser also warns before you leave an active test.
- **Listening.** There's no licensed audio, so listening items use original scripts read by the browser's speech synthesis, with a transcript available in practice mode. `audioUrl` plays real audio files that were legally supplied.
- **Privacy.** There are no accounts, analytics or network calls. All data stays in the learner's browser and can be reset from the Progress page.

## Exam formats

Blueprints were checked against official pages on **2026-09-28**. Sources are stored in each blueprint and shown in the app.

| Exam           | Blueprint                                  | Status                                                                                                       |
| -------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| TOEFL iBT      | `toefl-ibt-2026` (format from 21 Jan 2026) | Verified: [ETS test content](https://www.ets.org/toefl/test-takers/ibt/about/content.html)                   |
| TOEFL iBT      | `toefl-ibt-2023` (Jul 2023 – Jan 2026)     | **Needs verification**, ships with no questions                                                              |
| TOEIC L&R      | `toeic-lr`                                 | Verified: [ETS](https://www.ets.org/toeic/about/listening-reading.html)                                      |
| IELTS Academic | `ielts-academic`                           | Verified: [ielts.org](https://ielts.org/take-a-test/test-types/ielts-academic-test)                          |
| GRE General    | `gre-general-2023` (from 22 Sep 2023)      | Verified: [ETS test structure](https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html) |

Facts that were not confirmed (for example score scales or per-part item counts) are listed in each blueprint's `verification.unverifiedFields` and shown in the UI. Verify them before relying on them.

## Adding content

See [docs/CONTENT_AUTHORING.md](docs/CONTENT_AUTHORING.md). In short:

1. Add an item to `src/content/exams/<exam>/questions.ts`.
2. Run `npm test`. The content tests reject:
   - invalid records and broken answer keys
   - official or past-year items that lack license and source metadata
   - any question published against an unverified blueprint

## Content takedown and replacement (for maintainers)

- If a rights holder reports content, or you find any item that reproduces protected exam material, **remove it immediately**. Delete it from `questions.ts`, or set `licenseStatus: 'draft'`, which excludes it from the build. Then redeploy.
- Replace removed items with original questions, or with content that has documented reuse rights. Record the license in `source`.
- Never add scraped, leaked or paywalled exam content. Link to official preparation materials instead.
- If an exam's format changes, add a new versioned blueprint rather than editing the old one. Keep the old one as `status: 'legacy'`.

## Known limitations

- The sample dataset is small, 12–16 items per exam. It demonstrates every question type but is not a full-length test.
- Practice sets are not adaptive, although the official TOEFL and GRE sections are.
- Raw accuracy is not converted to official scales. That would require equating data this project does not have.
- Speaking tasks are not recorded. Learners speak aloud and self-review.
- TOEIC Part 1 (Photographs) has no items, because it needs original or licensed photographs.
- Text-to-speech voice quality depends on the browser and operating system.
