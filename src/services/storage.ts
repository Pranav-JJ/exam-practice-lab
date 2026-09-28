import type { Attempt } from '../domain/assessment/attempt';
import type { AttemptRecord } from '../domain/progress/progress';

// All learner data stays in this browser's localStorage. Nothing is sent anywhere.
export const STORAGE_KEY = 'exam-practice-lab:v1';
const MAX_HISTORY = 200;

export interface AppData {
  schemaVersion: 1;
  active: Attempt | null;
  history: AttemptRecord[];
  bookmarks: string[];
}

export const emptyData = (): AppData => ({
  schemaVersion: 1,
  active: null,
  history: [],
  bookmarks: [],
});

const isObj = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === 'object' && !Array.isArray(v);

function isAttempt(v: unknown): v is Attempt {
  return (
    isObj(v) &&
    typeof v.id === 'string' &&
    isObj(v.config) &&
    Array.isArray(v.segments) &&
    v.segments.length > 0 &&
    v.segments.every((s) => isObj(s) && Array.isArray(s.questionIds) && isObj(s.timer)) &&
    isObj(v.items) &&
    typeof v.segmentIndex === 'number' &&
    typeof v.itemIndex === 'number'
  );
}

function isRecord(v: unknown): v is AttemptRecord {
  return (
    isObj(v) &&
    isAttempt(v.attempt) &&
    isObj(v.summary) &&
    Array.isArray(v.summary.items) &&
    isObj(v.summary.total)
  );
}

/**
 * Parses stored data defensively: corrupt JSON or an unknown schema yields empty
 * data, and individual malformed records are dropped rather than crashing the app.
 */
export function parseAppData(raw: string | null): AppData {
  if (!raw) return emptyData();
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return emptyData();
  }
  if (!isObj(parsed) || parsed.schemaVersion !== 1) return emptyData();
  const active =
    isAttempt(parsed.active) && parsed.active.status === 'active' ? parsed.active : null;
  return {
    schemaVersion: 1,
    active,
    history: Array.isArray(parsed.history) ? parsed.history.filter(isRecord) : [],
    bookmarks: Array.isArray(parsed.bookmarks)
      ? parsed.bookmarks.filter((b): b is string => typeof b === 'string')
      : [],
  };
}

export function loadAppData(): AppData {
  try {
    return parseAppData(localStorage.getItem(STORAGE_KEY));
  } catch {
    return emptyData();
  }
}

export function saveAppData(data: AppData): boolean {
  try {
    const trimmed = { ...data, history: data.history.slice(-MAX_HISTORY) };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    return true;
  } catch {
    // Storage full or blocked (e.g. private mode). The app keeps working in memory.
    return false;
  }
}

export function clearAppData() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}
