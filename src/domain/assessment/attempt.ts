import { selectQuestions, type SelectionFilters } from './selection';
import type { ResponseValue } from '../scoring/score';
import {
  checkpoint,
  createTimer,
  isExpired,
  pauseTimer,
  resumeTimer,
  startTimer,
  stopTimer,
  type TimerState,
} from '../timer/timer';
import type { Blueprint, Question, TestForm } from '../types';

export type AttemptMode = 'practice' | 'mock';
export type FeedbackMode = 'immediate' | 'end';
export type TimerMode =
  { kind: 'blueprint' } | { kind: 'custom'; minutes: number } | { kind: 'off' };

export interface AttemptConfig {
  examId: string;
  blueprintId: string;
  mode: AttemptMode;
  feedback: FeedbackMode;
  timer: TimerMode;
  sectionIds: string[];
  filters: SelectionFilters;
  count: number | null;
  /** Explicit question list (retry, review mistakes, bookmarks). */
  questionIds?: string[];
  /** A fixed test form (full-length mock or section test) with exact segment timing. */
  formId?: string;
  seed: number;
  label?: string;
}

export interface ItemState {
  response?: ResponseValue;
  flagged: boolean;
  /** Immediate-feedback mode: the answer was checked and is now locked. */
  checked: boolean;
  timeSpentMs: number;
}

export interface Segment {
  id: string;
  title: string;
  questionIds: string[];
  timer: TimerState;
  status: 'pending' | 'active' | 'done';
}

export interface SelfReview {
  scores: Record<string, number>;
  notes: string;
}

export interface Attempt {
  id: string;
  config: AttemptConfig;
  createdAt: number;
  status: 'active' | 'submitted';
  segments: Segment[];
  segmentIndex: number;
  itemIndex: number;
  items: Record<string, ItemState>;
  lastTickAt: number | null;
  submittedAt?: number;
  endReason?: 'submitted' | 'time-expired';
  selfReview: Record<string, SelfReview>;
}

/** Seconds allotted to one item: explicit override, else the official pace for its section. */
export function itemSeconds(q: Question, blueprint: Blueprint): number {
  if (q.suggestedSeconds) return q.suggestedSeconds;
  const s = blueprint.sections.find((x) => x.id === q.sectionId);
  if (s?.officialMinutes && s.officialItemCount) {
    return (s.officialMinutes * 60) / s.officialItemCount;
  }
  return blueprint.defaultSecondsPerItem;
}

export function timeLimitMs(
  questions: Question[],
  blueprint: Blueprint,
  timer: TimerMode,
): number | null {
  if (timer.kind === 'off') return null;
  if (timer.kind === 'custom') return Math.max(1, timer.minutes) * 60_000;
  const secs = questions.reduce((s, q) => s + itemSeconds(q, blueprint), 0);
  return Math.max(60, Math.round(secs)) * 1000;
}

export class EmptySelectionError extends Error {
  constructor() {
    super('No published questions match this selection.');
  }
}

export function createAttempt(
  config: AttemptConfig,
  blueprint: Blueprint,
  pool: Question[],
  now: number,
  id: string,
  form?: TestForm,
): Attempt {
  if (form) return createFormAttempt(config, form, pool, now, id);
  const questions = config.questionIds
    ? config.questionIds
        .map((qid) => pool.find((q) => q.id === qid))
        .filter((q): q is Question => !!q)
    : selectQuestions(pool, config);
  if (questions.length === 0) throw new EmptySelectionError();

  const strict = config.mode === 'mock';
  let segments: Segment[];
  if (config.mode === 'mock') {
    segments = blueprint.sections
      .map((s) => ({ s, qs: questions.filter((q) => q.sectionId === s.id) }))
      .filter(({ qs }) => qs.length > 0)
      .map(({ s, qs }) => ({
        id: s.id,
        title: s.name,
        questionIds: qs.map((q) => q.id),
        timer: createTimer(timeLimitMs(qs, blueprint, config.timer), strict),
        status: 'pending' as const,
      }));
  } else {
    const names = [...new Set(questions.map((q) => q.sectionId))].map(
      (sid) => blueprint.sections.find((s) => s.id === sid)?.name ?? sid,
    );
    segments = [
      {
        id: 'practice',
        title: config.label ?? (names.length === 1 ? names[0]! : 'Mixed practice'),
        questionIds: questions.map((q) => q.id),
        timer: createTimer(timeLimitMs(questions, blueprint, config.timer), strict),
        status: 'pending',
      },
    ];
  }
  return initAttempt(config, segments, questions, now, id);
}

