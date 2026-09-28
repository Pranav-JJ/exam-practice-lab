import type { Rubric, RubricCriterion } from '../../domain/types';
import { ORIGINAL_CONTENT } from './sources';

// Self-review rubrics. Criterion names may mirror an exam's published assessment
// areas (a fact), but the level descriptors are original wording written for this
// app. Official band descriptors are NOT reproduced and results are never official scores.

const SELF_REVIEW_NOTE =
  'Practice self-review only. This is not an official or machine-certified score and does not predict an exam result.';

function criterion(id: string, name: string, description: string, focus: string): RubricCriterion {
  return {
    id,
    name,
    description,
    levels: [
      {
        score: 1,
        label: 'Not yet',
        descriptor: `${focus} is mostly missing or gets in the way of meaning.`,
      },
      {
        score: 2,
        label: 'Developing',
        descriptor: `${focus} is uneven; a reader or listener has to work to follow it.`,
      },
      {
        score: 3,
        label: 'Solid',
        descriptor: `${focus} is generally effective with a few noticeable lapses.`,
      },
      {
        score: 4,
        label: 'Strong',
        descriptor: `${focus} is consistently effective and appropriate for the task.`,
      },
    ],
  };
}

export const RUBRICS = {
  email: {
    id: 'rubric-email',
    title: 'Email writing self-review',
    note: SELF_REVIEW_NOTE,
    source: ORIGINAL_CONTENT,
    criteria: [
      criterion(
        'task',
        'Task completion',
        'Covers every point the prompt asks for.',
        'Coverage of the required points',
      ),
      criterion(
        'organization',
        'Organization',
        'Clear opening, logical order and an appropriate close.',
        'Organization',
      ),
      criterion(
        'language',
        'Language control',
        'Accurate grammar and precise word choice.',
        'Grammar and vocabulary',
      ),
      criterion(
        'tone',
        'Tone and register',
        'Polite, suitable formality for the recipient.',
        'Tone',
      ),
    ],
  },
  academicDiscussion: {
    id: 'rubric-academic-discussion',
    title: 'Academic discussion self-review',
    note: SELF_REVIEW_NOTE,
    source: ORIGINAL_CONTENT,
    criteria: [
      criterion(
        'contribution',
        'Relevant contribution',
        'States a clear opinion that adds to the discussion.',
        'Your position and its relevance',
      ),
      criterion(
        'support',
        'Support',
        'Explains reasons with examples or details.',
        'Supporting reasons and examples',
      ),
      criterion(
        'language',
        'Language control',
        'Varied, accurate sentences and vocabulary.',
        'Grammar and vocabulary',
      ),
    ],
  },
  speaking: {
    id: 'rubric-speaking',
    title: 'Speaking self-review',
    note: `${SELF_REVIEW_NOTE} Tip: record yourself with your device's voice recorder, then listen back before rating.`,
    source: ORIGINAL_CONTENT,
    criteria: [
      criterion(
        'fluency',
        'Fluency',
        'Speaks at a steady pace with few long pauses.',
        'Flow of speech',
      ),
      criterion(
        'pronunciation',
        'Pronunciation',
        'Sounds, stress and intonation are easy to understand.',
        'Pronunciation',
      ),
      criterion(
        'language',
        'Language use',
        'Grammar and vocabulary are accurate and varied.',
        'Grammar and vocabulary',
      ),
      criterion(
        'content',
        'Content',
        'Answers the question fully and stays on topic.',
        'Relevance and development',
      ),
    ],
  },
  repeat: {
    id: 'rubric-repeat',
    title: 'Listen-and-repeat self-review',
    note: SELF_REVIEW_NOTE,
    source: ORIGINAL_CONTENT,
    criteria: [
      criterion(
        'accuracy',
        'Accuracy',
        'Repeats every word in the right order.',
        'Word-for-word accuracy',
      ),
      criterion(
        'pronunciation',
        'Pronunciation',
        'Matches the stress and rhythm of the model.',
        'Pronunciation and rhythm',
      ),
    ],
  },
  // Criterion names follow the assessment areas listed on the official IELTS
  // Writing format page (see SOURCES.ieltsWriting). Descriptors are original.
  ieltsTask1: {
    id: 'rubric-ielts-task1',
    title: 'IELTS Writing Task 1 self-review',
    note: SELF_REVIEW_NOTE,
    source: ORIGINAL_CONTENT,
    criteria: [
      criterion(
        'ta',
        'Task achievement',
        'Summarizes key features and makes relevant comparisons.',
        'Overview and key features',
      ),
      criterion(
        'cc',
        'Coherence and cohesion',
        'Logical paragraphing and linking.',
        'Organization and linking',
      ),
      criterion('lr', 'Lexical resource', 'Range and precision of vocabulary.', 'Vocabulary'),
      criterion(
        'gra',
        'Grammatical range and accuracy',
        'Variety and accuracy of structures.',
        'Grammar',
      ),
    ],
  },
  ieltsTask2: {
    id: 'rubric-ielts-task2',
    title: 'IELTS Writing Task 2 self-review',
    note: SELF_REVIEW_NOTE,
    source: ORIGINAL_CONTENT,
    criteria: [
      criterion(
        'tr',
        'Task response',
        'Addresses all parts of the question with a clear position.',
        'Response to the question',
      ),
      criterion(
        'cc',
        'Coherence and cohesion',
        'Logical paragraphing and linking.',
        'Organization and linking',
      ),
      criterion('lr', 'Lexical resource', 'Range and precision of vocabulary.', 'Vocabulary'),
      criterion(
        'gra',
        'Grammatical range and accuracy',
        'Variety and accuracy of structures.',
        'Grammar',
      ),
    ],
  },
  greIssue: {
    id: 'rubric-gre-issue',
    title: 'Analytical Writing (Issue) self-review',
    note: SELF_REVIEW_NOTE,
    source: ORIGINAL_CONTENT,
    criteria: [
      criterion(
        'position',
        'Position',
        'Takes a clear, nuanced position on the issue.',
        'Your position',
      ),
      criterion(
        'reasoning',
        'Reasoning and support',
        'Develops the position with compelling reasons and examples.',
        'Reasoning',
      ),
      criterion(
        'organization',
        'Organization',
        'Ideas are logically ordered and connected.',
        'Organization',
      ),
      criterion(
        'language',
        'Language',
        'Precise vocabulary and varied, controlled sentences.',
        'Language control',
      ),
    ],
  },
} satisfies Record<string, Rubric>;
