import { getQuestion } from '../content/catalog';
import type { AttemptConfig } from '../domain/assessment/attempt';
import { navigate } from '../router';
import { getData, startAttempt } from './store';

export interface IdGroup {
  examId: string;
  blueprintId: string;
  questionIds: string[];
}

/** Groups question ids by blueprint, since an attempt always runs against one blueprint. */
export function groupByBlueprint(ids: string[]): IdGroup[] {
  const groups = new Map<string, IdGroup>();
  for (const id of ids) {
    const q = getQuestion(id);
    if (!q) continue;
    const g = groups.get(q.blueprintId) ?? {
      examId: q.examId,
      blueprintId: q.blueprintId,
      questionIds: [],
    };
    g.questionIds.push(id);
    groups.set(q.blueprintId, g);
  }
  return [...groups.values()];
}

function confirmReplace() {
  return (
    !getData().active ||
    window.confirm('You have an unfinished test. Starting a new one will discard it. Continue?')
  );
}

export function startPractice(config: AttemptConfig) {
  if (!confirmReplace()) return;
  startAttempt(config);
  navigate('/test');
}

/** Untimed, immediate-feedback practice on a fixed list of questions. */
export function startFromIds(group: IdGroup, label: string) {
  startPractice({
    examId: group.examId,
    blueprintId: group.blueprintId,
    mode: 'practice',
    feedback: 'immediate',
    timer: { kind: 'off' },
    sectionIds: [],
    filters: {},
    count: null,
    questionIds: group.questionIds,
    seed: Date.now() % 2 ** 31,
    label,
  });
}
