import { useMemo, useState, type FormEvent } from 'react';
import {
  defaultBlueprint,
  formsForExam,
  getExam,
  practicePool,
  questionsForBlueprint,
} from '../content/catalog';
import { OfficialPractice, TestLineup } from '../components/TestLineup';
import { LicenseBadge, Notice } from '../components/common';
import {
  EmptySelectionError,
  timeLimitMs,
  type AttemptConfig,
  type AttemptMode,
  type FeedbackMode,
} from '../domain/assessment/attempt';
import {
  filterQuestions,
  selectQuestions,
  type SelectionFilters,
} from '../domain/assessment/selection';
import { formatDuration } from '../domain/timer/timer';
import { DIFFICULTIES, type Difficulty, type QuestionType } from '../domain/types';
import { href, navigate } from '../router';
import { getData, startAttempt } from '../services/store';
import { QUESTION_TYPE_LABELS, titleCase } from '../utils/labels';

export function ExamSetupPage({ examId, query }: { examId: string; query: URLSearchParams }) {
  const exam = getExam(examId);
  const [blueprintId, setBlueprintId] = useState(() => (exam ? defaultBlueprint(exam).id : ''));
  const [mode, setMode] = useState<AttemptMode>(query.get('mode') === 'mock' ? 'mock' : 'practice');
  const [sectionId, setSectionId] = useState(query.get('section') ?? '');
  const [skill, setSkill] = useState(query.get('skill') ?? '');
  const [difficulty, setDifficulty] = useState<Difficulty | ''>('');
  const [questionType, setQuestionType] = useState<QuestionType | ''>('');
  const [year, setYear] = useState('');
  const [count, setCount] = useState(10);
  const [timerKind, setTimerKind] = useState<'blueprint' | 'custom' | 'off'>('blueprint');
  const [customMinutes, setCustomMinutes] = useState(10);
  const [feedback, setFeedback] = useState<FeedbackMode>('end');
  const [error, setError] = useState('');

  const blueprint = exam?.blueprints.find((b) => b.id === blueprintId);
  const pool = useMemo(() => (blueprint ? practicePool(blueprint.id) : []), [blueprint]);

  if (!exam || !blueprint) {
    return (
      <Notice tone="error" title="Exam not found">
        <p>
          <a href={href('/')}>Back to all exams</a>
        </p>
      </Notice>
    );
  }

  const sectionIds = mode === 'mock' || !sectionId ? [] : [sectionId];
  const filters: SelectionFilters =
    mode === 'mock'
      ? {}
      : {
          skill: skill || undefined,
          difficulty: difficulty || undefined,
          questionType: questionType || undefined,
          year: year ? Number(year) : undefined,
        };
  const sectionPool = filterQuestions(pool, sectionIds, {});
  const matching = filterQuestions(pool, sectionIds, filters);
  const skills = [...new Set(sectionPool.flatMap((q) => q.skills ?? []))].sort();
  const types = [...new Set(sectionPool.map((q) => q.questionType))];
  const years = [
    ...new Set(sectionPool.map((q) => q.year).filter((y): y is number => y !== undefined)),
  ].sort();
  const effectiveCount =
    mode === 'mock' ? matching.length : Math.min(Math.max(1, count), matching.length);
  const timer =
    mode === 'mock'
      ? { kind: 'blueprint' as const }
      : timerKind === 'custom'
        ? { kind: 'custom' as const, minutes: customMinutes }
        : { kind: timerKind };
  const preview = selectQuestions(pool, { sectionIds, filters, count: effectiveCount, seed: 1 });
  const previewLimit = timeLimitMs(preview, blueprint, timer);

  const start = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (
      getData().active &&
      !window.confirm('You have an unfinished test. Starting a new one will discard it. Continue?')
    )
      return;
    const config: AttemptConfig = {
      examId: exam.id,
      blueprintId: blueprint.id,
      mode,
      feedback: mode === 'mock' ? 'end' : feedback,
      timer,
      sectionIds,
      filters,
      count: mode === 'mock' ? null : effectiveCount,
      seed: Math.floor(Math.random() * 2 ** 31),
    };
    try {
      startAttempt(config);
      navigate('/test');
    } catch (err) {
      setError(err instanceof EmptySelectionError ? err.message : 'Could not start the test.');
    }
  };

  const v = blueprint.verification;
  return (
    <>
      <p className="breadcrumb">
        <a href={href('/')}>Exams</a> <span aria-hidden="true">›</span> {exam.name}
      </p>
      <h1>{exam.fullName}</h1>
      <p className="lead">{exam.description}</p>

      <TestLineup forms={formsForExam(exam.id).filter((f) => f.blueprintId === blueprint.id)} />

      <h2>Build a custom set</h2>

      <div className="setup-grid">
        <form className="card setup-form" onSubmit={start} aria-labelledby="setup-heading">
          <h2 id="setup-heading">Set up your session</h2>

          <fieldset>
            <legend>Exam version</legend>
            {exam.blueprints.map((b) => (
              <label key={b.id} className="radio-row">
                <input
                  type="radio"
                  name="blueprint"
                  checked={b.id === blueprintId}
                  onChange={() => {
                    setBlueprintId(b.id);
                    setSectionId('');
                    setSkill('');
                  }}
                />
                <span>
                  {b.name}{' '}
                  <span className={`badge ${b.status === 'current' ? 'badge-ok' : 'badge-muted'}`}>
                    {b.status}
                  </span>{' '}
                  {b.verification.status === 'needs-verification' && (
                    <span className="badge badge-warn">needs verification</span>
                  )}
                  <span className="block small muted">
                    Version {b.version}
                    {b.effectiveFrom ? ` · from ${b.effectiveFrom}` : ''}
                    {b.effectiveTo ? ` to ${b.effectiveTo}` : ''} ·{' '}
                    {questionsForBlueprint(b.id).length} items
                  </span>
                </span>
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend>Mode</legend>
            <label className="radio-row">
              <input
                type="radio"
                name="mode"
                checked={mode === 'practice'}
                onChange={() => setMode('practice')}
              />
              <span>
                Practice{' '}
                <span className="block small muted">
                  Choose a section and filters. Timer pauses when you leave.
                </span>
              </span>
            </label>
            <label className="radio-row">
              <input
                type="radio"
                name="mode"
                checked={mode === 'mock'}
                onChange={() => setMode('mock')}
              />
              <span>
                Quick mock{' '}
                <span className="block small muted">
                  All sections in order using the practice questions, with time scaled to the number
                  of questions. For exact official timing, use a mock test above.
                </span>
              </span>
            </label>
          </fieldset>

          {mode === 'practice' && (
            <>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="section">Section</label>
                  <select
                    id="section"
                    value={sectionId}
                    onChange={(e) => {
                      setSectionId(e.target.value);
                      setSkill('');
                      setQuestionType('');
                    }}
                  >
                    <option value="">All sections</option>
                    {blueprint.sections.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({filterQuestions(pool, [s.id], {}).length})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="skill">Skill / topic</label>
                  <select id="skill" value={skill} onChange={(e) => setSkill(e.target.value)}>
                    <option value="">Any</option>
                    {skills.map((s) => (
                      <option key={s} value={s}>
                        {titleCase(s)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="difficulty">Difficulty</label>
                  <select
                    id="difficulty"
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as Difficulty | '')}
                  >
                    <option value="">Any</option>
                    {DIFFICULTIES.map((d) => (
                      <option key={d} value={d}>
                        {titleCase(d)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="qtype">Question type</label>
                  <select
                    id="qtype"
                    value={questionType}
                    onChange={(e) => setQuestionType(e.target.value as QuestionType | '')}
                  >
                    <option value="">Any</option>
                    {types.map((t) => (
                      <option key={t} value={t}>
                        {QUESTION_TYPE_LABELS[t]}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="year">Year</label>
                  <select
                    id="year"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    aria-describedby="year-hint"
                  >
                    <option value="">Any</option>
                    {years.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                  {years.length === 0 && (
                    <span id="year-hint" className="small muted">
                      No licensed past-year content yet.
                    </span>
                  )}
                </div>
                <div className="field">
                  <label htmlFor="count">Number of questions</label>
                  <input
                    id="count"
                    type="number"
                    min={1}
                    max={Math.max(1, matching.length)}
                    value={Math.min(Math.max(1, count), Math.max(1, matching.length))}
                    onChange={(e) =>
                      setCount(
                        Math.min(
                          Math.max(1, Number(e.target.value) || 1),
                          Math.max(1, matching.length),
                        ),
                      )
                    }
                  />
                </div>
              </div>

              <fieldset>
                <legend>Timer</legend>
                <label className="radio-row">
                  <input
                    type="radio"
                    name="timer"
                    checked={timerKind === 'blueprint'}
                    onChange={() => setTimerKind('blueprint')}
                  />
                  <span>Official pace (scaled to the number of questions)</span>
                </label>
                <label className="radio-row">
                  <input
                    type="radio"
                    name="timer"
                    checked={timerKind === 'custom'}
                    onChange={() => setTimerKind('custom')}
                  />
                  <span>Custom</span>
                </label>
                {timerKind === 'custom' && (
                  <div className="field inline-field">
                    <label htmlFor="minutes">Minutes</label>
                    <input
                      id="minutes"
                      type="number"
                      min={1}
                      max={300}
                      value={customMinutes}
                      onChange={(e) => setCustomMinutes(Number(e.target.value) || 1)}
                    />
                  </div>
                )}
                <label className="radio-row">
                  <input
                    type="radio"
                    name="timer"
                    checked={timerKind === 'off'}
                    onChange={() => setTimerKind('off')}
                  />
                  <span>Untimed</span>
                </label>
              </fieldset>

              <fieldset>
                <legend>Show answers</legend>
                <label className="radio-row">
                  <input
                    type="radio"
                    name="feedback"
                    checked={feedback === 'immediate'}
                    onChange={() => setFeedback('immediate')}
                  />
                  <span>After each question</span>
                </label>
                <label className="radio-row">
                  <input
                    type="radio"
                    name="feedback"
                    checked={feedback === 'end'}
                    onChange={() => setFeedback('end')}
                  />
                  <span>Only after I submit</span>
                </label>
              </fieldset>
            </>
          )}

          <p className="summary-line" aria-live="polite">
            {matching.length === 0
              ? 'No published questions match these settings.'
              : `${effectiveCount} question${effectiveCount === 1 ? '' : 's'} · ${previewLimit === null ? 'untimed' : `time limit ${formatDuration(previewLimit)}`}`}
          </p>
          {error && (
            <Notice tone="error">
              <p>{error}</p>
            </Notice>
          )}
          <button
            type="submit"
            className="btn btn-primary btn-large"
            disabled={matching.length === 0}
          >
            {mode === 'mock' ? 'Start quick mock' : 'Start practice'}
          </button>
        </form>

        <aside className="card blueprint-info" aria-labelledby="bp-heading">
          <h2 id="bp-heading">About this format</h2>
          <p>
            <strong>{blueprint.name}</strong> · version {blueprint.version}
          </p>
          {v.status === 'verified' ? (
            <Notice
              tone="success"
              title={`Format checked against official sources on ${v.verifiedOn}`}
            >
              <ul className="small">
                {v.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noreferrer">
                      {s.title}
                    </a>{' '}
                    ({s.publisher})
                  </li>
                ))}
              </ul>
            </Notice>
          ) : (
            <Notice tone="warning" title="Configuration required: format not verified">
              <p className="small">{v.notes}</p>
            </Notice>
          )}
          {v.unverifiedFields.length > 0 && (
            <details>
              <summary>Details not yet verified ({v.unverifiedFields.length})</summary>
              <ul className="small">
                {v.unverifiedFields.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </details>
          )}
          <p className="small">{blueprint.totalTimeNote}</p>
          <div className="table-wrap">
            <table>
              <caption className="sr-only">Sections in {blueprint.name}</caption>
              <thead>
                <tr>
                  <th scope="col">Section</th>
                  <th scope="col">Official time</th>
                  <th scope="col">Items</th>
                  <th scope="col">Grading here</th>
                </tr>
              </thead>
              <tbody>
                {blueprint.sections.map((s) => (
                  <tr key={s.id}>
                    <th scope="row">
                      {s.name}
                      {s.structureNote && (
                        <span className="block small muted">{s.structureNote}</span>
                      )}
                    </th>
                    <td>{s.officialMinutes ? `${s.officialMinutes} min` : 'Unverified'}</td>
                    <td>{s.officialItemCount ?? '—'}</td>
                    <td>
                      {s.gradability === 'objective'
                        ? 'Auto-graded'
                        : s.gradability === 'rubric'
                          ? 'Self-review'
                          : 'Mixed'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small">
            <strong>Scoring:</strong> {blueprint.scoreReporting}
          </p>
          <p className="small">
            Content in this version:{' '}
            {[...new Set(pool.map((q) => q.licenseStatus))].map((s) => (
              <LicenseBadge key={s} status={s} />
            ))}
            {pool.length === 0 && 'none published yet'}. See the{' '}
            <a href={exam.officialUrl} target="_blank" rel="noreferrer">
              official {exam.name} website
            </a>{' '}
            for official preparation material.
          </p>
          <OfficialPractice exam={exam} />
        </aside>
      </div>
    </>
  );
}
