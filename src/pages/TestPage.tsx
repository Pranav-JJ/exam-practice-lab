import { useEffect } from 'react';
import { getBlueprint, getExam, getQuestion } from '../content/catalog';
import { Notice, SourceInfo, StatusBadge } from '../components/common';
import { QuestionView } from '../components/QuestionView';
import { TimerDisplay } from '../components/TimerDisplay';
import {
  currentQuestionId,
  currentSegment,
  type Attempt,
  type AttemptAction,
} from '../domain/assessment/attempt';
import { gradeQuestion, isAnswered } from '../domain/scoring/score';
import { elapsedMs, remainingMs } from '../domain/timer/timer';
import { href, navigate } from '../router';
import { dispatch, useAppData } from '../services/store';
import { formatKey } from '../utils/labels';

/** Dispatches and routes to results if the action ended the attempt. */
function act(action: AttemptAction) {
  const next = dispatch(action);
  if (next?.status === 'submitted') navigate(`/results/${next.id}`);
  return next;
}

export function TestPage() {
  const { active } = useAppData();
  const attemptId = active?.id;

  // Resume on show (restores timers after a refresh); pause on leave.
  useEffect(() => {
    if (!attemptId) return;
    act({ type: 'resume', now: Date.now() });
    const onVisibility = () => act({ type: document.hidden ? 'pause' : 'resume', now: Date.now() });
    document.addEventListener('visibilitychange', onVisibility);
    const tick = window.setInterval(() => act({ type: 'tick', now: Date.now() }), 1000);
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => {
      window.clearInterval(tick);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('beforeunload', warn);
      dispatch({ type: 'pause', now: Date.now() });
    };
  }, [attemptId]);

  if (!active) {
    return (
      <Notice title="No test in progress">
        <p>
          Start a practice set or mock test from the <a href={href('/')}>exam list</a>, or review
          earlier attempts on your <a href={href('/dashboard')}>progress page</a>.
        </p>
      </Notice>
    );
  }
  return <ActiveTest attempt={active} />;
}

