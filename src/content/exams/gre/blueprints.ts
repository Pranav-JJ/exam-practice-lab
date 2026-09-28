import type { Blueprint } from '../../../domain/types';
import { FORMAT_CHECKED_ON, SOURCES } from '../../shared/sources';

export const GRE_GENERAL_2023: Blueprint = {
  id: 'gre-general-2023',
  examId: 'gre',
  name: 'GRE General Test (shorter format)',
  version: '2023.09',
  status: 'current',
  effectiveFrom: '2023-09-22',
  totalTimeNote:
    'About 1 hour 58 minutes. Analytical Writing always comes first; Verbal and Quantitative sections follow in any order. The official Verbal and Quantitative measures are section-level adaptive; practice sets here are not.',
  scoreReporting:
    'Official Verbal and Quantitative scores are scaled and adjusted for difficulty, so raw practice accuracy here cannot be converted to official scores. Analytical Writing is scored by trained raters.',
  defaultSecondsPerItem: 90,
  scoring: {
    // GRE multi-answer items give credit only when every correct choice is selected.
    multipleChoice: 'all-or-nothing',
    ordering: 'all-or-nothing',
    matching: 'all-or-nothing',
    text: { caseSensitive: false, ignorePunctuation: true },
    numericTolerance: 1e-6,
  },
  verification: {
    status: 'verified',
    verifiedOn: FORMAT_CHECKED_ON,
    sources: [SOURCES.greStructure],
    unverifiedFields: [
      'Score scales (believed 130–170 for Verbal/Quant and 0–6 for Writing; not confirmed from the page checked)',
    ],
  },
  sections: [
    {
      id: 'analytical-writing',
      name: 'Analytical Writing',
      description: 'One "Analyze an Issue" task.',
      officialMinutes: 30,
      officialItemCount: 1,
      taskTypes: ['Analyze an Issue'],
      questionTypes: ['writing'],
      gradability: 'rubric',
    },
    {
      id: 'verbal',
      name: 'Verbal Reasoning',
      description: 'Text completion, sentence equivalence and reading comprehension.',
      officialMinutes: 41,
      officialItemCount: 27,
      structureNote:
        'Delivered as two sections: 12 questions in 18 minutes and 15 questions in 23 minutes.',
      taskTypes: ['Text Completion', 'Sentence Equivalence', 'Reading Comprehension'],
      questionTypes: ['single-choice', 'multiple-choice'],
      gradability: 'objective',
    },
    {
      id: 'quant',
      name: 'Quantitative Reasoning',
      description: 'Quantitative comparison, multiple choice and numeric entry.',
      officialMinutes: 47,
      officialItemCount: 27,
      structureNote:
        'Delivered as two sections: 12 questions in 21 minutes and 15 questions in 26 minutes.',
      taskTypes: [
        'Quantitative Comparison',
        'Multiple Choice (one answer)',
        'Multiple Choice (one or more answers)',
        'Numeric Entry',
      ],
      questionTypes: ['single-choice', 'multiple-choice', 'numeric'],
      gradability: 'objective',
    },
  ],
};
