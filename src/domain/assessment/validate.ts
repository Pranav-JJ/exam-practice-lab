import { parseNumber } from './normalize';
import {
  QUESTION_TYPES,
  RUBRIC_TYPES,
  type Blueprint,
  type ContentSource,
  type Question,
  type TestForm,
} from '../types';

export interface ValidationResult {
  errors: string[];
  warnings: string[];
}

const LICENSE_STATUSES = [
  'official-licensed',
  'public-domain',
  'original',
  'user-supplied-authorized',
  'draft',
];
const REUSABLE_OFFICIAL = ['official-licensed', 'public-domain', 'user-supplied-authorized'];

function isNonEmptyString(v: unknown): v is string {
  return typeof v === 'string' && v.trim().length > 0;
}

function validateSource(source: unknown, needsUrl: boolean, errors: string[], label = 'source') {
  if (!source || typeof source !== 'object') {
    errors.push(`${label} metadata is required`);
    return;
  }
  const s = source as Partial<ContentSource>;
  if (!isNonEmptyString(s.title)) errors.push(`${label}.title is required`);
  if (!isNonEmptyString(s.publisher)) errors.push(`${label}.publisher is required`);
  if (needsUrl && !/^https?:\/\//.test(s.url ?? ''))
    errors.push(`${label}.url must be an http(s) URL`);
}

export interface QuestionContext {
  passageIds?: Set<string>;
  sectionIdsByBlueprint?: Map<string, Set<string>>;
}

/**
 * Validates one question record. Accepts `unknown` so malformed JSON from future
 * content files or a backend is rejected safely instead of crashing the UI.
 */
export function validateQuestion(input: unknown, ctx: QuestionContext = {}): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  if (!input || typeof input !== 'object')
    return { errors: ['question must be an object'], warnings };
  const q = input as Partial<Question>;

  for (const key of ['id', 'examId', 'blueprintId', 'sectionId', 'prompt', 'version'] as const) {
    if (!isNonEmptyString(q[key])) errors.push(`${key} is required`);
  }
  if (!q.questionType || !QUESTION_TYPES.includes(q.questionType)) {
    errors.push(`questionType "${String(q.questionType)}" is not supported`);
  }
  if (!q.licenseStatus || !LICENSE_STATUSES.includes(q.licenseStatus)) {
    errors.push(`licenseStatus "${String(q.licenseStatus)}" is not supported`);
  }

  const claimsOfficial =
    q.isOfficial === true || q.licenseStatus === 'official-licensed' || q.year !== undefined;
  validateSource(q.source, q.licenseStatus !== 'original', errors);

  // Provenance gate: official or past-year content must carry full source + license metadata.
  if (claimsOfficial) {
    if (!q.licenseStatus || !REUSABLE_OFFICIAL.includes(q.licenseStatus)) {
      errors.push(
        'official or past-year questions must be official-licensed, public-domain or user-supplied-authorized',
      );
    }
    if (!isNonEmptyString(q.source?.license))
      errors.push('official or past-year questions require source.license');
    if (!isNonEmptyString(q.source?.accessedOn) && !isNonEmptyString(q.source?.publicationDate)) {
      errors.push(
        'official or past-year questions require source.accessedOn or source.publicationDate',
      );
    }
  }
  if (q.isOfficial === true && q.licenseStatus !== 'official-licensed') {
    errors.push('isOfficial requires licenseStatus "official-licensed"');
  }
  if (q.licenseStatus === 'draft')
    warnings.push('draft content is excluded from the published catalog');

  const optionIds = new Set((Array.isArray(q.options) ? q.options : []).map((o) => o?.id));
  const hasOptions = () => {
    if (!Array.isArray(q.options) || q.options.length < 2) {
      errors.push(`${q.questionType} requires at least two options`);
      return false;
    }
    if (optionIds.size !== q.options.length) errors.push('option ids must be unique');
    if (q.options.some((o) => !isNonEmptyString(o?.id) || !isNonEmptyString(o?.text))) {
      errors.push('every option needs an id and text');
    }
    return true;
  };

  switch (q.questionType) {
    case 'single-choice':
    case 'true-false':
      if (
        hasOptions() &&
        (typeof q.correctAnswer !== 'string' || !optionIds.has(q.correctAnswer))
      ) {
        errors.push('correctAnswer must be one option id');
      }
      break;
    case 'multiple-choice':
      if (hasOptions()) {
        const ans = q.correctAnswer;
        if (!Array.isArray(ans) || ans.length === 0 || ans.some((a) => !optionIds.has(a))) {
          errors.push('correctAnswer must be a non-empty list of option ids');
        } else if (q.selectCount !== undefined && q.selectCount !== ans.length) {
          errors.push('selectCount must equal the number of correct answers');
        }
      }
      break;
    case 'fill-blank':
    case 'numeric': {
      const accepted =
        q.acceptedAnswers ?? (typeof q.correctAnswer === 'string' ? [q.correctAnswer] : []);
      if (!Array.isArray(accepted) || accepted.length === 0 || !accepted.every(isNonEmptyString)) {
        errors.push('acceptedAnswers must list at least one answer');
      } else if (q.questionType === 'numeric' && accepted.some((a) => parseNumber(a) === null)) {
        errors.push('numeric acceptedAnswers must all be numbers');
      }
      break;
    }
    case 'ordering':
      if (hasOptions()) {
        const ans = q.correctAnswer;
        if (
          !Array.isArray(ans) ||
          ans.length !== optionIds.size ||
          new Set(ans).size !== ans.length ||
          ans.some((a) => !optionIds.has(a))
        ) {
          errors.push('correctAnswer must be a permutation of all option ids');
        }
      }
      break;
    case 'matching':
      if (hasOptions()) {
        const items = q.matchItems;
        const ans = q.correctAnswer;
        if (!Array.isArray(items) || items.length === 0)
          errors.push('matching requires matchItems');
        else if (
          !Array.isArray(ans) ||
          ans.length !== items.length ||
          ans.some((a) => !optionIds.has(a))
        ) {
          errors.push('correctAnswer must map every match item to an option id');
        }
      }
      break;
    case 'writing':
    case 'speaking':
      if (!q.rubric || !Array.isArray(q.rubric.criteria) || q.rubric.criteria.length === 0) {
        errors.push(`${q.questionType} requires a rubric with at least one criterion`);
      } else if (q.rubric.criteria.some((c) => !Array.isArray(c.levels) || c.levels.length < 2)) {
        errors.push('each rubric criterion needs at least two levels');
      }
      break;
  }

  if (
    q.questionType &&
    !RUBRIC_TYPES.includes(q.questionType) &&
    !isNonEmptyString(q.explanation)
  ) {
    warnings.push('objective questions should include an explanation');
  }
  if (q.passageId && ctx.passageIds && !ctx.passageIds.has(q.passageId)) {
    errors.push(`passageId "${q.passageId}" does not exist`);
  }
  if (ctx.sectionIdsByBlueprint && q.blueprintId) {
    const sections = ctx.sectionIdsByBlueprint.get(q.blueprintId);
    if (!sections) errors.push(`blueprintId "${q.blueprintId}" does not exist`);
    else if (q.sectionId && !sections.has(q.sectionId)) {
      errors.push(`sectionId "${q.sectionId}" is not in blueprint "${q.blueprintId}"`);
    }
  }
  if (q.imageUrl && !isNonEmptyString(q.imageAlt)) errors.push('imageUrl requires imageAlt text');

  return { errors, warnings };
}

