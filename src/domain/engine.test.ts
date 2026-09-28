import { describe, expect, it } from 'vitest';
import { blueprint, opts, pool, q, rubric } from '../test/fixtures';
import {
  attemptReducer,
  createAttempt,
  currentQuestionId,
  EmptySelectionError,
  timeLimitMs,
  type Attempt,
  type AttemptConfig,
} from './assessment/attempt';
import {
  countWords,
  normalizeText,
  numberMatches,
  parseNumber,
  textMatches,
} from './assessment/normalize';
import { filterQuestions, seededShuffle, selectQuestions } from './assessment/selection';
import { isPublishable, validateBlueprint, validateQuestion } from './assessment/validate';
import { accuracyBy, missedQuestionIds, timeTrend, weakAreas } from './progress/progress';
import { DEFAULT_POLICY, gradeQuestion, tally } from './scoring/score';
import { summarizeAttempt } from './scoring/summary';
import {
  createTimer,
  elapsedMs,
  formatDuration,
  isExpired,
  pauseTimer,
  remainingMs,
  resumeTimer,
  startTimer,
} from './timer/timer';

const TEXT = DEFAULT_POLICY.text;

describe('normalization', () => {
  it('ignores case, whitespace, punctuation and curly quotes', () => {
    expect(normalizeText('  The  Cat’s   hat! ', TEXT)).toBe('the cat s hat');
    expect(textMatches('COLOR.', ['color'], TEXT)).toBe(true);
    expect(textMatches('', ['color'], TEXT)).toBe(false);
    expect(textMatches('Colour', ['color'], TEXT)).toBe(false);
  });

  it('respects case sensitivity when configured', () => {
    expect(textMatches('paris', ['Paris'], { caseSensitive: true, ignorePunctuation: true })).toBe(
      false,
    );
  });

  it('parses numbers, fractions and currency', () => {
    expect(parseNumber('1,000')).toBe(1000);
    expect(parseNumber(' 1 / 4 ')).toBe(0.25);
    expect(parseNumber('$35.70')).toBeCloseTo(35.7);
    expect(parseNumber('.5')).toBe(0.5);
    expect(parseNumber('1/0')).toBeNull();
    expect(parseNumber('abc')).toBeNull();
    expect(parseNumber('')).toBeNull();
    expect(numberMatches('0.5', ['1/2'], 1e-9)).toBe(true);
    expect(numberMatches('2/4', ['0.5'], 1e-9)).toBe(true);
    expect(numberMatches('0.51', ['1/2'], 1e-9)).toBe(false);
  });

  it('counts words', () => {
    expect(countWords('  one two\nthree ')).toBe(3);
    expect(countWords('   ')).toBe(0);
  });
});

