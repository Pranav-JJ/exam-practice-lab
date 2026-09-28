import {
  isPublishable,
  validateBlueprint,
  validateQuestion,
  type QuestionContext,
} from '../domain/assessment/validate';
import type { Blueprint, Exam, Passage, Question } from '../domain/types';
import { GRE_GENERAL_2023 } from './exams/gre/blueprints';
import { GRE_PASSAGES, GRE_QUESTIONS } from './exams/gre/questions';
import { IELTS_ACADEMIC } from './exams/ielts/blueprints';
import { IELTS_PASSAGES, IELTS_QUESTIONS } from './exams/ielts/questions';
import { TOEFL_IBT_2023, TOEFL_IBT_2026 } from './exams/toefl/blueprints';
import { TOEFL_PASSAGES, TOEFL_QUESTIONS } from './exams/toefl/questions';
import { TOEIC_LR } from './exams/toeic/blueprints';
import { TOEIC_PASSAGES, TOEIC_QUESTIONS } from './exams/toeic/questions';

// To add an exam: create src/content/exams/<id>/{blueprints,questions}.ts and
// register it here. No component changes are required.
export const EXAMS: Exam[] = [
  {
    id: 'toefl',
    name: 'TOEFL',
    fullName: 'TOEFL iBT',
    owner: 'ETS',
    officialUrl: 'https://www.ets.org/toefl.html',
    description:
      'Academic English for university admission: reading, listening, writing and speaking.',
    blueprints: [TOEFL_IBT_2026, TOEFL_IBT_2023],
  },
  {
    id: 'toeic',
    name: 'TOEIC',
    fullName: 'TOEIC Listening and Reading',
    owner: 'ETS',
    officialUrl: 'https://www.ets.org/toeic.html',
    description:
      'Workplace English: short conversations, talks, emails, notices and business texts.',
    blueprints: [TOEIC_LR],
  },
  {
    id: 'ielts',
    name: 'IELTS',
    fullName: 'IELTS Academic',
    owner: 'IELTS partners (British Council, IDP, Cambridge University Press & Assessment)',
    officialUrl: 'https://ielts.org',
    description:
      'English for study and professional registration, with a face-to-face speaking test.',
    blueprints: [IELTS_ACADEMIC],
  },
  {
    id: 'gre',
    name: 'GRE',
    fullName: 'GRE General Test',
    owner: 'ETS',
    officialUrl: 'https://www.ets.org/gre.html',
    description:
      'Graduate admissions: verbal reasoning, quantitative reasoning and analytical writing.',
    blueprints: [GRE_GENERAL_2023],
  },
];

export const ALL_QUESTIONS: Question[] = [
  ...TOEFL_QUESTIONS,
  ...TOEIC_QUESTIONS,
  ...IELTS_QUESTIONS,
  ...GRE_QUESTIONS,
];

export const ALL_PASSAGES: Passage[] = [
  ...TOEFL_PASSAGES,
  ...TOEIC_PASSAGES,
  ...IELTS_PASSAGES,
  ...GRE_PASSAGES,
];

export const ALL_BLUEPRINTS: Blueprint[] = EXAMS.flatMap((e) => e.blueprints);

export const CATALOG_CONTEXT: QuestionContext = {
  passageIds: new Set(ALL_PASSAGES.map((p) => p.id)),
  sectionIdsByBlueprint: new Map(
    ALL_BLUEPRINTS.map((b) => [b.id, new Set(b.sections.map((s) => s.id))]),
  ),
};

export interface CatalogReport {
  id: string;
  kind: 'question' | 'blueprint';
  errors: string[];
  warnings: string[];
}

/** Full validation report, used by tests/CI so broken content never ships. */
export function validateCatalog(): CatalogReport[] {
  const seen = new Set<string>();
  const reports: CatalogReport[] = ALL_BLUEPRINTS.map((b) => ({
    id: b.id,
    kind: 'blueprint',
    ...validateBlueprint(b),
  }));
  for (const q of ALL_QUESTIONS) {
    const r = validateQuestion(q, CATALOG_CONTEXT);
    if (seen.has(q.id)) r.errors.push('duplicate question id');
    seen.add(q.id);
    const bp = ALL_BLUEPRINTS.find((b) => b.id === q.blueprintId);
    if (bp?.verification.status === 'needs-verification') {
      r.errors.push('questions cannot be published against an unverified blueprint');
    }
    reports.push({ id: q.id, kind: 'question', ...r });
  }
  return reports;
}

// At runtime only valid, non-draft questions are served; invalid ones are logged.
const invalid = new Set(
  validateCatalog()
    .filter((r) => r.kind === 'question' && r.errors.length)
    .map((r) => r.id),
);
if (invalid.size && import.meta.env.DEV) console.warn('Excluded invalid questions:', [...invalid]);

const PUBLISHED = ALL_QUESTIONS.filter(
  (q) => !invalid.has(q.id) && isPublishable(q, CATALOG_CONTEXT),
);
const byId = new Map(PUBLISHED.map((q) => [q.id, q]));
const passagesById = new Map(ALL_PASSAGES.map((p) => [p.id, p]));

export const getExam = (id: string) => EXAMS.find((e) => e.id === id);
export const getBlueprint = (id: string) => ALL_BLUEPRINTS.find((b) => b.id === id);
export const getQuestion = (id: string) => byId.get(id);
export const getPassage = (id: string) => passagesById.get(id);
export const questionsForBlueprint = (blueprintId: string) =>
  PUBLISHED.filter((q) => q.blueprintId === blueprintId);
export const defaultBlueprint = (exam: Exam) =>
  exam.blueprints.find((b) => b.status === 'current') ?? exam.blueprints[0]!;
