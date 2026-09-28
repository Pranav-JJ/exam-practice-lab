import type { ExamContent } from '../../shared/define';
import { GRE_B2_PASSAGES, GRE_B2_QUESTIONS, GRE_SECTION_TESTS } from './bank2';
import { GRE_FT1_FORM, GRE_FT1_PASSAGES, GRE_FT1_QUESTIONS } from './fullTest1';
import { GRE_PASSAGES, GRE_QUESTIONS } from './questions';

// Register every content file for this exam here. The catalog imports only this index.
export const GRE_CONTENT: ExamContent = {
  questions: [...GRE_QUESTIONS, ...GRE_B2_QUESTIONS, ...GRE_FT1_QUESTIONS],
  passages: [...GRE_PASSAGES, ...GRE_B2_PASSAGES, ...GRE_FT1_PASSAGES],
  forms: [GRE_FT1_FORM, ...GRE_SECTION_TESTS],
};
