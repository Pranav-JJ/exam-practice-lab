import { defineForm, type ExamContent } from '../../shared/define';
import type { Question } from '../../../domain/types';
import { TOEIC_B2_PASSAGES, TOEIC_B2_QUESTIONS } from './bank2';
import { TOEIC_B3_LISTENING } from './bank3Listening';
import { TOEIC_B3_READING, TOEIC_B3_READING_PASSAGES } from './bank3Reading';
import { TOEIC_FT1_LISTENING } from './fullTest1Listening';
import { TOEIC_FT1_READING, TOEIC_FT1_READING_PASSAGES } from './fullTest1Reading';
import { TOEIC_FT2_LISTENING } from './fullTest2Listening';
import { TOEIC_FT2_READING, TOEIC_FT2_READING_PASSAGES } from './fullTest2Reading';
import { TOEIC_PASSAGES, TOEIC_QUESTIONS } from './questions';

const countParts = (listening: Question[]) =>
  ['Part 1', 'Part 2', 'Part 3', 'Part 4']
    .map((part) => listening.filter((q) => q.taskType?.startsWith(part)).length)
    .join(' / ');

function fullTest(n: number, listening: Question[], reading: Question[]) {
  return defineForm({
    id: `toeic-lr-ft${n}`,
    examId: 'toeic',
    blueprintId: 'toeic-lr',
    title: `TOEIC Listening & Reading Full-Length Mock Test ${n}`,
    description: '200 original questions across Parts 1–7.',
    kind: 'full-length',
    timingNote:
      'Official timing (ETS): Listening about 45 minutes and Reading 75 minutes. In the real test the Listening audio sets the pace; here you control playback within the 45 minutes.',
    unverified: [
      `Per-part split (${countParts(listening)} and 30 / 16 / 54) follows the commonly cited format; only the 100 + 100 section totals were confirmed from ETS.`,
    ],
    segments: [
      {
        id: 'listening',
        title: 'Listening (Parts 1–4)',
        sectionId: 'listening',
        minutes: 45,
        questions: listening,
      },
      {
        id: 'reading',
        title: 'Reading (Parts 5–7)',
        sectionId: 'reading',
        minutes: 75,
        questions: reading,
      },
    ],
  });
}

export const TOEIC_FT1_FORM = fullTest(1, TOEIC_FT1_LISTENING, TOEIC_FT1_READING);
export const TOEIC_FT2_FORM = fullTest(2, TOEIC_FT2_LISTENING, TOEIC_FT2_READING);

// Register every content file for this exam here. The catalog imports only this index.
export const TOEIC_CONTENT: ExamContent = {
  questions: [
    ...TOEIC_QUESTIONS,
    ...TOEIC_FT1_LISTENING,
    ...TOEIC_FT1_READING,
    ...TOEIC_FT2_LISTENING,
    ...TOEIC_FT2_READING,
    ...TOEIC_B2_QUESTIONS,
    ...TOEIC_B3_LISTENING,
    ...TOEIC_B3_READING,
  ],
  passages: [
    ...TOEIC_PASSAGES,
    ...TOEIC_FT1_READING_PASSAGES,
    ...TOEIC_FT2_READING_PASSAGES,
    ...TOEIC_B2_PASSAGES,
    ...TOEIC_B3_READING_PASSAGES,
  ],
  forms: [TOEIC_FT1_FORM, TOEIC_FT2_FORM],
};
