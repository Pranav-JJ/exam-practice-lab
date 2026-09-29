import { useSyncExternalStore } from 'react';
// Registers imported papers with the catalog before an attempt that uses them is restored.
import './imports';
import {
  getBlueprint,
  getForm,
  getQuestion,
  practicePool,
  questionsForBlueprint,
} from '../content/catalog';
import {
  attemptReducer,
  createAttempt,
  type Attempt,
  type AttemptAction,
  type AttemptConfig,
  type SelfReview,
} from '../domain/assessment/attempt';
import type { AttemptRecord } from '../domain/progress/progress';
import { summarizeAttempt } from '../domain/scoring/summary';
import { clearAppData, loadAppData, saveAppData, type AppData } from './storage';

// A tiny external store: one source of truth, persisted on every change.
let data: AppData = loadAppData();
const listeners = new Set<() => void>();

function commit(next: AppData) {
  data = next;
  saveAppData(next);
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getData(): AppData {
  return data;
}

export function useAppData(): AppData {
  return useSyncExternalStore(subscribe, getData, getData);
}

/** Re-reads localStorage, as a page refresh would. Used by tests. */
export function reloadFromStorage() {
  data = loadAppData();
  listeners.forEach((l) => l());
}

function archive(attempt: Attempt): AppData {
  const blueprint = getBlueprint(attempt.config.blueprintId);
  if (!blueprint) return { ...data, active: null };
  const record: AttemptRecord = {
    attempt,
    summary: summarizeAttempt(attempt, blueprint, getQuestion),
  };
  return { ...data, active: null, history: [...data.history, record] };
}

function newId() {
  return `att-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Starts a new attempt, replacing any active one. Throws EmptySelectionError if nothing matches. */
export function startAttempt(config: AttemptConfig, now = Date.now()): Attempt {
  const blueprint = getBlueprint(config.blueprintId);
  if (!blueprint) throw new Error(`Unknown blueprint ${config.blueprintId}`);
  const attempt = createAttempt(
    config,
    blueprint,
    // Random sets draw only from the practice pool so mock-test items stay unseen.
    config.formId || config.questionIds
      ? questionsForBlueprint(blueprint.id)
      : practicePool(blueprint.id),
    now,
    newId(),
    config.formId ? getForm(config.formId) : undefined,
  );
  commit({ ...data, active: attempt });
  return attempt;
}

/** Applies an action to the active attempt; archives it when it becomes submitted. */
export function dispatch(action: AttemptAction): Attempt | null {
  if (!data.active) return null;
  const next = attemptReducer(data.active, action);
  if (next === data.active) return next;
  commit(next.status === 'submitted' ? archive(next) : { ...data, active: next });
  return next;
}

export function discardActive() {
  commit({ ...data, active: null });
}

export function saveSelfReview(attemptId: string, questionId: string, review: SelfReview) {
  commit({
    ...data,
    history: data.history.map((r) =>
      r.attempt.id === attemptId
        ? {
            ...r,
            attempt: {
              ...r.attempt,
              selfReview: { ...r.attempt.selfReview, [questionId]: review },
            },
          }
        : r,
    ),
  });
}

export function toggleBookmark(questionId: string) {
  const has = data.bookmarks.includes(questionId);
  commit({
    ...data,
    bookmarks: has
      ? data.bookmarks.filter((b) => b !== questionId)
      : [...data.bookmarks, questionId],
  });
}

export function resetProgress() {
  clearAppData();
  commit({ schemaVersion: 1, active: null, history: [], bookmarks: [] });
}

export function findRecord(attemptId: string): AttemptRecord | undefined {
  return data.history.find((r) => r.attempt.id === attemptId);
}