describe('scoring', () => {
  const [single, multi, fill, numeric, writing] = pool as [
    (typeof pool)[0],
    (typeof pool)[0],
    (typeof pool)[0],
    (typeof pool)[0],
    (typeof pool)[0],
  ];

  it('grades single choice and skipped', () => {
    expect(gradeQuestion(single, 'a', DEFAULT_POLICY)).toEqual({
      status: 'correct',
      earned: 1,
      possible: 1,
    });
    expect(gradeQuestion(single, 'b', DEFAULT_POLICY).status).toBe('incorrect');
    expect(gradeQuestion(single, undefined, DEFAULT_POLICY)).toEqual({
      status: 'skipped',
      earned: 0,
      possible: 1,
    });
    expect(gradeQuestion(single, '  ', DEFAULT_POLICY).status).toBe('skipped');
  });

  it('grades multiple answers all-or-nothing and partial', () => {
    expect(gradeQuestion(multi, ['b', 'a'], DEFAULT_POLICY).status).toBe('correct');
    expect(gradeQuestion(multi, ['a'], DEFAULT_POLICY).status).toBe('incorrect');
    const partial = { ...DEFAULT_POLICY, multipleChoice: 'partial' as const };
    expect(gradeQuestion(multi, ['a'], partial)).toEqual({
      status: 'partial',
      earned: 0.5,
      possible: 1,
    });
    expect(gradeQuestion(multi, ['a', 'c'], partial).earned).toBe(0);
    expect(gradeQuestion(multi, ['a', 'b', 'c'], partial).earned).toBe(0.5);
  });

  it('grades text and numeric entry', () => {
    expect(gradeQuestion(fill, ' Colour ', DEFAULT_POLICY).status).toBe('correct');
    expect(gradeQuestion(fill, 'colr', DEFAULT_POLICY).status).toBe('incorrect');
    expect(gradeQuestion(numeric, '0.5', DEFAULT_POLICY).status).toBe('correct');
  });

  it('grades ordering and matching with configurable partial credit', () => {
    const ord = q({
      id: 'o',
      questionType: 'ordering',
      options: opts,
      correctAnswer: ['c', 'a', 'b'],
    });
    expect(gradeQuestion(ord, ['c', 'a', 'b'], DEFAULT_POLICY).status).toBe('correct');
    expect(gradeQuestion(ord, ['c', 'b', 'a'], DEFAULT_POLICY).status).toBe('incorrect');
    const perPos = { ...DEFAULT_POLICY, ordering: 'per-position' as const };
    expect(gradeQuestion(ord, ['c', 'b', 'a'], perPos).earned).toBeCloseTo(0.333, 3);

    const match = q({
      id: 'm',
      questionType: 'matching',
      options: opts,
      matchItems: opts.slice(0, 2),
      correctAnswer: ['b', 'a'],
    });
    expect(gradeQuestion(match, ['b', ''], DEFAULT_POLICY)).toEqual({
      status: 'partial',
      earned: 0.5,
      possible: 1,
    });
    expect(
      gradeQuestion(match, ['b', ''], { ...DEFAULT_POLICY, matching: 'all-or-nothing' }).status,
    ).toBe('incorrect');
    expect(gradeQuestion(match, ['', ''], DEFAULT_POLICY).status).toBe('skipped');
  });

  it('never auto-scores rubric tasks', () => {
    expect(gradeQuestion(writing, 'A long essay', DEFAULT_POLICY)).toEqual({
      status: 'self-review',
      earned: 0,
      possible: 0,
    });
  });

  it('honors point weights and tallies', () => {
    const weighted = { ...single, points: 3 };
    expect(gradeQuestion(weighted, 'a', DEFAULT_POLICY).earned).toBe(3);
    expect(
      tally([
        { status: 'correct', earned: 1, possible: 1 },
        { status: 'incorrect', earned: 0, possible: 2 },
      ]),
    ).toEqual({ earned: 1, possible: 3, percent: 33.3 });
    expect(tally([]).percent).toBeNull();
  });
});

