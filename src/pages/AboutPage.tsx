import { EXAMS, questionsForBlueprint } from '../content/catalog';
import { Disclaimer, LicenseBadge } from '../components/common';
import type { LicenseStatus } from '../domain/types';
import { LICENSE_LABELS } from '../utils/labels';

export function AboutPage() {
  return (
    <>
      <h1>About &amp; licensing</h1>
      <Disclaimer />

      <section aria-labelledby="policy-heading" id="content-policy">
        <h2 id="policy-heading">Content policy</h2>
        <p>
          Every question shows its source and license status. The seeded dataset is entirely{' '}
          <strong>original practice content</strong> written in the style of each exam. It contains
          no official, past-year or leaked questions, answer keys, passages, audio or images.
          Listening items use original scripts read aloud by your browser’s text-to-speech voice.
        </p>
        <p>
          Official or past-year content is only published if it is explicitly licensed and has full
          source, license and date metadata. The content validator blocks it otherwise. For official
          material, use the exam owners’ own preparation resources.
        </p>
        <dl className="license-legend">
          {(Object.keys(LICENSE_LABELS) as LicenseStatus[]).map((s) => (
            <div key={s}>
              <dt>
                <LicenseBadge status={s} />
              </dt>
              <dd>{LICENSE_LABELS[s].description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="formats-heading">
        <h2 id="formats-heading">Exam formats and sources</h2>
        <p>
          Section structure and timing come from each exam owner’s public format pages and are
          versioned by date. Scoring here is raw practice accuracy. Official scores use scaling,
          equating or trained raters that this app does not replicate.
        </p>
        {EXAMS.map((exam) => (
          <div key={exam.id} className="card">
            <h3>
              {exam.fullName}{' '}
              <a className="small" href={exam.officialUrl} target="_blank" rel="noreferrer">
                Official site
              </a>
            </h3>
            <ul>
              {exam.blueprints.map((b) => (
                <li key={b.id}>
                  <strong>{b.name}</strong> (v{b.version}, {b.status}) ·{' '}
                  {b.verification.status === 'verified'
                    ? `verified ${b.verification.verifiedOn}`
                    : 'needs verification'}{' '}
                  · {questionsForBlueprint(b.id).length} items
                  <ul className="small">
                    {b.verification.sources.map((s) => (
                      <li key={s.url}>
                        <a href={s.url} target="_blank" rel="noreferrer">
                          {s.title}
                        </a>{' '}
                        ({s.publisher}, accessed {s.accessedOn})
                      </li>
                    ))}
                    {b.verification.unverifiedFields.map((f) => (
                      <li key={f}>Not yet verified: {f}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section aria-labelledby="privacy-heading">
        <h2 id="privacy-heading">Privacy</h2>
        <p>
          There are no accounts, analytics or trackers. Answers, results and bookmarks are stored
          only in your browser’s local storage. You can delete them at any time from the Progress
          page.
        </p>
      </section>

      <section aria-labelledby="takedown-heading">
        <h2 id="takedown-heading">Corrections and takedown</h2>
        <p>
          If you believe any content infringes your rights or misstates an exam format, please open
          an issue in the project repository. Reported content is removed or replaced promptly.
        </p>
      </section>
    </>
  );
}
