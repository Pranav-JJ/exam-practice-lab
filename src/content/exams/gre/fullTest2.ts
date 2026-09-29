import { choices, defineForm, defineQuestions, originalPassage } from '../../shared/define';
import { RUBRICS } from '../../shared/rubrics';

// GRE General Full-Length Mock Test 2. All content is original and authored for this app.
const FORM_ID = 'gre-general-ft2';

export const GRE_FT2_PASSAGES = [
  originalPassage(
    'gre-ft2-ornament',
    'Playing What Is Written',
    `Musical scores printed in the early eighteenth century often look sparse to modern eyes: a slow movement might consist of a plain melodic line with only occasional markings. Performers of the period, however, were expected to supply ornaments—trills, runs and other embellishments—that the composer did not write down, and treatises on performance from the time devoted many pages to how this should be done tastefully. A modern musician who plays such a score exactly as printed may believe she is being faithful to the composer, but she is in fact omitting part of what the composer expected to hear. In this repertoire, fidelity to the page and fidelity to the work are not the same thing.`,
  ),
  originalPassage(
    'gre-ft2-pollen',
    'Pollen in Lake Sediments',
    `Lake sediments accumulate year after year, and the pollen grains trapped in them can be preserved for thousands of years. By counting the pollen of different plants in successive layers of a sediment core, researchers can trace how the vegetation around a lake changed over time—whether forests advanced or retreated, for example, as the climate warmed or cooled.

Pollen counts cannot be read directly as a census of past vegetation, however. Wind-pollinated trees such as pines release enormous quantities of pollen that can travel long distances, whereas many insect-pollinated plants produce little pollen and disperse it only a short way. A core in which pine pollen dominates may therefore come from a landscape in which pines were only moderately common. Researchers address this problem by calibrating: they compare the pollen falling into modern lakes with surveys of the vegetation now growing around those lakes, and they use the relationship to adjust their interpretation of older layers. The method assumes that each plant's pollen production and dispersal have remained roughly constant over time, an assumption that is reasonable for many species but difficult to test directly.`,
  ),
  originalPassage(
    'gre-ft2-rosca',
    'Rotating Savings Associations',
    `In many parts of the world, groups of neighbors, coworkers or relatives form rotating savings associations: each member contributes a fixed sum at regular meetings, and at each meeting the entire pot goes to one member, until every member has received it once. Economists long regarded such associations as a stopgap—an informal substitute for banking that would fade as formal financial institutions became available.

That expectation has not been borne out. Rotating associations persist in cities where banks are plentiful, and many of their members hold bank accounts as well. Some researchers argue that the associations survive because they solve a problem that a savings account does not: the difficulty of saving at all. A deposit can be withdrawn whenever temptation or a relative's request arises, whereas a contribution promised to the group is enforced by the prospect of disappointing people one sees every week. On this view, members are not choosing an inferior bank; they are purchasing discipline.

This explanation fits much of the evidence, but it may not fit all of it. In some associations the order in which members receive the pot is settled by bidding, with members who want early access accepting a smaller sum. Such arrangements suggest that, for at least some participants, the association functions less as a savings device than as a source of credit.`,
  ),
  originalPassage(
    'gre-ft2-remote',
    'Flexible Schedules at Tallis',
    `Tallis Logistics allowed employees in its Denver office to work from home two days each week. In the six months after the change, the office's staff turnover fell from 14 percent to 9 percent, while turnover at Tallis's other offices, which kept their previous policies, stayed roughly the same. Management concludes that the flexible schedule reduced turnover and plans to introduce it at every office.`,
  ),
  originalPassage(
    'gre-ft2-statues',
    'White Marble',
    `The gleaming white marble statues that fill museum galleries have long shaped the popular image of ancient Greek sculpture. Traces of pigment found on many such works, however, indicate that they were originally painted, often in strong colors. That the paint has mostly vanished is unsurprising, since pigments weather far more quickly than stone. What is more revealing is how slowly scholars accepted the evidence. Residues of color had been noticed since at least the eighteenth century, yet they were frequently dismissed as later additions or even scrubbed away during cleaning. An ideal of pure, colorless form had become so closely associated with classical art that evidence contradicting it was treated as contamination rather than as information.`,
  ),
  originalPassage(
    'gre-ft2-vaccine',
    'An Unexpected Winter',
    `In a region where a new vaccine against one strain of influenza was widely administered in the autumn, more people were hospitalized with influenza during the following winter than during the previous winter, when the vaccine had not been available.`,
  ),
  originalPassage(
    'gre-ft2-commute',
    'Commuting by Department',
    `Number of employees at a company, by department and usual method of commuting:

Department   | Car | Transit | Bicycle | Walk | Total
Sales        |  36 |   24    |    6    |  14  |   80
Engineering  |  30 |   45    |   15    |  10  |  100
Operations   |  54 |   12    |    4    |  10  |   80
Total        | 120 |   81    |   25    |  34  |  260`,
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
const SELECT_ALL = 'Consider each of the choices separately and select all that apply.';

const d = { examId: 'gre', blueprintId: 'gre-general-2023', reservedForForm: FORM_ID };

// ---------- Analytical Writing ----------
const AW = defineQuestions(d, [
  {
    id: 'gre-ft2-aw-issue',
    sectionId: 'analytical-writing',
    taskType: 'Analyze an Issue',
    questionType: 'writing',
    prompt:
      'Policy: Cities should close their central streets to private cars and reserve them for pedestrians, cyclists and public transit, even if doing so makes travel by car less convenient.\n\nWrite a response in which you discuss your views on the policy and explain your reasoning for the position you take. In developing and supporting your position, consider the likely consequences of carrying out the policy and explain how those consequences shape your position.',
    rubric: RUBRICS.greIssue,
    minWords: 300,
    difficulty: 'advanced',
    skills: ['argument', 'analytical writing'],
  },
]);

// ---------- Verbal Reasoning — Section 1 (12) ----------
const V1 = defineQuestions(d, [
  {
    id: 'gre-ft2-v1-tc-1',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      'Far from being a ______ observer of the negotiations, the journalist repeatedly intervened, carrying messages between the delegations and even proposing compromise language.',
    options: choices('partisan', 'detached', 'meddlesome', 'hostile', 'seasoned'),
    correctAnswer: 'b',
    explanation:
      '"Far from being" sets up a contrast with someone who "repeatedly intervened", so the blank must mean uninvolved: "detached". "Meddlesome" agrees with the intervening rather than contrasting with it; "partisan" and "hostile" concern taking sides, which the sentence does not describe.',
    difficulty: 'beginner',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-ft2-v1-tc-2',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "The committee's report was so ______ that readers on both sides of the dispute found in it support for their own positions.",
    options: choices('incisive', 'damning', 'exhaustive', 'equivocal', 'belated'),
    correctAnswer: 'd',
    explanation:
      'A report that each side can read as supporting its own view must avoid committing itself: "equivocal". An "incisive" or "damning" report would take a clear position; "exhaustive" and "belated" do not explain why opposing readers both found support.',
    difficulty: 'intermediate',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-ft2-v1-tc-3',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      'The botanist had assumed that the orchid was ______ to the valley, so she was astonished to find a thriving population on a mountainside a hundred kilometers away.',
    options: choices('alien', 'hostile', 'indispensable', 'ancillary', 'endemic'),
    correctAnswer: 'e',
    explanation:
      'Her astonishment at finding the orchid elsewhere shows she believed it grew only in the valley: "endemic" (native to and restricted to a place). "Alien" means the opposite—introduced from elsewhere.',
    difficulty: 'intermediate',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-ft2-v1-tc-4',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      'Her reputation for ______ made colleagues trust her estimates: she never claimed more certainty than her data allowed.',
    options: choices('bravado', 'ingenuity', 'scrupulousness', 'eloquence', 'tenacity'),
    correctAnswer: 'c',
    explanation:
      'The colon explains the reputation: never overstating certainty is careful, conscientious honesty, "scrupulousness". "Bravado" suggests the opposite; the others are virtues that would not by themselves make her estimates trustworthy.',
    difficulty: 'intermediate',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-ft2-v1-se-1',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `Although the documentary was billed as a thorough history of the region, its treatment of the colonial period was ______, occupying only a few minutes of a three-hour film.\n\n${SE_DIRECTIONS}`,
    options: choices(
      'exhaustive',
      'partisan',
      'cursory',
      'meticulous',
      'anachronistic',
      'perfunctory',
    ),
    correctAnswer: ['c', 'f'],
    explanation:
      '"Although … thorough" and "only a few minutes" call for a word meaning hasty and superficial: "cursory" and "perfunctory". "Exhaustive" and "meticulous" contradict the sentence; "partisan" and "anachronistic" are not supported by the brevity described.',
    difficulty: 'intermediate',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-ft2-v1-se-2',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `Scientists were initially ______ about the reported discovery, since the laboratory that announced it had published several results that others could not replicate.\n\n${SE_DIRECTIONS}`,
    options: choices('enthusiastic', 'dubious', 'indifferent', 'sanguine', 'skeptical', 'confused'),
    correctAnswer: ['b', 'e'],
    explanation:
      'A record of unreplicable results is a reason for doubt: "dubious" and "skeptical". "Enthusiastic" and "sanguine" (optimistic) point the other way; "indifferent" and "confused" do not follow from the stated reason.',
    difficulty: 'beginner',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-ft2-v1-se-3',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `The chef's recipes are notable for their ______: a typical dish uses no more than four or five ingredients, and nothing appears on the plate that does not earn its place.\n\n${SE_DIRECTIONS}`,
    options: choices(
      'extravagance',
      'economy',
      'novelty',
      'spareness',
      'profusion',
      'idiosyncrasy',
    ),
    correctAnswer: ['b', 'd'],
    explanation:
      'The colon explains the blank: a handful of ingredients and nothing superfluous describe lean, minimal means, so "economy" (in the sense of economy of means) and "spareness" both fit and give the same meaning. "Extravagance" and "profusion" are opposites; "novelty" and "idiosyncrasy" are not what the colon explains.',
    difficulty: 'advanced',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-ft2-v1-rc-1',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft2-ornament',
    questionType: 'single-choice',
    prompt: 'The primary purpose of the passage is to',
    options: choices(
      'argue that eighteenth-century composers notated their music carelessly',
      'describe the ornaments most commonly used in eighteenth-century music',
      'criticize performance treatises for encouraging excessive embellishment',
      'challenge the assumption that playing exactly what is printed is the most faithful way to perform certain music',
      'compare eighteenth-century musical notation with modern notation',
    ),
    correctAnswer: 'd',
    explanation:
      'The passage explains that performers were expected to add unwritten ornaments, so a musician who plays only the printed notes omits part of what the composer expected; the last sentence states the point directly. A misreads the sparseness as carelessness; B, C and E are details or distortions.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'main idea'],
  },
  {
    id: 'gre-ft2-v1-rc-2',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft2-ornament',
    questionType: 'multiple-choice',
    prompt: `The passage suggests which of the following? ${SELECT_ALL}`,
    options: choices(
      'Printed scores of the period did not record everything that performers were expected to play.',
      'Composers of the period disapproved of ornaments that they had not written down.',
      'Performance treatises of the period offered guidance on how to ornament a melody.',
    ),
    correctAnswer: ['a', 'c'],
    explanation:
      'A: performers supplied ornaments "that the composer did not write down". C: treatises "devoted many pages to how this should be done tastefully". B contradicts the passage, which says composers expected such ornaments.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'inference'],
  },
  {
    id: 'gre-ft2-v1-rc-3',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft2-pollen',
    questionType: 'single-choice',
    prompt: 'The primary purpose of the passage is to',
    options: choices(
      'argue that pollen records are too unreliable to be useful',
      'explain how sediments accumulate at the bottom of lakes',
      'compare the advantages of wind pollination and insect pollination',
      'describe a debate between two groups of researchers',
      'describe a method of reconstructing past vegetation and a complication that researchers must account for',
    ),
    correctAnswer: 'e',
    explanation:
      'Paragraph 1 presents pollen counting as a way to trace past vegetation; paragraph 2 explains why raw counts can mislead and how calibration addresses this. A overstates the complication; B and C are background; no debate (D) is described.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'main idea'],
  },
  {
    id: 'gre-ft2-v1-rc-4',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft2-pollen',
    questionType: 'single-choice',
    prompt: 'The sentence beginning "A core in which pine pollen dominates" serves primarily to',
    options: choices(
      'provide evidence that pines were once the dominant trees in most regions',
      'show that insect-pollinated plants were rare in the past',
      'illustrate how differences in pollen production could lead to a mistaken interpretation of a core',
      'question whether calibration can correct for differences between species',
      'explain why pollen is preserved in lake sediments',
    ),
    correctAnswer: 'c',
    explanation:
      'The sentence follows the contrast between prolific wind-pollinated trees and sparse insect-pollinated plants and draws the consequence: abundant pine pollen could exaggerate how common pines were. It illustrates the pitfall, not a claim about actual past forests.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'function'],
  },
  {
    id: 'gre-ft2-v1-rc-5',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft2-pollen',
    questionType: 'single-choice',
    prompt:
      'Which of the following, if true, would most seriously undermine the calibration method described in the passage?',
    options: choices(
      'Surveys of the vegetation around modern lakes are expensive and time-consuming.',
      'The amount of pollen that many species produce changes substantially with the climate in which they grow.',
      'Some lakes contain sediment layers that are more than ten thousand years old.',
      'Pine pollen is easier to identify under a microscope than most other pollen.',
      'Insect-pollinated plants are more common in some regions than in others.',
    ),
    correctAnswer: 'b',
    explanation:
      'Calibration assumes pollen production "remained roughly constant". If production varies with climate—and past climates differed from today’s—then modern relationships would not transfer to older layers. A is a practical cost, not a flaw in the logic; C, D and E do not affect the assumption.',
    difficulty: 'advanced',
    skills: ['reading comprehension', 'argument'],
  },
]);

// ---------- Quantitative Reasoning — Section 1 (12) ----------
const Q1 = defineQuestions(d, [
  {
    id: 'gre-ft2-q1-qc-1',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt: '−1 < x < 0\n\nQuantity A: 1/x\nQuantity B: x',
    options: QC,
    correctAnswer: 'b',
    explanation:
      'For −1 < x < 0, 1/x < −1 < x. For example, x = −0.5 gives 1/x = −2, which is less than −0.5. B is always greater.',
    difficulty: 'intermediate',
    skills: ['number properties', 'quantitative comparison'],
  },
  {
    id: 'gre-ft2-q1-qc-2',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt: 'Quantity A: (1/3)⁻²\nQuantity B: 3²',
    options: QC,
    correctAnswer: 'c',
    explanation: 'A negative exponent inverts the base: (1/3)⁻² = 3² = 9. Both quantities equal 9.',
    difficulty: 'beginner',
    skills: ['arithmetic', 'exponents', 'quantitative comparison'],
  },
  {
    id: 'gre-ft2-q1-qc-3',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt:
      'The average (arithmetic mean) of x, y and 20 is 15.\n\nQuantity A: the average of x and y\nQuantity B: 12',
    options: QC,
    correctAnswer: 'a',
    explanation:
      'x + y + 20 = 3 × 15 = 45, so x + y = 25 and the average of x and y is 12.5, which is greater than 12.',
    difficulty: 'beginner',
    skills: ['statistics', 'quantitative comparison'],
  },
  {
    id: 'gre-ft2-q1-qc-4',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt:
      'In the xy-plane, point P has coordinates (3, −4).\n\nQuantity A: the distance from P to the origin\nQuantity B: the distance from P to the point (0, 1)',
    options: QC,
    correctAnswer: 'b',
    explanation:
      'Distance to the origin = √(3² + 4²) = 5. Distance to (0, 1) = √(3² + 5²) = √34 ≈ 5.83. B is greater.',
    difficulty: 'intermediate',
    skills: ['coordinate geometry', 'quantitative comparison'],
  },
  {
    id: 'gre-ft2-q1-qc-5',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt: 'x² > 4x\n\nQuantity A: x\nQuantity B: 4',
    options: QC,
    correctAnswer: 'd',
    explanation:
      'x² − 4x > 0 means x(x − 4) > 0, so x > 4 or x < 0. Do not divide by x without knowing its sign. x = 5 makes A greater; x = −1 makes B greater.',
    difficulty: 'advanced',
    skills: ['algebra', 'inequalities', 'quantitative comparison'],
  },
  {
    id: 'gre-ft2-q1-mc-1',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt: 'If 3/x = 4/(x + 2), what is the value of x?',
    options: choices('2', '4', '6', '8', '12'),
    correctAnswer: 'c',
    explanation: 'Cross-multiply: 3(x + 2) = 4x, so 3x + 6 = 4x and x = 6. Check: 3/6 = 4/8 = 1/2.',
    difficulty: 'beginner',
    skills: ['algebra'],
  },
  {
    id: 'gre-ft2-q1-mc-2',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt:
      'A fair six-sided die is rolled twice. What is the probability that the sum of the two rolls is 8?',
    options: choices('1/9', '5/36', '1/6', '7/36', '2/9'),
    correctAnswer: 'b',
    explanation:
      'There are 36 equally likely ordered outcomes. Sums of 8: (2,6), (3,5), (4,4), (5,3), (6,2) — 5 outcomes. Probability = 5/36.',
    difficulty: 'intermediate',
    skills: ['probability'],
  },
  {
    id: 'gre-ft2-q1-mc-3',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt:
      'The lengths of the sides of a triangle are 7, 7 and x, where x is an integer. How many different values of x are possible?',
    options: choices('6', '7', '12', '13', '14'),
    correctAnswer: 'd',
    explanation:
      'By the triangle inequality, 7 − 7 < x < 7 + 7, so 0 < x < 14. The integers 1 through 13 all work: 13 values.',
    difficulty: 'intermediate',
    skills: ['geometry'],
  },
  {
    id: 'gre-ft2-q1-mc-4',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt:
      'A store sells notebooks for $4 each or in packs of 3 for $10. What is the least amount of money needed to buy exactly 14 notebooks?',
    options: choices('$56', '$52', '$50', '$49', '$48'),
    correctAnswer: 'e',
    explanation:
      'Packs cost $10/3 ≈ $3.33 per notebook, so use as many packs as possible without exceeding 14: 4 packs (12 notebooks, $40) plus 2 singles ($8) = $48. Three packs plus 5 singles would cost $30 + $20 = $50.',
    difficulty: 'intermediate',
    skills: ['arithmetic', 'word problems'],
  },
  {
    id: 'gre-ft2-q1-ma-1',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one or more answers)',
    questionType: 'multiple-choice',
    prompt: 'If n is an odd integer, which of the following must be even? Select all that apply.',
    options: choices('n + 1', 'n²', '3n + 1', 'n² + n', '2n + 1'),
    correctAnswer: ['a', 'c', 'd'],
    explanation:
      'Odd + 1 is even (A). n² is odd × odd = odd (B is odd). 3n is odd, so 3n + 1 is even (C). n² + n = odd + odd = even (D). 2n + 1 is always odd (E).',
    difficulty: 'intermediate',
    skills: ['number properties'],
  },
  {
    id: 'gre-ft2-q1-ne-1',
    sectionId: 'quant',
    taskType: 'Numeric Entry',
    questionType: 'numeric',
    prompt:
      'A rectangular box has edges of length 3, 4 and 12. What is the length of the longest line segment that can be drawn between two corners of the box?',
    acceptedAnswers: ['13'],
    explanation:
      'The longest segment is the space diagonal: √(3² + 4² + 12²) = √(9 + 16 + 144) = √169 = 13.',
    difficulty: 'intermediate',
    skills: ['geometry'],
  },
  {
    id: 'gre-ft2-q1-ne-2',
    sectionId: 'quant',
    taskType: 'Numeric Entry',
    questionType: 'numeric',
    prompt:
      'Working alone, pipe A can fill a tank in 4 hours and pipe B can fill the same tank in 6 hours. Working together at these rates, how many hours will the two pipes take to fill the empty tank?',
    acceptedAnswers: ['2.4', '12/5'],
    explanation:
      'Combined rate = 1/4 + 1/6 = 3/12 + 2/12 = 5/12 tank per hour. Time = 12/5 = 2.4 hours.',
    difficulty: 'intermediate',
    skills: ['rates', 'algebra'],
  },
]);

// ---------- Verbal Reasoning — Section 2 (15) ----------
const V2 = defineQuestions(d, [
  {
    id: 'gre-ft2-v2-tc-1',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "Visitors who expected the retrospective to confirm the painter's reputation for ______ were surprised to find, among the bold abstractions, a number of quiet, carefully observed still lifes.",
    options: choices('restraint', 'audacity', 'realism', 'diffidence', 'obscurity'),
    correctAnswer: 'b',
    explanation:
      'The reputation matches the "bold abstractions" and contrasts with the "quiet" still lifes that surprised visitors: "audacity". "Restraint" and "realism" describe the surprising works, not the reputation.',
    difficulty: 'intermediate',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-ft2-v2-tc-2',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      'The new regulations, far from simplifying the approval process, have made it even more ______, adding three further stages of review.',
    options: choices('transparent', 'expeditious', 'labyrinthine', 'equitable', 'lucrative'),
    correctAnswer: 'c',
    explanation:
      '"Far from simplifying" and "adding three further stages" point to a process that is more complicated: "labyrinthine". "Expeditious" (quick) and "transparent" suggest the opposite.',
    difficulty: 'intermediate',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-ft2-v2-tc-3',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "Although the economist's forecasts were often wrong in their details, they were ______ in their broad direction, which is why policymakers continued to consult her.",
    options: choices('erratic', 'idiosyncratic', 'contentious', 'prescient', 'provisional'),
    correctAnswer: 'd',
    explanation:
      '"Although … wrong in their details" contrasts with a positive judgment of the overall trend, one that explains why policymakers kept consulting her: "prescient" (showing foresight). "Erratic" would not explain her continued influence.',
    difficulty: 'intermediate',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-ft2-v2-tc-4',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "The biography's author, eager to present her subject as a lifelong reformer, tends to ______ the early episodes in which he defended the very practices he later opposed.",
    options: choices('dramatize', 'scrutinize', 'document', 'celebrate', 'gloss over'),
    correctAnswer: 'e',
    explanation:
      'Episodes that contradict the "lifelong reformer" image are ones an eager biographer would pass over quickly: "gloss over". Dramatizing, scrutinizing or celebrating them would undercut her aim.',
    difficulty: 'beginner',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-ft2-v2-se-1',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `The professor's lectures were famously ______; even diligent students often left unsure what the central argument had been.\n\n${SE_DIRECTIONS}`,
    options: choices('abstruse', 'lucid', 'recondite', 'riveting', 'concise', 'popular'),
    correctAnswer: ['a', 'c'],
    explanation:
      'Lectures that leave diligent students unsure of the argument are hard to understand: "abstruse" and "recondite". "Lucid" and "concise" suggest clarity; "riveting" and "popular" do not explain the confusion.',
    difficulty: 'advanced',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-ft2-v2-se-2',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `The lawyer's ______ questioning of the witness, which continued for three full days, exhausted even the judge.\n\n${SE_DIRECTIONS}`,
    options: choices('perfunctory', 'courteous', 'brief', 'relentless', 'incisive', 'unremitting'),
    correctAnswer: ['d', 'f'],
    explanation:
      'Questioning that lasted three days and exhausted the judge was unceasing: "relentless" and "unremitting". "Perfunctory" and "brief" contradict the duration; "incisive" concerns sharpness, not persistence.',
    difficulty: 'intermediate',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-ft2-v2-se-3',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `The council's decision to ______ the ban on street vendors, only months after imposing it, suggested that its members had underestimated public opposition.\n\n${SE_DIRECTIONS}`,
    options: choices('enforce', 'extend', 'rescind', 'publicize', 'revoke', 'codify'),
    correctAnswer: ['c', 'e'],
    explanation:
      'Underestimated opposition explains a reversal of the ban: "rescind" and "revoke" (cancel). Enforcing, extending or codifying the ban would not suggest the council had misjudged opposition.',
    difficulty: 'beginner',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-ft2-v2-se-4',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `Despite his ______ upbringing in a household where money was always scarce, the philanthropist spent lavishly on others.\n\n${SE_DIRECTIONS}`,
    options: choices(
      'affluent',
      'straitened',
      'privileged',
      'sheltered',
      'penurious',
      'cosmopolitan',
    ),
    correctAnswer: ['b', 'e'],
    explanation:
      '"Where money was always scarce" defines the blank: "straitened" and "penurious" both mean poor. "Affluent" and "privileged" are opposites.',
    difficulty: 'advanced',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-ft2-v2-rc-1',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft2-rosca',
    questionType: 'single-choice',
    prompt: 'The passage is primarily concerned with',
    options: choices(
      'describing how rotating associations determine the order in which members are paid',
      'arguing that banks should adopt the practices of rotating associations',
      'explaining why an institution that was expected to disappear has persisted, and noting a limitation of that explanation',
      'criticizing economists for ignoring informal financial institutions',
      'showing that rotating associations offer higher returns than bank accounts',
    ),
    correctAnswer: 'c',
    explanation:
      'Paragraph 1 states the expectation that the associations would fade; paragraph 2 gives the "discipline" explanation for their persistence; paragraph 3 notes evidence it may not cover. A is a detail; D overstates the mild correction of economists; B and E are not discussed.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'main idea'],
  },
  {
    id: 'gre-ft2-v2-rc-2',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft2-rosca',
    questionType: 'single-choice',
    prompt:
      'The author mentions associations in which the order of payment is settled by bidding primarily in order to',
    options: choices(
      'show that rotating associations are becoming more like banks',
      'explain how members’ contributions are enforced',
      'suggest that most members prefer to receive the pot late',
      'demonstrate that the discipline explanation is false',
      'point to evidence that the discipline explanation does not fully account for',
    ),
    correctAnswer: 'e',
    explanation:
      'The author introduces bidding right after saying the explanation "may not fit all" of the evidence: paying to receive the pot early looks like borrowing, not saving. D is too strong—the author says the explanation "fits much of the evidence".',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'function'],
  },
  {
    id: 'gre-ft2-v2-rc-3',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft2-rosca',
    questionType: 'multiple-choice',
    prompt: `According to the passage, which of the following is true of members of rotating savings associations? ${SELECT_ALL}`,
    options: choices(
      'Many of them also hold bank accounts.',
      'Their contributions are enforced in part by social pressure.',
      'They generally receive interest on the sums they contribute.',
    ),
    correctAnswer: ['a', 'b'],
    explanation:
      'A: "many of their members hold bank accounts as well". B: contributions are enforced "by the prospect of disappointing people one sees every week". C is never stated; in bidding associations some members actually receive less than they put in.',
    difficulty: 'beginner',
    skills: ['reading comprehension', 'detail'],
  },
  {
    id: 'gre-ft2-v2-rc-4',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft2-remote',
    questionType: 'single-choice',
    prompt: 'Which of the following, if true, most strengthens management’s conclusion?',
    options: choices(
      'The Denver office employs more people than any other Tallis office.',
      'Before the change, employees leaving the Denver office most often cited the burden of their daily commute as their reason for leaving.',
      'Several of Tallis’s competitors have recently adopted similar policies.',
      'Turnover at the Denver office had been falling steadily for two years before the change.',
      'Some Denver employees chose to keep working in the office every day.',
    ),
    correctAnswer: 'b',
    explanation:
      'If commuting was the main reason people left, working from home two days a week plausibly addresses that cause, supporting the causal claim. D weakens it by suggesting a pre-existing trend; A, C and E do not bear on whether the schedule caused the drop.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'argument'],
  },
  {
    id: 'gre-ft2-v2-rc-5',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft2-statues',
    questionType: 'single-choice',
    prompt: 'The author’s primary point is that',
    options: choices(
      'ancient Greek sculptors preferred bright colors to subtle ones',
      'a cherished aesthetic ideal led scholars to disregard evidence about ancient sculpture',
      'museum cleaning methods have damaged many ancient statues',
      'pigments weather far more quickly than marble does',
      'eighteenth-century scholars were the first to notice paint on ancient statues',
    ),
    correctAnswer: 'b',
    explanation:
      'The author calls the slow acceptance of the evidence "more revealing" than the loss of paint and explains it by the ideal of "pure, colorless form". C, D and E are supporting details; A is not claimed.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'main idea'],
  },
  {
    id: 'gre-ft2-v2-rc-6',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft2-statues',
    questionType: 'single-choice',
    prompt:
      'The author would most likely agree with which of the following statements about the residues of color found on ancient statues?',
    options: choices(
      'They were probably added by later restorers.',
      'They are too faint to support any conclusion.',
      'They matter less than the form of the statues.',
      'They should have been treated as evidence of how the statues originally looked.',
      'They were the main reason the statues were admired.',
    ),
    correctAnswer: 'd',
    explanation:
      'The author criticizes scholars for treating the residues "as contamination rather than as information", implying they should have been read as evidence. A and C restate the views the author criticizes.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'inference'],
  },
  {
    id: 'gre-ft2-v2-rc-7',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft2-vaccine',
    questionType: 'single-choice',
    prompt: 'Which of the following, if true, most helps to explain the situation described?',
    options: choices(
      'Most influenza cases during the following winter were caused by a different strain, against which the vaccine gives little protection.',
      'The vaccine was offered free of charge at clinics throughout the region.',
      'People who received the vaccine reported only mild side effects.',
      'The previous winter was colder than usual in the region.',
      'Hospitals in the region hired additional staff during the following winter.',
    ),
    correctAnswer: 'a',
    explanation:
      'If a different strain dominated, a vaccine against one strain would not prevent the surge, reconciling wide vaccination with more hospitalizations. D, if anything, deepens the puzzle; B, C and E do not explain the increase.',
    difficulty: 'beginner',
    skills: ['reading comprehension', 'argument'],
  },
]);

// ---------- Quantitative Reasoning — Section 2 (15) ----------
const Q2 = defineQuestions(d, [
  {
    id: 'gre-ft2-q2-qc-1',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt:
      'Quantity A: the greatest prime factor of 91\nQuantity B: the greatest prime factor of 85',
    options: QC,
    correctAnswer: 'b',
    explanation:
      '91 = 7 × 13 and 85 = 5 × 17. The greatest prime factors are 13 and 17, so B is greater.',
    difficulty: 'beginner',
    skills: ['number properties', 'quantitative comparison'],
  },
  {
    id: 'gre-ft2-q2-qc-2',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt: 'a/b = 3/4\n\nQuantity A: a\nQuantity B: b',
    options: QC,
    correctAnswer: 'd',
    explanation:
      'a = 3, b = 4 makes B greater; a = −3, b = −4 also satisfies a/b = 3/4 and makes A greater. The signs are not given.',
    difficulty: 'intermediate',
    skills: ['algebra', 'quantitative comparison'],
  },
  {
    id: 'gre-ft2-q2-qc-3',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt:
      'Data list: 4, 7, 7, 9, 13\n\nQuantity A: the average (arithmetic mean) of the list\nQuantity B: the median of the list',
    options: QC,
    correctAnswer: 'a',
    explanation: 'Mean = 40/5 = 8. Median = the middle value, 7. A is greater.',
    difficulty: 'beginner',
    skills: ['statistics', 'quantitative comparison'],
  },
  {
    id: 'gre-ft2-q2-qc-4',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt:
      'A square and an equilateral triangle have the same perimeter.\n\nQuantity A: the length of a side of the triangle\nQuantity B: 4/3 times the length of a side of the square',
    options: QC,
    correctAnswer: 'c',
    explanation:
      'Let the common perimeter be P. Triangle side = P/3; square side = P/4, and (4/3)(P/4) = P/3. The quantities are equal.',
    difficulty: 'intermediate',
    skills: ['geometry', 'quantitative comparison'],
  },
  {
    id: 'gre-ft2-q2-qc-5',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt: 'Quantity A: 2³⁰\nQuantity B: 3²⁰',
    options: QC,
    correctAnswer: 'b',
    explanation:
      'Rewrite with a common exponent: 2³⁰ = (2³)¹⁰ = 8¹⁰ and 3²⁰ = (3²)¹⁰ = 9¹⁰. Since 9 > 8, B is greater.',
    difficulty: 'intermediate',
    skills: ['exponents', 'quantitative comparison'],
  },
  {
    id: 'gre-ft2-q2-mc-1',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt: 'If x − y = 5 and xy = 6, what is the value of x² + y²?',
    options: choices('13', '25', '31', '37', '43'),
    correctAnswer: 'd',
    explanation: '(x − y)² = x² + y² − 2xy, so 25 = x² + y² − 12 and x² + y² = 37.',
    difficulty: 'intermediate',
    skills: ['algebra'],
  },
  {
    id: 'gre-ft2-q2-mc-2',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt: 'How many three-digit positive integers have only odd digits?',
    options: choices('60', '100', '125', '150', '225'),
    correctAnswer: 'c',
    explanation:
      'Each of the three digits can be 1, 3, 5, 7 or 9 (and none of these is 0, so the hundreds digit is never a problem): 5 × 5 × 5 = 125.',
    difficulty: 'beginner',
    skills: ['counting'],
  },
  {
    id: 'gre-ft2-q2-mc-3',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt:
      'In the xy-plane, line ℓ passes through the points (−2, 1) and (4, 4). What is the y-intercept of ℓ?',
    options: choices('2', '1', '3/2', '5/2', '3'),
    correctAnswer: 'a',
    explanation:
      'Slope = (4 − 1)/(4 − (−2)) = 3/6 = 1/2. Using (−2, 1): 1 = (1/2)(−2) + b, so b = 2. Check with (4, 4): (1/2)(4) + 2 = 4.',
    difficulty: 'intermediate',
    skills: ['coordinate geometry'],
  },
  {
    id: 'gre-ft2-q2-mc-4',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt:
      'An investment of $500 earns interest at 10 percent per year, compounded annually. What is the value of the investment after 3 years?',
    options: choices('$600.00', '$630.00', '$650.00', '$660.00', '$665.50'),
    correctAnswer: 'e',
    explanation:
      '500 × 1.1³ = 500 × 1.331 = $665.50. ($650.00 is the simple-interest trap: 500 + 3 × 50.)',
    difficulty: 'intermediate',
    skills: ['percentages'],
  },
  {
    id: 'gre-ft2-q2-ma-1',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one or more answers)',
    questionType: 'multiple-choice',
    prompt:
      'Two sides of a triangle have lengths 5 and 9. Which of the following could be the length of the third side? Select all that apply.',
    options: choices('3', '4', '5', '10', '13', '14'),
    correctAnswer: ['c', 'd', 'e'],
    explanation:
      'The third side s must satisfy 9 − 5 < s < 9 + 5, so 4 < s < 14. Only 5, 10 and 13 qualify; 4 and 14 would give a degenerate triangle.',
    difficulty: 'intermediate',
    skills: ['geometry'],
  },
  {
    id: 'gre-ft2-q2-ma-2',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one or more answers)',
    questionType: 'multiple-choice',
    prompt:
      'Set S consists of the numbers 2, 4, 6, 8 and 10. Which of the following changes to S would leave its standard deviation unchanged? Select all that apply.',
    options: choices(
      'Adding 5 to each number',
      'Multiplying each number by 2',
      'Removing the number 6',
      'Replacing each number x with 12 − x',
    ),
    correctAnswer: ['a', 'd'],
    explanation:
      'Standard deviation measures spread about the mean. Adding a constant shifts every value equally (A: unchanged). Multiplying by 2 doubles the spread (B). Removing the mean value 6 keeps the same squared deviations (16, 4, 4, 16) but divides by fewer values, so the standard deviation increases (C). 12 − x gives 10, 8, 6, 4, 2—the same set (D: unchanged).',
    difficulty: 'advanced',
    skills: ['statistics'],
  },
  {
    id: 'gre-ft2-q2-ne-1',
    sectionId: 'quant',
    taskType: 'Numeric Entry',
    questionType: 'numeric',
    prompt: 'If 40 percent of x is 18 more than 25 percent of x, what is the value of x?',
    acceptedAnswers: ['120'],
    explanation: '0.40x − 0.25x = 18, so 0.15x = 18 and x = 120.',
    difficulty: 'beginner',
    skills: ['percentages', 'algebra'],
  },
  {
    id: 'gre-ft2-q2-di-1',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    passageId: 'gre-ft2-commute',
    questionType: 'single-choice',
    prompt: 'In which department is the percent of employees who commute by transit the greatest?',
    options: choices(
      'Sales',
      'Engineering',
      'Operations',
      'Sales and Operations (tied)',
      'It cannot be determined from the table.',
    ),
    correctAnswer: 'b',
    explanation:
      'Sales: 24/80 = 30%. Engineering: 45/100 = 45%. Operations: 12/80 = 15%. Engineering is greatest.',
    difficulty: 'beginner',
    skills: ['data interpretation', 'percentages'],
  },
  {
    id: 'gre-ft2-q2-di-2',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one or more answers)',
    passageId: 'gre-ft2-commute',
    questionType: 'multiple-choice',
    prompt:
      'In which departments do more than 20 percent of employees commute by bicycle or on foot? Select all that apply.',
    options: choices('Sales', 'Engineering', 'Operations'),
    correctAnswer: ['a', 'b'],
    explanation:
      'Sales: (6 + 14)/80 = 20/80 = 25%. Engineering: (15 + 10)/100 = 25%. Operations: (4 + 10)/80 = 14/80 = 17.5%.',
    difficulty: 'intermediate',
    skills: ['data interpretation', 'percentages'],
  },
  {
    id: 'gre-ft2-q2-di-3',
    sectionId: 'quant',
    taskType: 'Numeric Entry',
    passageId: 'gre-ft2-commute',
    questionType: 'numeric',
    prompt:
      'One employee is chosen at random from those who commute by car. What is the probability that the employee works in Sales? Give your answer as a decimal.',
    acceptedAnswers: ['0.3', '3/10'],
    explanation:
      'This is a conditional probability: of the 120 car commuters, 36 work in Sales, so the probability is 36/120 = 0.3. (Dividing by all 260 employees would answer a different question.)',
    difficulty: 'intermediate',
    skills: ['data interpretation', 'probability'],
  },
]);