describe('validation', () => {
  it('accepts well-formed questions', () => {
    for (const item of pool) expect(validateQuestion(item).errors).toEqual([]);
  });

  it('rejects empty and malformed records', () => {
    expect(validateQuestion(null).errors).toContain('question must be an object');
    const r = validateQuestion({ id: '', questionType: 'essay', options: 'x' });
    expect(r.errors).toEqual(
      expect.arrayContaining([
        'id is required',
        'questionType "essay" is not supported',
        'source metadata is required',
      ]),
    );
  });

  it('rejects incomplete answer data', () => {
    expect(
      validateQuestion(
        q({ id: 'x', questionType: 'single-choice', options: opts, correctAnswer: 'z' }),
      ).errors,
    ).toContain('correctAnswer must be one option id');
    expect(
      validateQuestion(
        q({ id: 'x', questionType: 'single-choice', options: [opts[0]!], correctAnswer: 'a' }),
      ).errors,
    ).toContain('single-choice requires at least two options');
    expect(
      validateQuestion(
        q({
          id: 'x',
          questionType: 'multiple-choice',
          options: opts,
          correctAnswer: ['a'],
          selectCount: 2,
        }),
      ).errors,
    ).toContain('selectCount must equal the number of correct answers');
    expect(validateQuestion(q({ id: 'x', questionType: 'fill-blank' })).errors).toContain(
      'acceptedAnswers must list at least one answer',
    );
    expect(
      validateQuestion(q({ id: 'x', questionType: 'numeric', acceptedAnswers: ['ten'] })).errors,
    ).toContain('numeric acceptedAnswers must all be numbers');
    expect(
      validateQuestion(
        q({ id: 'x', questionType: 'ordering', options: opts, correctAnswer: ['a', 'a', 'b'] }),
      ).errors,
    ).toContain('correctAnswer must be a permutation of all option ids');
    expect(
      validateQuestion(
        q({ id: 'x', questionType: 'matching', options: opts, correctAnswer: ['a'] }),
      ).errors,
    ).toContain('matching requires matchItems');
    expect(validateQuestion(q({ id: 'x', questionType: 'speaking' })).errors).toContain(
      'speaking requires a rubric with at least one criterion',
    );
    expect(
      validateQuestion(
        q({
          id: 'x',
          questionType: 'writing',
          rubric: { ...rubric, criteria: [{ ...rubric.criteria[0]!, levels: [] }] },
        }),
      ).errors,
    ).toContain('each rubric criterion needs at least two levels');
    expect(
      validateQuestion(
        q({
          id: 'x',
          questionType: 'single-choice',
          options: opts,
          correctAnswer: 'a',
          imageUrl: 'x.png',
        }),
      ).errors,
    ).toContain('imageUrl requires imageAlt text');
  });

  it('blocks official or past-year content without provenance', () => {
    const base = pool[0]!;
    const official = validateQuestion({ ...base, isOfficial: true, year: 2019 });
    expect(official.errors).toEqual(
      expect.arrayContaining([
        'official or past-year questions must be official-licensed, public-domain or user-supplied-authorized',
        'official or past-year questions require source.license',
        'isOfficial requires licenseStatus "official-licensed"',
      ]),
    );
    const licensed = validateQuestion({
      ...base,
      isOfficial: true,
      year: 2019,
      licenseStatus: 'official-licensed',
      source: {
        title: 'Official Guide',
        publisher: 'Owner',
        url: 'https://example.org',
        license: 'Licensed to app',
        accessedOn: '2026-01-01',
      },
    });
    expect(licensed.errors).toEqual([]);
    expect(
      validateQuestion({
        ...base,
        licenseStatus: 'public-domain',
        source: { title: 't', publisher: 'p', url: '' },
      }).errors,
    ).toContain('source.url must be an http(s) URL');
  });

  it('checks references against catalog context', () => {
    const ctx = {
      passageIds: new Set(['p1']),
      sectionIdsByBlueprint: new Map([['bp', new Set(['s1'])]]),
    };
    expect(validateQuestion({ ...pool[0]!, passageId: 'nope' }, ctx).errors).toContain(
      'passageId "nope" does not exist',
    );
    expect(validateQuestion({ ...pool[0]!, sectionId: 's9' }, ctx).errors).toContain(
      'sectionId "s9" is not in blueprint "bp"',
    );
    expect(validateQuestion({ ...pool[0]!, blueprintId: 'zz' }, ctx).errors).toContain(
      'blueprintId "zz" does not exist',
    );
  });

  it('excludes drafts from publishing', () => {
    expect(
      isPublishable({
        ...pool[0]!,
        licenseStatus: 'draft',
        source: { title: 't', publisher: 'p', url: 'https://x.org' },
      }),
    ).toBe(false);
    expect(isPublishable(pool[0]!)).toBe(true);
  });

  it('validates blueprints', () => {
    expect(validateBlueprint(blueprint).errors).toEqual([]);
    expect(validateBlueprint({}).errors).toEqual(
      expect.arrayContaining([
        'id is required',
        'blueprint requires at least one section',
        'scoring policy is required',
      ]),
    );
    expect(
      validateBlueprint({
        ...blueprint,
        verification: { status: 'verified', sources: [], unverifiedFields: [] },
      }).errors,
    ).toContain('verified blueprints must cite at least one source');
    expect(
      validateBlueprint({ ...blueprint, sections: [blueprint.sections[0], blueprint.sections[0]] })
        .errors,
    ).toContain('section ids must be unique');
  });
});

