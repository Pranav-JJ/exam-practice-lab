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
} satisfies Record<string, ContentSource>;
