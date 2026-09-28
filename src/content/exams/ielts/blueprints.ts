import type { Blueprint, ScoreEstimate } from '../../../domain/types';
import { FORMAT_CHECKED_ON, SOURCES } from '../../shared/sources';

const CAVEAT =
  'Unofficial estimate based on the average marks IELTS publishes for bands 5–8. IELTS notes the precise marks needed vary slightly between test versions, and these practice items are not official test material.';

// Benchmarks as published on ielts.org ("IELTS scoring in detail"), checked 2026-09-28.
const ESTIMATES: ScoreEstimate[] = [
  {
    sectionId: 'listening',
    scaleName: 'IELTS Listening band',
    itemCount: 40,
    step: 0.5,
    anchors: [
      { minRaw: 16, score: 5 },
      { minRaw: 23, score: 6 },
      { minRaw: 30, score: 7 },
      { minRaw: 35, score: 8 },
    ],
    source: SOURCES.ieltsScoring,
    caveat: CAVEAT,
  },
  {
    sectionId: 'reading',
    scaleName: 'IELTS Academic Reading band',
    itemCount: 40,
    step: 0.5,
    anchors: [
      { minRaw: 15, score: 5 },
      { minRaw: 23, score: 6 },
      { minRaw: 30, score: 7 },
      { minRaw: 35, score: 8 },
    ],
    source: SOURCES.ieltsScoring,
    caveat: CAVEAT,
  },
];

export const IELTS_ACADEMIC: Blueprint = {
  id: 'ielts-academic',
  examId: 'ielts',
  name: 'IELTS Academic',
  version: 'current',
  status: 'current',
  totalTimeNote:
    'About 2 hours 45 minutes. Listening, Reading and Writing are taken together; Speaking is a face-to-face interview with an examiner.',
  scoreReporting:
    'Official IELTS results are band scores awarded by trained examiners. This app shows raw practice accuracy for Listening and Reading, and self-review for Writing and Speaking. It never estimates a band.',
  defaultSecondsPerItem: 90,
  scoreEstimates: ESTIMATES,
  scoring: {
    multipleChoice: 'all-or-nothing',
    ordering: 'all-or-nothing',
    // Each matched item is a separate mark on the answer sheet.
    matching: 'per-item',
    text: { caseSensitive: false, ignorePunctuation: true },
    numericTolerance: 1e-9,
  },
  verification: {
    status: 'verified',
    verifiedOn: FORMAT_CHECKED_ON,
    sources: [
      SOURCES.ieltsAcademic,
      SOURCES.ieltsListening,
      SOURCES.ieltsWriting,
      SOURCES.ieltsScoring,
    ],
    unverifiedFields: [
      'Raw-to-band marks between the published benchmarks (only bands 5, 6, 7 and 8 are published)',
      'Listening transfer time on computer-delivered tests',
    ],
  },
  sections: [
    {
      id: 'listening',
      name: 'Listening',
      description:
        'Four recorded parts: two everyday social situations and two educational or training contexts.',
      officialMinutes: 30,
      officialItemCount: 40,
      structureNote: '4 parts × 10 questions; approximately 30 minutes.',
      taskTypes: [
        'Multiple choice',
        'Matching',
        'Plan/map/diagram labelling',
        'Form/note/table/flow-chart/summary completion',
        'Sentence completion',
      ],
      questionTypes: ['single-choice', 'fill-blank', 'numeric', 'matching'],
      gradability: 'objective',
    },
    {
      id: 'reading',
      name: 'Reading',
      description: 'Three long texts, from descriptive and factual to discursive and analytical.',
      officialMinutes: 60,
      officialItemCount: 40,
      taskTypes: [
        'True/False/Not Given',
        'Matching headings',
        'Sentence completion',
        'Multiple choice',
      ],
      questionTypes: ['true-false', 'matching', 'fill-blank', 'single-choice'],
      gradability: 'objective',
    },
    {
      id: 'writing',
      name: 'Writing',
      description:
        'Task 1 (at least 150 words, about 20 minutes) and Task 2 (at least 250 words, about 40 minutes). Task 2 counts twice as much as Task 1.',
      officialMinutes: 60,
      officialItemCount: 2,
      taskTypes: ['Task 1', 'Task 2'],
      questionTypes: ['writing'],
      gradability: 'rubric',
    },
    {
      id: 'speaking',
      name: 'Speaking',
      description:
        'A three-part interview: familiar topics, a long turn on a task card, and a two-way discussion.',
      officialMinutes: 14,
      officialItemCount: 3,
      structureNote: '11–14 minutes in total.',
      taskTypes: ['Part 1', 'Part 2', 'Part 3'],
      questionTypes: ['speaking'],
      gradability: 'rubric',
    },
  ],
};