describe('selection', () => {
  it('filters by section, skill, difficulty and type', () => {
    expect(filterQuestions(pool, ['s1'], { skill: 'grammar' }).map((x) => x.id)).toEqual([
      'q1',
      'q3',
    ]);
    expect(filterQuestions(pool, [], { difficulty: 'advanced' }).map((x) => x.id)).toEqual(['q3']);
    expect(filterQuestions(pool, [], { questionType: 'writing' }).map((x) => x.id)).toEqual(['q5']);
    expect(filterQuestions(pool, [], { year: 2020 })).toEqual([]);
  });

  it('is deterministic for a seed and respects count', () => {
    expect(seededShuffle([1, 2, 3, 4, 5], 7)).toEqual(seededShuffle([1, 2, 3, 4, 5], 7));
    const a = selectQuestions(pool, { sectionIds: ['s1'], filters: {}, count: 2, seed: 3 });
    expect(a).toHaveLength(2);
    expect(selectQuestions(pool, { sectionIds: ['s1'], filters: {}, count: 2, seed: 3 })).toEqual(
      a,
    );
    expect(
      selectQuestions(pool, { sectionIds: [], filters: {}, count: null, seed: 1 }),
    ).toHaveLength(5);
  });

  it('keeps passage groups together in authored order', () => {
    const grouped = [
      q({
        id: 'g1',
        questionType: 'single-choice',
        options: opts,
        correctAnswer: 'a',
        passageId: 'p',
      }),
      q({ id: 'solo', questionType: 'single-choice', options: opts, correctAnswer: 'a' }),
      q({
        id: 'g2',
        questionType: 'single-choice',
        options: opts,
        correctAnswer: 'a',
        passageId: 'p',
      }),
    ];
    for (const seed of [1, 2, 3, 4]) {
      const ids = selectQuestions(grouped, { sectionIds: [], filters: {}, count: null, seed }).map(
        (x) => x.id,
      );
      expect(ids.indexOf('g2') - ids.indexOf('g1')).toBe(1);
    }
  });
});

describe('timer', () => {
  it('counts down and expires', () => {
    let t = startTimer(createTimer(10_000, false), 1000);
    expect(remainingMs(t, 4000)).toBe(7000);
    expect(isExpired(t, 11_000)).toBe(true);
    expect(remainingMs(t, 50_000)).toBe(0);
    t = pauseTimer(t, 4000);
    expect(remainingMs(t, 9000)).toBe(7000);
    expect(remainingMs(resumeTimer(t, 9000), 10_000)).toBe(6000);
  });

  it('strict timers keep running across a reload; practice timers do not count the gap', () => {
    const strict = startTimer(createTimer(60_000, true), 0);
    expect(pauseTimer(strict, 5000)).toEqual(strict);
    expect(remainingMs(resumeTimer(strict, 30_000), 30_000)).toBe(30_000);
    const practice = {
      ...startTimer(createTimer(60_000, false), 0),
      elapsedMs: 5000,
      runningSince: 5000,
    };
    expect(remainingMs(resumeTimer(practice, 30_000), 30_000)).toBe(55_000);
  });

  it('supports untimed mode and formats durations', () => {
    const t = startTimer(createTimer(null, false), 0);
    expect(remainingMs(t, 99_000)).toBeNull();
    expect(elapsedMs(t, 99_000)).toBe(99_000);
    expect(isExpired(t, 1e9)).toBe(false);
    expect(formatDuration(65_000)).toBe('1:05');
    expect(formatDuration(3_725_000)).toBe('1:02:05');
    expect(formatDuration(-5)).toBe('0:00');
    expect(formatDuration(500)).toBe('0:01');
  });
});

