import { ALL_BLUEPRINTS, getBlueprint, getExam, getQuestion } from '../content/catalog';
import { Meter, Notice } from '../components/common';
import {
  accuracyBy,
  missedQuestionIds,
  timeTrend,
  weakAreas,
  type AccuracyRow,
} from '../domain/progress/progress';
import { formatDuration } from '../domain/timer/timer';
import { href } from '../router';
import { groupByBlueprint, startFromIds } from '../services/practice';
import { resetProgress, toggleBookmark, useAppData } from '../services/store';
import { formatDate, titleCase } from '../utils/labels';

const sectionName = (blueprintId: string, sectionId: string) =>
  getBlueprint(blueprintId)?.sections.find((s) => s.id === sectionId)?.name ?? sectionId;
const examName = (id: string) => getExam(id)?.name ?? id;

export function DashboardPage() {
  const { history, bookmarks } = useAppData();
  const recent = [...history].reverse().slice(0, 10);
  const missed = missedQuestionIds(history);

  const onReset = () => {
    if (
      window.confirm(
        'Delete all attempts, bookmarks and any unfinished test from this browser? This cannot be undone.',
      )
    ) {
      resetProgress();
    }
  };

  return (
    <>
      <h1>Your progress</h1>
      <p className="muted">
        Stored only in this browser. Accuracy covers auto-graded items; self-review tasks are
        excluded.
      </p>

      {history.length === 0 ? (
        <Notice title="No attempts yet">
          <p>
            Finish a practice set to see accuracy, weak areas and timing trends.{' '}
            <a href={href('/')}>Choose an exam</a>.
          </p>
        </Notice>
      ) : (
        <>
          <section aria-labelledby="recent-heading">
            <h2 id="recent-heading">Recent attempts</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Date</th>
                    <th scope="col">Exam</th>
                    <th scope="col">Set</th>
                    <th scope="col">Score</th>
                    <th scope="col">Time used</th>
                    <th scope="col">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map(({ attempt, summary }) => (
                    <tr key={attempt.id}>
                      <td>{formatDate(attempt.submittedAt ?? attempt.createdAt)}</td>
                      <td>{examName(attempt.config.examId)}</td>
                      <td>
                        {attempt.config.mode === 'mock' ? 'Mock · ' : ''}
                        {attempt.config.label ?? attempt.segments.map((s) => s.title).join(', ')}
                      </td>
                      <td>
                        {summary.total.percent === null
                          ? 'Self-review'
                          : `${summary.total.percent}% (${summary.total.earned}/${summary.total.possible})`}
                      </td>
                      <td>
                        {formatDuration(summary.timeUsedMs)}
                        {attempt.endReason === 'time-expired' && (
                          <span className="badge badge-warn">time expired</span>
                        )}
                      </td>
                      <td>
                        <a href={href(`/results/${attempt.id}`)}>Review</a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="two-col">
            <AccuracyTable
              title="Accuracy by exam"
              rows={accuracyBy(history, (_, r) => [r.attempt.config.examId])}
              format={examName}
            />
            <AccuracyTable
              title="Accuracy by section"
              rows={accuracyBy(history, (i, r) => [
                `${r.attempt.config.blueprintId}::${i.sectionId}`,
              ])}
              format={(k) => {
                const [bp = '', s = ''] = k.split('::');
                return `${examName(getBlueprint(bp)?.examId ?? '')} · ${sectionName(bp, s)}`;
              }}
            />
            <AccuracyTable
              title="Accuracy by difficulty"
              rows={accuracyBy(history, (i) => [i.difficulty ?? 'unrated'])}
              format={titleCase}
            />
            <AccuracyTable
              title="Accuracy by skill"
              rows={accuracyBy(history, (i, r) =>
                i.skills.map((s) => `${r.attempt.config.examId}::${s}`),
              )}
              format={(k) => {
                const [e = '', s = ''] = k.split('::');
                return `${examName(e)} · ${titleCase(s)}`;
              }}
            />
          </div>

          <section aria-labelledby="weak-heading">
            <h2 id="weak-heading">Weak areas</h2>
            <WeakAreas />
          </section>

          <section aria-labelledby="time-heading">
            <h2 id="time-heading">Time management</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Date</th>
                    <th scope="col">Exam</th>
                    <th scope="col">Avg. per question</th>
                    <th scope="col">Share of time limit used</th>
                  </tr>
                </thead>
                <tbody>
                  {timeTrend(history)
                    .slice(-10)
                    .map((p) => (
                      <tr key={p.attemptId}>
                        <td>{formatDate(p.submittedAt)}</td>
                        <td>{examName(p.examId)}</td>
                        <td>{p.secondsPerItem} s</td>
                        <td>
                          {p.usedPercent === null ? 'Untimed' : `${p.usedPercent}%`}
                          {p.usedPercent !== null && (
                            <Meter percent={p.usedPercent} label="Time limit used" />
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      <div className="two-col">
        <QuestionList title="Bookmarked questions" ids={bookmarks} label="Bookmarks" removable />
        <QuestionList title="Previously missed" ids={missed} label="Review mistakes" />
      </div>

      <section aria-labelledby="reset-heading" className="danger-zone">
        <h2 id="reset-heading">Reset progress</h2>
        <p className="small">
          Removes all attempts, bookmarks and any unfinished test from this browser.
        </p>
        <button type="button" className="btn btn-danger" onClick={onReset}>
          Reset all progress
        </button>
      </section>
    </>
  );
}

function AccuracyTable({
  title,
  rows,
  format,
}: {
  title: string;
  rows: AccuracyRow[];
  format: (k: string) => string;
}) {
  return (
    <section className="card">
      <h2 className="h3">{title}</h2>
      {rows.length === 0 ? (
        <p className="muted small">No auto-graded items yet.</p>
      ) : (
        <table className="compact">
          <thead>
            <tr>
              <th scope="col">Area</th>
              <th scope="col">Accuracy</th>
              <th scope="col">Items</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key}>
                <th scope="row">{format(r.key)}</th>
                <td>
                  {r.percent}%
                  <Meter percent={r.percent} label={`${format(r.key)} accuracy`} />
                </td>
                <td>{r.items}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

function WeakAreas() {
  const { history } = useAppData();
  const weak = weakAreas(history);
  if (weak.length === 0) {
    return (
      <p className="muted">
        No weak areas yet (a skill needs at least 2 graded items below 60% accuracy).
      </p>
    );
  }
  return (
    <ul className="weak-list">
      {weak.map((w) => {
        const [examId = '', skill = ''] = w.key.split('::');
        const bp = ALL_BLUEPRINTS.find((b) => b.examId === examId && b.status === 'current');
        return (
          <li key={w.key}>
            <span>
              <strong>{titleCase(skill)}</strong> ({examName(examId)}): {w.percent}% over {w.items}{' '}
              items
            </span>{' '}
            {bp && (
              <a href={href(`/exam/${examId}?skill=${encodeURIComponent(skill)}`)}>
                Practice this skill
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function QuestionList({
  title,
  ids,
  label,
  removable,
}: {
  title: string;
  ids: string[];
  label: string;
  removable?: boolean;
}) {
  const groups = groupByBlueprint(ids);
  return (
    <section className="card">
      <h2 className="h3">{title}</h2>
      {ids.length === 0 ? (
        <p className="muted small">None yet.</p>
      ) : (
        <>
          <ul className="q-list">
            {ids.map((id) => {
              const q = getQuestion(id);
              return (
                <li key={id}>
                  <span>
                    <span className="muted small">
                      {q
                        ? `${examName(q.examId)} · ${q.taskType ?? sectionName(q.blueprintId, q.sectionId)}`
                        : 'Removed'}
                    </span>
                    <span className="block clamp">{q?.prompt ?? id}</span>
                  </span>
                  {removable && (
                    <button
                      type="button"
                      className="btn btn-small btn-ghost"
                      onClick={() => toggleBookmark(id)}
                      aria-label={`Remove bookmark: ${q?.prompt.slice(0, 60) ?? id}`}
                    >
                      Remove
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="row">
            {groups.map((g) => (
              <button
                key={g.blueprintId}
                type="button"
                className="btn"
                onClick={() => startFromIds(g, label)}
              >
                Practice {g.questionIds.length} {examName(g.examId)}
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