/** Builds an attempt from a fixed form: one segment per timed part, each with its exact limit. */
function createFormAttempt(
  config: AttemptConfig,
  form: TestForm,
  pool: Question[],
  now: number,
  id: string,
): Attempt {
  const byId = new Map(pool.map((q) => [q.id, q]));
  const strict = config.mode === 'mock';
  const segments: Segment[] = form.segments
    .map((g) => ({ g, ids: g.questionIds.filter((qid) => byId.has(qid)) }))
    .filter(({ ids }) => ids.length > 0)
    .map(({ g, ids }) => ({
      id: g.id,
      title: g.title,
      questionIds: ids,
      timer: createTimer(
        config.timer.kind === 'off'
          ? null
          : config.timer.kind === 'custom'
            ? Math.max(1, config.timer.minutes) * 60_000
            : g.minutes * 60_000,
        strict,
      ),
      status: 'pending' as const,
    }));
  const questions = segments.flatMap((s) => s.questionIds.map((qid) => byId.get(qid)!));
  if (questions.length === 0) throw new EmptySelectionError();
  return initAttempt(config, segments, questions, now, id);
}

function initAttempt(
  config: AttemptConfig,
  segments: Segment[],
  questions: Question[],
  now: number,
  id: string,
): Attempt {
  segments[0] = { ...segments[0]!, status: 'active', timer: startTimer(segments[0]!.timer, now) };

  const items: Record<string, ItemState> = {};
  for (const q of questions) items[q.id] = { flagged: false, checked: false, timeSpentMs: 0 };

  return {
    id,
    config,
    createdAt: now,
    status: 'active',
    segments,
    segmentIndex: 0,
    itemIndex: 0,
    items,
    lastTickAt: now,
    selfReview: {},
  };
}

export type AttemptAction =
  | { type: 'answer'; questionId: string; response: ResponseValue }
  | { type: 'clear'; questionId: string }
  | { type: 'toggle-flag'; questionId: string }
  | { type: 'check'; questionId: string }
  | { type: 'goto'; index: number }
  | { type: 'next' }
  | { type: 'prev' }
  | { type: 'tick'; now: number }
  | { type: 'pause'; now: number }
  | { type: 'resume'; now: number }
  | { type: 'finish-segment'; now: number }
  | { type: 'submit'; now: number };

export function currentSegment(a: Attempt): Segment {
  return a.segments[a.segmentIndex]!;
}

export function currentQuestionId(a: Attempt): string {
  const seg = currentSegment(a);
  return seg.questionIds[Math.min(a.itemIndex, seg.questionIds.length - 1)]!;
}

/** Max gap credited to one question between ticks, so sleep or away time is not counted. */
const MAX_ITEM_GAP_MS = 5000;

function creditItemTime(a: Attempt, now: number): Attempt {
  if (a.lastTickAt === null) return a;
  const qid = currentQuestionId(a);
  const delta = Math.min(MAX_ITEM_GAP_MS, Math.max(0, now - a.lastTickAt));
  const item = a.items[qid]!;
  return {
    ...a,
    lastTickAt: now,
    items: { ...a.items, [qid]: { ...item, timeSpentMs: item.timeSpentMs + delta } },
  };
}

function updateSegment(a: Attempt, fn: (s: Segment) => Segment): Attempt {
  return { ...a, segments: a.segments.map((s, i) => (i === a.segmentIndex ? fn(s) : s)) };
}

