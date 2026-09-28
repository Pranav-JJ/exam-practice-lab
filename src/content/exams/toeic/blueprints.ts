import type { Blueprint } from '../../../domain/types';
import { FORMAT_CHECKED_ON, SOURCES } from '../../shared/sources';

export const TOEIC_LR: Blueprint = {
  id: 'toeic-lr',
  examId: 'toeic',
  name: 'TOEIC Listening and Reading',
  version: 'current',
  status: 'current',
  totalTimeNote:
    'Two timed sections of 100 questions each: Listening about 45 minutes and Reading 75 minutes. ETS notes roughly 2.5 hours in total including biographical questions.',
  scoreReporting:
    'Official: Listening and Reading are each scored 5–495 in 5-point increments, for a total of 10–990. Official scores are equated, so raw practice accuracy here cannot be converted to them.',
  defaultSecondsPerItem: 45,
  scoring: {
    multipleChoice: 'all-or-nothing',
    ordering: 'all-or-nothing',
    matching: 'per-item',
    text: { caseSensitive: false, ignorePunctuation: true },
    numericTolerance: 1e-9,
  },
  verification: {
    status: 'verified',
    verifiedOn: FORMAT_CHECKED_ON,
    sources: [SOURCES.toeicLr, SOURCES.toeicScores],
    unverifiedFields: [
      'Number of questions in each part; forms here use the commonly cited 6 / 25 / 39 / 30 and 30 / 16 / 54 split',
    ],
    notes: 'Part 1 (Photographs) uses original illustrations created for this app.',
  },
  sections: [
    {
      id: 'listening',
      name: 'Listening',
      description:
        'Part 1 Photographs, Part 2 Question-Response, Part 3 Conversations, Part 4 Talks.',
      officialMinutes: 45,
      officialItemCount: 100,
      taskTypes: ['Photographs', 'Question-Response', 'Conversations', 'Talks'],
      questionTypes: ['single-choice'],
      gradability: 'objective',
      scoreScale: '5–495 (official)',
    },
    {
      id: 'reading',
      name: 'Reading',
      description:
        'Part 5 Incomplete Sentences, Part 6 Text Completion, Part 7 Reading Comprehension.',
      officialMinutes: 75,
      officialItemCount: 100,
      taskTypes: ['Incomplete Sentences', 'Text Completion', 'Reading Comprehension'],
      questionTypes: ['single-choice'],
      gradability: 'objective',
      scoreScale: '5–495 (official)',
    },
  ],
};
