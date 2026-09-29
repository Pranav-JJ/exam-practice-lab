import type { Exam, TestForm } from '../domain/types';
import { formatDuration } from '../domain/timer/timer';
import { startPractice } from '../services/practice';
import { LicenseBadge } from './common';

export function formMinutes(form: TestForm) {
  return form.segments.reduce((s, g) => s + g.minutes, 0);
}

export function formItems(form: TestForm) {
  return form.segments.reduce((s, g) => s + g.questionIds.length, 0);
}

export function startForm(form: TestForm, timed: boolean) {
  startPractice({
    examId: form.examId,
    blueprintId: form.blueprintId,
    mode: timed ? 'mock' : 'practice',
    feedback: 'end',
    timer: timed ? { kind: 'blueprint' } : { kind: 'off' },
    sectionIds: [],
    filters: {},
    count: null,
    formId: form.id,
    seed: 1,
    label: form.title,
  });
}

export function TestLineup({ forms }: { forms: TestForm[] }) {
  if (forms.length === 0) return null;
  const sorted = [...forms].sort((a, b) =>
    a.kind === b.kind ? 0 : a.kind === 'full-length' ? -1 : 1,
  );
  return (
    <section aria-labelledby="lineup-heading" className="lineup">
      <h2 id="lineup-heading">Mock tests with official timing</h2>
      <p className="muted small">
        Fixed original tests that match the official structure and time limits. Timed runs keep the
        clock going if you leave, and each part locks when its time is up.
      </p>
      <ul className="card-grid">
        {sorted.map((f) => (
          <li key={f.id} className="card form-card">
            <p className="row">
              <span className={`badge ${f.kind === 'full-length' ? 'badge-ok' : 'badge-muted'}`}>
                {f.kind === 'full-length' ? 'Full-length mock' : 'Section test'}
              </span>
              <LicenseBadge status={f.licenseStatus} />
            </p>
            <h3>{f.title}</h3>
            <p className="small">
              <strong>{formItems(f)} questions</strong> ·{' '}
              <strong>{formatDuration(formMinutes(f) * 60_000)}</strong> total
            </p>
            <ol className="small segment-list">
              {f.segments.map((g) => (
                <li key={g.id}>
                  {g.title}: {g.questionIds.length} q · {g.minutes} min
                </li>
              ))}
            </ol>
            <p className="small muted">{f.timingNote}</p>
            {f.unverified && f.unverified.length > 0 && (
              <details className="small">
                <summary>Structure details not verified ({f.unverified.length})</summary>
                <ul>
                  {f.unverified.map((u) => (
                    <li key={u}>{u}</li>
                  ))}
                </ul>
              </details>
            )}
            <div className="row">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => startForm(f, true)}
                aria-label={`Start ${f.title} (timed)`}
              >
                Start timed
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => startForm(f, false)}
                aria-label={`Practice ${f.title} untimed`}
              >
                Untimed
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function OfficialPractice({ exam }: { exam: Exam }) {
  if (!exam.officialPractice?.length) return null;
  return (
    <section className="card" aria-labelledby="official-heading">
      <h2 id="official-heading" className="h3">
        Official free practice tests
      </h2>
      <p className="small">
        Real past or sample questions from the exam owner, with their own timing and scoring. These
        links open the official sites; their content is not copied into this app.
      </p>
      <ul className="small">
        {exam.officialPractice.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noreferrer">
              {s.title}
            </a>{' '}
            <span className="muted">
              ({s.publisher}) · {s.notes}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
