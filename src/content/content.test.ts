import { describe, expect, it } from 'vitest';
import {
  ALL_BLUEPRINTS,
  ALL_QUESTIONS,
  EXAMS,
  questionsForBlueprint,
  validateCatalog,
} from './catalog';
import { gradeQuestion } from '../domain/scoring/score';

describe('content catalog', () => {
  const reports = validateCatalog();

  it('has no validation errors in any blueprint or question', () => {
    const failing = reports
      .filter((r) => r.errors.length)
      .map((r) => `${r.id}: ${r.errors.join('; ')}`);
    expect(failing).toEqual([]);
  });

  it('publishes every seeded question', () => {
    const published = ALL_BLUEPRINTS.reduce((s, b) => s + questionsForBlueprint(b.id).length, 0);
    expect(published).toBe(ALL_QUESTIONS.length);
  });

  it('seeds only original, non-official content by default', () => {
    for (const q of ALL_QUESTIONS) {
      expect(q.licenseStatus).toBe('original');
      expect(q.isOfficial).toBe(false);
      expect(q.year).toBeUndefined();
    }
  });

  it('covers every section of every current blueprint', () => {
    for (const exam of EXAMS) {
      for (const bp of exam.blueprints.filter((b) => b.status === 'current')) {
        expect(bp.verification.status).toBe('verified');
        for (const s of bp.sections) {
          expect(
            questionsForBlueprint(bp.id).some((q) => q.sectionId === s.id),
            `${bp.id}/${s.id}`,
          ).toBe(true);
        }
      }
    }
  });

  it('only uses question types the blueprint section declares', () => {
    for (const q of ALL_QUESTIONS) {
      const section = ALL_BLUEPRINTS.find((b) => b.id === q.blueprintId)?.sections.find(
        (s) => s.id === q.sectionId,
      );
      expect(section?.questionTypes, q.id).toContain(q.questionType);
    }
  });

  it('answer keys grade as correct under each blueprint policy', () => {
    for (const q of ALL_QUESTIONS) {
      if (q.questionType === 'writing' || q.questionType === 'speaking') continue;
      const bp = ALL_BLUEPRINTS.find((b) => b.id === q.blueprintId)!;
      const key = q.acceptedAnswers?.[0] ?? q.correctAnswer!;
      expect(gradeQuestion(q, key, bp.scoring).status, q.id).toBe('correct');
    }
  });

  it('keeps unverified blueprints free of questions', () => {
    for (const bp of ALL_BLUEPRINTS.filter((b) => b.verification.status === 'needs-verification')) {
      expect(questionsForBlueprint(bp.id)).toEqual([]);
    }
  });
});
