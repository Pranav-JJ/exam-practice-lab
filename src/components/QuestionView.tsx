import { useId } from 'react';
import { getPassage } from '../content/catalog';
import { countWords } from '../domain/assessment/normalize';
import type { ResponseValue } from '../domain/scoring/score';
import type { Question } from '../domain/types';
import { AudioPlayer } from './AudioPlayer';

interface Props {
  question: Question;
  response: ResponseValue | undefined;
  onChange?: (value: ResponseValue) => void;
  disabled?: boolean;
  /** Review mode: mark the answer key on choice questions. */
  reveal?: boolean;
  allowTranscript?: boolean;
}

const letter = (i: number) => String.fromCharCode(65 + i);

export function QuestionView({
  question: q,
  response,
  onChange,
  disabled,
  reveal,
  allowTranscript = true,
}: Props) {
  const passage = q.passageId ? getPassage(q.passageId) : undefined;
  const passageText = passage?.text ?? q.passage;
  const locked = disabled || !onChange;
  const change = (v: ResponseValue) => !locked && onChange?.(v);

  return (
    <div className={`question ${passageText ? 'has-passage' : ''}`}>
      {passageText && (
        <section className="passage" aria-label={passage?.title ?? 'Passage'}>
          {passage?.title && <h3 className="passage-title">{passage.title}</h3>}
          {passageText.split(/\n{2,}/).map((para, i) => (
            <p key={i} className="pre-line">
              {para}
            </p>
          ))}
        </section>
      )}
      <div className="question-body">
        {(q.audioScript || q.audioUrl) && (
          <AudioPlayer
            audioUrl={q.audioUrl}
            script={q.audioScript}
            allowTranscript={allowTranscript}
            revealTranscript={reveal}
          />
        )}
        {q.imageUrl && <img className="question-image" src={q.imageUrl} alt={q.imageAlt ?? ''} />}
        <AnswerInput q={q} response={response} change={change} locked={locked} reveal={!!reveal} />
      </div>
    </div>
  );
}

function Prompt({ q, id }: { q: Question; id?: string }) {
  return (
    <p className="prompt pre-line" id={id}>
      {q.prompt}
    </p>
  );
}

interface InputProps {
  q: Question;
  response: ResponseValue | undefined;
  change: (v: ResponseValue) => void;
  locked: boolean;
  reveal: boolean;
}

