import type { Question } from '../../../domain/types';
import { choices, defineForm, defineQuestions, originalPassage } from '../../shared/define';
import { RUBRICS } from '../../shared/rubrics';
import { GRE_QUESTIONS } from './questions';

// GRE practice bank 2: original items for random practice, plus timed section tests.
export const GRE_B2_PASSAGES = [
  originalPassage(
    'gre-b2-settlement',
    'An Unarmed Settlement?',
    `When archaeologists first excavated the settlement, the absence of weapons among its artifacts led some to describe its inhabitants as unusually peaceful. Later scholars have been more cautious. Weapons made of wood or leather rarely survive in damp soil, and a community that stored its arms in a single building that was never excavated would leave the same gap in the record. The absence of evidence, in short, is weak evidence of absence when the conditions of preservation are poorly understood.`,
  ),
  originalPassage(
    'gre-b2-mechanism',
    'Evidence Without a Mechanism',
    `A new scientific proposal is sometimes resisted not because the evidence for it is weak but because no one can explain how the effect it describes could occur. When the German scientist Alfred Wegener argued early in the twentieth century that the continents had once been joined, he assembled an impressive body of evidence: the matching outlines of coastlines, similar fossils on widely separated landmasses, and rock formations that seemed to continue across oceans. Many geologists nevertheless dismissed the idea, in large part because Wegener could offer no convincing account of the forces that might move a continent.

It would be a mistake to conclude that these critics were simply closed-minded. A claim that cannot be connected to known mechanisms is genuinely harder to evaluate, since it is unclear which further observations would confirm or refute it. The critics' error lay elsewhere: they treated the lack of a mechanism as evidence that the phenomenon did not exist, rather than as a reason to keep investigating. When studies of the ocean floor decades later suggested a plausible mechanism, the earlier evidence was reinterpreted, and the idea that had been dismissed became a foundation of the discipline.`,
  ),
];

const QC = choices(
  'Quantity A is greater.',
  'Quantity B is greater.',
  'The two quantities are equal.',
  'The relationship cannot be determined from the information given.',
);

const SE_DIRECTIONS =
  'Select the two answer choices that each complete the sentence and produce sentences alike in meaning.';

const d = { examId: 'gre', blueprintId: 'gre-general-2023' };