const practiceConfig: AttemptConfig = {
  examId: 'ex',
  blueprintId: 'bp',
  mode: 'practice',
  feedback: 'end',
  timer: { kind: 'blueprint' },
  sectionIds: ['s1'],
  filters: {},
  count: null,
  questionIds: ['q1', 'q2', 'q3'],
  seed: 1,
};

function start(config: Partial<AttemptConfig> = {}): Attempt {
  return createAttempt({ ...practiceConfig, ...config }, blueprint, pool, 0, 'att');
}

describe('attempt engine', () => {
  it('computes blueprint-paced and custom time limits', () => {
    expect(timeLimitMs(pool.slice(0, 3), blueprint, { kind: 'blueprint' })).toBe(180_000);
    expect(timeLimitMs(pool.slice(4), blueprint, { kind: 'blueprint' })).toBe(60_000);
    expect(timeLimitMs(pool, blueprint, { kind: 'custom', minutes: 5 })).toBe(300_000);
    expect(timeLimitMs(pool, blueprint, { kind: 'off' })).toBeNull();
    expect(
      timeLimitMs([{ ...pool[0]!, suggestedSeconds: 1200 }], blueprint, { kind: 'blueprint' }),
    ).toBe(1_200_000);
  });

  it('throws on an empty selection', () => {
    expect(() => start({ questionIds: ['missing'] })).toThrow(EmptySelectionError);
  });

  it('navigates, answers, clears and flags', () => {
    let a = start();
    expect(currentQuestionId(a)).toBe('q1');
    a = attemptReducer(a, { type: 'prev' });
    expect(a.itemIndex).toBe(0);
    a = attemptReducer(a, { type: 'answer', questionId: 'q1', response: 'a' });
    a = attemptReducer(a, { type: 'toggle-flag', questionId: 'q1' });
    a = attemptReducer(a, { type: 'next' });
    a = attemptReducer(a, { type: 'goto', index: 99 });
    expect(currentQuestionId(a)).toBe('q2');
    a = attemptReducer(a, { type: 'answer', questionId: 'q2', response: ['a'] });
    a = attemptReducer(a, { type: 'clear', questionId: 'q2' });
    expect(a.items.q1).toMatchObject({ response: 'a', flagged: true });
    expect(a.items.q2?.response).toBeUndefined();
  });

  it('locks answers after an immediate-feedback check', () => {
    let a = start({ feedback: 'immediate' });
    a = attemptReducer(a, { type: 'check', questionId: 'q1' });
    expect(a.items.q1?.checked).toBe(false);
    a = attemptReducer(a, { type: 'answer', questionId: 'q1', response: 'b' });
    a = attemptReducer(a, { type: 'check', questionId: 'q1' });
    a = attemptReducer(a, { type: 'answer', questionId: 'q1', response: 'a' });
    expect(a.items.q1).toMatchObject({ response: 'b', checked: true });
    expect(attemptReducer(start(), { type: 'check', questionId: 'q1' }).items.q1?.checked).toBe(
      false,
    );
  });

  it('auto-submits when a practice timer expires and tracks per-item time', () => {
    let a = start();
    a = attemptReducer(a, { type: 'tick', now: 1000 });
    a = attemptReducer(a, { type: 'tick', now: 2000 });
    expect(a.items.q1?.timeSpentMs).toBe(2000);
    a = attemptReducer(a, { type: 'tick', now: 180_000 });
    expect(a.status).toBe('submitted');
    expect(a.endReason).toBe('time-expired');
    expect(attemptReducer(a, { type: 'answer', questionId: 'q1', response: 'a' })).toBe(a);
  });

  it('runs mock sections in sequence and advances on expiry', () => {
    let a = start({ mode: 'mock', questionIds: ['q1', 'q5'] });
    expect(a.segments.map((s) => s.id)).toEqual(['s1', 's2']);
    // q5 belongs to the next section, so it cannot be answered yet.
    expect(
      attemptReducer(a, { type: 'answer', questionId: 'q5', response: 'x' }).items.q5?.response,
    ).toBeUndefined();
    a = attemptReducer(a, { type: 'tick', now: 60_000 });
    expect(a.status).toBe('active');
    expect(a.segmentIndex).toBe(1);
    expect(a.segments[0]?.status).toBe('done');
    expect(
      attemptReducer(a, { type: 'answer', questionId: 'q1', response: 'a' }).items.q1?.response,
    ).toBeUndefined();
    a = attemptReducer(a, { type: 'finish-segment', now: 70_000 });
    expect(a.status).toBe('submitted');
    expect(a.endReason).toBe('submitted');
  });

  it('expires a strict mock timer that ran out while the page was closed', () => {
    const a = start({ mode: 'mock', questionIds: ['q1'] });
    const resumed = attemptReducer(a, { type: 'resume', now: 10 * 60_000 });
    expect(resumed.status).toBe('submitted');
    expect(resumed.endReason).toBe('time-expired');
  });

  it('pauses practice time while away', () => {
    let a = start();
    a = attemptReducer(a, { type: 'tick', now: 10_000 });
    a = attemptReducer(a, { type: 'pause', now: 10_000 });
    a = attemptReducer(a, { type: 'resume', now: 500_000 });
    a = attemptReducer(a, { type: 'tick', now: 501_000 });
    expect(a.status).toBe('active');
    expect(a.segments[0]?.timer.elapsedMs).toBe(11_000);
  });

  it('summarizes results by section with counts and time', () => {
    let a = start({ questionIds: ['q1', 'q2', 'q3', 'q5'] });
    a = attemptReducer(a, { type: 'answer', questionId: 'q1', response: 'a' });
    a = attemptReducer(a, { type: 'toggle-flag', questionId: 'q1' });
    a = attemptReducer(a, { type: 'goto', index: 1 });
    a = attemptReducer(a, { type: 'answer', questionId: 'q2', response: ['c'] });
    a = attemptReducer(a, { type: 'submit', now: 30_000 });
    const s = summarizeAttempt(a, blueprint, (id) => pool.find((x) => x.id === id));
    expect(s.total).toEqual({ earned: 1, possible: 3, percent: 33.3 });
    expect(s.counts).toEqual({
      correct: 1,
      incorrect: 1,
      partial: 0,
      skipped: 1,
      flagged: 1,
      selfReview: 1,
    });
    expect(s.bySection.map((x) => x.sectionId)).toEqual(['s1', 's2']);
    expect(s.timeUsedMs).toBe(30_000);
    expect(s.timeLimitMs).toBe(240_000);
  });
});

