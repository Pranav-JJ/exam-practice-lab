import type { GradeStatus, ResponseValue } from '../domain/scoring/score';
import type { LicenseStatus, Question, QuestionType } from '../domain/types';

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  'single-choice': 'Multiple choice (one answer)',
  'multiple-choice': 'Multiple choice (more than one answer)',
  'true-false': 'True / False',
  'fill-blank': 'Fill in the blank',
  numeric: 'Numeric entry',
  ordering: 'Ordering',
  matching: 'Matching',
  writing: 'Writing task',
  speaking: 'Speaking task',
};

export const LICENSE_LABELS: Record<LicenseStatus, { label: string; description: string }> = {
  'official-licensed': {
    label: 'Official (licensed)',
    description: 'Official exam content used under an explicit license.',
  },
  'public-domain': {
    label: 'Public domain',
    description: 'Publicly available and legally reusable.',
  },
  original: {
    label: 'Original practice',
    description: 'Written for this app in the exam style. Not an official or past-year question.',
  },
  'user-supplied-authorized': {
    label: 'Supplied with permission',
    description: 'Provided by the site owner with permission to reuse.',
  },
  draft: { label: 'Draft – unverified', description: 'Not reviewed. Never presented as official.' },
};

export const STATUS_LABELS: Record<GradeStatus, { label: string; icon: string }> = {
  correct: { label: 'Correct', icon: '✓' },
  incorrect: { label: 'Incorrect', icon: '✗' },
  partial: { label: 'Partially correct', icon: '◐' },
  skipped: { label: 'Skipped', icon: '–' },
  'self-review': { label: 'Self-review', icon: '✎' },
};

const optionText = (q: Question, id: string) => q.options?.find((o) => o.id === id)?.text ?? id;

/** Human-readable rendering of a response (or answer key) for review screens. */
export function formatAnswer(q: Question, value: ResponseValue | undefined): string {
  if (value === undefined || (Array.isArray(value) ? value.every((v) => !v) : !value.trim()))
    return 'No answer';
  switch (q.questionType) {
    case 'single-choice':
    case 'true-false':
      return optionText(q, String(value));
    case 'multiple-choice':
      return (Array.isArray(value) ? value : [value]).map((v) => optionText(q, v)).join('; ');
    case 'ordering':
      return (Array.isArray(value) ? value : [value]).map((v) => optionText(q, v)).join(' ');
    case 'matching':
      return (q.matchItems ?? [])
        .map(
          (m, i) =>
            `${m.text} → ${(Array.isArray(value) && value[i] && optionText(q, value[i]!)) || '—'}`,
        )
        .join('; ');
    default:
      return String(value);
  }
}

export function formatKey(q: Question): string {
  if (q.questionType === 'fill-blank' || q.questionType === 'numeric') {
    return (q.acceptedAnswers ?? [String(q.correctAnswer ?? '')]).join(' or ');
  }
  return formatAnswer(q, q.correctAnswer);
}

export const formatDate = (ms: number) =>
  new Date(ms).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });

export const titleCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
