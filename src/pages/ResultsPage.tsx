import { useState } from 'react';
import { getBlueprint, getExam, getQuestion } from '../content/catalog';
import { Meter, Notice, SourceInfo, StatusBadge } from '../components/common';
import { QuestionView } from '../components/QuestionView';
import { RubricSelfReview } from '../components/RubricSelfReview';
import { formatDuration } from '../domain/timer/timer';
import type { ItemResult } from '../domain/scoring/summary';
import { estimateScore } from '../domain/scoring/estimate';
import { href } from '../router';
import { startFromIds, startPractice } from '../services/practice';
import { saveSelfReview, toggleBookmark, useAppData } from '../services/store';
import { formatAnswer, formatDate, formatKey } from '../utils/labels';

type Filter = 'all' | 'missed' | 'flagged' | 'self-review';
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'missed', label: 'Incorrect & skipped' },
  { id: 'flagged', label: 'Flagged' },
  { id: 'self-review', label: 'Self-review tasks' },
];

const isMissed = (i: ItemResult) =>
  i.status === 'incorrect' || i.status === 'partial' || i.status === 'skipped';

export function ResultsPage({ attemptId }: { attemptId: string }) {
  const { history, bookmarks } = useAppData();
  const [filter, setFilter] = useState<Filter>('all');
  const record = history.find((r) => r.attempt.id === attemptId);

  if (!record) {
    return (
      <Notice tone="error" title="Result not found">
        <p>
          It may have been cleared when progress was reset.{' '}
          <a href={href('/dashboard')}>Go to your progress</a>.
        </p>
      </Notice>
    );
  }

  const { attempt, summary } = record;
  const exam = getExam(attempt.config.examId);
  const blueprint = getBlueprint(attempt.config.blueprintId);
  const c = summary.counts;
  const missed = summary.items.filter(isMissed).map((i) => i.questionId);
  const shown = summary.items.filter((i) =>
    filter === 'all'
      ? true
      : filter === 'missed'
        ? isMissed(i)
        : filter === 'flagged'
          ? i.flagged
          : i.status === 'self-review',
  );
  const objective = summary.total.possible > 0;
  const timeRemaining =
    summary.timeLimitMs === null ? null : Math.max(0, summary.timeLimitMs - summary.timeUsedMs);
  const allIds = attempt.segments.flatMap((s) => s.questionIds);
  const estimates = (blueprint?.scoreEstimates ?? []).flatMap((table) => {
    const section = summary.bySection.find((s) => s.sectionId === table.sectionId);
    const est = section && estimateScore(table, section.tally.earned, section.tally.possible);
    return est
      ? [
          {
            ...est,
            raw: section.tally.earned,
            possible: section.tally.possible,
            source: table.source,
          },
        ]
      : [];
  });

  return (
    <>
      <p className="breadcrumb">
        <a href={href('/dashboard')}>Progress</a> <span aria-hidden="true">›</span> Results
      </p>
      <h1>
        Results: {exam?.name} {attempt.config.mode === 'mock' ? 'mock test' : 'practice'}
      </h1>
      <p className="muted">
        {blueprint?.name} ·{' '}
        {attempt.config.label ?? attempt.segments.map((s) => s.title).join(', ')} · submitted{' '}
        {formatDate(attempt.submittedAt ?? attempt.createdAt)}
      </p>

      {attempt.endReason === 'time-expired' && (
        <Notice tone="warning" title="Time ran out">
          <p>
            The test was submitted automatically when the timer reached zero. Unanswered questions
            count as skipped.
          </p>
        </Notice>
      )}

      <Notice title="Practice performance, not an official score">
        <p className="small">
          These numbers are raw accuracy on original practice items. {blueprint?.scoreReporting}
        </p>
      </Notice>

      {attempt.config.formId && blueprint && (
        <section aria-labelledby="estimate-heading" className="card estimate">
          <h2 id="estimate-heading" className="h3">
            Score estimate
          </h2>
          {estimates.length > 0 ? (
            <>
              <ul className="estimate-list">
                {estimates.map((e) => (
                  <li key={e.scaleName}>
                    <span className="muted small">{e.scaleName} (unofficial estimate)</span>
                    <strong className="estimate-value">{e.label}</strong>
                    <span className="small">
                      from {e.raw} / {e.possible} correct
                    </span>
                  </li>
                ))}
              </ul>
              <p className="small muted">
                {estimates[0]!.caveat}{' '}
                <a href={estimates[0]!.source.url} target="_blank" rel="noreferrer">
                  Published benchmarks
                </a>
              </p>
            </>
          ) : (
            <p className="small">
              {blueprint.scoreEstimates?.length
                ? 'Estimates need a complete, full-length section. Answer a full section to see one.'
                : `${exam?.owner ?? 'The exam owner'} does not publish a conversion from raw marks to official ${exam?.name ?? ''} scores (official scores are equated across test forms), so no estimate is shown. Use the raw accuracy above, or take an official practice test for a scaled score.`}
            </p>
          )}
        </section>
      )}

      <section aria-labelledby="summary-heading">
        <h2 id="summary-heading" className="sr-only">
          Summary
        </h2>
        <div className="stat-grid">
          <div className="stat stat-main">
            <span className="stat-label">Practice score</span>
            <span className="stat-value">
              {objective ? `${summary.total.earned} / ${summary.total.possible}` : '—'}
            </span>
            <span className="stat-sub">
              {summary.total.percent === null
                ? 'No auto-graded items'
                : `${summary.total.percent}% correct`}
            </span>
          </div>
          <Stat label="Correct" value={c.correct} icon="✓" />
          <Stat label="Incorrect" value={c.incorrect} icon="✗" />
          {c.partial > 0 && <Stat label="Partial" value={c.partial} icon="◐" />}
          <Stat label="Skipped" value={c.skipped} icon="–" />
          <Stat label="Flagged" value={c.flagged} icon="⚑" />
          {c.selfReview > 0 && <Stat label="Self-review" value={c.selfReview} icon="✎" />}
          <div className="stat">
            <span className="stat-label">Time used</span>
            <span className="stat-value">{formatDuration(summary.timeUsedMs)}</span>
            <span className="stat-sub">
              {timeRemaining === null
                ? 'Untimed'
                : `${formatDuration(timeRemaining)} left of ${formatDuration(summary.timeLimitMs!)}`}
            </span>
          </div>
        </div>
      </section>

      {summary.bySection.length > 0 && (
        <section aria-labelledby="sections-heading">
          <h2 id="sections-heading">By section</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Section</th>
                  <th scope="col">Score</th>
                  <th scope="col">Accuracy</th>
                  <th scope="col">Correct</th>
                  <th scope="col">Incorrect</th>
                  <th scope="col">Skipped</th>
                  <th scope="col">Self-review</th>
                </tr>
              </thead>
              <tbody>
                {summary.bySection.map((s) => (
                  <tr key={s.sectionId}>
                    <th scope="row">{s.name}</th>
                    <td>{s.tally.possible ? `${s.tally.earned} / ${s.tally.possible}` : '—'}</td>
                    <td>
                      {s.tally.percent === null ? 'n/a' : `${s.tally.percent}%`}
                      {s.tally.percent !== null && (
                        <Meter percent={s.tally.percent} label={`${s.name} accuracy`} />
                      )}
                    </td>
                    <td>{s.counts.correct}</td>
                    <td>{s.counts.incorrect + s.counts.partial}</td>
                    <td>{s.counts.skipped}</td>
                    <td>{s.counts.selfReview}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <div className="row actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() =>
            startPractice({ ...attempt.config, questionIds: allIds, seed: Date.now() % 2 ** 31 })
          }
        >
          Retry these questions
        </button>
        {missed.length > 0 && blueprint && (
          <button
            type="button"
            className="btn"
            onClick={() =>
              startFromIds(
                { examId: attempt.config.examId, blueprintId: blueprint.id, questionIds: missed },
                'Review mistakes',
              )
            }
          >
            Practice {missed.length} missed
          </button>
        )}
        {!attempt.config.questionIds && (
          <button
            type="button"
            className="btn"
            onClick={() => startPractice({ ...attempt.config, seed: Date.now() % 2 ** 31 })}
          >
            New similar set
          </button>
        )}
        <a className="btn btn-ghost" href={href(`/exam/${attempt.config.examId}`)}>
          Change settings
        </a>
      </div>

      <section aria-labelledby="review-heading">
        <h2 id="review-heading">Answer review</h2>
        <div className="filter-bar" role="group" aria-label="Filter questions">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`chip ${filter === f.id ? 'is-active' : ''}`}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
        {shown.length === 0 && <p className="muted">No questions in this view.</p>}
        <ol className="review-list">
          {shown.map((item) => {
            const q = getQuestion(item.questionId);
            const n = allIds.indexOf(item.questionId) + 1;
            if (!q) {
              return (
                <li key={item.questionId} className="card">
                  Question {n} is no longer in the catalog.
                </li>
              );
            }
            const response = attempt.items[q.id]?.response;
            const bookmarked = bookmarks.includes(q.id);
            return (
              <li key={q.id} className="card review-item">
                <header className="question-header">
                  <h3>
                    Question {n}
                    <span className="muted small">
                      {' '}
                      · {blueprint?.sections.find((s) => s.id === q.sectionId)?.name}
                      {q.taskType ? ` · ${q.taskType}` : ''}
                    </span>
                  </h3>
                  <div className="row">
                    <StatusBadge status={item.status} />
                    {item.flagged && <span className="badge badge-warn">⚑ Flagged</span>}
                    <button
                      type="button"
                      className="btn btn-small"
                      aria-pressed={bookmarked}
                      onClick={() => toggleBookmark(q.id)}
                    >
                      {bookmarked ? '★ Bookmarked' : '☆ Bookmark'}
                    </button>
                  </div>
                </header>
                <QuestionView question={q} response={response} reveal />
                {item.status !== 'self-review' ? (
                  <dl className="answer-compare">
                    <div>
                      <dt>Your answer</dt>
                      <dd>{formatAnswer(q, response)}</dd>
                    </div>
                    <div>
                      <dt>Correct answer</dt>
                      <dd>{formatKey(q)}</dd>
                    </div>
                    <div>
                      <dt>Points</dt>
                      <dd>
                        {item.earned} / {item.possible}
                      </dd>
                    </div>
                  </dl>
                ) : (
                  q.rubric && (
                    <RubricSelfReview
                      rubric={q.rubric}
                      value={attempt.selfReview[q.id]}
                      onChange={(review) => saveSelfReview(attempt.id, q.id, review)}
                    />
                  )
                )}
                {q.explanation && (
                  <p className="explanation">
                    <strong>Explanation:</strong> {q.explanation}
                  </p>
                )}
                <p className="small muted">
                  Time on question: {formatDuration(item.timeSpentMs)}
                  {q.difficulty ? ` · ${q.difficulty}` : ''}
                  {[...(q.skills ?? []), ...(q.tags ?? [])].length
                    ? ` · ${[...(q.skills ?? []), ...(q.tags ?? [])].join(', ')}`
                    : ''}
                </p>
                <SourceInfo source={q.source} license={q.licenseStatus} />
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}

function Stat({ label, value, icon }: { label: string; value: number; icon: string }) {
  return (
    <div className="stat">
      <span className="stat-label">
        <span aria-hidden="true">{icon}</span> {label}
      </span>
      <span className="stat-value">{value}</span>
    </div>
  );
}
