import type { ScoreEstimate } from '../types';

export interface EstimateResult {
  scaleName: string;
  /** Human-readable estimate, e.g. "about 7 – 7.5". */
  label: string;
  low: number | null;
  high: number | null;
  caveat: string;
}

/**
 * Places a raw score between the exam owner's published benchmarks. Returns null unless
 * the learner answered a complete section of the size the table assumes.
 */
export function estimateScore(
  table: ScoreEstimate,
  raw: number,
  possible: number,
): EstimateResult | null {
  if (possible !== table.itemCount || raw < 0 || raw > possible) return null;
  const anchors = [...table.anchors].sort((a, b) => b.minRaw - a.minRaw);
  const top = anchors[0];
  const bottom = anchors[anchors.length - 1];
  if (!top || !bottom) return null;
  const base = { scaleName: table.scaleName, caveat: table.caveat };
  if (raw >= top.minRaw)
    return { ...base, label: `${top.score} or higher`, low: top.score, high: null };
  if (raw < bottom.minRaw)
    return { ...base, label: `below ${bottom.score}`, low: null, high: bottom.score };
  const i = anchors.findIndex((a) => raw >= a.minRaw);
  const reached = anchors[i]!;
  const next = anchors[i - 1]!;
  const high = Math.max(reached.score, next.score - table.step);
  return {
    ...base,
    label: high === reached.score ? `about ${reached.score}` : `about ${reached.score} – ${high}`,
    low: reached.score,
    high,
  };
}