export function isPublishable(q: Question, ctx?: QuestionContext): boolean {
  return q.licenseStatus !== 'draft' && validateQuestion(q, ctx).errors.length === 0;
}

export function validateBlueprint(input: unknown): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  if (!input || typeof input !== 'object')
    return { errors: ['blueprint must be an object'], warnings };
  const b = input as Partial<Blueprint>;
  for (const key of ['id', 'examId', 'name', 'version'] as const) {
    if (!isNonEmptyString(b[key])) errors.push(`${key} is required`);
  }
  if (!Array.isArray(b.sections) || b.sections.length === 0) {
    errors.push('blueprint requires at least one section');
  } else {
    const ids = b.sections.map((s) => s?.id);
    if (new Set(ids).size !== ids.length) errors.push('section ids must be unique');
    for (const s of b.sections) {
      if (!isNonEmptyString(s?.id) || !isNonEmptyString(s?.name))
        errors.push('every section needs an id and name');
      if (
        s?.officialMinutes !== null &&
        !(typeof s?.officialMinutes === 'number' && s.officialMinutes > 0)
      ) {
        errors.push(`section "${s?.id}" officialMinutes must be positive or null`);
      }
    }
  }
  if (!b.scoring) errors.push('scoring policy is required');
  if (!(typeof b.defaultSecondsPerItem === 'number' && b.defaultSecondsPerItem > 0)) {
    errors.push('defaultSecondsPerItem must be positive');
  }
  const v = b.verification;
  if (!v) errors.push('verification metadata is required');
  else {
    if (v.status === 'verified' && (!Array.isArray(v.sources) || v.sources.length === 0)) {
      errors.push('verified blueprints must cite at least one source');
    }
    (v.sources ?? []).forEach((s, i) =>
      validateSource(s, true, errors, `verification.sources[${i}]`),
    );
    if (v.status === 'needs-verification')
      warnings.push(`blueprint "${b.id}" needs verification before release`);
  }
  return { errors, warnings };
}

