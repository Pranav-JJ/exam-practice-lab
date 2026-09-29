import { validateForm, validateQuestion } from '../assessment/validate';
import type {
  Blueprint,
  ContentSource,
  LicenseStatus,
  Passage,
  Question,
  TestForm,
} from '../types';

// A paper package is a JSON file a learner or teacher imports to solve a paper they
// have the right to use (their own questions, public-domain material, or licensed
// content). It is validated with the same provenance rules as built-in content and
// stored only in the browser.

export const PAPER_FORMAT = 'exam-practice-lab/paper@1';
export const MAX_PAPER_QUESTIONS = 500;

export interface PaperMeta {
  id: string;
  examId: string;
  blueprintId: string;
  title: string;
  description?: string;
  /** Year of the original sitting, for genuine past papers you are licensed to use. */
  year?: number;
  source: ContentSource;
  licenseStatus: LicenseStatus;
}

export interface PaperSegmentInput {
  title?: string;
  sectionId: string;
  minutes?: number;
  questionIds: string[];
}

export interface PaperPackage {
  format: typeof PAPER_FORMAT;
  paper: PaperMeta;
  passages?: Passage[];
  questions: Partial<Question>[];
  segments?: PaperSegmentInput[];
}

export interface ImportedPaper {
  meta: PaperMeta;
  formId: string;
  questions: Question[];
  passages: Passage[];
  form: TestForm;
}

export interface ParseResult {
  paper?: ImportedPaper;
  errors: string[];
  warnings: string[];
}

interface Deps {
  getBlueprint: (id: string) => Blueprint | undefined;
  /** Passage ids already in the built-in catalog, which imported questions may reference. */
  catalogPassageIds: Set<string>;
}

const ALLOWED_LICENSES: LicenseStatus[] = [
  'original',
  'public-domain',
  'user-supplied-authorized',
  'official-licensed',
];

const isObj = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === 'object' && !Array.isArray(v);
const nonEmpty = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;
const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);

/** Media must be embedded (data:) or served over https; anything else is rejected. */
function safeMediaUrl(url: string | undefined): boolean {
  return !url || /^https:\/\//i.test(url) || /^data:(image|audio)\//i.test(url);
}

/**
 * Validates an untrusted paper package and converts it into namespaced questions,
 * passages and a timed form. Ids are prefixed so they can never collide with
 * built-in content or with another imported paper.
 */
