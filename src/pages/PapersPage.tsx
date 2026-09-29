import { useMemo, useState, type ChangeEvent } from 'react';
import { allBuiltInForms, EXAMS, getExam } from '../content/catalog';
import { OFFICIAL_PAPERS } from '../content/shared/officialPapers';
import { PAPER_TEMPLATE } from '../content/shared/paperTemplate';
import { LicenseBadge, Notice } from '../components/common';
import { formItems, formMinutes, startForm } from '../components/TestLineup';
import type { ParseResult } from '../domain/papers/package';
import { formatDuration } from '../domain/timer/timer';
import type { LicenseStatus, TestForm } from '../domain/types';
import { importPaperText, removePaper, usePapers } from '../services/imports';

type Origin = 'in-app' | 'official' | 'imported';

interface Entry {
  key: string;
  origin: Origin;
  examId: string;
  title: string;
  detail: string;
  year?: number;
  kind: 'full-length' | 'section' | 'sample';
  license?: LicenseStatus;
  form?: TestForm;
  url?: string;
  publisher: string;
  search: string;
}

const ORIGIN_LABEL: Record<Origin, string> = {
  'in-app': 'Solve in app',
  official: 'Official site',
  imported: 'Imported by you',
};

const templateHref = `data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(PAPER_TEMPLATE, null, 2))}`;

