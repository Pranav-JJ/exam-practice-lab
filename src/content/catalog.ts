import {
  isPublishable,
  validateBlueprint,
  validateForm,
  validateQuestion,
  type QuestionContext,
} from '../domain/assessment/validate';
import type { Blueprint, Exam, Passage, Question, TestForm } from '../domain/types';
import { GRE_GENERAL_2023 } from './exams/gre/blueprints';
import { GRE_CONTENT } from './exams/gre';
import { IELTS_ACADEMIC } from './exams/ielts/blueprints';
import { IELTS_CONTENT } from './exams/ielts';
import { TOEFL_IBT_2023, TOEFL_IBT_2026 } from './exams/toefl/blueprints';
import { TOEFL_CONTENT } from './exams/toefl';
import { TOEIC_LR } from './exams/toeic/blueprints';
import { TOEIC_CONTENT } from './exams/toeic';
import { OFFICIAL_PRACTICE } from './shared/sources';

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
    officialPractice: OFFICIAL_PRACTICE.toefl,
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
    officialPractice: OFFICIAL_PRACTICE.toeic,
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
    officialPractice: OFFICIAL_PRACTICE.ielts,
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
    officialPractice: OFFICIAL_PRACTICE.gre,
    blueprints: [GRE_GENERAL_2023],
  },
];

const CONTENT = [TOEFL_CONTENT, TOEIC_CONTENT, IELTS_CONTENT, GRE_CONTENT];

export const ALL_QUESTIONS: Question[] = CONTENT.flatMap((c) => c.questions);
export const ALL_PASSAGES: Passage[] = CONTENT.flatMap((c) => c.passages);
export const ALL_FORMS: TestForm[] = CONTENT.flatMap((c) => c.forms);

export const ALL_BLUEPRINTS: Blueprint[] = EXAMS.flatMap((e) => e.blueprints);

export const CATALOG_CONTEXT: QuestionContext = {
  passageIds: new Set(ALL_PASSAGES.map((p) => p.id)),
  sectionIdsByBlueprint: new Map(
    ALL_BLUEPRINTS.map((b) => [b.id, new Set(b.sections.map((s) => s.id))]),
  ),
};

export interface CatalogReport {
  id: string;
  kind: 'question' | 'blueprint' | 'form';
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
    if (q.reservedForForm) {
      const form = ALL_FORMS.find((f) => f.id === q.reservedForForm);
      if (!form) r.errors.push(`reservedForForm "${q.reservedForForm}" does not exist`);
      else if (!form.segments.some((g) => g.questionIds.includes(q.id))) {
        r.errors.push(`reserved for "${form.id}" but not used in it`);
      }
    }
    reports.push({ id: q.id, kind: 'question', ...r });
  }
  const bank = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
  const formIds = new Set<string>();
  for (const f of ALL_FORMS) {
    const r = validateForm(
      f,
      ALL_BLUEPRINTS.find((b) => b.id === f.blueprintId),
      (id) => bank.get(id),
    );
    if (formIds.has(f.id)) r.errors.push('duplicate form id');
    formIds.add(f.id);
    reports.push({ id: f.id, kind: 'form', ...r });
  }
  return reports;
}

// At runtime only valid, non-draft questions are served; invalid ones are logged.
const report = validateCatalog();
const invalid = new Set(
  report.filter((r) => r.kind === 'question' && r.errors.length).map((r) => r.id),
);
if (invalid.size && import.meta.env.DEV) console.warn('Excluded invalid questions:', [...invalid]);

const PUBLISHED = ALL_QUESTIONS.filter(
  (q) => !invalid.has(q.id) && isPublishable(q, CATALOG_CONTEXT),
);
const byId = new Map(PUBLISHED.map((q) => [q.id, q]));
const passagesById = new Map(ALL_PASSAGES.map((p) => [p.id, p]));

// Papers imported by the learner at runtime (see services/imports.ts). Kept separate from
// the validated built-in catalog so they can be added and removed without a rebuild.
const imported = {
  questions: new Map<string, Question>(),
  passages: new Map<string, Passage>(),
  forms: [] as TestForm[],
};

export function setImportedContent(
  papers: { questions: Question[]; passages: Passage[]; form: TestForm }[],
) {
  imported.questions = new Map(papers.flatMap((p) => p.questions).map((q) => [q.id, q]));
  imported.passages = new Map(papers.flatMap((p) => p.passages).map((x) => [x.id, x]));
  imported.forms = papers.map((p) => p.form);
}

export const getExam = (id: string) => EXAMS.find((e) => e.id === id);
export const getBlueprint = (id: string) => ALL_BLUEPRINTS.find((b) => b.id === id);
export const getQuestion = (id: string) => byId.get(id) ?? imported.questions.get(id);
export const getPassage = (id: string) => passagesById.get(id) ?? imported.passages.get(id);
export const questionsForBlueprint = (blueprintId: string) => [
  ...PUBLISHED.filter((q) => q.blueprintId === blueprintId),
  ...[...imported.questions.values()].filter((q) => q.blueprintId === blueprintId),
];
export const defaultBlueprint = (exam: Exam) =>
  exam.blueprints.find((b) => b.status === 'current') ?? exam.blueprints[0]!;

/** Questions available for random practice: everything except items held back for a mock. */
export const practicePool = (blueprintId: string) =>
  questionsForBlueprint(blueprintId).filter((q) => !q.reservedForForm);

// A form is served only if it validates and every question in it is published.
const invalidForms = new Set(
  report.filter((r) => r.kind === 'form' && r.errors.length).map((r) => r.id),
);
if (invalidForms.size && import.meta.env.DEV)
  console.warn('Excluded invalid forms:', [...invalidForms]);
const PUBLISHED_FORMS = ALL_FORMS.filter(
  (f) =>
    !invalidForms.has(f.id) && f.segments.every((g) => g.questionIds.every((id) => byId.has(id))),
);

export const getForm = (id: string) =>
  PUBLISHED_FORMS.find((f) => f.id === id) ?? imported.forms.find((f) => f.id === id);
/** Built-in mock and section tests (imported papers are listed in the Paper Library). */
export const formsForExam = (examId: string) => PUBLISHED_FORMS.filter((f) => f.examId === examId);
export const allBuiltInForms = () => PUBLISHED_FORMS;
export const importedForms = () => imported.forms;