export function parsePaperPackage(raw: unknown, deps: Deps): ParseResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  if (!isObj(raw))
    return { errors: ['The file is not a paper package (expected a JSON object).'], warnings };
  if (raw.format !== PAPER_FORMAT) errors.push(`"format" must be "${PAPER_FORMAT}".`);
  const meta = raw.paper;
  if (!isObj(meta)) return { errors: [...errors, '"paper" details are missing.'], warnings };

  for (const key of ['id', 'examId', 'blueprintId', 'title'] as const) {
    if (!nonEmpty(meta[key])) errors.push(`paper.${key} is required.`);
  }
  const licenseStatus = meta.licenseStatus as LicenseStatus;
  if (!ALLOWED_LICENSES.includes(licenseStatus)) {
    errors.push(`paper.licenseStatus must be one of ${ALLOWED_LICENSES.join(', ')}.`);
  }
  const source = meta.source as ContentSource | undefined;
  if (!isObj(source) || !nonEmpty(source.title) || !nonEmpty(source.publisher)) {
    errors.push('paper.source needs at least a title and publisher.');
  }
  const year = meta.year;
  if (
    year !== undefined &&
    !(Number.isInteger(year) && (year as number) >= 1950 && (year as number) <= 2100)
  ) {
    errors.push('paper.year must be a four-digit year.');
  }
  // Provenance gate: past or official papers must say who licensed them and when.
  if (year !== undefined || licenseStatus === 'official-licensed') {
    if (licenseStatus === 'original') {
      errors.push(
        'A paper marked with a past year or as official cannot have licenseStatus "original".',
      );
    }
    if (!nonEmpty(source?.license))
      errors.push('Past or official papers require paper.source.license.');
    if (!nonEmpty(source?.accessedOn) && !nonEmpty(source?.publicationDate)) {
      errors.push('Past or official papers require paper.source.accessedOn or publicationDate.');
    }
  }
  if (licenseStatus !== 'original' && !/^https?:\/\//.test(source?.url ?? '')) {
    errors.push('paper.source.url must link to where the paper and its license come from.');
  }

  const blueprint = nonEmpty(meta.blueprintId) ? deps.getBlueprint(meta.blueprintId) : undefined;
  if (nonEmpty(meta.blueprintId) && !blueprint)
    errors.push(`Unknown exam version "${String(meta.blueprintId)}".`);
  if (blueprint && blueprint.examId !== meta.examId) {
    errors.push(
      `Exam version "${blueprint.id}" belongs to ${blueprint.examId}, not ${String(meta.examId)}.`,
    );
  }
  const rawQuestions = raw.questions;
  if (!Array.isArray(rawQuestions) || rawQuestions.length === 0)
    errors.push('The paper has no questions.');
  else if (rawQuestions.length > MAX_PAPER_QUESTIONS) {
    errors.push(`A paper can have at most ${MAX_PAPER_QUESTIONS} questions.`);
  }
  if (errors.length || !blueprint || !Array.isArray(rawQuestions)) return { errors, warnings };

  const paperMeta: PaperMeta = {
    id: String(meta.id),
    examId: String(meta.examId),
    blueprintId: blueprint.id,
    title: String(meta.title),
    description: nonEmpty(meta.description) ? meta.description : undefined,
    year: year as number | undefined,
    source: source as ContentSource,
    licenseStatus,
  };
  const ns = `imp-${slug(paperMeta.id) || 'paper'}`;
  const qid = (id: string) => `${ns}--${id}`;
  const pid = (id: string) => `${ns}--p-${id}`;

  const rawPassages = Array.isArray(raw.passages) ? raw.passages : [];
  const localPassageIds = new Set<string>();
  const passages: Passage[] = [];
  rawPassages.forEach((p, i) => {
    if (!isObj(p) || !nonEmpty(p.id) || !nonEmpty(p.text)) {
      errors.push(`passages[${i}] needs an id and text.`);
      return;
    }
    if (localPassageIds.has(p.id)) errors.push(`Duplicate passage id "${p.id}".`);
    localPassageIds.add(p.id);
    passages.push({
      id: pid(p.id),
      title: nonEmpty(p.title) ? p.title : 'Passage',
      text: p.text,
      source: isObj(p.source) ? (p.source as unknown as ContentSource) : paperMeta.source,
      licenseStatus: (p.licenseStatus as LicenseStatus) ?? licenseStatus,
    });
  });

  const seen = new Set<string>();
  const questions: Question[] = [];
  const ctx = {
    passageIds: new Set([...deps.catalogPassageIds, ...passages.map((p) => p.id)]),
    sectionIdsByBlueprint: new Map([[blueprint.id, new Set(blueprint.sections.map((s) => s.id))]]),
  };
  rawQuestions.forEach((item, i) => {
    if (!isObj(item) || !nonEmpty(item.id)) {
      errors.push(`questions[${i}] needs an id.`);
      return;
    }
    const localId = item.id;
    if (seen.has(localId)) errors.push(`Duplicate question id "${localId}".`);
    seen.add(localId);
    const q = {
      version: '1',
      ...item,
      id: qid(localId),
      examId: paperMeta.examId,
      blueprintId: blueprint.id,
      source: isObj(item.source) ? item.source : paperMeta.source,
      licenseStatus: (item.licenseStatus as LicenseStatus) ?? licenseStatus,
      year: item.year ?? paperMeta.year,
      isOfficial: item.isOfficial ?? licenseStatus === 'official-licensed',
      reservedForForm: ns,
      passageId:
        nonEmpty(item.passageId) && localPassageIds.has(item.passageId)
          ? pid(item.passageId)
          : item.passageId,
    } as Question;
    if (!safeMediaUrl(q.imageUrl) || !safeMediaUrl(q.audioUrl)) {
      errors.push(`Question "${localId}": media must use an https:// or data: URL.`);
    }
    const r = validateQuestion(q, ctx);
    r.errors.forEach((e) => errors.push(`Question "${localId}": ${e}`));
    questions.push(q);
  });
  if (errors.length) return { errors, warnings };

  // Timing: use the paper's own segments, or build one per section at the official pace.
  const byLocal = new Map(questions.map((q) => [q.id, q]));
  const rawSegments =
    Array.isArray(raw.segments) && raw.segments.length ? (raw.segments as unknown[]) : null;
  const segments = rawSegments
    ? rawSegments.map((s, i) => {
        const seg = isObj(s) ? s : {};
        const ids = Array.isArray(seg.questionIds)
          ? seg.questionIds.map((x) => qid(String(x)))
          : [];
        const section = blueprint.sections.find((x) => x.id === seg.sectionId);
        const minutes =
          typeof seg.minutes === 'number' && seg.minutes > 0
            ? seg.minutes
            : paceMinutes(ids.length, section, blueprint);
        return {
          id: `seg-${i + 1}`,
          title: nonEmpty(seg.title) ? seg.title : (section?.name ?? `Part ${i + 1}`),
          sectionId: String(seg.sectionId ?? ''),
          minutes,
          questionIds: ids,
        };
      })
    : blueprint.sections
        .map((s) => ({ s, ids: questions.filter((q) => q.sectionId === s.id).map((q) => q.id) }))
        .filter(({ ids }) => ids.length)
        .map(({ s, ids }) => ({
          id: s.id,
          title: s.name,
          sectionId: s.id,
          minutes: paceMinutes(ids.length, s, blueprint),
          questionIds: ids,
        }));

  const used = new Set(segments.flatMap((s) => s.questionIds));
  for (const q of questions) {
    if (!used.has(q.id))
      errors.push(`Question "${q.id.slice(ns.length + 2)}" is not in any segment.`);
  }
  const base: TestForm = {
    id: ns,
    examId: paperMeta.examId,
    blueprintId: blueprint.id,
    title: paperMeta.title,
    description: paperMeta.description ?? '',
    kind: 'full-length',
    segments,
    timingNote: rawSegments
      ? 'Timing as set in the imported paper.'
      : 'Timing scaled from the official pace for this exam.',
    source: paperMeta.source,
    licenseStatus,
  };
  const get = (id: string) => byLocal.get(id);
  const full = validateForm(base, blueprint, get);
  const form: TestForm = full.errors.length ? { ...base, kind: 'section-test' } : base;
  if (full.errors.length) {
    validateForm(form, blueprint, get).errors.forEach((e) =>
      errors.push(e.replaceAll(`${ns}--`, '')),
    );
  }
  if (errors.length) return { errors, warnings };
  if (form.kind === 'section-test')
    warnings.push(
      'This paper does not match the full official structure, so it is listed as a section test.',
    );
  return { paper: { meta: paperMeta, formId: ns, questions, passages, form }, errors, warnings };
}

function paceMinutes(
  items: number,
  section: Blueprint['sections'][number] | undefined,
  bp: Blueprint,
) {
  const perItem =
    section?.officialMinutes && section.officialItemCount
      ? (section.officialMinutes * 60) / section.officialItemCount
      : bp.defaultSecondsPerItem;
  return Math.max(1, Math.ceil((items * perItem) / 60));
}