function closeSegment(a: Attempt, now: number): Attempt {
  return updateSegment(creditItemTime(a, now), (s) => ({
    ...s,
    status: 'done',
    timer: stopTimer(s.timer, now),
  }));
}

function submit(a: Attempt, now: number, reason: 'submitted' | 'time-expired'): Attempt {
  const closed = closeSegment(a, now);
  return {
    ...closed,
    segments: closed.segments.map((s) => (s.status === 'pending' ? { ...s, status: 'done' } : s)),
    status: 'submitted',
    submittedAt: now,
    endReason: reason,
    lastTickAt: null,
  };
}

function finishSegment(a: Attempt, now: number, reason: 'submitted' | 'time-expired'): Attempt {
  if (a.segmentIndex >= a.segments.length - 1) return submit(a, now, reason);
  const closed = closeSegment(a, now);
  const next = closed.segmentIndex + 1;
  return {
    ...closed,
    segmentIndex: next,
    itemIndex: 0,
    lastTickAt: now,
    segments: closed.segments.map((s, i) =>
      i === next ? { ...s, status: 'active', timer: startTimer(s.timer, now) } : s,
    ),
  };
}

function editable(a: Attempt, qid: string) {
  const item = a.items[qid];
  return item && !item.checked && currentSegment(a).questionIds.includes(qid) ? item : null;
}

export function attemptReducer(a: Attempt, action: AttemptAction): Attempt {
  if (a.status !== 'active') return a;
  switch (action.type) {
    case 'answer': {
      const item = editable(a, action.questionId);
      if (!item) return a;
      return {
        ...a,
        items: { ...a.items, [action.questionId]: { ...item, response: action.response } },
      };
    }
    case 'clear': {
      const item = editable(a, action.questionId);
      if (!item) return a;
      const { response: _removed, ...rest } = item;
      return { ...a, items: { ...a.items, [action.questionId]: rest } };
    }
    case 'toggle-flag': {
      const item = a.items[action.questionId];
      if (!item) return a;
      return {
        ...a,
        items: { ...a.items, [action.questionId]: { ...item, flagged: !item.flagged } },
      };
    }
    case 'check': {
      const item = a.items[action.questionId];
      if (!item || a.config.feedback !== 'immediate' || item.response === undefined) return a;
      return { ...a, items: { ...a.items, [action.questionId]: { ...item, checked: true } } };
    }
    case 'goto': {
      const len = currentSegment(a).questionIds.length;
      if (action.index < 0 || action.index >= len) return a;
      return { ...a, itemIndex: action.index };
    }
    case 'next':
      return attemptReducer(a, { type: 'goto', index: a.itemIndex + 1 });
    case 'prev':
      return attemptReducer(a, { type: 'goto', index: a.itemIndex - 1 });
    case 'tick': {
      const ticked = updateSegment(creditItemTime(a, action.now), (s) => ({
        ...s,
        timer: checkpoint(s.timer, action.now),
      }));
      return isExpired(currentSegment(ticked).timer, action.now)
        ? finishSegment(ticked, action.now, 'time-expired')
        : ticked;
    }
    case 'pause': {
      const paused = updateSegment(creditItemTime(a, action.now), (s) => ({
        ...s,
        timer: pauseTimer(s.timer, action.now),
      }));
      return { ...paused, lastTickAt: null };
    }
    case 'resume': {
      const resumed = {
        ...updateSegment(a, (s) => ({ ...s, timer: resumeTimer(s.timer, action.now) })),
        lastTickAt: action.now,
      };
      // A strict (mock) timer may have run out while the page was closed.
      return isExpired(currentSegment(resumed).timer, action.now)
        ? finishSegment(resumed, action.now, 'time-expired')
        : resumed;
    }
    case 'finish-segment':
      return finishSegment(a, action.now, 'submitted');
    case 'submit':
      return submit(a, action.now, 'submitted');
  }
}
