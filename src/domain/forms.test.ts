import { describe, expect, it } from 'vitest';
import { blueprint, pool } from '../test/fixtures';
import { attemptReducer, createAttempt, type AttemptConfig } from './assessment/attempt';
import { validateForm } from './assessment/validate';
import { estimateScore } from './scoring/estimate';
import type { ScoreEstimate, TestForm } from './types';

const verified = {
  ...blueprint,
  verification: {
    ...blueprint.verification,
    status: 'verified' as const,
    sources: [{ title: 't', publisher: 'p', url: 'https://x.org' }],
  },
};
const get = (id: string) => pool.find((q) => q.id === id);
const form = (over: Partial<TestForm> = {}): TestForm => ({
  id: 'f1',
  examId: 'ex',
  blueprintId: 'bp',
  title: 'Form',
  description: '',
  kind: 'section-test',
  timingNote: '',
  source: { title: 'o', publisher: 'p', url: '' },
  licenseStatus: 'original',
  segments: [{ id: 'g1', title: 'One', sectionId: 's1', minutes: 5, questionIds: ['q1', 'q2'] }],
  ...over,
});

describe('validateForm', () => {
  it('accepts a valid section test', () => {
    expect(validateForm(form(), verified, get).errors).toEqual([]);
  });

  it('rejects unknown, duplicated or misplaced questions', () => {
    const errs = validateForm(
      form({
        segments: [
          {
            id: 'g',
            title: 'x',
            sectionId: 's1',
            minutes: 0,
            questionIds: ['q1', 'q1', 'nope', 'q5'],
          },
        ],
      }),
      verified,
      get,
    ).errors;
    expect(errs).toEqual(
      expect.arrayContaining([
        'segment "g" minutes must be positive',
        'question "q1" appears twice in the form',
        'question "nope" is not published',
        'question "q5" does not belong to bp/s1',
      ]),
    );
  });

  it('requires a verified blueprint', () => {
    expect(validateForm(form(), blueprint, get).errors).toContain(
      'forms require a verified blueprint',
    );
    expect(validateForm(form(), undefined, get).errors).toContain('blueprint "bp" does not exist');
  });

  it('holds full-length forms to the official item counts and minutes', () => {
    const errs = validateForm(form({ kind: 'full-length' }), verified, get).errors;
    expect(errs).toEqual(
      expect.arrayContaining([
        'section "s1" has 2 items; official count is 10',
        'section "s1" totals 5 min; official time is 10 min',
        'full-length form is missing section "s2"',
      ]),
    );
  });
});

describe('estimateScore', () => {
  const table: ScoreEstimate = {
    sectionId: 'listening',
    scaleName: 'Band',
    itemCount: 40,
    step: 0.5,
    anchors: [
      { minRaw: 30, score: 7 },
      { minRaw: 16, score: 5 },
      { minRaw: 35, score: 8 },
      { minRaw: 23, score: 6 },
    ],
    source: { title: 't', publisher: 'p', url: 'https://x.org' },
    caveat: 'Unofficial',
  };

  it('places raw scores between published benchmarks', () => {
    expect(estimateScore(table, 32, 40)?.label).toBe('about 7 – 7.5');
    expect(estimateScore(table, 30, 40)?.label).toBe('about 7 – 7.5');
    expect(estimateScore(table, 23, 40)?.label).toBe('about 6 – 6.5');
    expect(estimateScore(table, 38, 40)?.label).toBe('8 or higher');
    expect(estimateScore(table, 10, 40)?.label).toBe('below 5');
  });

  it('refuses to estimate from an incomplete section', () => {
    expect(estimateScore(table, 10, 12)).toBeNull();
    expect(estimateScore(table, 41, 40)).toBeNull();
  });
});

describe('form attempts', () => {
  const twoPart = form({
    segments: [
      { id: 'p1', title: 'Part 1', sectionId: 's1', minutes: 2, questionIds: ['q1', 'q2'] },
      { id: 'p2', title: 'Part 2', sectionId: 's2', minutes: 3, questionIds: ['q5', 'missing'] },
    ],
  });
  const config: AttemptConfig = {
    examId: 'ex',
    blueprintId: 'bp',
    mode: 'mock',
    feedback: 'end',
    timer: { kind: 'blueprint' },
    sectionIds: [],
    filters: {},
    count: null,
    formId: 'f1',
    seed: 1,
  };

  it('uses the exact minutes of each form segment and skips unpublished items', () => {
    const a = createAttempt(config, verified, pool, 0, 'a', twoPart);
    expect(
      a.segments.map((s) => [s.title, s.questionIds, s.timer.limitMs, s.timer.strict]),
    ).toEqual([
      ['Part 1', ['q1', 'q2'], 120_000, true],
      ['Part 2', ['q5'], 180_000, true],
    ]);
  });

  it('advances parts exactly on each time limit and supports untimed runs', () => {
    let a = createAttempt(config, verified, pool, 0, 'a', twoPart);
    a = attemptReducer(a, { type: 'tick', now: 119_000 });
    expect(a.segmentIndex).toBe(0);
    a = attemptReducer(a, { type: 'tick', now: 120_000 });
    expect(a.segmentIndex).toBe(1);
    a = attemptReducer(a, { type: 'tick', now: 300_000 });
    expect(a.status).toBe('submitted');
    const untimed = createAttempt(
      { ...config, mode: 'practice', timer: { kind: 'off' } },
      verified,
      pool,
      0,
      'b',
      twoPart,
    );
    expect(untimed.segments.every((s) => s.timer.limitMs === null && !s.timer.strict)).toBe(true);
  });
});