export const GRE_B2_QUESTIONS = defineQuestions(d, [
  // ---------- Analytical Writing ----------
  {
    id: 'gre-b2-aw-issue-1',
    sectionId: 'analytical-writing',
    taskType: 'Analyze an Issue',
    questionType: 'writing',
    prompt:
      'Claim: Organizations that let employees choose their own working hours will, in the long run, be more productive than organizations that require fixed schedules.\n\nWrite a response in which you discuss the extent to which you agree or disagree with the claim. In developing and supporting your position, address the most compelling reasons or examples that could be used to challenge your position.',
    rubric: RUBRICS.greIssue,
    minWords: 300,
    difficulty: 'advanced',
    skills: ['argument', 'analytical writing'],
  },
  // ---------- Verbal ----------
  {
    id: 'gre-b2-v-tc-1',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      'Once considered a ______ pursuit enjoyed by only a handful of enthusiasts, open-water swimming has attracted so many participants in recent years that organizers now cap race entries.',
    options: choices('marginal', 'lucrative', 'hazardous', 'fashionable', 'communal'),
    correctAnswer: 'a',
    explanation:
      '"Enjoyed by only a handful of enthusiasts" defines the blank and contrasts with today\'s crowds: the pursuit was "marginal" (niche). "Fashionable" is the opposite of the earlier status.',
    difficulty: 'beginner',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-b2-v-tc-2',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "The professor's lectures were notoriously ______, wandering from topic to topic so freely that students struggled to take coherent notes.",
    options: choices('digressive', 'concise', 'rigorous', 'monotonous', 'inaudible'),
    correctAnswer: 'a',
    explanation:
      '"Wandering from topic to topic" describes lectures that stray from the subject: "digressive". "Concise" and "rigorous" are opposites; "monotonous" and "inaudible" do not match wandering.',
    difficulty: 'intermediate',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-b2-v-tc-3',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "The biography is admirably ______: the author neither excuses her subject's failings nor exaggerates them.",
    options: choices('evenhanded', 'partisan', 'exhaustive', 'speculative', 'sympathetic'),
    correctAnswer: 'a',
    explanation:
      'Neither excusing nor exaggerating faults is fairness: "evenhanded". "Partisan" and "sympathetic" imply taking a side.',
    difficulty: 'intermediate',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-b2-v-tc-4',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "The treaty's language was deliberately ______, allowing each government to claim at home that it had conceded nothing of substance.",
    options: choices('vague', 'precise', 'belligerent', 'archaic', 'emphatic'),
    correctAnswer: 'a',
    explanation:
      'Both sides could claim to have conceded nothing only if the wording was open to different readings: "vague". Precise language would rule out such competing claims.',
    difficulty: 'beginner',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-b2-v-se-1',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `The mayor's ______ remarks at the ceremony, which lasted barely a minute, surprised an audience accustomed to her lengthy speeches.\n\n${SE_DIRECTIONS}`,
    options: choices('succinct', 'brief', 'rambling', 'eloquent', 'heated', 'rehearsed'),
    correctAnswer: ['a', 'b'],
    explanation:
      'Remarks lasting "barely a minute", in contrast to "lengthy speeches", were short: "succinct" and "brief". "Rambling" is the opposite.',
    difficulty: 'beginner',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-b2-v-se-2',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `Despite the company's claims that the product was ______, independent tests found that it broke after only a few weeks of normal use.\n\n${SE_DIRECTIONS}`,
    options: choices('durable', 'sturdy', 'affordable', 'fragile', 'innovative', 'popular'),
    correctAnswer: ['a', 'b'],
    explanation:
      '"Despite" sets the claim against the product breaking quickly, so the company claimed it was long-lasting: "durable" and "sturdy".',
    difficulty: 'beginner',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-b2-v-se-3',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `The young pianist's performance was so ______ that veteran critics compared her to the great virtuosos of the previous century.\n\n${SE_DIRECTIONS}`,
    options: choices(
      'accomplished',
      'masterly',
      'tentative',
      'uneven',
      'derivative',
      'unremarkable',
    ),
    correctAnswer: ['a', 'b'],
    explanation:
      'Comparison with great virtuosos implies a highly skilled performance: "accomplished" and "masterly". The other choices are unflattering.',
    difficulty: 'intermediate',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-b2-v-rc-1',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-b2-settlement',
    questionType: 'single-choice',
    prompt: 'The main point of the passage is that',
    options: choices(
      'a conclusion based on missing evidence may be unwarranted when preservation conditions are uncertain',
      'the settlement’s inhabitants were in fact warlike',
      'weapons made of wood and leather were more common than metal weapons',
      'archaeologists should excavate every building at a site',
      'damp soil destroys all organic artifacts',
    ),
    correctAnswer: 'a',
    explanation:
      'The passage questions the "peaceful" conclusion because weapons might not have survived or been found, summed up in the final sentence. B overstates; E is too absolute ("rarely survive").',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'main idea'],
  },
  {
    id: 'gre-b2-v-rc-2',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-b2-settlement',
    questionType: 'multiple-choice',
    prompt:
      'According to the passage, which of the following could account for the lack of weapons found at the settlement? Consider each of the choices separately and select all that apply.',
    options: choices(
      'The weapons were made of materials that rarely survive in damp soil.',
      'The weapons were kept in a building that was never excavated.',
      'The inhabitants traded their weapons to neighboring groups.',
    ),
    correctAnswer: ['a', 'b'],
    explanation:
      'A and B are the two possibilities the passage raises. Trading weapons away (C) is never mentioned.',
    difficulty: 'beginner',
    skills: ['reading comprehension', 'inference'],
  },
  {
    id: 'gre-b2-v-rc-3',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-b2-mechanism',
    questionType: 'single-choice',
    prompt: 'The primary purpose of the passage is to',
    options: choices(
      'explain why a proposal was initially resisted and identify what the author regards as the flaw in that resistance',
      'argue that the evidence offered for a proposal was weak',
      'describe in detail the ocean-floor studies that supplied a mechanism',
      'contend that most scientists are closed-minded about new ideas',
      'show that mechanisms are unimportant in evaluating scientific claims',
    ),
    correctAnswer: 'a',
    explanation:
      'Paragraph 1 explains the resistance; paragraph 2 says the critics were not simply closed-minded but erred in treating a missing mechanism as disproof. D is explicitly denied; E contradicts the claim that such proposals are "genuinely harder to evaluate".',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'main idea'],
  },
  {
    id: 'gre-b2-v-rc-4',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-b2-mechanism',
    questionType: 'single-choice',
    prompt: 'The author would most likely agree with which of the following statements?',
    options: choices(
      'The lack of a known mechanism is a legitimate reason for caution but not, by itself, grounds for rejecting a claim.',
      'Wegener’s critics should have accepted his proposal as soon as it was made.',
      'Evidence that cannot be linked to a mechanism has no scientific value.',
      'The ocean-floor studies showed that Wegener’s original evidence was mistaken.',
      'Most proposals that are initially dismissed are later accepted.',
    ),
    correctAnswer: 'a',
    explanation:
      'The author grants that such claims are "genuinely harder to evaluate" (caution) but faults treating the gap as proof of non-existence rather than "a reason to keep investigating".',
    difficulty: 'advanced',
    skills: ['reading comprehension', 'inference'],
  },
  {
    id: 'gre-b2-v-rc-5',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-b2-mechanism',
    questionType: 'single-choice',
    prompt:
      'In the context of the passage, the statement that "the earlier evidence was reinterpreted" most likely means that',
    options: choices(
      'evidence that had been set aside came to be seen as supporting the proposal',
      'the coastline measurements had originally been recorded incorrectly',
      'the fossil evidence was shown to be irrelevant',
      'geologists abandoned the proposal for a second time',
      'the evidence was replaced entirely by ocean-floor data',
    ),
    correctAnswer: 'a',
    explanation:
      'Once a mechanism was available, the same evidence was read in a new light and the dismissed idea "became a foundation of the discipline".',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'inference'],
  },
  // ---------- Quantitative ----------
  {
    id: 'gre-b2-q-qc-1',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt: 'Quantity A: 3/7\nQuantity B: 0.43',
    options: QC,
    correctAnswer: 'b',
    explanation: '3/7 ≈ 0.4286, which is less than 0.43. (Check: 0.43 × 7 = 3.01 > 3.)',
    difficulty: 'beginner',
    skills: ['arithmetic', 'quantitative comparison'],
  },
  {
    id: 'gre-b2-q-qc-2',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt: 'x² = 16\n\nQuantity A: x\nQuantity B: 4',
    options: QC,
    correctAnswer: 'd',
    explanation: 'x can be 4 (equal) or −4 (B greater), so the relationship cannot be determined.',
    difficulty: 'beginner',
    skills: ['algebra', 'quantitative comparison'],
  },
  {
    id: 'gre-b2-q-qc-3',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt:
      'A circle has circumference 12π.\n\nQuantity A: the area of the circle\nQuantity B: 36π',
    options: QC,
    correctAnswer: 'c',
    explanation: '2πr = 12π gives r = 6, so the area is π × 6² = 36π.',
    difficulty: 'beginner',
    skills: ['geometry', 'quantitative comparison'],
  },
  {
    id: 'gre-b2-q-qc-4',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt:
      'p and q are consecutive integers, and p < q.\n\nQuantity A: q² − p²\nQuantity B: p + q',
    options: QC,
    correctAnswer: 'c',
    explanation:
      'q = p + 1, so q² − p² = (q − p)(q + p) = 1 × (p + q) = p + q for every such pair.',
    difficulty: 'intermediate',
    skills: ['algebra', 'number properties', 'quantitative comparison'],
  },
  {
    id: 'gre-b2-q-mc-1',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt:
      'The ratio of boys to girls in a club is 3 to 5. If the club has 40 members, how many more girls than boys are in the club?',
    options: choices('5', '8', '10', '15', '25'),
    correctAnswer: 'c',
    explanation: '40 members in 8 equal parts of 5: boys = 15, girls = 25, difference = 10.',
    difficulty: 'beginner',
    skills: ['arithmetic'],
  },
  {
    id: 'gre-b2-q-mc-2',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt:
      'A line in the xy-plane passes through the points (1, 2) and (4, 11). What is the y-intercept of the line?',
    options: choices('−3', '−1', '0', '1', '5'),
    correctAnswer: 'b',
    explanation: 'Slope = (11 − 2)/(4 − 1) = 3. Then 2 = 3(1) + b, so b = −1.',
    difficulty: 'intermediate',
    skills: ['algebra', 'geometry'],
  },
  {
    id: 'gre-b2-q-mc-3',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt:
      'The average (arithmetic mean) of a set of 6 numbers is 15. If each number in the set is multiplied by 3 and then increased by 2, what is the average of the new set?',
    options: choices('17', '45', '47', '51', '90'),
    correctAnswer: 'c',
    explanation: 'The mean transforms the same way as each value: 3 × 15 + 2 = 47.',
    difficulty: 'intermediate',
    skills: ['statistics'],
  },
  {
    id: 'gre-b2-q-mc-4',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt:
      'Three fair coins are tossed. What is the probability that at least one of them lands heads?',
    options: choices('1/8', '3/8', '1/2', '3/4', '7/8'),
    correctAnswer: 'e',
    explanation: 'P(no heads) = (1/2)³ = 1/8, so P(at least one head) = 1 − 1/8 = 7/8.',
    difficulty: 'beginner',
    skills: ['probability'],
  },
  {
    id: 'gre-b2-q-ma-1',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one or more answers)',
    questionType: 'multiple-choice',
    prompt:
      'If −2 < x < 1, which of the following could be the value of x²? Select all that apply.',
    options: choices('0', '0.5', '1', '3.9', '4'),
    correctAnswer: ['a', 'b', 'c', 'd'],
    explanation:
      'For −2 < x < 1, x² takes every value from 0 (at x = 0) up to, but not including, 4 (as x approaches −2). x = −1 gives 1; x = −√3.9 (about −1.97) gives 3.9. 4 would need x = ±2, which is excluded.',
    difficulty: 'advanced',
    skills: ['algebra', 'number properties'],
  },
  {
    id: 'gre-b2-q-ma-2',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one or more answers)',
    questionType: 'multiple-choice',
    prompt:
      'Two sides of a triangle have lengths 5 and 9. Which of the following could be the length of the third side? Select all that apply.',
    options: choices('3', '4', '5', '10', '13', '14'),
    correctAnswer: ['c', 'd', 'e'],
    explanation:
      'By the triangle inequality, 9 − 5 < s < 9 + 5, so 4 < s < 14. Only 5, 10 and 13 qualify; 4 and 14 would make a degenerate triangle.',
    difficulty: 'intermediate',
    skills: ['geometry'],
  },
  {
    id: 'gre-b2-q-ne-1',
    sectionId: 'quant',
    taskType: 'Numeric Entry',
    questionType: 'numeric',
    prompt:
      'Working alone at a constant rate, machine A can complete an order in 6 hours; machine B, working alone at a constant rate, can complete the same order in 3 hours. How many hours will the two machines take to complete the order working together?',
    acceptedAnswers: ['2'],
    explanation: 'Combined rate = 1/6 + 1/3 = 1/2 order per hour, so the time is 2 hours.',
    difficulty: 'intermediate',
    skills: ['arithmetic', 'algebra'],
  },
  {
    id: 'gre-b2-q-ne-2',
    sectionId: 'quant',
    taskType: 'Numeric Entry',
    questionType: 'numeric',
    prompt:
      'A deposit of $2,000 earns interest at 5 percent per year, compounded annually. How much interest, in dollars, has been earned at the end of 2 years?',
    acceptedAnswers: ['205'],
    explanation: '$2,000 × 1.05² = $2,000 × 1.1025 = $2,205, so the interest earned is $205.',
    difficulty: 'intermediate',
    skills: ['percentages'],
  },
]);

const BANK = new Map<string, Question>(
  [...GRE_QUESTIONS, ...GRE_B2_QUESTIONS].map((q) => [q.id, q]),
);

function pick(ids: string[]): Question[] {
  return ids.map((id) => {
    const q = BANK.get(id);
    if (!q) throw new Error(`GRE section test references unknown question "${id}"`);
    return q;
  });
}

const TIMING_NOTE = 'Official timing for the first Verbal/Quantitative section (ETS).';

export const GRE_SECTION_TESTS = [
  defineForm({
    id: 'gre-general-verbal-st1',
    examId: 'gre',
    blueprintId: 'gre-general-2023',
    title: 'GRE Verbal Section Test',
    description:
      'A timed 12-question Verbal Reasoning section: text completion, sentence equivalence and reading comprehension.',
    kind: 'section-test',
    timingNote: TIMING_NOTE,
    segments: [
      {
        id: 'gre-verbal-st1-s1',
        title: 'Verbal Reasoning',
        sectionId: 'verbal',
        minutes: 18,
        questions: pick([
          'gre-v-tc-1',
          'gre-b2-v-tc-1',
          'gre-v-tc-2',
          'gre-b2-v-tc-2',
          'gre-v-se-1',
          'gre-b2-v-se-1',
          'gre-b2-v-se-2',
          'gre-v-rc-1',
          'gre-v-rc-2',
          'gre-b2-v-rc-3',
          'gre-b2-v-rc-4',
          'gre-b2-v-rc-5',
        ]),
      },
    ],
  }),
  defineForm({
    id: 'gre-general-quant-st1',
    examId: 'gre',
    blueprintId: 'gre-general-2023',
    title: 'GRE Quantitative Section Test',
    description:
      'A timed 12-question Quantitative Reasoning section: quantitative comparison, multiple choice and numeric entry.',
    kind: 'section-test',
    timingNote: TIMING_NOTE,
    segments: [
      {
        id: 'gre-quant-st1-s1',
        title: 'Quantitative Reasoning',
        sectionId: 'quant',
        minutes: 21,
        questions: pick([
          'gre-q-qc-1',
          'gre-q-qc-2',
          'gre-b2-q-qc-1',
          'gre-b2-q-qc-2',
          'gre-q-mc-1',
          'gre-b2-q-mc-1',
          'gre-b2-q-mc-2',
          'gre-b2-q-mc-4',
          'gre-q-ma-1',
          'gre-b2-q-ma-2',
          'gre-q-ne-1',
          'gre-q-ne-2',
        ]),
      },
    ],
  }),
];
