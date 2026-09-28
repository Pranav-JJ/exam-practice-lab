import type { ExamContent } from '../../shared/define';
import { TOEFL_B2_PASSAGES, TOEFL_B2_QUESTIONS, TOEFL_SECTION_TESTS } from './bank2';
import { TOEFL_FT1_FORM, TOEFL_FT1_PASSAGES, TOEFL_FT1_QUESTIONS } from './fullTest1';
import { TOEFL_PASSAGES, TOEFL_QUESTIONS } from './questions';

// Register every content file for this exam here. The catalog imports only this index.
export const TOEFL_CONTENT: ExamContent = {
  questions: [...TOEFL_QUESTIONS, ...TOEFL_FT1_QUESTIONS, ...TOEFL_B2_QUESTIONS],
  passages: [...TOEFL_PASSAGES, ...TOEFL_FT1_PASSAGES, ...TOEFL_B2_PASSAGES],
  forms: [TOEFL_FT1_FORM, ...TOEFL_SECTION_TESTS],
};
