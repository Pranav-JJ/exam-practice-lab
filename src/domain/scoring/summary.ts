import type { Attempt } from '../assessment/attempt';
import { elapsedMs } from '../timer/timer';
import type { Blueprint, Difficulty, Question, QuestionType } from '../types';
import { gradeQuestion, tally, type GradeStatus, type Tally } from './score';

export interface ItemResult {
  questionId: string;
  sectionId: string;
  questionType: QuestionType;
  status: GradeStatus;
  earned: number;
  possible: number;
  flagged: boolean;
  difficulty?: Difficulty;
  skills: string[];
  timeSpentMs: number;
}

export interface Counts {
  correct: number;
  incorrect: number;
  partial: number;
  skipped: number;
  flagged: number;
  selfReview: number;
}

export interface SectionResult {
  sectionId: string;
  name: string;
  tally: Tally;
  counts: Counts;
}

export interface AttemptSummary {
  total: Tally;
  counts: Counts;
  bySection: SectionResult[];
  items: ItemResult[];
  timeUsedMs: number;
  timeLimitMs: number | null;
}

function count(items: ItemResult[]): Counts {
  const c: Counts = { correct: 0, incorrect: 0, partial: 0, skipped: 0, flagged: 0, selfReview: 0 };
  for (const i of items) {
    if (i.status === 'self-review') c.selfReview++;
    else c[i.status]++;
    if (i.flagged) c.flagged++;
  }
  return c;
}

/** Scores an attempt deterministically. Questions no longer in the catalog are skipped. */
export function summarizeAttempt(
  attempt: Attempt,
  blueprint: Blueprint,
  getQuestion: (id: string) => Question | undefined,
): AttemptSummary {
  const now = attempt.submittedAt ?? attempt.createdAt;
  const items: ItemResult[] = [];
  for (const seg of attempt.segments) {
    for (const qid of seg.questionIds) {
      const q = getQuestion(qid);
      const state = attempt.items[qid];
      if (!q || !state) continue;
      const g = gradeQuestion(q, state.response, blueprint.scoring);
      items.push({
        questionId: qid,
        sectionId: q.sectionId,
        questionType: q.questionType,
        status: g.status,
        earned: g.earned,
        possible: g.possible,
        flagged: state.flagged,
        difficulty: q.difficulty,
        skills: q.skills ?? [],
        timeSpentMs: state.timeSpentMs,
      });
    }
  }
  const bySection = blueprint.sections
    .map((s) => {
      const its = items.filter((i) => i.sectionId === s.id);
      return {
        sectionId: s.id,
        name: s.name,
        tally: tally(its),
        count: its.length,
        counts: count(its),
      };
    })
    .filter((s) => s.count > 0)
    .map(({ count: _c, ...s }) => s);

  const limits = attempt.segments.map((s) => s.timer.limitMs);
  return {
    total: tally(items),
    counts: count(items),
    bySection,
    items,
    timeUsedMs: attempt.segments.reduce((s, seg) => s + elapsedMs(seg.timer, now), 0),
    timeLimitMs: limits.every((l) => l !== null)
      ? limits.reduce<number>((s, l) => s + (l ?? 0), 0)
      : null,
  };
}