function ActiveTest({ attempt }: { attempt: Attempt }) {
  const blueprint = getBlueprint(attempt.config.blueprintId);
  const exam = getExam(attempt.config.examId);
  const seg = currentSegment(attempt);
  const qid = currentQuestionId(attempt);
  const question = getQuestion(qid);
  const item = attempt.items[qid]!;
  const now = Date.now();
  const isMock = attempt.config.mode === 'mock';
  const lastSegment = attempt.segmentIndex === attempt.segments.length - 1;
  const index = seg.questionIds.indexOf(qid);

  const remaining = remainingMs(seg.timer, now);
  const future = attempt.segments.slice(attempt.segmentIndex + 1).map((s) => s.timer.limitMs);
  const totalRemaining =
    isMock && attempt.segments.length > 1 && remaining !== null && future.every((l) => l !== null)
      ? remaining + future.reduce<number>((s, l) => s + (l ?? 0), 0)
      : undefined;

  const answeredInSegment = seg.questionIds.filter((id) =>
    isAnswered(attempt.items[id]?.response),
  ).length;
  const unanswered = seg.questionIds.length - answeredInSegment;

  const finish = () => {
    const msg = lastSegment
      ? `Submit ${isMock ? 'the test' : 'your answers'} now?${unanswered ? ` ${unanswered} question${unanswered === 1 ? ' is' : 's are'} unanswered.` : ''}`
      : `Finish “${seg.title}” and move to the next section? You cannot return to this section.${unanswered ? ` ${unanswered} unanswered.` : ''}`;
    if (!window.confirm(msg)) return;
    act({ type: lastSegment ? 'submit' : 'finish-segment', now: Date.now() });
  };

  if (!question || !blueprint) {
    return (
      <Notice tone="error" title="This question is no longer available">
        <p>The content may have been updated. You can skip it or submit the test.</p>
        <div className="row">
          <button type="button" className="btn" onClick={() => act({ type: 'next' })}>
            Next question
          </button>
          <button type="button" className="btn btn-primary" onClick={finish}>
            Submit
          </button>
        </div>
      </Notice>
    );
  }

  const checked = item.checked;
  const grade = checked ? gradeQuestion(question, item.response, blueprint.scoring) : null;
  const sectionName = blueprint.sections.find((s) => s.id === question.sectionId)?.name;

  return (
    <div className="test">
      <div className="test-bar" role="region" aria-label="Test status">
        <div>
          <p className="test-title">
            {exam?.name} · {isMock ? 'Mock test' : 'Practice'}
            {isMock &&
              attempt.segments.length > 1 &&
              ` · Section ${attempt.segmentIndex + 1} of ${attempt.segments.length}`}
          </p>
          <p className="test-sub">
            {seg.title} · Question {index + 1} of {seg.questionIds.length} · {answeredInSegment}{' '}
            answered
          </p>
          <progress
            className="progress"
            max={seg.questionIds.length}
            value={answeredInSegment}
            aria-label="Questions answered"
          />
        </div>
        <TimerDisplay
          remainingMs={remaining}
          elapsedMs={elapsedMs(seg.timer, now)}
          totalRemainingMs={totalRemaining}
          label={isMock ? seg.title : 'Practice'}
        />
      </div>

      <div className="test-layout">
        <article className="card question-card" aria-labelledby="q-heading">
          <header className="question-header">
            <h1 id="q-heading" className="h2">
              Question {index + 1}
              <span className="muted small">
                {' '}
                · {sectionName}
                {question.taskType ? ` · ${question.taskType}` : ''}
              </span>
            </h1>
            {item.flagged && <span className="badge badge-warn">⚑ Flagged for review</span>}
          </header>

          <QuestionView
            key={question.id}
            question={question}
            response={item.response}
            disabled={checked}
            reveal={checked}
            allowTranscript={!isMock}
            onChange={(response) => act({ type: 'answer', questionId: question.id, response })}
          />

          {checked && grade && (
            <div className="feedback" role="status">
              <StatusBadge status={grade.status} />
              {grade.status !== 'self-review' && (
                <p>
                  <strong>Answer:</strong> {formatKey(question)}
                </p>
              )}
              {question.explanation && <p>{question.explanation}</p>}
              {grade.status === 'self-review' && (
                <p>You will rate this task with a rubric on the results page.</p>
              )}
              <SourceInfo source={question.source} license={question.licenseStatus} />
            </div>
          )}

          <div className="controls">
            <button
              type="button"
              className="btn"
              onClick={() => act({ type: 'prev' })}
              disabled={index === 0}
            >
              ← Previous
            </button>
            <button
              type="button"
              className="btn"
              aria-pressed={item.flagged}
              onClick={() => act({ type: 'toggle-flag', questionId: question.id })}
            >
              ⚑ {item.flagged ? 'Unflag' : 'Flag'}
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => act({ type: 'clear', questionId: question.id })}
              disabled={checked || !isAnswered(item.response)}
            >
              Clear answer
            </button>
            {attempt.config.feedback === 'immediate' && !checked && (
              <button
                type="button"
                className="btn"
                onClick={() => act({ type: 'check', questionId: question.id })}
                disabled={!isAnswered(item.response)}
              >
                Check answer
              </button>
            )}
            {index < seg.questionIds.length - 1 ? (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => act({ type: 'next' })}
              >
                Next →
              </button>
            ) : (
              <button type="button" className="btn btn-primary" onClick={finish}>
                {lastSegment ? 'Submit test' : 'Finish section'}
              </button>
            )}
          </div>
        </article>

        <aside className="card navigator" aria-labelledby="nav-heading">
          <h2 id="nav-heading" className="h3">
            Questions
          </h2>
          <ol className="nav-grid">
            {seg.questionIds.map((id, i) => {
              const it = attempt.items[id];
              const answered = isAnswered(it?.response);
              const state = [answered ? 'answered' : 'not answered', it?.flagged ? 'flagged' : '']
                .filter(Boolean)
                .join(', ');
              return (
                <li key={id}>
                  <button
                    type="button"
                    className={`nav-btn ${answered ? 'is-answered' : ''} ${it?.flagged ? 'is-flagged' : ''}`}
                    aria-current={i === index ? 'step' : undefined}
                    aria-label={`Question ${i + 1}, ${state}`}
                    onClick={() => act({ type: 'goto', index: i })}
                  >
                    {i + 1}
                    {it?.flagged && <span aria-hidden="true">⚑</span>}
                  </button>
                </li>
              );
            })}
          </ol>
          <p className="small muted legend">
            <span className="legend-swatch is-answered" aria-hidden="true" /> answered · ⚑ flagged
          </p>
          <button type="button" className="btn btn-primary btn-block" onClick={finish}>
            {lastSegment ? 'Submit test' : 'Finish section'}
          </button>
          <p className="small muted">
            Your answers save automatically. <a href={href('/')}>Leave and resume later</a>
            {isMock ? ' (the mock-test timer keeps running).' : ' (the practice timer pauses).'}
          </p>
        </aside>
      </div>
    </div>
  );
}
