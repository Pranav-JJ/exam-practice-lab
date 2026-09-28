import type { Blueprint } from '../../../domain/types';
import { FORMAT_CHECKED_ON, SOURCES } from '../../shared/sources';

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
    sources: [SOURCES.ieltsAcademic, SOURCES.ieltsListening, SOURCES.ieltsWriting],
    unverifiedFields: [
      'Band score scale and rounding rules (not confirmed from the pages checked)',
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
