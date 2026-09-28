import type { FormSegment, Option, Passage, Question, TestForm } from '../../domain/types';
import { ORIGINAL_CONTENT } from './sources';

type Defaults = Pick<Question, 'examId' | 'blueprintId'>;
type Authored = Omit<Question, 'examId' | 'blueprintId' | 'source' | 'licenseStatus' | 'version'> &
  Partial<Pick<Question, 'source' | 'licenseStatus' | 'version'>>;

/** Applies exam defaults to authored items; original content is the default provenance. */
export function defineQuestions(defaults: Defaults, items: Authored[]): Question[] {
  return items.map((item) => ({
    source: ORIGINAL_CONTENT,
    licenseStatus: 'original',
    isOfficial: false,
    version: '1.0.0',
    ...defaults,
    ...item,
  }));
}

export function originalPassage(id: string, title: string, text: string): Passage {
  return { id, title, text, source: ORIGINAL_CONTENT, licenseStatus: 'original' };
}

/** Builds options with ids a, b, c... from plain strings. */
export function choices(...texts: string[]): Option[] {
  return texts.map((text, i) => ({ id: String.fromCharCode(97 + i), text }));
}

export interface ExamContent {
  questions: Question[];
  passages: Passage[];
  forms: TestForm[];
}

/**
 * Builds a fixed test form. Each segment lists its questions; minutes are the exact
 * limit for that timed part. Questions in a full-length form should also set
 * `reservedForForm` so they stay out of random practice.
 */
export function defineForm(
  form: Omit<TestForm, 'segments' | 'source' | 'licenseStatus'> & {
    segments: (Omit<FormSegment, 'questionIds'> & { questions: Question[] })[];
  },
): TestForm {
  return {
    source: ORIGINAL_CONTENT,
    licenseStatus: 'original',
    ...form,
    segments: form.segments.map(({ questions, ...seg }) => ({
      ...seg,
      questionIds: questions.map((q) => q.id),
    })),
  };
}
