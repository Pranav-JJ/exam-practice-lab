import type { Option, Passage, Question } from '../../domain/types';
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