function AnswerInput({ q, response, change, locked, reveal }: InputProps) {
  const id = useId();
  const promptId = `${id}-prompt`;

  switch (q.questionType) {
    case 'single-choice':
    case 'true-false':
    case 'multiple-choice': {
      const multi = q.questionType === 'multiple-choice';
      const selected = new Set(Array.isArray(response) ? response : response ? [response] : []);
      const key = new Set(Array.isArray(q.correctAnswer) ? q.correctAnswer : [q.correctAnswer]);
      const hint = multi
        ? q.selectCount
          ? `Select exactly ${q.selectCount} answers.`
          : 'Select all answers that apply.'
        : 'Select one answer.';
      return (
        <fieldset className="choices" disabled={locked && !reveal}>
          <legend className="prompt pre-line">{q.prompt}</legend>
          <p className="hint">{hint}</p>
          {(q.options ?? []).map((o, i) => {
            const isKey = reveal && key.has(o.id);
            const chosen = selected.has(o.id);
            return (
              <label
                key={o.id}
                className={`choice ${chosen ? 'is-selected' : ''} ${isKey ? 'is-key' : ''} ${reveal && chosen && !isKey ? 'is-wrong' : ''}`}
              >
                <input
                  type={multi ? 'checkbox' : 'radio'}
                  name={`${id}-choice`}
                  value={o.id}
                  checked={chosen}
                  readOnly={locked}
                  onChange={() => {
                    if (locked) return;
                    if (!multi) return change(o.id);
                    const next = new Set(selected);
                    if (next.has(o.id)) next.delete(o.id);
                    else next.add(o.id);
                    change((q.options ?? []).map((x) => x.id).filter((x) => next.has(x)));
                  }}
                />
                <span className="choice-letter" aria-hidden="true">
                  {letter(i)}
                </span>
                <span className="choice-text">{o.text}</span>
                {reveal && (isKey || chosen) && (
                  <span className="choice-mark">
                    {isKey ? '✓ Correct answer' : '✗ Your answer'}
                    {isKey && chosen ? ' (your answer)' : ''}
                  </span>
                )}
              </label>
            );
          })}
        </fieldset>
      );
    }

    case 'fill-blank':
    case 'numeric':
      return (
        <div className="field">
          <Prompt q={q} id={promptId} />
          <label htmlFor={`${id}-text`}>
            {q.questionType === 'numeric' ? 'Your answer (number or fraction)' : 'Your answer'}
          </label>
          <input
            id={`${id}-text`}
            type="text"
            inputMode={q.questionType === 'numeric' ? 'decimal' : 'text'}
            autoComplete="off"
            spellCheck={false}
            aria-describedby={promptId}
            value={typeof response === 'string' ? response : ''}
            readOnly={locked}
            onChange={(e) => change(e.target.value)}
          />
        </div>
      );

    case 'ordering': {
      const options = q.options ?? [];
      const order =
        Array.isArray(response) && response.length === options.length
          ? response
          : options.map((o) => o.id);
      const text = (oid: string) => options.find((o) => o.id === oid)?.text ?? oid;
      const move = (from: number, to: number) => {
        const next = [...order];
        const [item] = next.splice(from, 1);
        next.splice(to, 0, item!);
        change(next);
      };
      return (
        <div className="field">
          <Prompt q={q} id={promptId} />
          <p className="hint">Use the arrow buttons to reorder. Your answer is the order shown.</p>
          <ol className="ordering" aria-describedby={promptId}>
            {order.map((oid, i) => (
              <li key={oid}>
                <span className="ordering-text">{text(oid)}</span>
                {!locked && (
                  <span className="ordering-actions">
                    <button
                      type="button"
                      className="btn btn-small"
                      disabled={i === 0}
                      onClick={() => move(i, i - 1)}
                      aria-label={`Move “${text(oid)}” up`}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="btn btn-small"
                      disabled={i === order.length - 1}
                      onClick={() => move(i, i + 1)}
                      aria-label={`Move “${text(oid)}” down`}
                    >
                      ↓
                    </button>
                  </span>
                )}
              </li>
            ))}
          </ol>
          {!locked && !Array.isArray(response) && (
            <button type="button" className="btn btn-ghost" onClick={() => change(order)}>
              Use this order as my answer
            </button>
          )}
          {!locked && Array.isArray(response) && (
            <p className="small muted">Order saved as your answer.</p>
          )}
        </div>
      );
    }

    case 'matching': {
      const items = q.matchItems ?? [];
      const current = Array.isArray(response) ? response : items.map(() => '');
      return (
        <fieldset className="field matching" disabled={locked && !reveal}>
          <legend className="prompt pre-line">{q.prompt}</legend>
          {items.map((m, i) => (
            <div className="match-row" key={m.id}>
              <label htmlFor={`${id}-m-${i}`}>{m.text}</label>
              <select
                id={`${id}-m-${i}`}
                value={current[i] ?? ''}
                disabled={locked}
                onChange={(e) =>
                  change(items.map((_, j) => (j === i ? e.target.value : (current[j] ?? ''))))
                }
              >
                <option value="">Choose…</option>
                {(q.options ?? []).map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.text}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </fieldset>
      );
    }

    case 'writing':
    case 'speaking': {
      const value = typeof response === 'string' ? response : '';
      const words = countWords(value);
      const speaking = q.questionType === 'speaking';
      return (
        <div className="field">
          <Prompt q={q} id={promptId} />
          {speaking && (
            <p className="hint">
              Speak your answer aloud.
              {q.prepSeconds ? ` Preparation: ${q.prepSeconds} seconds.` : ''}
              {q.responseSeconds ? ` Response: about ${q.responseSeconds} seconds.` : ''} This task
              is not recorded or uploaded; you will rate it yourself after submitting.
            </p>
          )}
          <label htmlFor={`${id}-long`}>
            {speaking ? 'Notes or transcript of what you said (optional)' : 'Your response'}
          </label>
          <textarea
            id={`${id}-long`}
            rows={speaking ? 4 : 12}
            aria-describedby={`${promptId} ${id}-count`}
            value={value}
            readOnly={locked}
            onChange={(e) => change(e.target.value)}
          />
          <p id={`${id}-count`} className="small muted">
            {words} {words === 1 ? 'word' : 'words'}
            {q.minWords
              ? ` · minimum ${q.minWords}${words < q.minWords ? ` (${q.minWords - words} to go)` : ' reached'}`
              : ''}
          </p>
        </div>
      );
    }
  }
}
