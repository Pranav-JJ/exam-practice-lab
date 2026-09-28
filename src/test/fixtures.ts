import { DEFAULT_POLICY } from '../domain/scoring/score';
import type { Blueprint, Question, Rubric } from '../domain/types';

export const ORIGINAL = { title: 'Test fixture', publisher: 'Tests', url: '' };

export const rubric: Rubric = {
  id: 'r',
  title: 'Rubric',
  note: 'Self-review only',
  source: ORIGINAL,
  criteria: [
    {
      id: 'c1',
      name: 'Clarity',
      description: 'Is it clear?',
      levels: [
        { score: 1, label: 'Low', descriptor: 'Unclear' },
        { score: 2, label: 'High', descriptor: 'Clear' },
      ],
    },
  ],
};

export const blueprint: Blueprint = {
  id: 'bp',
  examId: 'ex',
  name: 'Fixture blueprint',
  version: '1',
  status: 'current',
  totalTimeNote: '',
  scoreReporting: '',
  defaultSecondsPerItem: 60,
  scoring: DEFAULT_POLICY,
  verification: { status: 'needs-verification', sources: [], unverifiedFields: [] },
  sections: [
    {
      id: 's1',
      name: 'Section One',
      description: '',
      officialMinutes: 10,
      officialItemCount: 10,
      taskTypes: [],
      questionTypes: [],
      gradability: 'objective',
    },
    {
      id: 's2',
      name: 'Section Two',
      description: '',
      officialMinutes: null,
      officialItemCount: null,
      taskTypes: [],
      questionTypes: [],
      gradability: 'rubric',
    },
  ],
};

const base = {
  examId: 'ex',
  blueprintId: 'bp',
  sectionId: 's1',
  source: ORIGINAL,
  licenseStatus: 'original' as const,
  version: '1',
  explanation: 'Because.',
};

export const opts = [
  { id: 'a', text: 'Alpha' },
  { id: 'b', text: 'Beta' },
  { id: 'c', text: 'Gamma' },
];

export function q(partial: Partial<Question> & Pick<Question, 'id' | 'questionType'>): Question {
  return { ...base, prompt: `Prompt ${partial.id}`, ...partial } as Question;
}

export const pool: Question[] = [
  q({
    id: 'q1',
    questionType: 'single-choice',
    options: opts,
    correctAnswer: 'a',
    skills: ['grammar'],
    difficulty: 'beginner',
  }),
  q({
    id: 'q2',
    questionType: 'multiple-choice',
    options: opts,
    correctAnswer: ['a', 'b'],
    skills: ['vocab'],
  }),
  q({
    id: 'q3',
    questionType: 'fill-blank',
    acceptedAnswers: ['colour', 'color'],
    skills: ['grammar'],
    difficulty: 'advanced',
  }),
  q({ id: 'q4', questionType: 'numeric', acceptedAnswers: ['1/2'] }),
  q({ id: 'q5', questionType: 'writing', sectionId: 's2', rubric }),
];
