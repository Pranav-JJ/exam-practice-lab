import { describe, expect, it } from 'vitest';
import { ALL_BLUEPRINTS } from '../content/catalog';
import { PAPER_TEMPLATE } from '../content/shared/paperTemplate';
import { parsePaperPackage } from './papers/package';

const deps = {
  getBlueprint: (id: string) => ALL_BLUEPRINTS.find((b) => b.id === id),
  catalogPassageIds: new Set<string>(),
};
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const clone = (): any => JSON.parse(JSON.stringify(PAPER_TEMPLATE));

describe('paper packages', () => {
  it('imports the template with namespaced ids and exact segment timing', () => {
    const r = parsePaperPackage(clone(), deps);
    expect(r.errors).toEqual([]);
    const p = r.paper!;
    expect(p.formId).toBe('imp-my-gre-quant-drill');
    expect(p.questions.map((q) => q.id)).toEqual([
      'imp-my-gre-quant-drill--q1',
      'imp-my-gre-quant-drill--q2',
      'imp-my-gre-quant-drill--q3',
    ]);
    expect(p.questions[1]!.passageId).toBe('imp-my-gre-quant-drill--p-sales');
    expect(p.questions.every((q) => q.reservedForForm === p.formId)).toBe(true);
    expect(p.form.kind).toBe('section-test');
    expect(p.form.segments[0]).toMatchObject({
      minutes: 5,
      questionIds: p.questions.map((q) => q.id),
    });
  });

  it('builds paced segments when none are given', () => {
    const pkg = clone();
    delete pkg.segments;
    const seg = parsePaperPackage(pkg, deps).paper!.form.segments[0]!;
    // GRE quant pace: 47 min / 27 items ≈ 104 s per item, so 3 items round up to 6 min.
    expect(seg).toMatchObject({ sectionId: 'quant', minutes: 6 });
  });

  it('rejects malformed input', () => {
    expect(parsePaperPackage(null, deps).errors[0]).toMatch(/not a paper package/);
    const r = parsePaperPackage({ format: 'x', paper: {}, questions: [] }, deps);
    expect(r.errors).toEqual(
      expect.arrayContaining([
        expect.stringMatching(/"format"/),
        'paper.id is required.',
        'The paper has no questions.',
      ]),
    );
    const bad = clone();
    bad.questions[0].correctAnswer = 'z';
    bad.questions.push({ ...bad.questions[1] });
    expect(parsePaperPackage(bad, deps).errors).toEqual(
      expect.arrayContaining([
        'Question "q1": correctAnswer must be one option id',
        'Duplicate question id "q2".',
      ]),
    );
  });

  it('enforces the provenance gate for past-year papers', () => {
    const past = clone();
    past.paper.year = 2019;
    expect(parsePaperPackage(past, deps).errors).toEqual(
      expect.arrayContaining([
        'A paper marked with a past year or as official cannot have licenseStatus "original".',
        'Past or official papers require paper.source.accessedOn or publicationDate.',
      ]),
    );
    past.paper.licenseStatus = 'user-supplied-authorized';
    past.paper.source = {
      title: 'Licensed paper',
      publisher: 'Owner',
      url: 'https://example.org/licence',
      license: 'School licence 42',
      accessedOn: '2026-09-01',
    };
    past.passages[0].licenseStatus = 'user-supplied-authorized';
    const ok = parsePaperPackage(past, deps);
    expect(ok.errors).toEqual([]);
    expect(ok.paper!.questions.every((q) => q.year === 2019)).toBe(true);
  });

  it('checks exam, version, media safety and segment coverage', () => {
    const wrong = clone();
    wrong.paper.examId = 'toefl';
    expect(parsePaperPackage(wrong, deps).errors).toContain(
      'Exam version "gre-general-2023" belongs to gre, not toefl.',
    );
    const media = clone();
    media.questions[0].imageUrl = 'javascript:alert(1)';
    media.questions[0].imageAlt = 'x';
    expect(parsePaperPackage(media, deps).errors).toContain(
      'Question "q1": media must use an https:// or data: URL.',
    );
    const orphan = clone();
    orphan.segments[0].questionIds = ['q1', 'q2'];
    expect(parsePaperPackage(orphan, deps).errors).toContain(
      'Question "q3" is not in any segment.',
    );
  });
});
