import type { Blueprint } from '../../../domain/types';
import { FORMAT_CHECKED_ON, SOURCES } from '../../shared/sources';

const scoring: Blueprint['scoring'] = {
  multipleChoice: 'all-or-nothing',
  ordering: 'all-or-nothing',
  matching: 'per-item',
  text: { caseSensitive: false, ignorePunctuation: true },
  numericTolerance: 1e-9,
};

export const TOEFL_IBT_2026: Blueprint = {
  id: 'toefl-ibt-2026',
  examId: 'toefl',
  name: 'TOEFL iBT (updated format)',
  version: '2026.01',
  status: 'current',
  effectiveFrom: '2026-01-21',
  totalTimeNote:
    'About two hours according to ETS. The official Reading and Listening sections are multistage adaptive, so time and item counts vary. Practice sets here are not adaptive.',
  scoreReporting:
    'Official: four section scores and an overall score on a 1–6 scale (overall = average rounded to the nearest half band), plus a comparable 0–120 score during a two-year transition. This app reports raw practice accuracy only.',
  defaultSecondsPerItem: 60,
  scoring,
  verification: {
    status: 'verified',
    verifiedOn: FORMAT_CHECKED_ON,
    sources: [SOURCES.toeflContent, SOURCES.toeflUpdates, SOURCES.toeflSpec],
    unverifiedFields: [
      'Exact split of Read in Daily Life vs Read an Academic Passage items (the specification gives 5–15 each)',
      'Raw-to-band conversion (not published by ETS)',
    ],
  },
  sections: [
    {
      id: 'reading',
      name: 'Reading',
      description: 'Complete words in context and answer questions on everyday and academic texts.',
      officialMinutes: 30,
      officialItemCount: 50,
      structureNote:
        'Approximate base time; adaptive. Spec: Complete the Words 30 items; Read in Daily Life 5–15; Read an Academic Passage 5–15.',
      taskTypes: ['Complete the Words', 'Read in Daily Life', 'Read an Academic Passage'],
      questionTypes: ['fill-blank', 'single-choice'],
      gradability: 'objective',
      scoreScale: '1–6 (official)',
    },
    {
      id: 'listening',
      name: 'Listening',
      description: 'Respond to short prompts, conversations, announcements and academic talks.',
      officialMinutes: 29,
      officialItemCount: 47,
      structureNote:
        'Approximate base time; adaptive. Spec: Choose a Response 15–19; Conversation 10; Announcement 6–10; Academic Talk 8–16.',
      taskTypes: [
        'Listen and Choose a Response',
        'Listen to a Conversation',
        'Listen to an Announcement',
        'Listen to an Academic Talk',
      ],
      questionTypes: ['single-choice'],
      gradability: 'objective',
      scoreScale: '1–6 (official)',
    },
    {
      id: 'writing',
      name: 'Writing',
      description: 'Build sentences, write an email and contribute to an academic discussion.',
      officialMinutes: 23,
      officialItemCount: 12,
      taskTypes: ['Build a Sentence', 'Write an Email', 'Write for an Academic Discussion'],
      questionTypes: ['ordering', 'writing'],
      gradability: 'mixed',
      scoreScale: '1–6 (official)',
    },
    {
      id: 'speaking',
      name: 'Speaking',
      description: 'Repeat sentences you hear and answer interview questions.',
      officialMinutes: 8,
      officialItemCount: 11,
      taskTypes: ['Listen and Repeat', 'Take an Interview'],
      questionTypes: ['speaking'],
      gradability: 'rubric',
      scoreScale: '1–6 (official)',
    },
  ],
};

// The format used before 21 January 2026. Kept as a separate, selectable version
// rather than merged with the current one. Figures come from prior knowledge and
// were NOT re-verified for this release, so the blueprint is flagged and ships
// without questions until a maintainer confirms it (see docs/CONTENT_AUTHORING.md).
export const TOEFL_IBT_2023: Blueprint = {
  id: 'toefl-ibt-2023',
  examId: 'toefl',
  name: 'TOEFL iBT (July 2023 – January 2026 format)',
  version: '2023.07',
  status: 'legacy',
  effectiveFrom: '2023-07-26',
  effectiveTo: '2026-01-20',
  totalTimeNote: 'CONFIGURATION REQUIRED: verify total time against an archived ETS source.',
  scoreReporting: 'CONFIGURATION REQUIRED: verify the section and total score scales.',
  defaultSecondsPerItem: 90,
  scoring,
  verification: {
    status: 'needs-verification',
    sources: [],
    unverifiedFields: [
      'Section order',
      'Section timing (believed: Reading ~35 min, Listening ~36 min, Speaking ~16 min, Writing ~29 min)',
      'Item counts (believed: Reading 20, Listening 28, Speaking 4 tasks, Writing 2 tasks)',
      'Score scales',
    ],
    notes: 'Do not publish questions for this version until every field above is verified.',
  },
  sections: [
    {
      id: 'reading',
      name: 'Reading',
      description: 'Academic passages.',
      officialMinutes: null,
      officialItemCount: null,
      taskTypes: [],
      questionTypes: ['single-choice', 'multiple-choice'],
      gradability: 'objective',
    },
    {
      id: 'listening',
      name: 'Listening',
      description: 'Lectures and conversations.',
      officialMinutes: null,
      officialItemCount: null,
      taskTypes: [],
      questionTypes: ['single-choice'],
      gradability: 'objective',
    },
    {
      id: 'speaking',
      name: 'Speaking',
      description: 'Independent and integrated tasks.',
      officialMinutes: null,
      officialItemCount: null,
      taskTypes: [],
      questionTypes: ['speaking'],
      gradability: 'rubric',
    },
    {
      id: 'writing',
      name: 'Writing',
      description: 'Integrated and academic discussion tasks.',
      officialMinutes: null,
      officialItemCount: null,
      taskTypes: [],
      questionTypes: ['writing'],
      gradability: 'rubric',
    },
  ],
};
