import { numberMatches, textMatches } from '../assessment/normalize';
import type { Question, ScoringPolicy } from '../types';

export type ResponseValue = string | string[];

export type GradeStatus = 'correct' | 'incorrect' | 'partial' | 'skipped' | 'self-review';

export interface Grade {
  status: GradeStatus;
  earned: number;
  possible: number;
}

export const DEFAULT_POLICY: ScoringPolicy = {
  multipleChoice: 'all-or-nothing',
  ordering: 'all-or-nothing',
  matching: 'per-item',
  text: { caseSensitive: false, ignorePunctuation: true },
  numericTolerance: 1e-9,
};

export function isAnswered(response: ResponseValue | undefined): boolean {
  if (response === undefined) return false;
  if (Array.isArray(response)) return response.some((r) => r !== '');
  return response.trim() !== '';
}

function fromFraction(fraction: number, possible: number): Grade {
  const earned = Math.round(fraction * possible * 1000) / 1000;
  const status = fraction >= 1 ? 'correct' : fraction <= 0 ? 'incorrect' : 'partial';
  return { status, earned, possible };
}

/** Deterministically grades one response. Rubric tasks are never auto-scored. */
export function gradeQuestion(
  q: Question,
  response: ResponseValue | undefined,
  policy: ScoringPolicy,
): Grade {
  const possible = q.points ?? 1;
  if (q.questionType === 'writing' || q.questionType === 'speaking') {
    return { status: 'self-review', earned: 0, possible: 0 };
  }
  if (!isAnswered(response)) return { status: 'skipped', earned: 0, possible };
  const correct = q.correctAnswer;

  switch (q.questionType) {
    case 'single-choice':
    case 'true-false':
      return fromFraction(response === correct ? 1 : 0, possible);

    case 'multiple-choice': {
      const key = new Set(Array.isArray(correct) ? correct : []);
      const chosen = new Set(Array.isArray(response) ? response : [response as string]);
      const hits = [...chosen].filter((c) => key.has(c)).length;
      const wrong = chosen.size - hits;
      if (policy.multipleChoice === 'all-or-nothing') {
        return fromFraction(hits === key.size && wrong === 0 ? 1 : 0, possible);
      }
      return fromFraction(Math.max(0, (hits - wrong) / key.size), possible);
    }

    case 'fill-blank': {
      const accepted = q.acceptedAnswers ?? (typeof correct === 'string' ? [correct] : []);
      return fromFraction(textMatches(String(response), accepted, policy.text) ? 1 : 0, possible);
    }

    case 'numeric': {
      const accepted = q.acceptedAnswers ?? (typeof correct === 'string' ? [correct] : []);
      return fromFraction(
        numberMatches(String(response), accepted, policy.numericTolerance) ? 1 : 0,
        possible,
      );
    }

    case 'ordering':
    case 'matching': {
      const key = Array.isArray(correct) ? correct : [];
      const given = Array.isArray(response) ? response : [];
      const hits = key.filter((k, i) => given[i] === k).length;
      const perItem =
        (q.questionType === 'ordering' && policy.ordering === 'per-position') ||
        (q.questionType === 'matching' && policy.matching === 'per-item');
      if (!perItem) return fromFraction(hits === key.length ? 1 : 0, possible);
      return fromFraction(key.length ? hits / key.length : 0, possible);
    }
  }
}

export interface Tally {
  earned: number;
  possible: number;
  percent: number | null;
}

export function tally(grades: Grade[]): Tally {
  const earned = grades.reduce((s, g) => s + g.earned, 0);
  const possible = grades.reduce((s, g) => s + g.possible, 0);
  return {
    earned: Math.round(earned * 1000) / 1000,
    possible,
    percent: possible ? Math.round((earned / possible) * 1000) / 10 : null,
  };
}