describe('progress analytics', () => {
  function record(id: string, at: number, answers: Record<string, string | string[]>) {
    let a = createAttempt(practiceConfig, blueprint, pool, at, id);
    for (const [qid, response] of Object.entries(answers)) {
      a = { ...a, items: { ...a.items, [qid]: { ...a.items[qid]!, response } } };
    }
    a = attemptReducer(a, { type: 'submit', now: at + 60_000 });
    return {
      attempt: a,
      summary: summarizeAttempt(a, blueprint, (x) => pool.find((p) => p.id === x)),
    };
  }

  const first = record('a1', 0, { q1: 'b', q2: ['a', 'b'] });
  const second = record('a2', 100_000, { q1: 'a', q3: 'nope' });

  it('computes accuracy by skill and weak areas', () => {
    const bySkill = accuracyBy([first, second], (i) => i.skills);
    expect(bySkill.find((r) => r.key === 'grammar')).toMatchObject({
      earned: 1,
      possible: 4,
      percent: 25,
    });
    expect(weakAreas([first, second]).map((r) => r.key)).toEqual(['ex::grammar', 'ex::vocab']);
  });

  it('tracks missed questions by most recent result', () => {
    expect(missedQuestionIds([first, second]).sort()).toEqual(['q2', 'q3']);
  });

  it('reports time trends', () => {
    expect(timeTrend([second, first]).map((p) => p.attemptId)).toEqual(['a1', 'a2']);
    expect(timeTrend([first])[0]).toMatchObject({ secondsPerItem: 20, usedPercent: 33 });
  });
});
