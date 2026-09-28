import { useEffect, useRef, useState } from 'react';
import { formatDuration } from '../domain/timer/timer';

interface Props {
  /** Remaining time in the current section, or null if untimed. */
  remainingMs: number | null;
  elapsedMs: number;
  /** Remaining time for the whole test (mock tests with several sections). */
  totalRemainingMs?: number | null;
  label: string;
}

const THRESHOLDS = [5 * 60_000, 60_000];

export function TimerDisplay({ remainingMs, elapsedMs, totalRemainingMs, label }: Props) {
  const [announcement, setAnnouncement] = useState('');
  const announced = useRef(new Set<number>());

  useEffect(() => {
    if (remainingMs === null) return;
    for (const t of THRESHOLDS) {
      if (remainingMs <= t && remainingMs > 0 && !announced.current.has(t)) {
        announced.current.add(t);
        setAnnouncement(`${t / 60_000} minute${t === 60_000 ? '' : 's'} remaining in ${label}.`);
      }
    }
  }, [remainingMs, label]);

  const low = remainingMs !== null && remainingMs <= 60_000;
  return (
    <div className={`timer ${low ? 'timer-low' : ''}`}>
      {remainingMs === null ? (
        <span>
          <span className="timer-label">Untimed · elapsed</span>{' '}
          <span className="timer-value" role="timer">
            {formatDuration(elapsedMs)}
          </span>
        </span>
      ) : (
        <span>
          <span className="timer-label">{label} time left</span>{' '}
          <span
            className="timer-value"
            role="timer"
            aria-label={`${formatDuration(remainingMs)} remaining`}
          >
            {formatDuration(remainingMs)}
          </span>
          {low && <span className="timer-warning"> ⚠ Under 1 minute</span>}
        </span>
      )}
      {totalRemainingMs !== undefined && totalRemainingMs !== null && (
        <span className="timer-total">
          <span className="timer-label">Test total left</span> {formatDuration(totalRemainingMs)}
        </span>
      )}
      <span className="sr-only" aria-live="assertive">
        {announcement}
      </span>
    </div>
  );
}
