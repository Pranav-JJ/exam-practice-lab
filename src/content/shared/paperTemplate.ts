import { PAPER_FORMAT, type PaperPackage } from '../../domain/papers/package';

/**
 * Downloadable example showing the import format. The questions are original.
 * For a licensed past paper, set licenseStatus to "official-licensed" (or
 * "user-supplied-authorized"), add "year", and fill in source.url, source.license
 * and source.accessedOn — the importer rejects past papers without them.
 */
export const PAPER_TEMPLATE: PaperPackage = {
  format: PAPER_FORMAT,
  paper: {
    id: 'my-gre-quant-drill',
    examId: 'gre',
    blueprintId: 'gre-general-2023',
    title: 'My GRE Quant Drill',
    description: 'Example paper showing every field the importer understands.',
    source: {
      title: 'Written by me',
      publisher: 'My study group',
      url: '',
      license: 'Own work',
    },
    licenseStatus: 'original',
  },
  passages: [
    {
      id: 'sales',
      title: 'Quarterly sales (units)',
      text: 'Q1: 120\nQ2: 150\nQ3: 90\nQ4: 140',
      source: { title: 'Written by me', publisher: 'My study group', url: '' },
      licenseStatus: 'original',
    },
  ],
  questions: [
    {
      id: 'q1',
      sectionId: 'quant',
      taskType: 'Multiple Choice (one answer)',
      questionType: 'single-choice',
      prompt: 'If 4x + 6 = 30, what is x?',
      options: [
        { id: 'a', text: '4' },
        { id: 'b', text: '6' },
        { id: 'c', text: '8' },
        { id: 'd', text: '9' },
        { id: 'e', text: '24' },
      ],
      correctAnswer: 'b',
      explanation: '4x = 24, so x = 6.',
      difficulty: 'beginner',
      skills: ['algebra'],
    },
    {
      id: 'q2',
      sectionId: 'quant',
      taskType: 'Numeric Entry',
      questionType: 'numeric',
      passageId: 'sales',
      prompt: 'What was the average number of units sold per quarter?',
      acceptedAnswers: ['125'],
      explanation: '(120 + 150 + 90 + 140) / 4 = 500 / 4 = 125.',
      difficulty: 'beginner',
      skills: ['statistics', 'data interpretation'],
    },
    {
      id: 'q3',
      sectionId: 'quant',
      taskType: 'Multiple Choice (one or more answers)',
      questionType: 'multiple-choice',
      passageId: 'sales',
      prompt: 'In which quarters were more than 125 units sold? Select all that apply.',
      options: [
        { id: 'a', text: 'Q1' },
        { id: 'b', text: 'Q2' },
        { id: 'c', text: 'Q3' },
        { id: 'd', text: 'Q4' },
      ],
      correctAnswer: ['b', 'd'],
      explanation: 'Q2 (150) and Q4 (140) exceed 125.',
      difficulty: 'beginner',
      skills: ['data interpretation'],
    },
  ],
  segments: [
    { title: 'Quant drill', sectionId: 'quant', minutes: 5, questionIds: ['q1', 'q2', 'q3'] },
  ],
};