export const GRE_FT2_QUESTIONS = [...AW, ...V1, ...Q1, ...V2, ...Q2];

export const GRE_FT2_FORM = defineForm({
  id: FORM_ID,
  examId: 'gre',
  blueprintId: 'gre-general-2023',
  title: 'GRE General Full-Length Mock Test 2',
  description:
    'A second complete, original GRE General Test: one Analyze an Issue task, two Verbal Reasoning sections (12 + 15 questions) and two Quantitative Reasoning sections (12 + 15 questions), each with its own official time limit.',
  kind: 'full-length',
  timingNote:
    'Official GRE timing (ETS): Writing 30 min; Verbal 18 + 23 min; Quantitative 21 + 26 min. The real Verbal and Quantitative measures are section-level adaptive; this form is fixed.',
  segments: [
    {
      id: 'gre-ft2-aw',
      title: 'Analytical Writing — Analyze an Issue',
      sectionId: 'analytical-writing',
      minutes: 30,
      questions: AW,
    },
    {
      id: 'gre-ft2-v1',
      title: 'Verbal Reasoning — Section 1',
      sectionId: 'verbal',
      minutes: 18,
      questions: V1,
    },
    {
      id: 'gre-ft2-q1',
      title: 'Quantitative Reasoning — Section 1',
      sectionId: 'quant',
      minutes: 21,
      questions: Q1,
    },
    {
      id: 'gre-ft2-v2',
      title: 'Verbal Reasoning — Section 2',
      sectionId: 'verbal',
      minutes: 23,
      questions: V2,
    },
    {
      id: 'gre-ft2-q2',
      title: 'Quantitative Reasoning — Section 2',
      sectionId: 'quant',
      minutes: 26,
      questions: Q2,
    },
  ],
});
