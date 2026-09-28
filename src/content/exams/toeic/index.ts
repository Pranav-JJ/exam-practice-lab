import { defineForm, type ExamContent } from '../../shared/define';
import { TOEIC_B2_PASSAGES, TOEIC_B2_QUESTIONS } from './bank2';
import { TOEIC_FT1_LISTENING } from './fullTest1Listening';
import { TOEIC_FT1_READING, TOEIC_FT1_READING_PASSAGES } from './fullTest1Reading';
import { TOEIC_PASSAGES, TOEIC_QUESTIONS } from './questions';

const byPart = (part: string) =>
  TOEIC_FT1_LISTENING.filter((q) => q.taskType?.startsWith(part)).length;

export const TOEIC_FT1_FORM = defineForm({
  id: 'toeic-lr-ft1',
  examId: 'toeic',
  blueprintId: 'toeic-lr',
  title: 'TOEIC Listening & Reading Full-Length Mock Test 1',
  description: '200 original questions across Parts 1–7.',
  kind: 'full-length',
  timingNote:
    'Official timing (ETS): Listening about 45 minutes and Reading 75 minutes. In the real test the Listening audio sets the pace; here you control playback within the 45 minutes.',
  unverified: [
    `Per-part split (${['Part 1', 'Part 2', 'Part 3', 'Part 4'].map(byPart).join(' / ')} and 30 / 16 / 54) follows the commonly cited format; only the 100 + 100 section totals were confirmed from ETS.`,
  ],
  segments: [
    {
      id: 'listening',
      title: 'Listening (Parts 1–4)',
      sectionId: 'listening',
      minutes: 45,
      questions: TOEIC_FT1_LISTENING,
    },
    {
      id: 'reading',
      title: 'Reading (Parts 5–7)',
      sectionId: 'reading',
      minutes: 75,
      questions: TOEIC_FT1_READING,
    },
  ],
});

// Register every content file for this exam here. The catalog imports only this index.
export const TOEIC_CONTENT: ExamContent = {
  questions: [
    ...TOEIC_QUESTIONS,
    ...TOEIC_FT1_LISTENING,
    ...TOEIC_FT1_READING,
    ...TOEIC_B2_QUESTIONS,
  ],
  passages: [...TOEIC_PASSAGES, ...TOEIC_FT1_READING_PASSAGES, ...TOEIC_B2_PASSAGES],
  forms: [TOEIC_FT1_FORM],
};
