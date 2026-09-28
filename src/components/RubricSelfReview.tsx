import { useId } from 'react';
import type { SelfReview } from '../domain/assessment/attempt';
import type { Rubric } from '../domain/types';

interface Props {
  rubric: Rubric;
  value: SelfReview | undefined;
  onChange: (review: SelfReview) => void;
}

/** Transparent self-assessment. The total is shown as a practice rating, never as an exam score. */
export function RubricSelfReview({ rubric, value, onChange }: Props) {
  const id = useId();
  const review: SelfReview = value ?? { scores: {}, notes: '' };
  const max = rubric.criteria.reduce((s, c) => s + Math.max(...c.levels.map((l) => l.score)), 0);
  const rated = rubric.criteria.filter((c) => review.scores[c.id] !== undefined);
  const total = rated.reduce((s, c) => s + (review.scores[c.id] ?? 0), 0);

  return (
    <section className="rubric" aria-labelledby={`${id}-title`}>
      <h4 id={`${id}-title`}>{rubric.title}</h4>
      <p className="small">
        <strong>Self-review:</strong> {rubric.note}
      </p>
      {rubric.criteria.map((c) => (
        <fieldset key={c.id} className="rubric-criterion">
          <legend>
            {c.name} <span className="muted small">— {c.description}</span>
          </legend>
          <div className="rubric-levels">
            {c.levels.map((l) => (
              <label
                key={l.score}
                className={`rubric-level ${review.scores[c.id] === l.score ? 'is-selected' : ''}`}
              >
                <input
                  type="radio"
                  name={`${id}-${c.id}`}
                  checked={review.scores[c.id] === l.score}
                  onChange={() =>
                    onChange({ ...review, scores: { ...review.scores, [c.id]: l.score } })
                  }
                />
                <span>
                  <strong>
                    {l.score} · {l.label}
                  </strong>
                  <span className="small muted block">{l.descriptor}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <label htmlFor={`${id}-notes`}>Self-review notes</label>
      <textarea
        id={`${id}-notes`}
        rows={3}
        value={review.notes}
        onChange={(e) => onChange({ ...review, notes: e.target.value })}
        placeholder="What went well? What will you change next time?"
      />
      <p className="small" aria-live="polite">
        {rated.length === rubric.criteria.length
          ? `Self-rating: ${total} / ${max} (practice feedback only, not an exam score)`
          : `Rated ${rated.length} of ${rubric.criteria.length} criteria.`}
      </p>
    </section>
  );
}
