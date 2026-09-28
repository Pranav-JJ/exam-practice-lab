import type { Option } from '../../../domain/types';

/**
 * Build a Sentence helper: give the chunks in their correct order and the display order
 * (indexes into `correct`). Ids are slugs of the chunk text, so chunks must be distinct.
 */
export function buildSentence(
  correct: string[],
  display: number[],
): { options: Option[]; correctAnswer: string[] } {
  const ids = correct.map((t) =>
    t
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, ''),
  );
  const isPermutation =
    display.length === correct.length &&
    new Set(display).size === display.length &&
    display.every((i) => i >= 0 && i < correct.length);
  if (!isPermutation || display.every((i, n) => i === n)) {
    throw new Error(
      `Build a Sentence display order must scramble every chunk: ${correct.join(' ')}`,
    );
  }
  return {
    options: display.map((i) => ({ id: ids[i] ?? '', text: correct[i] ?? '' })),
    correctAnswer: ids,
  };
}

/** Complete the Words gap prompt, e.g. gapPrompt(1, 'migr'). */
export const gapPrompt = (n: number, stem: string) =>
  `Gap ${n}: complete the word "${stem}___". Type the whole word.`;

export const REPEAT_PROMPT =
  'Listen to the sentence, then repeat it aloud exactly as you heard it. Use the notes box to write what you said.';

export const INTERVIEW_PROMPT =
  'Listen to the interviewer, then answer aloud. Aim to speak for about 45 seconds. Use the notes box to jot down your key points.';

export const RESPONSE_PROMPT = 'Listen to the speaker. Choose the best response.';
