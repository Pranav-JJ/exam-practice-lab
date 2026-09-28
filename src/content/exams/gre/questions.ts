import { choices, defineQuestions, originalPassage } from '../../shared/define';
import { RUBRICS } from '../../shared/rubrics';

export const GRE_PASSAGES = [
  originalPassage(
    'gre-canals',
    'Canals and Urban Growth',
    `Historians once credited the rapid growth of nineteenth-century inland cities chiefly to the arrival of the railroad. More recent studies complicate this account. In several regions, canals had already lowered the cost of moving bulk goods such as grain and coal by the time rail lines were built, and the towns that grew fastest were often those that sat at canal junctions. Railroads, on this view, accelerated patterns of growth that water transport had set in motion. The revision does not deny the railroad's importance; rather, it suggests that the order in which technologies arrive can shape which places benefit from them.`,
  ),
];

const QC = choices(
  'Quantity A is greater.',
  'Quantity B is greater.',
  'The two quantities are equal.',
  'The relationship cannot be determined from the information given.',
);

const d = { examId: 'gre', blueprintId: 'gre-general-2023' };

export const GRE_QUESTIONS = defineQuestions(d, [
  {
    id: 'gre-aw-issue-1',
    sectionId: 'analytical-writing',
    taskType: 'Analyze an Issue',
    questionType: 'writing',
    prompt:
      'Claim: Governments should fund basic scientific research even when it has no obvious practical application.\n\nWrite a response in which you discuss the extent to which you agree or disagree with the claim. In developing and supporting your position, consider ways in which the claim might or might not hold true.',
    rubric: RUBRICS.greIssue,
    minWords: 300,
    difficulty: 'advanced',
    skills: ['argument', 'analytical writing'],
  },
  {
    id: 'gre-v-tc-1',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "Although the scientist's early findings were greeted with skepticism, subsequent experiments ______ her hypothesis, and it is now widely accepted.",
    options: choices('undermined', 'corroborated', 'obscured', 'predated', 'parodied'),
    correctAnswer: 'b',
    explanation:
      '"Although … skepticism" sets up a contrast with "now widely accepted", so later experiments must have supported (corroborated) the hypothesis.',
    difficulty: 'intermediate',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-v-tc-2',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "Far from being ______, the committee's report was so exhaustive that few members managed to read it in full.",
    options: choices('perfunctory', 'meticulous', 'controversial', 'belated', 'redundant'),
    correctAnswer: 'a',
    explanation:
      '"Far from being" signals the opposite of "exhaustive". "Perfunctory" means done with minimal effort.',
    difficulty: 'advanced',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-v-se-1',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt:
      "The senator's speech was so ______ that even her supporters struggled to identify a clear position.\n\nSelect the two answer choices that each complete the sentence and produce sentences alike in meaning.",
    options: choices('equivocal', 'incisive', 'ambiguous', 'lucid', 'candid', 'fervent'),
    correctAnswer: ['a', 'c'],
    explanation:
      'Supporters could not find a clear position, so the speech was unclear: "equivocal" and "ambiguous". Both choices must be selected to earn credit.',
    difficulty: 'intermediate',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-v-rc-1',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-canals',
    questionType: 'single-choice',
    prompt: 'The primary purpose of the passage is to',
    options: choices(
      'describe a revision to an explanation of urban growth',
      'argue that railroads were unimportant to nineteenth-century cities',
      'compare the costs of canal and rail freight',
      'explain how canals were engineered',
      'criticize historians for ignoring economic data',
    ),
    correctAnswer: 'a',
    explanation:
      'The passage presents an older view, then "more recent studies" that refine it. It explicitly does not deny the railroad\'s importance (so not B).',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'main idea'],
  },
  {
    id: 'gre-v-rc-2',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-canals',
    questionType: 'multiple-choice',
    prompt:
      'Which of the following can be inferred from the passage? Consider each choice separately and select all that apply.',
    options: choices(
      'Some towns at canal junctions grew quickly before railroads reached them.',
      'The timing of new technologies can affect which places gain from them.',
      'Canals were more important than railroads in every region.',
    ),
    correctAnswer: ['a', 'b'],
    explanation:
      'A and B follow from the discussion of canal junctions and "the order in which technologies arrive". C overstates the claim; the passage says "in several regions".',
    difficulty: 'advanced',
    skills: ['reading comprehension', 'inference'],
  },
  {
    id: 'gre-q-qc-1',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt: 'x > 0\n\nQuantity A: x / (x + 1)\nQuantity B: (x + 1) / (x + 2)',
    options: QC,
    correctAnswer: 'b',
    explanation:
      'Cross-multiplying positive denominators: x(x + 2) = x² + 2x versus (x + 1)² = x² + 2x + 1. B is always larger by a positive amount.',
    difficulty: 'intermediate',
    skills: ['algebra', 'quantitative comparison'],
  },
  {
    id: 'gre-q-qc-2',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt:
      'Quantity A: the average (arithmetic mean) of 4, 8 and 12\nQuantity B: the median of 4, 8 and 12',
    options: QC,
    correctAnswer: 'c',
    explanation: 'Mean = 24 / 3 = 8; the median of the ordered list is 8. They are equal.',
    difficulty: 'beginner',
    skills: ['statistics', 'quantitative comparison'],
  },
  {
    id: 'gre-q-mc-1',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt: 'If 3x − 7 = 11, what is the value of 2x + 1?',
    options: choices('11', '12', '13', '15', '19'),
    correctAnswer: 'c',
    explanation: '3x = 18, so x = 6 and 2x + 1 = 13.',
    difficulty: 'beginner',
    skills: ['algebra'],
  },
  {
    id: 'gre-q-ne-1',
    sectionId: 'quant',
    taskType: 'Numeric Entry',
    questionType: 'numeric',
    prompt:
      'A jacket priced at $40 is discounted by 15 percent. A sales tax of 5 percent is then applied to the discounted price. What is the final price, in dollars?',
    acceptedAnswers: ['35.70'],
    explanation: '$40 × 0.85 = $34.00; $34.00 × 1.05 = $35.70.',
    difficulty: 'intermediate',
    skills: ['percentages', 'arithmetic'],
  },
  {
    id: 'gre-q-ne-2',
    sectionId: 'quant',
    taskType: 'Numeric Entry',
    questionType: 'numeric',
    prompt:
      'What fraction of the integers from 1 to 20, inclusive, are multiples of 3 or 5? Give your answer as a fraction or decimal.',
    acceptedAnswers: ['9/20'],
    explanation:
      'Multiples of 3: 6; multiples of 5: 4; both (15): 1. Total = 6 + 4 − 1 = 9, so 9/20 (equivalently 0.45).',
    difficulty: 'intermediate',
    skills: ['counting', 'number properties'],
  },
  {
    id: 'gre-q-ma-1',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one or more answers)',
    questionType: 'multiple-choice',
    prompt: 'Which of the following numbers are prime? Select all that apply.',
    options: choices('21', '23', '27', '29', '31', '33'),
    correctAnswer: ['b', 'd', 'e'],
    explanation: '21 = 3 × 7, 27 = 3³ and 33 = 3 × 11 are composite. 23, 29 and 31 are prime.',
    difficulty: 'beginner',
    skills: ['number properties'],
  },
]);
