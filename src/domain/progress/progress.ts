import type { Attempt } from '../assessment/attempt';
import type { AttemptSummary, ItemResult } from '../scoring/summary';

export interface AttemptRecord {
  attempt: Attempt;
  summary: AttemptSummary;
}

export interface AccuracyRow {
  key: string;
  earned: number;
  possible: number;
  percent: number;
  items: number;
}

/** Accuracy over objectively graded items, grouped by one or more keys per item. */
export function accuracyBy(
  records: AttemptRecord[],
  keys: (item: ItemResult, record: AttemptRecord) => string[],
): AccuracyRow[] {
  const acc = new Map<string, { earned: number; possible: number; items: number }>();
  for (const r of records) {
    for (const item of r.summary.items) {
      if (item.possible === 0) continue;
      for (const key of keys(item, r)) {
        const row = acc.get(key) ?? { earned: 0, possible: 0, items: 0 };
        row.earned += item.earned;
        row.possible += item.possible;
        row.items += 1;
        acc.set(key, row);
      }
    }
  }
  return [...acc.entries()]
    .map(([key, v]) => ({ key, ...v, percent: Math.round((v.earned / v.possible) * 1000) / 10 }))
    .sort((a, b) => a.key.localeCompare(b.key));
}

/** Skills (per exam) with enough graded items and accuracy below the threshold. */
export function weakAreas(records: AttemptRecord[], minItems = 2, threshold = 60): AccuracyRow[] {
  return accuracyBy(records, (i, r) => i.skills.map((s) => `${r.attempt.config.examId}::${s}`))
    .filter((row) => row.items >= minItems && row.percent < threshold)
    .sort((a, b) => a.percent - b.percent);
}

/** Question ids whose most recent graded result was not fully correct. */
export function missedQuestionIds(records: AttemptRecord[]): string[] {
  const latest = new Map<string, { at: number; missed: boolean }>();
  for (const r of records) {
    const at = r.attempt.submittedAt ?? r.attempt.createdAt;
    for (const i of r.summary.items) {
      if (i.status === 'self-review') continue;
      const prev = latest.get(i.questionId);
      if (!prev || prev.at <= at) latest.set(i.questionId, { at, missed: i.status !== 'correct' });
    }
  }
  return [...latest.entries()].filter(([, v]) => v.missed).map(([id]) => id);
}

export interface TimeTrendPoint {
  attemptId: string;
  examId: string;
  submittedAt: number;
  secondsPerItem: number;
  usedPercent: number | null;
}

export function timeTrend(records: AttemptRecord[]): TimeTrendPoint[] {
  return records
    .map((r) => ({
      attemptId: r.attempt.id,
      examId: r.attempt.config.examId,
      submittedAt: r.attempt.submittedAt ?? r.attempt.createdAt,
      secondsPerItem: r.summary.items.length
        ? Math.round(r.summary.timeUsedMs / 1000 / r.summary.items.length)
        : 0,
      usedPercent: r.summary.timeLimitMs
        ? Math.round((r.summary.timeUsedMs / r.summary.timeLimitMs) * 100)
        : null,
    }))
    .sort((a, b) => a.submittedAt - b.submittedAt);
}
