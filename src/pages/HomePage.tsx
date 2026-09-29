import {
  EXAMS,
  defaultBlueprint,
  formsForExam,
  getBlueprint,
  getExam,
  questionsForBlueprint,
} from '../content/catalog';
import { Notice } from '../components/common';
import { href } from '../router';
import { discardActive, useAppData } from '../services/store';

export function HomePage() {
  const { active, history } = useAppData();
  const activeExam = active ? getExam(active.config.examId) : undefined;
  const activeBp = active ? getBlueprint(active.config.blueprintId) : undefined;

  return (
    <>
      <section className="hero">
        <h1>Exam Practice Lab</h1>
        <p className="lead">
          Timed practice sets and mock tests for TOEFL, TOEIC, IELTS and GRE. Answers are graded
          instantly and explained, and every question shows where it came from.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#exams">
            Choose an exam
          </a>
          <a className="btn" href={href('/papers')}>
            Search papers
          </a>
          <a className="btn" href={href('/dashboard')}>
            Review progress{history.length ? ` (${history.length} attempts)` : ''}
          </a>
        </div>
      </section>

      {active && (
        <Notice tone="warning" title="You have an unfinished test">
          <p>
            {activeExam?.name} · {activeBp?.name} · {active.segments[active.segmentIndex]?.title}.
            Your answers were saved automatically.
          </p>
          <div className="row">
            <a className="btn btn-primary" href={href('/test')}>
              Resume test
            </a>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                if (window.confirm('Discard the unfinished test? Its answers will be lost.'))
                  discardActive();
              }}
            >
              Discard
            </button>
          </div>
        </Notice>
      )}

      <section aria-labelledby="exams-heading" id="exams">
        <h2 id="exams-heading">Exams</h2>
        <ul className="card-grid">
          {EXAMS.map((exam) => {
            const bp = defaultBlueprint(exam);
            const count = exam.blueprints.reduce(
              (s, b) => s + questionsForBlueprint(b.id).length,
              0,
            );
            return (
              <li key={exam.id} className="card exam-card">
                <h3>
                  <a href={href(`/exam/${exam.id}`)}>{exam.name}</a>
                </h3>
                <p className="muted small">
                  {exam.fullName} · {exam.owner}
                </p>
                <p>{exam.description}</p>
                <p className="small">
                  <strong>Format:</strong> {bp.name} ({bp.sections.map((s) => s.name).join(', ')})
                  <br />
                  <strong>{count}</strong> original practice items
                  {formsForExam(exam.id).length > 0 && (
                    <>
                      <br />
                      <strong>
                        {formsForExam(exam.id).filter((f) => f.kind === 'full-length').length}
                      </strong>{' '}
                      full-length mock ·{' '}
                      <strong>
                        {formsForExam(exam.id).filter((f) => f.kind === 'section-test').length}
                      </strong>{' '}
                      section tests with official timing
                    </>
                  )}
                </p>
                <div className="row">
                  <a
                    className="btn btn-primary"
                    href={href(`/exam/${exam.id}`)}
                    aria-label={`Practice ${exam.name}`}
                  >
                    Practice
                  </a>
                  <a
                    className="btn"
                    href={href(`/exam/${exam.id}?mode=mock`)}
                    aria-label={`${exam.name} mock test`}
                  >
                    Mock test
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="how-heading" className="how">
        <h2 id="how-heading">How it works</h2>
        <ol className="steps">
          <li>
            <strong>Practice</strong>: filter by section, skill, difficulty or question type. Check
            each answer as you go, or wait until the end.
          </li>
          <li>
            <strong>Mock test</strong>: sections run in order with timing based on the official
            format, scaled down to the number of sample questions.
          </li>
          <li>
            <strong>Review</strong>: see explanations, sources and weak areas, then retry the
            questions you missed.
          </li>
        </ol>
      </section>
    </>
  );
}
