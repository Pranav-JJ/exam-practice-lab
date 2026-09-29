import type { ExamContent } from '../../shared/define';
import { IELTS_PASSAGES, IELTS_QUESTIONS } from './questions';
import { IELTS_FT1_FORM, IELTS_FT1_PASSAGES, IELTS_FT1_QUESTIONS } from './fullTest1';
import { IELTS_FT2_FORM, IELTS_FT2_PASSAGES, IELTS_FT2_QUESTIONS } from './fullTest2';
import { IELTS_B2_PASSAGES, IELTS_B2_QUESTIONS, IELTS_SECTION_TESTS } from './bank2';
import { IELTS_B3_PASSAGES, IELTS_B3_QUESTIONS } from './bank3';

// Register every content file for this exam here. The catalog imports only this index.
export const IELTS_CONTENT: ExamContent = {
  questions: [
    ...IELTS_QUESTIONS,
    ...IELTS_B2_QUESTIONS,
    ...IELTS_B3_QUESTIONS,
    ...IELTS_FT1_QUESTIONS,
    ...IELTS_FT2_QUESTIONS,
  ],
  passages: [
    ...IELTS_PASSAGES,
    ...IELTS_B2_PASSAGES,
    ...IELTS_B3_PASSAGES,
    ...IELTS_FT1_PASSAGES,
    ...IELTS_FT2_PASSAGES,
  ],
  forms: [IELTS_FT1_FORM, IELTS_FT2_FORM, ...IELTS_SECTION_TESTS],
};