export function PapersPage() {
  const imported = usePapers();
  const [query, setQuery] = useState('');
  const [exam, setExam] = useState('');
  const [origin, setOrigin] = useState<Origin | ''>('');
  const [year, setYear] = useState('');
  const [kind, setKind] = useState('');

  const entries = useMemo<Entry[]>(() => {
    const fromForm = (f: TestForm, o: Origin, extra: Partial<Entry> = {}): Entry => ({
      key: `${o}:${f.id}`,
      origin: o,
      examId: f.examId,
      title: f.title,
      detail: `${formItems(f)} questions · ${formatDuration(formMinutes(f) * 60_000)} · ${f.segments.map((s) => s.title).join(', ')}`,
      kind: f.kind === 'full-length' ? 'full-length' : 'section',
      license: f.licenseStatus,
      form: f,
      publisher: f.source.publisher,
      search: '',
      ...extra,
    });
    const list: Entry[] = [
      ...allBuiltInForms().map((f) => fromForm(f, 'in-app')),
      ...imported.map((p) =>
        fromForm(p.form, 'imported', {
          year: p.meta.year,
          detail: `${p.meta.source.title} · ${fromForm(p.form, 'imported').detail}`,
        }),
      ),
      ...OFFICIAL_PAPERS.map<Entry>((p) => ({
        key: `official:${p.id}`,
        origin: 'official',
        examId: p.examId,
        title: p.title,
        detail: p.notes,
        year: p.year,
        kind: p.kind === 'full-length' ? 'full-length' : p.kind === 'sample' ? 'sample' : 'section',
        url: p.url,
        publisher: p.publisher,
        search: '',
      })),
    ];
    return list.map((e) => ({
      ...e,
      search: [
        e.title,
        e.detail,
        e.publisher,
        e.year,
        getExam(e.examId)?.name,
        getExam(e.examId)?.fullName,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase(),
    }));
  }, [imported]);

  const years = [...new Set(entries.map((e) => e.year).filter((y): y is number => !!y))].sort(
    (a, b) => b - a,
  );
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = entries.filter(
    (e) =>
      terms.every((t) => e.search.includes(t)) &&
      (!exam || e.examId === exam) &&
      (!origin || e.origin === origin) &&
      (!year || e.year === Number(year)) &&
      (!kind || e.kind === kind),
  );

  return (
    <>
      <h1>Paper library</h1>
      <p className="lead">
        Search every paper you can take: mock tests built into this app, papers you import, and
        official free papers published by the exam owners.
      </p>
      <Notice title="About past-year papers">
        <p className="small">
          Real TOEFL, TOEIC, IELTS and GRE papers are copyrighted by their owners, so they can’t be
          copied into this app. Official papers are listed here and open on the owner’s site. If you
          are licensed to use a paper (for example through your school), you can import it below and
          solve it here with full grading.
        </p>
      </Notice>

      <form className="card search-panel" role="search" onSubmit={(e) => e.preventDefault()}>
        <div className="field">
          <label htmlFor="paper-q">Search papers</label>
          <input
            id="paper-q"
            type="search"
            placeholder="e.g. GRE quant, IELTS 2026, full-length"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="paper-exam">Exam</label>
            <select id="paper-exam" value={exam} onChange={(e) => setExam(e.target.value)}>
              <option value="">All exams</option>
              {EXAMS.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.name}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="paper-origin">Where to solve</label>
            <select
              id="paper-origin"
              value={origin}
              onChange={(e) => setOrigin(e.target.value as Origin | '')}
            >
              <option value="">Anywhere</option>
              <option value="in-app">In this app</option>
              <option value="imported">Imported by me</option>
              <option value="official">Official sites</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="paper-year">Year</label>
            <select id="paper-year" value={year} onChange={(e) => setYear(e.target.value)}>
              <option value="">Any year</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="paper-kind">Type</label>
            <select id="paper-kind" value={kind} onChange={(e) => setKind(e.target.value)}>
              <option value="">Any type</option>
              <option value="full-length">Full-length</option>
              <option value="section">Section test / practice</option>
              <option value="sample">Sample questions</option>
            </select>
          </div>
        </div>
      </form>

      <p className="summary-line" aria-live="polite">
        {results.length} paper{results.length === 1 ? '' : 's'} found
      </p>
      <ul className="paper-list">
        {results.map((e) => (
          <li key={e.key} className="card paper-card">
            <div className="row">
              <span className={`badge ${e.origin === 'official' ? 'badge-muted' : 'badge-ok'}`}>
                {ORIGIN_LABEL[e.origin]}
              </span>
              <span className="badge">{getExam(e.examId)?.name}</span>
              {e.year && <span className="badge">{e.year}</span>}
              {e.license && <LicenseBadge status={e.license} />}
            </div>
            <h2 className="h3">{e.title}</h2>
            <p className="small muted">
              {e.publisher} · {e.detail}
            </p>
            <div className="row">
              {e.form ? (
                <>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => startForm(e.form!, true)}
                    aria-label={`Solve ${e.title} (timed)`}
                  >
                    Solve timed
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => startForm(e.form!, false)}
                    aria-label={`Solve ${e.title} untimed`}
                  >
                    Untimed
                  </button>
                  {e.origin === 'imported' && (
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() =>
                        window.confirm(`Remove “${e.title}” from this browser?`) &&
                        removePaper(e.form!.id)
                      }
                    >
                      Remove
                    </button>
                  )}
                </>
              ) : (
                <a className="btn" href={e.url} target="_blank" rel="noreferrer">
                  Open on {e.publisher} ↗
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>

      <ImportPanel />
    </>
  );
}

function ImportPanel() {
  const [text, setText] = useState('');
  const [agree, setAgree] = useState(false);
  const [result, setResult] = useState<ParseResult | null>(null);

  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setResult({ errors: ['The file is larger than 5 MB.'], warnings: [] });
      return;
    }
    setText(await file.text());
  };

  const submit = () => {
    const r = importPaperText(text);
    setResult(r);
    if (r.paper) setText('');
  };

  return (
    <section className="card import-panel" aria-labelledby="import-heading">
      <h2 id="import-heading">Import a paper</h2>
      <p className="small">
        Load a paper as a JSON file in the{' '}
        <a href={templateHref} download="paper-template.json">
          paper format (download a template)
        </a>
        . It is checked with the same rules as built-in content: past or official papers need a
        license, a source link and a date. Imported papers stay in this browser and are never
        uploaded.
      </p>
      <div className="field">
        <label htmlFor="paper-file">Paper file (.json)</label>
        <input id="paper-file" type="file" accept="application/json,.json" onChange={onFile} />
      </div>
      <div className="field">
        <label htmlFor="paper-json">Or paste the JSON</label>
        <textarea
          id="paper-json"
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          spellCheck={false}
        />
      </div>
      <label className="radio-row">
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
        <span>
          I confirm I have the right to use this paper: I wrote it, it is in the public domain, or I
          am licensed to use it.
        </span>
      </label>
      <button
        type="button"
        className="btn btn-primary"
        disabled={!agree || !text.trim()}
        onClick={submit}
      >
        Import paper
      </button>
      {result?.paper && (
        <Notice tone="success" title={`Imported “${result.paper.meta.title}”`}>
          <p className="small">
            {result.paper.questions.length} questions are ready. Find the paper in the list above.
          </p>
          {result.warnings.map((w) => (
            <p key={w} className="small">
              {w}
            </p>
          ))}
        </Notice>
      )}
      {result && !result.paper && (
        <Notice tone="error" title="The paper could not be imported">
          <ul className="small">
            {result.errors.slice(0, 20).map((e) => (
              <li key={e}>{e}</li>
            ))}
            {result.errors.length > 20 && <li>…and {result.errors.length - 20} more.</li>}
          </ul>
        </Notice>
      )}
    </section>
  );
}
