import type { Difficulty, Question, QuestionType } from '../types';

export interface SelectionFilters {
  skill?: string;
  difficulty?: Difficulty;
  questionType?: QuestionType;
  year?: number;
}

export function filterQuestions(
  pool: Question[],
  sectionIds: string[],
  filters: SelectionFilters,
): Question[] {
  return pool.filter(
    (q) =>
      (sectionIds.length === 0 || sectionIds.includes(q.sectionId)) &&
      (!filters.skill || (q.skills ?? []).includes(filters.skill)) &&
      (!filters.difficulty || q.difficulty === filters.difficulty) &&
      (!filters.questionType || q.questionType === filters.questionType) &&
      (filters.year === undefined || q.year === filters.year),
  );
}

/** Mulberry32: small, deterministic PRNG so a seed always yields the same set. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const out = [...items];
  const rand = rng(seed);
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j] as T, out[i] as T];
  }
  return out;
}

/** Questions sharing a passage or audio script stay together and in authored order. */
function groupKey(q: Question): string {
  if (q.passageId) return `p:${q.passageId}`;
  if (q.audioScript && q.questionType !== 'speaking') return `a:${q.audioScript}`;
  return `q:${q.id}`;
}

export function selectQuestions(
  pool: Question[],
  opts: { sectionIds: string[]; filters: SelectionFilters; count: number | null; seed: number },
): Question[] {
  const groups = new Map<string, Question[]>();
  for (const q of filterQuestions(pool, opts.sectionIds, opts.filters)) {
    const key = groupKey(q);
    groups.set(key, [...(groups.get(key) ?? []), q]);
  }
  const shuffled = seededShuffle([...groups.values()], opts.seed);
  const picked: Question[] = [];
  for (const group of shuffled) {
    if (opts.count !== null && picked.length >= opts.count) break;
    const room = opts.count === null ? group.length : opts.count - picked.length;
    picked.push(...group.slice(0, room));
  }
  return picked;
}
