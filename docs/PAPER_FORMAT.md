# Importing papers

The **Paper library** (`#/papers`) lets learners and teachers import a paper they have the right to use. Imported papers can be searched and solved in the app with full timing, grading, explanations and progress tracking, just like built-in tests.

Imported papers are stored only in the browser's `localStorage`, under the key `exam-practice-lab:papers:v1`. They are never uploaded. Each stored package is re-validated every time the app loads.

## Who may import what

| You have…                                                     | Use `licenseStatus`        | Requirements                                                       |
| ------------------------------------------------------------- | -------------------------- | ------------------------------------------------------------------ |
| Questions you wrote yourself                                  | `original`                 | `source.title` and `source.publisher`                              |
| Public-domain material                                        | `public-domain`            | Also `source.url`                                                  |
| A paper you are licensed to use, for example through a school | `user-supplied-authorized` | Also `source.url` and `source.license`                             |
| Official content under an explicit license                    | `official-licensed`        | Also `source.license` and `source.accessedOn` or `publicationDate` |

A paper with a `year` (a genuine past sitting) **must** use one of the licensed statuses and include `source.license` and a date. The importer rejects it otherwise. Do not import papers you are not licensed to use.

## File structure

Download a working template from the Paper library page ("download a template"), or see [src/content/shared/paperTemplate.ts](../src/content/shared/paperTemplate.ts).

```jsonc
{
  "format": "exam-practice-lab/paper@1",
  "paper": {
    "id": "my-paper", // unique per paper; re-importing the same id replaces it
    "examId": "gre", // toefl | toeic | ielts | gre
    "blueprintId": "gre-general-2023", // an exam version listed in the app
    "title": "My GRE Quant Drill",
    "year": 2021, // optional; only for licensed past papers
    "source": {
      "title": "…",
      "publisher": "…",
      "url": "https://…",
      "license": "…",
      "accessedOn": "2026-09-01",
    },
    "licenseStatus": "user-supplied-authorized",
  },
  "passages": [{ "id": "p1", "title": "…", "text": "…" }],
  "questions": [
    {
      "id": "q1",
      "sectionId": "quant", // a section of the chosen exam version
      "questionType": "single-choice",
      "prompt": "…",
      "options": [
        { "id": "a", "text": "…" },
        { "id": "b", "text": "…" },
      ],
      "correctAnswer": "a",
      "explanation": "…",
      "passageId": "p1", // optional
    },
  ],
  "segments": [
    // optional timed parts
    { "title": "Quant", "sectionId": "quant", "minutes": 21, "questionIds": ["q1"] },
  ],
}
```

- **Question fields and types** are the same as for built-in content (see [CONTENT_AUTHORING.md](CONTENT_AUTHORING.md)). This includes `fill-blank` with `acceptedAnswers`, `numeric`, `multiple-choice` with an optional `selectCount`, `ordering`, `matching`, `true-false`, and `writing` / `speaking` with a `rubric`.
- **Omitted segments:** if you leave out `segments`, the app makes one timed part per section at the official pace. If the paper matches the full official structure, it is listed as a full-length test; otherwise it is a section test.
- **Media:** `imageUrl` and `audioUrl` must be `https://` or embedded `data:image/…` or `data:audio/…` URLs.
- **Limits:** a paper can have at most 500 questions, and the file can be at most 5 MB.
