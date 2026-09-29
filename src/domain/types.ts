// Core content and assessment types. These are UI-agnostic so a future backend
// can serve the same shapes without changing the engine.

export type QuestionType =
  | 'single-choice'
  | 'multiple-choice'
  | 'true-false'
  | 'fill-blank'
  | 'numeric'
  | 'ordering'
  | 'matching'
  | 'writing'
  | 'speaking';

export const QUESTION_TYPES: readonly QuestionType[] = [
  'single-choice',
  'multiple-choice',
  'true-false',
  'fill-blank',
  'numeric',
  'ordering',
  'matching',
  'writing',
  'speaking',
];

export const RUBRIC_TYPES: readonly QuestionType[] = ['writing', 'speaking'];

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export const DIFFICULTIES: readonly Difficulty[] = ['beginner', 'intermediate', 'advanced'];

export type LicenseStatus =
  'official-licensed' | 'public-domain' | 'original' | 'user-supplied-authorized' | 'draft';

export interface ContentSource {
  title: string;
  publisher: string;
  /** Required for everything except original content authored for this app. */
  url: string;
  accessedOn?: string;
  publicationDate?: string;
  license?: string;
  attributionRequired?: boolean;
  notes?: string;
}

export interface Option {
  id: string;
  text: string;
}

export interface RubricLevel {
  score: number;
  label: string;
  descriptor: string;
}

export interface RubricCriterion {
  id: string;
  name: string;
  description: string;
  levels: RubricLevel[];
}

export interface Rubric {
  id: string;
  title: string;
  /** Shown with every self-review so learners do not mistake it for an official score. */
  note: string;
  criteria: RubricCriterion[];
  source: ContentSource;
}

export interface Passage {
  id: string;
  title: string;
  text: string;
  source: ContentSource;
  licenseStatus: LicenseStatus;
}

export interface Question {
  id: string;
  examId: string;
  blueprintId: string;
  sectionId: string;
  /** Only for genuine, licensed past-year content. Validation enforces provenance. */
  year?: number;
  title?: string;
  /** Official task-type label, e.g. "Read in Daily Life". */
  taskType?: string;
  prompt: string;
  passage?: string;
  passageId?: string;
  audioUrl?: string;
  /** Script read aloud with browser text-to-speech when no audio file is supplied. */
  audioScript?: string;
  imageUrl?: string;
  imageAlt?: string;
  questionType: QuestionType;
  options?: Option[];
  /** Left-hand items for matching questions; correctAnswer[i] is the option id for matchItems[i]. */
  matchItems?: Option[];
  /** For multiple-choice: the exact number of choices required (e.g. GRE sentence equivalence). */
  selectCount?: number;
  correctAnswer?: string | string[];
  acceptedAnswers?: string[];
  explanation?: string;
  rubric?: Rubric;
  minWords?: number;
  prepSeconds?: number;
  responseSeconds?: number;
  /** Overrides the blueprint's pro-rated time for this item. */
  suggestedSeconds?: number;
  points?: number;
  difficulty?: Difficulty;
  skills?: string[];
  tags?: string[];
  source: ContentSource;
  licenseStatus: LicenseStatus;
  isOfficial?: boolean;
  version: string;
  /** Held back from random practice so a mock test stays unseen; still reachable by id. */
  reservedForForm?: string;
}

export type Gradability = 'objective' | 'rubric' | 'mixed';

export interface SectionBlueprint {
  id: string;
  name: string;
  description: string;
  /** Official section time in minutes, or null if unverified / variable. */
  officialMinutes: number | null;
  officialItemCount: number | null;
  structureNote?: string;
  taskTypes: string[];
  questionTypes: QuestionType[];
  gradability: Gradability;
  scoreScale?: string;
}

export interface ScoringPolicy {
  multipleChoice: 'all-or-nothing' | 'partial';
  ordering: 'all-or-nothing' | 'per-position';
  matching: 'all-or-nothing' | 'per-item';
  text: { caseSensitive: boolean; ignorePunctuation: boolean };
  numericTolerance: number;
}

export interface BlueprintVerification {
  status: 'verified' | 'needs-verification';
  verifiedOn?: string;
  sources: ContentSource[];
  /** Facts in this blueprint that were not confirmed against a primary source. */
  unverifiedFields: string[];
  notes?: string;
}

export interface Blueprint {
  id: string;
  examId: string;
  name: string;
  version: string;
  status: 'current' | 'legacy' | 'upcoming';
  effectiveFrom?: string;
  effectiveTo?: string;
  totalTimeNote: string;
  scoreReporting: string;
  sections: SectionBlueprint[];
  scoring: ScoringPolicy;
  verification: BlueprintVerification;
  /** Fallback seconds per item when a section has no verified timing. */
  defaultSecondsPerItem: number;
  /** Published raw-to-scale benchmarks, where the exam owner publishes them. */
  scoreEstimates?: ScoreEstimate[];
}

/**
 * A benchmark table published by the exam owner, e.g. "30 of 40 correct is about band 7".
 * Estimates are only shown for a complete, full-length section and are always labelled unofficial.
 */
export interface ScoreEstimate {
  sectionId: string;
  scaleName: string;
  /** Number of items the published table assumes (e.g. 40). */
  itemCount: number;
  /** Minimum raw score for each benchmark score, any order. */
  anchors: { minRaw: number; score: number }[];
  /** Step between reported scores, e.g. 0.5 for IELTS bands. */
  step: number;
  source: ContentSource;
  caveat: string;
}

export interface FormSegment {
  id: string;
  title: string;
  sectionId: string;
  /** Exact time limit for this timed part, in minutes. */
  minutes: number;
  questionIds: string[];
  note?: string;
}

/** A fixed, curated test: a full-length mock or a timed section test. */
export interface TestForm {
  id: string;
  examId: string;
  blueprintId: string;
  title: string;
  description: string;
  kind: 'full-length' | 'section-test';
  segments: FormSegment[];
  timingNote: string;
  source: ContentSource;
  licenseStatus: LicenseStatus;
  /** Structural details of this form not confirmed against a primary source. */
  unverified?: string[];
}

export interface Exam {
  id: string;
  name: string;
  fullName: string;
  owner: string;
  officialUrl: string;
  description: string;
  blueprints: Blueprint[];
  /** Links to the exam owner's own free practice material. Never copied into the app. */
  officialPractice?: ContentSource[];
}

/** A paper published by an exam owner on its own site. Listed and linked, never copied. */
export interface PaperListing {
  id: string;
  examId: string;
  title: string;
  publisher: string;
  url: string;
  year?: number;
  kind: 'full-length' | 'sample' | 'section-practice';
  free: boolean;
  notes: string;
  accessedOn: string;
}
