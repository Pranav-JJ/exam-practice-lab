import { beforeEach, describe, expect, it } from 'vitest';
import { emptyData, loadAppData, parseAppData, saveAppData, STORAGE_KEY } from './storage';
import {
  dispatch,
  getData,
  reloadFromStorage,
  resetProgress,
  startAttempt,
  toggleBookmark,
} from './store';
import type { AttemptConfig } from '../domain/assessment/attempt';

const config: AttemptConfig = {
  examId: 'gre',
  blueprintId: 'gre-general-2023',
  mode: 'practice',
  feedback: 'end',
  timer: { kind: 'blueprint' },
  sectionIds: ['quant'],
  filters: {},
  count: 3,
  seed: 42,
};

describe('storage parsing', () => {
  it('returns empty data for missing, corrupt or unknown-schema input', () => {
    expect(parseAppData(null)).toEqual(emptyData());
    expect(parseAppData('{not json')).toEqual(emptyData());
    expect(parseAppData(JSON.stringify({ schemaVersion: 99 }))).toEqual(emptyData());
    expect(parseAppData('[]')).toEqual(emptyData());
  });

  it('drops malformed records but keeps valid ones', () => {
    const data = parseAppData(
      JSON.stringify({
        schemaVersion: 1,
        active: { id: 'x' },
        history: [{ bogus: true }],
        bookmarks: ['a', 3, null],
      }),
    );
    expect(data).toEqual({ schemaVersion: 1, active: null, history: [], bookmarks: ['a'] });
  });

  it('survives storage that throws', () => {
    const orig = Storage.prototype.setItem;
    Storage.prototype.setItem = () => {
      throw new Error('QuotaExceeded');
    };
    expect(saveAppData(emptyData())).toBe(false);
    Storage.prototype.setItem = orig;
  });
});

describe('store persistence', () => {
  beforeEach(() => {
    localStorage.clear();
    reloadFromStorage();
  });

  it('persists an active attempt and restores it after a reload', () => {
    const a = startAttempt(config, 1000);
    const qid = a.segments[0]!.questionIds[0]!;
    dispatch({ type: 'answer', questionId: qid, response: 'b' });
    dispatch({ type: 'toggle-flag', questionId: qid });
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).active.id).toBe(a.id);

    reloadFromStorage();
    expect(getData().active?.items[qid]).toMatchObject({ response: 'b', flagged: true });
  });

  it('archives a submitted attempt into history with a summary', () => {
    const a = startAttempt(config, 1000);
    dispatch({ type: 'submit', now: 5000 });
    reloadFromStorage();
    expect(getData().active).toBeNull();
    expect(getData().history.map((r) => r.attempt.id)).toEqual([a.id]);
    expect(getData().history[0]!.summary.counts.skipped).toBe(3);
  });

  it('toggles bookmarks and resets everything', () => {
    toggleBookmark('gre-q-mc-1');
    expect(loadAppData().bookmarks).toEqual(['gre-q-mc-1']);
    toggleBookmark('gre-q-mc-1');
    expect(getData().bookmarks).toEqual([]);
    toggleBookmark('gre-q-mc-1');
    startAttempt(config);
    resetProgress();
    expect(getData()).toEqual(emptyData());
    expect(loadAppData()).toEqual(emptyData());
  });
});
