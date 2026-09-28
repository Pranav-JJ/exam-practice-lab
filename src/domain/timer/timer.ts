/**
 * Timer state is plain data so it can be persisted and restored after a refresh.
 * - strict timers (mock tests) keep running while the page is closed, like a real exam.
 * - non-strict timers (practice) only count time while the attempt is on screen.
 * `limitMs: null` means untimed; elapsed time is still tracked.
 */
export interface TimerState {
  limitMs: number | null;
  elapsedMs: number;
  runningSince: number | null;
  strict: boolean;
}

export function createTimer(limitMs: number | null, strict: boolean): TimerState {
  return { limitMs, elapsedMs: 0, runningSince: null, strict };
}

export function startTimer(t: TimerState, now: number): TimerState {
  return t.runningSince === null ? { ...t, runningSince: now } : t;
}

export function elapsedMs(t: TimerState, now: number): number {
  const running = t.runningSince === null ? 0 : Math.max(0, now - t.runningSince);
  const total = t.elapsedMs + running;
  return t.limitMs === null ? total : Math.min(total, t.limitMs);
}

export function remainingMs(t: TimerState, now: number): number | null {
  return t.limitMs === null ? null : Math.max(0, t.limitMs - elapsedMs(t, now));
}

export function isExpired(t: TimerState, now: number): boolean {
  return t.limitMs !== null && remainingMs(t, now) === 0;
}

/** Folds running time into elapsedMs so the persisted value is current. */
export function checkpoint(t: TimerState, now: number): TimerState {
  if (t.runningSince === null) return t;
  return { ...t, elapsedMs: elapsedMs(t, now), runningSince: now };
}

export function pauseTimer(t: TimerState, now: number): TimerState {
  if (t.strict || t.runningSince === null) return t;
  return { ...checkpoint(t, now), runningSince: null };
}

export function stopTimer(t: TimerState, now: number): TimerState {
  return { ...checkpoint(t, now), runningSince: null };
}

/**
 * Called when an attempt is shown again (including after a reload). Strict timers
 * account for time spent away; practice timers resume without counting the gap.
 */
export function resumeTimer(t: TimerState, now: number): TimerState {
  if (t.strict) return t.runningSince === null ? { ...t, runningSince: now } : t;
  return { ...t, runningSince: now };
}

export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const mm = String(m).padStart(h ? 2 : 1, '0');
  const ss = String(s).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}
