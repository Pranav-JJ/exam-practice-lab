# Content authoring guide

This guide covers adding questions, passages, rubrics, exam versions and new exams safely. All content lives in `src/content/` as typed TypeScript modules. The schema is defined in [src/domain/types.ts](../src/domain/types.ts).

## Ground rules

1. **Only publish content you have the right to publish.**
   - Original questions you wrote are fine.
   - Official or past-year questions, answer keys, passages, audio and images are **not** fine unless the application owner holds an explicit license or written permission. Record that license in `source`.
2. **Never present original content as official.** Use `licenseStatus: 'original'` and `isOfficial: false`, and leave `year` unset.
3. **Do not copy official band descriptors or scoring guides.** Rubric criterion names can reflect published assessment areas, but descriptors must be your own words.
4. **Verify formats against primary sources** (ETS, ielts.org, British Council, IDP, Cambridge) before changing a blueprint. Record the URL and the date you accessed it.

## Adding a question

Add an object to `src/content/exams/<exam>/questions.ts` inside `defineQuestions(...)`. The helper fills in `examId`, `blueprintId` and the original-content provenance defaults.

```ts
{
  id: 'toeic-r-inc-4',            // stable, unique, never reused
  sectionId: 'reading',           // must exist in the blueprint
  taskType: 'Part 5: Incomplete Sentences',
  questionType: 'single-choice',
  prompt: 'The report must be submitted ______ Friday.',
  options: choices('by', 'until', 'since', 'during'),   // ids a, b, c, d
  correctAnswer: 'a',
  explanation: '"By" marks a deadline.',
  difficulty: 'intermediate',     // beginner | intermediate | advanced
  skills: ['prepositions'],       // drives filters and weak-area analytics
  tags: ['business'],
}
```

### Question types

| `questionType`         | Required fields                                                                            | Answer format                                                              |
| ---------------------- | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| `single-choice`        | `options` (2+), `correctAnswer`                                                            | one option id                                                              |
| `true-false`           | `options` (for example true / false / not-given), `correctAnswer`                          | one option id                                                              |
| `multiple-choice`      | `options`, `correctAnswer: string[]`, optional `selectCount`                               | option ids                                                                 |
| `fill-blank`           | `acceptedAnswers`                                                                          | text; case, whitespace and punctuation normalized per the blueprint policy |
| `numeric`              | `acceptedAnswers` (numbers or fractions)                                                   | numeric equality, so `1/2` = `0.5`                                         |
| `ordering`             | `options` in scrambled display order, `correctAnswer`: all ids in the correct order        | ids                                                                        |
| `matching`             | `matchItems`, `options`, `correctAnswer[i]`: the option id for `matchItems[i]`             | ids                                                                        |
| `writing` / `speaking` | `rubric` (from `shared/rubrics.ts`), optional `minWords`, `prepSeconds`, `responseSeconds` | self-review only                                                           |

Optional fields:

- `passageId`: shared passage. Questions that share one stay together.
- `passage`: short inline stimulus.
- `audioScript`: an original script read by text-to-speech.
- `audioUrl`: a licensed audio file placed in `public/`. Reference it relatively, for example `audio/x.mp3`.
- `imageUrl` + `imageAlt`: both are required together.
- `suggestedSeconds`: overrides the pro-rated time.
- `points`: default 1.

### Passages

Add passages with `originalPassage(id, title, text)` and export them in the exam's `*_PASSAGES` array. Separate paragraphs with blank lines.

## Licensed or past-year content

If the owner of this deployment has permission to use official material, set all of the following:

```ts
{
  licenseStatus: 'official-licensed',   // or 'public-domain' / 'user-supplied-authorized'
  isOfficial: true,                     // only with 'official-licensed'
  year: 2021,                           // only for genuine past-year items
  source: {
    title: 'Name of the licensed publication',
    publisher: 'Rights holder',
    url: 'https://…',
    license: 'Licence name or agreement reference',
    accessedOn: '2026-09-28',           // or publicationDate
    attributionRequired: true,
  },
}
```

The validator in [src/domain/assessment/validate.ts](../src/domain/assessment/validate.ts) **rejects** any question that sets `isOfficial`, `year` or `official-licensed` without this metadata. Rejected items are never served, and CI fails.

Use `licenseStatus: 'draft'` for unreviewed work. Drafts are excluded from the published catalog.

## Blueprints (exam versions)

Each file `src/content/exams/<exam>/blueprints.ts` exports versioned `Blueprint` objects. Each blueprint defines:

- sections, with official minutes and item counts
- task types
- which question types each section allows
- gradability: `objective`, `rubric` or `mixed`
- a `ScoringPolicy`
- a `verification` block

When a format changes:

1. Add a **new** blueprint with a new `id`, `version` and `effectiveFrom`. Set the old one to `status: 'legacy'` with an `effectiveTo` date.
2. Cite the primary sources in `verification.sources`, with `accessedOn`.
3. List anything you could not confirm in `verification.unverifiedFields`. The UI shows these fields.
4. If the format cannot be verified, set `verification.status: 'needs-verification'`. Questions cannot be published against it; the content tests enforce this.

### Fields that still need verification

- `toefl-ibt-2023`: all timing, item counts, section order and score scales.
- `toeic-lr`: item counts per part (1–7).
- `ielts-academic`: band scale and rounding rules; Listening transfer time on computer-delivered tests.
- `gre-general-2023`: score scales.
- `toefl-ibt-2026`: per-task item counts, which vary because the test is adaptive.

## Test forms (mock tests and section tests)

Fixed tests are `TestForm` objects built with `defineForm` and exported through the exam's `index.ts`:

- `kind: 'full-length'` must contain every blueprint section. For each section, its segments must add up to the blueprint's `officialItemCount` and `officialMinutes`; the validator enforces this. Split a section into several timed segments when the real test does, as with GRE Verbal (18 + 23 minutes).
- `kind: 'section-test'` covers any subset of sections. Use official timing where the composition matches a real section. Otherwise say in `timingNote` that the timing is scaled.
- Give every question used in a full-length form `reservedForForm: '<form id>'` so it never appears in random practice. It can still be retried by id from the results page.
- Count one question per mark. For IELTS, write matching tasks as separate single-choice questions, so a 40-question section has 40 marks and the band estimate applies.
- Record anything structural you could not verify (for example the TOEIC per-part split) in `unverified`.

## Score estimates

Add `scoreEstimates` to a blueprint **only** when the exam owner publishes raw-to-score benchmarks. Cite the source and include a caveat. Estimates appear only for complete sections of `itemCount` items, and are always labelled unofficial. Never derive a conversion for ETS tests: ETS publishes none.

## Adding a new exam

1. Create `src/content/exams/<id>/blueprints.ts` and `questions.ts`.
2. Export an `ExamContent` object (`questions`, `passages`, `forms`) from `src/content/exams/<id>/index.ts`, then add the exam to `EXAMS` and `CONTENT` in [src/content/catalog.ts](../src/content/catalog.ts).
3. Run `npm test`. No component changes are needed.

## Checklist before merging content

- [ ] The id is unique and stable.
- [ ] The answer key is correct. The content tests re-grade every key under its blueprint's policy.
- [ ] There is an explanation that says _why_ the answer is correct.
- [ ] `source` and `licenseStatus` are accurate, and nothing is copied from protected material.
- [ ] `npm run validate` passes.
