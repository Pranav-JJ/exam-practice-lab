import type { ContentSource } from '../../domain/types';

/** Date the official format pages below were checked for this release. */
export const FORMAT_CHECKED_ON = '2026-09-28';

/** Every question in the seeded dataset is original work written for this application. */
export const ORIGINAL_CONTENT: ContentSource = {
  title: 'Exam Practice Lab original practice content',
  publisher: 'Exam Practice Lab contributors',
  url: '',
  license: 'Original work; licensed with this repository',
  notes:
    'Written in the style of the exam format for practice only. Not an official, past-year or leaked exam question.',
};

const official = (
  title: string,
  publisher: string,
  url: string,
  notes?: string,
): ContentSource => ({
  title,
  publisher,
  url,
  accessedOn: FORMAT_CHECKED_ON,
  notes: notes ?? 'Used only as a reference for test format. No content is reproduced.',
});

export const SOURCES = {
  toeflContent: official(
    'TOEFL iBT Test Content – A Breakdown of Test Sections',
    'ETS',
    'https://www.ets.org/toefl/test-takers/ibt/about/content.html',
  ),
  toeflUpdates: official(
    'TOEFL iBT Updates 2026',
    'ETS',
    'https://www.ets.org/toefl/research/toefl-ibt-updates-2026.html',
  ),
  toeicLr: official(
    'About the TOEIC Listening and Reading Test',
    'ETS',
    'https://www.ets.org/toeic/about/listening-reading.html',
  ),
  toeicScores: official(
    'TOEIC Listening and Reading Test',
    'ETS Global',
    'https://www.eu.ets.org/toeic/about/listening-reading.html',
  ),
  ieltsAcademic: official(
    'IELTS Academic test format and sections',
    'IELTS',
    'https://ielts.org/take-a-test/test-types/ielts-academic-test',
  ),
  ieltsListening: official(
    'IELTS Academic: Listening test format',
    'IELTS',
    'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-listening',
  ),
  ieltsWriting: official(
    'IELTS Academic: Writing test format',
    'IELTS',
    'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-writing',
  ),
  greStructure: official(
    'GRE General Test Structure',
    'ETS',
    'https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html',
  ),
  toeflSpec: official(
    'TOEFL iBT Test: 2026 Update Test Blueprint and Specifications Document',
    'ETS',
    'https://www.in.ets.org/content/dam/ets-org/pdfs/toefl/toefl-ibt-test-specifications-2026.pdf',
  ),
  ieltsScoring: official(
    'IELTS scoring in detail',
    'IELTS',
    'https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail',
    'Band benchmarks (average marks at bands 5–8) are used for an unofficial estimate. No test content is reproduced.',
  ),
} satisfies Record<string, ContentSource>;

const link = (title: string, publisher: string, url: string, notes: string): ContentSource => ({
  title,
  publisher,
  url,
  accessedOn: FORMAT_CHECKED_ON,
  notes,
});

/** Free practice published by the exam owners. Linked, never copied. */
export const OFFICIAL_PRACTICE = {
  toefl: [
    link(
      'TOEFL iBT Sample Test (Jan 2026) – 1',
      'ETS',
      'https://www.ets.org/toefl/test-takers/ibt/prepare/sample-test-jan-2026-1.html',
      'Full-length practice test for the updated format.',
    ),
    link(
      'TOEFL iBT Sample Test (Jan 2026) – 2',
      'ETS',
      'https://www.ets.org/toefl/test-takers/ibt/prepare/sample-test-jan-2026-2.html',
      'A second full-length practice test.',
    ),
    link(
      'TOEFL iBT test preparation',
      'ETS',
      'https://www.ets.org/toefl/test-takers/ibt/prepare.html',
      'All official free and paid preparation.',
    ),
  ],
  toeic: [
    link(
      'TOEIC Listening and Reading Sample Test (PDF)',
      'ETS',
      'https://www.eu.ets.org/content/dam/ets-org/eu/pdfs/toeic/toeic-listening-and-reading-sample-test.pdf',
      'Official sample questions for every part.',
    ),
    link(
      'Preparation materials for the TOEIC tests',
      'ETS',
      'https://www.ets.org/toeic/test-takers/prepare.html',
      'Official handbooks, sample tests and courses.',
    ),
  ],
  ielts: [
    link(
      'IELTS Academic sample test questions',
      'IELTS',
      'https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test',
      'Official sample questions with answers.',
    ),
    link(
      'Free IELTS Academic practice tests',
      'British Council',
      'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic',
      'Practice tests using questions from past papers.',
    ),
    link(
      'IELTS free practice tests',
      'IDP IELTS',
      'https://ielts.idp.com/prepare/article-free-practice-tests',
      'Free practice tests with answers.',
    ),
  ],
  gre: [
    link(
      'POWERPREP free practice tests',
      'ETS',
      'https://www.ets.org/gre/test-takers/general-test/prepare/powerprep.html',
      'Two free full-length practice tests (timed and untimed); requires a free ETS account.',
    ),
  ],
} satisfies Record<string, ContentSource[]>;