/**
 * Validates a fixed test form against its blueprint and the question bank. A full-length
 * form must match the blueprint's official item count and minutes for every section, so
 * "official timing" really is the official timing.
 */
export function validateForm(
  form: TestForm,
  blueprint: Blueprint | undefined,
  getQuestion: (id: string) => Question | undefined,
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  if (!isNonEmptyString(form.id) || !isNonEmptyString(form.title))
    errors.push('form needs an id and title');
  if (!blueprint)
    return { errors: [...errors, `blueprint "${form.blueprintId}" does not exist`], warnings };
  if (blueprint.verification.status !== 'verified')
    errors.push('forms require a verified blueprint');
  if (!Array.isArray(form.segments) || form.segments.length === 0)
    errors.push('form needs at least one segment');
  validateSource(form.source, form.licenseStatus !== 'original', errors, 'form.source');

  const seen = new Set<string>();
  for (const seg of form.segments ?? []) {
    if (!blueprint.sections.some((s) => s.id === seg.sectionId)) {
      errors.push(`segment "${seg.id}" uses unknown section "${seg.sectionId}"`);
    }
    if (!(seg.minutes > 0)) errors.push(`segment "${seg.id}" minutes must be positive`);
    if (seg.questionIds.length === 0) errors.push(`segment "${seg.id}" has no questions`);
    for (const qid of seg.questionIds) {
      if (seen.has(qid)) errors.push(`question "${qid}" appears twice in the form`);
      seen.add(qid);
      const q = getQuestion(qid);
      if (!q) errors.push(`question "${qid}" is not published`);
      else if (q.blueprintId !== form.blueprintId || q.sectionId !== seg.sectionId) {
        errors.push(`question "${qid}" does not belong to ${form.blueprintId}/${seg.sectionId}`);
      }
    }
  }

  if (form.kind === 'full-length') {
    for (const s of blueprint.sections) {
      const segs = form.segments.filter((g) => g.sectionId === s.id);
      const items = segs.reduce((n, g) => n + g.questionIds.length, 0);
      const minutes = segs.reduce((n, g) => n + g.minutes, 0);
      if (segs.length === 0) errors.push(`full-length form is missing section "${s.id}"`);
      if (s.officialItemCount !== null && items !== s.officialItemCount) {
        errors.push(
          `section "${s.id}" has ${items} items; official count is ${s.officialItemCount}`,
        );
      }
      if (s.officialMinutes !== null && minutes !== s.officialMinutes) {
        errors.push(
          `section "${s.id}" totals ${minutes} min; official time is ${s.officialMinutes} min`,
        );
      }
    }
  }
  return { errors, warnings };
}
