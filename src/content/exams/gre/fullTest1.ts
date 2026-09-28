import { choices, defineForm, defineQuestions, originalPassage } from '../../shared/define';
import { RUBRICS } from '../../shared/rubrics';

// GRE General Full-Length Mock Test 1. All content is original and authored for this app.
const FORM_ID = 'gre-general-ft1';

export const GRE_FT1_PASSAGES = [
  originalPassage(
    'gre-ft1-merchants',
    'Ledgers and Letters',
    `For decades, historians of early modern trade treated merchants' account books as the richest record of commercial life: ledgers, after all, record prices, quantities and debts with a precision that letters rarely match. Yet ledgers show only the transactions that were completed. The correspondence that merchants exchanged reveals the far larger number of deals that were proposed, delayed or abandoned, and it shows how traders judged whether a distant partner could be trusted. A merchant who wrote that a correspondent's "silence has grown long" was recording a worry that no ledger could capture. To read only the account books, then, is to mistake the residue of commerce for the whole of it.`,
  ),
  originalPassage(
    'gre-ft1-heat',
    'Trees and the Urban Heat Island',
    `Cities are typically warmer than the countryside around them, a pattern known as the urban heat island. Pavement and roofs absorb sunlight during the day and release the stored heat at night, while the scarcity of vegetation reduces the cooling that plants provide as water evaporates from their leaves. Planting street trees is often promoted as a straightforward remedy, and in many neighborhoods a mature canopy measurably lowers daytime surface temperatures.

The remedy is less straightforward than it appears, however. Trees cool mainly by shading surfaces and by transpiring water; in dry climates where irrigation is scarce, the second mechanism may contribute little, and heavily irrigated plantings can strain local water supplies. Moreover, a dense canopy over a narrow street can trap warm air near the ground at night, slightly offsetting the daytime benefit. None of this means that tree planting is misguided. It means rather that its value depends on local conditions—climate, street width, water availability—and that planners who treat it as a universal solution may be disappointed by results that differ from those reported elsewhere.`,
  ),
  originalPassage(
    'gre-ft1-serials',
    'Serialized Novels',
    `Nineteenth-century novels that first appeared in monthly installments are sometimes criticized for their digressions and abrupt reversals, faults attributed to authors writing hurriedly against deadlines. But serialization also imposed a discipline. An author who could not revise earlier installments once they were printed had to build suspense within each part while keeping the whole coherent, and readers' letters sometimes prompted adjustments to characters' fates. Features that look like carelessness when a serialized novel is read as a single volume may therefore reflect deliberate responses to the form in which it was first published.`,
  ),
  originalPassage(
    'gre-ft1-pollinators',
    'Wild Pollinators',
    `Farmers have long known that many crops yield more when insects visit their flowers, and for much of the twentieth century the managed honeybee was treated as the pollinator that mattered. Hives could be trucked from orchard to orchard, rented by the week and counted, which made honeybees easy to study and easy to credit.

Field studies over the past few decades have complicated this picture. In a number of crops, visits by wild insects—solitary bees, flies and beetles among them—appear to raise fruit set even where honeybees are abundant, suggesting that wild pollinators do not simply duplicate the honeybee's work. One proposed explanation is behavioral: honeybees tend to work along a single row, whereas some wild species move between rows and thus carry pollen between plants that are genetically more distinct. Another is that different species forage at different temperatures or times of day, so a diverse community keeps pollinating when conditions do not suit any one species.

These findings have practical implications, though not the ones sometimes drawn from them. They do not show that honeybees are dispensable; in many large plantings, wild insects are too few to do the job alone. What they suggest is that the land around a farm—hedgerows, field margins, patches of uncultivated ground where wild insects nest—may be an agricultural asset rather than wasted space.`,
  ),
  originalPassage(
    'gre-ft1-library',
    'Library Hours',
    `Last year the city of Marlow extended the opening hours of each of its public library branches by two hours every evening. Over the following twelve months, the number of new library cards issued rose by 18 percent compared with the previous year. The library board concludes that the longer hours attracted new users, and it plans to extend opening hours further.`,
  ),
  originalPassage(
    'gre-ft1-maps',
    'Coastlines and Interiors',
    `Early printed maps often showed coastlines in considerable detail while leaving interiors blank or filled with conjecture. The pattern is sometimes read as evidence of mapmakers' indifference to inland regions. A more likely explanation is practical: the ships whose pilots supplied much of the mapmakers' information traveled along coasts, and a pilot's sketch of a harbor was far easier to obtain than a reliable report from the interior.`,
  ),
  originalPassage(
    'gre-ft1-revenue',
    'Revenue by Product Line',
    `Annual revenue of a company's four product lines, in millions of dollars:

Product line   | 2022 | 2023
Apparel        |  40  |  50
Footwear       |  25  |  30
Accessories    |  20  |  16
Outdoor gear   |  15  |  24
Total          | 100  | 120`,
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
    id: 'gre-ft1-aw-issue',
    sectionId: 'analytical-writing',
    taskType: 'Analyze an Issue',
    questionType: 'writing',
    prompt:
      'Claim: Public libraries should give priority to providing digital tools and training rather than to expanding their collections of printed books.\n\nWrite a response in which you discuss the extent to which you agree or disagree with the claim. In developing and supporting your position, consider ways in which the claim might or might not hold true, and explain how those considerations shape your position.',
    rubric: RUBRICS.greIssue,
    minWords: 300,
    difficulty: 'advanced',
    skills: ['argument', 'analytical writing'],
  },
]);

// ---------- Verbal Reasoning — Section 1 (12) ----------
const V1 = defineQuestions(d, [
  {
    id: 'gre-ft1-v1-tc-1',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "The novelist's later works, with their spare sentences and scarce adjectives, stand in marked contrast to the ______ prose of her early career.",
    options: choices('laconic', 'florid', 'terse', 'lucid', 'candid'),
    correctAnswer: 'b',
    explanation:
      '"Marked contrast" with "spare sentences and scarce adjectives" calls for ornate, heavily decorated prose: "florid". "Laconic" and "terse" describe the later style, not its opposite.',
    difficulty: 'intermediate',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-ft1-v1-tc-2',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "Because most committee members were ______ about the proposal, having no particular interest in the outcome, the vote was decided largely by the chair's opinion.",
    options: choices('indifferent', 'zealous', 'apprehensive', 'adamant', 'vocal'),
    correctAnswer: 'a',
    explanation:
      '"Having no particular interest in the outcome" defines the blank: the members were "indifferent", which is why the chair\'s view decided the vote. The other choices all imply strong feeling.',
    difficulty: 'beginner',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-ft1-v1-tc-3',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      'Critics who dismissed the road-safety policy as merely ______ were proved wrong when it produced substantial and lasting reductions in traffic accidents.',
    options: choices('cosmetic', 'effective', 'expensive', 'controversial', 'ambitious'),
    correctAnswer: 'a',
    explanation:
      'The critics were "proved wrong" by real, lasting results, so they must have claimed the policy would have no real effect: "cosmetic" (superficial). Results would not refute a claim that it was expensive or controversial.',
    difficulty: 'intermediate',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-ft1-v1-tc-4',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      'The historian was careful not to ______ her sources; wherever the documentary record was silent, she said so rather than filling the gap with conjecture.',
    options: choices('embellish', 'cite', 'consult', 'discredit', 'translate'),
    correctAnswer: 'a',
    explanation:
      'The second clause explains what she avoided: adding invented detail ("filling the gap with conjecture"). That is to "embellish" the sources.',
    difficulty: 'intermediate',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-ft1-v1-se-1',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `Though generally ______, the director became unexpectedly talkative when asked about her first film.\n\n${SE_DIRECTIONS}`,
    options: choices('reticent', 'taciturn', 'garrulous', 'gregarious', 'impatient', 'meticulous'),
    correctAnswer: ['a', 'b'],
    explanation:
      '"Though" and "unexpectedly talkative" require a word meaning disinclined to speak: "reticent" and "taciturn". "Garrulous" means talkative, the opposite; "gregarious" means sociable, which does not set up the contrast in the same way.',
    difficulty: 'intermediate',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-ft1-v1-se-2',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `The new evidence did not settle the debate; if anything, it ______ the disagreement between the two camps.\n\n${SE_DIRECTIONS}`,
    options: choices(
      'exacerbated',
      'intensified',
      'resolved',
      'mitigated',
      'documented',
      'concealed',
    ),
    correctAnswer: ['a', 'b'],
    explanation:
      '"Did not settle … if anything" signals the opposite of settling: the evidence made the disagreement worse. "Exacerbated" and "intensified" both say this.',
    difficulty: 'beginner',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-ft1-v1-se-3',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `Her praise for the proposal was ______: she applauded its goals while quietly listing so many objections that it was clear she had little enthusiasm for it.\n\n${SE_DIRECTIONS}`,
    options: choices('tepid', 'lukewarm', 'effusive', 'unstinting', 'sincere', 'premature'),
    correctAnswer: ['a', 'b'],
    explanation:
      'Praise hedged with many objections and "little enthusiasm" is half-hearted: "tepid" and "lukewarm". "Effusive" and "unstinting" mean the reverse.',
    difficulty: 'intermediate',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-ft1-v1-rc-1',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft1-merchants',
    questionType: 'single-choice',
    prompt: 'The primary purpose of the passage is to',
    options: choices(
      'argue that a commonly used source gives an incomplete picture that another kind of source can help fill in',
      'show that merchants’ ledgers were frequently inaccurate',
      'describe the methods early modern merchants used to keep accounts',
      'contend that letters record prices more precisely than ledgers do',
      'explain why early modern merchants distrusted their partners',
    ),
    correctAnswer: 'a',
    explanation:
      'The passage grants ledgers’ precision but says they record only completed deals, while letters reveal proposed and abandoned deals and questions of trust. B and D contradict the passage; C and E are too narrow.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'main idea'],
  },
  {
    id: 'gre-ft1-v1-rc-2',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft1-merchants',
    questionType: 'single-choice',
    prompt:
      'The author mentions the merchant who wrote that a correspondent’s "silence has grown long" primarily in order to',
    options: choices(
      'illustrate a kind of information that letters contain but ledgers do not',
      'suggest that merchants were careless correspondents',
      'provide evidence that most proposed deals were completed',
      'question the reliability of merchants’ letters as historical sources',
      'give an example of an entry commonly found in account books',
    ),
    correctAnswer: 'a',
    explanation:
      'The quotation records a worry about trust "that no ledger could capture", illustrating what letters add to the record.',
    difficulty: 'beginner',
    skills: ['reading comprehension', 'inference'],
  },
  {
    id: 'gre-ft1-v1-rc-3',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft1-heat',
    questionType: 'single-choice',
    prompt: 'The passage is primarily concerned with',
    options: choices(
      'qualifying a widely promoted response to an urban problem',
      'rejecting tree planting as a way to cool cities',
      'explaining why cities are warmer than surrounding areas',
      'comparing methods of irrigating street trees',
      'proposing a new approach to the design of city streets',
    ),
    correctAnswer: 'a',
    explanation:
      'The first paragraph presents tree planting as a promoted remedy; the second shows that its value depends on local conditions. The author explicitly says it is not "misguided" (so not B); C is only background.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'main idea'],
  },
  {
    id: 'gre-ft1-v1-rc-4',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft1-heat',
    questionType: 'multiple-choice',
    prompt: `According to the passage, which of the following can limit the cooling benefit of urban trees? ${SELECT_ALL}`,
    options: choices(
      'A dry climate in which little water is available for irrigation',
      'A dense canopy over a narrow street, at night',
      'The shade that trees cast on paved surfaces',
    ),
    correctAnswer: ['a', 'b'],
    explanation:
      'A: in dry climates transpiration "may contribute little". B: a dense canopy over a narrow street can trap warm air at night. C is one of the ways trees cool, not a limitation.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'inference'],
  },
  {
    id: 'gre-ft1-v1-rc-5',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft1-heat',
    questionType: 'single-choice',
    prompt:
      'The author’s attitude toward tree planting as a strategy for cooling cities can best be described as',
    options: choices(
      'unqualified enthusiasm',
      'outright rejection',
      'cautious endorsement',
      'studied indifference',
      'open bewilderment',
    ),
    correctAnswer: 'c',
    explanation:
      'The author says tree planting is not misguided but that its value "depends on local conditions": support with reservations.',
    difficulty: 'beginner',
    skills: ['reading comprehension', 'inference'],
  },
]);

// ---------- Quantitative Reasoning — Section 1 (12) ----------
const Q1 = defineQuestions(d, [
  {
    id: 'gre-ft1-q1-qc-1',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt: 'n is an integer and 0 < n < 5.\n\nQuantity A: n²\nQuantity B: 2ⁿ',
    options: QC,
    correctAnswer: 'd',
    explanation:
      'n = 1: 1 vs 2 (B greater). n = 2: 4 vs 4 (equal). n = 3: 9 vs 8 (A greater). The relationship depends on n.',
    difficulty: 'intermediate',
    skills: ['number properties', 'quantitative comparison'],
  },
  {
    id: 'gre-ft1-q1-qc-2',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt:
      'The length and width of a rectangle are unequal, and the perimeter of the rectangle is 20.\n\nQuantity A: the area of the rectangle\nQuantity B: 25',
    options: QC,
    correctAnswer: 'b',
    explanation:
      'Length + width = 10. With length l, area = l(10 − l) = 25 − (l − 5)². Since l ≠ 5, (l − 5)² > 0, so the area is always less than 25.',
    difficulty: 'intermediate',
    skills: ['geometry', 'algebra', 'quantitative comparison'],
  },
  {
    id: 'gre-ft1-q1-qc-3',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt: 'Quantity A: (−1)¹⁰¹ + (−1)¹⁰⁰\nQuantity B: 0',
    options: QC,
    correctAnswer: 'c',
    explanation: 'An odd power of −1 is −1 and an even power is 1, so A = −1 + 1 = 0.',
    difficulty: 'beginner',
    skills: ['arithmetic', 'quantitative comparison'],
  },
  {
    id: 'gre-ft1-q1-qc-4',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt: 'x < 0\n\nQuantity A: x³\nQuantity B: x²',
    options: QC,
    correctAnswer: 'b',
    explanation: 'For any negative x, x³ is negative and x² is positive, so B is always greater.',
    difficulty: 'beginner',
    skills: ['algebra', 'quantitative comparison'],
  },
  {
    id: 'gre-ft1-q1-qc-5',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt:
      'A bag contains 3 red marbles and 5 blue marbles. Two marbles are drawn at random without replacement.\n\nQuantity A: the probability that both marbles are red\nQuantity B: 1/10',
    options: QC,
    correctAnswer: 'a',
    explanation:
      'P(both red) = (3/8)(2/7) = 6/56 = 3/28 ≈ 0.107, which is greater than 1/10 = 0.1. (3/28 vs 1/10: 30 > 28.)',
    difficulty: 'intermediate',
    skills: ['probability', 'quantitative comparison'],
  },
  {
    id: 'gre-ft1-q1-mc-1',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt: 'What is the remainder when 7⁵⁰ is divided by 5?',
    options: choices('0', '1', '2', '3', '4'),
    correctAnswer: 'e',
    explanation:
      'The units digits of powers of 7 cycle 7, 9, 3, 1 (period 4). Since 50 = 4 × 12 + 2, 7⁵⁰ ends in 9, and 9 leaves remainder 4 when divided by 5.',
    difficulty: 'advanced',
    skills: ['number properties'],
  },
  {
    id: 'gre-ft1-q1-mc-2',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt:
      'A car travels 150 miles at an average speed of 50 miles per hour and then returns along the same 150-mile route at an average speed of 75 miles per hour. What is the average speed, in miles per hour, for the entire round trip?',
    options: choices('60', '62.5', '64', '65', '70'),
    correctAnswer: 'a',
    explanation:
      'Time out = 150/50 = 3 h; time back = 150/75 = 2 h. Average speed = total distance / total time = 300 / 5 = 60 mph (not the simple average 62.5).',
    difficulty: 'intermediate',
    skills: ['arithmetic', 'algebra'],
  },
  {
    id: 'gre-ft1-q1-mc-3',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt:
      'A right triangle has legs of length 9 and 12. What is the length of the altitude drawn from the right angle to the hypotenuse?',
    options: choices('6', '6.8', '7.2', '7.5', '8'),
    correctAnswer: 'c',
    explanation:
      'Hypotenuse = √(81 + 144) = 15. Area = (9 × 12)/2 = 54 = (15 × h)/2, so h = 108/15 = 7.2.',
    difficulty: 'intermediate',
    skills: ['geometry'],
  },
  {
    id: 'gre-ft1-q1-mc-4',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt: 'If x + y = 10 and x − y = 4, what is the value of x² − y²?',
    options: choices('14', '24', '40', '84', '100'),
    correctAnswer: 'c',
    explanation: 'x² − y² = (x + y)(x − y) = 10 × 4 = 40.',
    difficulty: 'beginner',
    skills: ['algebra'],
  },
  {
    id: 'gre-ft1-q1-ma-1',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one or more answers)',
    questionType: 'multiple-choice',
    prompt:
      'Which of the following could be the value of |x − 3| + |x + 2| for some real number x? Select all that apply.',
    options: choices('3', '4', '5', '6', '12'),
    correctAnswer: ['c', 'd', 'e'],
    explanation:
      'The expression is the sum of distances from x to 3 and to −2, which is at least 5 (the distance between 3 and −2), with equality for −2 ≤ x ≤ 3, and it takes every value above 5 (e.g. x = 3.5 gives 6; x = 6.5 gives 12). So 3 and 4 are impossible.',
    difficulty: 'advanced',
    skills: ['algebra', 'number properties'],
  },
  {
    id: 'gre-ft1-q1-ne-1',
    sectionId: 'quant',
    taskType: 'Numeric Entry',
    questionType: 'numeric',
    prompt:
      'The average (arithmetic mean) of five numbers is 12. When one of the numbers is removed, the average of the remaining four numbers is 10. What number was removed?',
    acceptedAnswers: ['20'],
    explanation:
      'Sum of five = 5 × 12 = 60; sum of four = 4 × 10 = 40; removed number = 60 − 40 = 20.',
    difficulty: 'beginner',
    skills: ['statistics', 'arithmetic'],
  },
  {
    id: 'gre-ft1-q1-ne-2',
    sectionId: 'quant',
    taskType: 'Numeric Entry',
    questionType: 'numeric',
    prompt:
      'The price of a shirt is increased by 20 percent, and the new price is then decreased by 25 percent. The final price is what percent of the original price? (Enter the number only.)',
    acceptedAnswers: ['90'],
    explanation: '1.20 × 0.75 = 0.90, so the final price is 90 percent of the original.',
    difficulty: 'intermediate',
    skills: ['percentages'],
  },
]);

// ---------- Verbal Reasoning — Section 2 (15) ----------
const V2 = defineQuestions(d, [
  {
    id: 'gre-ft1-v2-tc-1',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      'Although the documentary claims to be ______, its selective editing and one-sided interviews reveal a clear agenda.',
    options: choices('impartial', 'polemical', 'lengthy', 'experimental', 'sentimental'),
    correctAnswer: 'a',
    explanation:
      '"Although" contrasts the claim with "a clear agenda", so the documentary claims to be unbiased: "impartial". "Polemical" would agree with, not contrast with, the agenda.',
    difficulty: 'beginner',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-ft1-v2-tc-2',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "The architect's designs, once dismissed as ______, now seem prescient: the energy-saving features she championed have become standard in new construction.",
    options: choices('forward-looking', 'impractical', 'influential', 'conventional', 'admirable'),
    correctAnswer: 'b',
    explanation:
      '"Dismissed" requires a negative judgment that later proved wrong once the features became standard: "impractical". "Forward-looking", "influential" and "admirable" are not dismissive; "conventional" is contradicted by features that only later became standard.',
    difficulty: 'intermediate',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-ft1-v2-tc-3',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "So ______ was the negotiator's manner that even her opponents, who disagreed with every one of her proposals, praised her courtesy.",
    options: choices('urbane', 'abrasive', 'evasive', 'diffident', 'capricious'),
    correctAnswer: 'a',
    explanation:
      'Opponents "praised her courtesy", so her manner was polished and courteous: "urbane". "Abrasive" is the opposite; the others do not concern courtesy.',
    difficulty: 'advanced',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-ft1-v2-tc-4',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "The theory's appeal lay in its ______: it accounted for a bewildering variety of phenomena using only two simple principles.",
    options: choices('parsimony', 'novelty', 'obscurity', 'complexity', 'popularity'),
    correctAnswer: 'a',
    explanation:
      'The colon introduces an explanation: explaining much with "only two simple principles" is economy of explanation, "parsimony". "Complexity" is the opposite.',
    difficulty: 'advanced',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-ft1-v2-se-1',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `The critic's review was unusually ______, praising almost every aspect of the production.\n\n${SE_DIRECTIONS}`,
    options: choices('laudatory', 'complimentary', 'scathing', 'cursory', 'ambivalent', 'detached'),
    correctAnswer: ['a', 'b'],
    explanation:
      'A review "praising almost every aspect" is full of praise: "laudatory" and "complimentary". "Scathing" is the opposite.',
    difficulty: 'beginner',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-ft1-v2-se-2',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `Far from being ______, the scientist was known for revising her views whenever new evidence emerged.\n\n${SE_DIRECTIONS}`,
    options: choices('dogmatic', 'doctrinaire', 'flexible', 'open-minded', 'prolific', 'reclusive'),
    correctAnswer: ['a', 'b'],
    explanation:
      '"Far from being" signals the opposite of readily revising one\'s views: rigidly attached to fixed beliefs, "dogmatic" and "doctrinaire". "Flexible" and "open-minded" describe what she actually was.',
    difficulty: 'intermediate',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-ft1-v2-se-3',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `The town's economy, long dependent on a single factory, proved ______ when the plant closed, and within a year many shops had shut their doors.\n\n${SE_DIRECTIONS}`,
    options: choices('fragile', 'vulnerable', 'resilient', 'robust', 'diversified', 'prosperous'),
    correctAnswer: ['a', 'b'],
    explanation:
      'Dependence on one factory and shops closing within a year show the economy was easily damaged: "fragile" and "vulnerable". "Resilient" and "robust" contradict the outcome; "diversified" contradicts "dependent on a single factory".',
    difficulty: 'beginner',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-ft1-v2-se-4',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `Although the manual was meant to clarify the procedure, its ______ instructions left most readers more confused than before.\n\n${SE_DIRECTIONS}`,
    options: choices(
      'convoluted',
      'tortuous',
      'succinct',
      'straightforward',
      'illustrated',
      'authoritative',
    ),
    correctAnswer: ['a', 'b'],
    explanation:
      '"Although … meant to clarify" contrasts with confusing readers, so the instructions were overly complicated: "convoluted" and "tortuous". "Succinct" and "straightforward" would clarify.',
    difficulty: 'advanced',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-ft1-v2-rc-1',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft1-serials',
    questionType: 'single-choice',
    prompt:
      'The sentence "But serialization also imposed a discipline" functions in the passage to',
    options: choices(
      'introduce a consideration that complicates a criticism described in the previous sentence',
      'concede that the criticism described in the previous sentence is fully justified',
      'summarize the evidence presented in the rest of the passage',
      'state a conclusion that the author goes on to reject',
      'offer an example of the digressions mentioned in the first sentence',
    ),
    correctAnswer: 'a',
    explanation:
      '"But" turns from the criticism (hurried authors, digressions) to a counter-consideration that the rest of the passage develops.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'inference'],
  },
  {
    id: 'gre-ft1-v2-rc-2',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft1-serials',
    questionType: 'multiple-choice',
    prompt: `The passage suggests which of the following about novels first published in installments? ${SELECT_ALL}`,
    options: choices(
      'Their authors could not alter installments that had already been printed.',
      'Readers’ responses could influence how a story developed.',
      'Some of their apparently careless features may have been intentional.',
    ),
    correctAnswer: ['a', 'b', 'c'],
    explanation:
      'A: authors "could not revise earlier installments once they were printed". B: readers’ letters "prompted adjustments". C: the final sentence says such features "may … reflect deliberate responses". All three are supported.',
    difficulty: 'advanced',
    skills: ['reading comprehension', 'inference'],
  },
  {
    id: 'gre-ft1-v2-rc-3',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft1-pollinators',
    questionType: 'single-choice',
    prompt: 'The primary purpose of the passage is to',
    options: choices(
      'describe research that revises an assumption about crop pollination and consider what that research implies',
      'argue that farmers should replace managed honeybees with wild pollinators',
      'explain how managed honeybee hives are moved between farms',
      'catalogue the insect species that pollinate major crops',
      'criticize farmers for leaving land around their fields uncultivated',
    ),
    correctAnswer: 'a',
    explanation:
      'Paragraph 1 states the older assumption, paragraph 2 the complicating research, paragraph 3 its implications. B is explicitly rejected ("do not show that honeybees are dispensable"); E reverses the author’s view.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'main idea'],
  },
  {
    id: 'gre-ft1-v2-rc-4',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft1-pollinators',
    questionType: 'single-choice',
    prompt:
      'The author mentions that hives "could be trucked from orchard to orchard, rented by the week and counted" primarily in order to',
    options: choices(
      'suggest a reason that honeybees received most of the attention and credit',
      'show that honeybees are more effective pollinators than wild insects',
      'criticize the commercial practices of beekeepers',
      'explain why some crops set more fruit than others',
      'argue that wild insects should also be managed commercially',
    ),
    correctAnswer: 'a',
    explanation:
      'The sentence ends "which made honeybees easy to study and easy to credit": the convenience of managed hives explains why they dominated attention, not that they were more effective.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'inference'],
  },
  {
    id: 'gre-ft1-v2-rc-5',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft1-pollinators',
    questionType: 'multiple-choice',
    prompt: `Which of the following does the passage present as a possible explanation for why wild insects raise fruit set even where honeybees are abundant? ${SELECT_ALL}`,
    options: choices(
      'Some wild species move between rows of plants.',
      'Wild insects outnumber honeybees in most large plantings.',
      'Different species forage under different conditions.',
    ),
    correctAnswer: ['a', 'c'],
    explanation:
      'A and C are the two explanations the passage proposes. B is contradicted: "in many large plantings, wild insects are too few to do the job alone".',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'inference'],
  },
  {
    id: 'gre-ft1-v2-rc-6',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft1-library',
    questionType: 'single-choice',
    prompt:
      'Which of the following, if true, most seriously weakens the library board’s conclusion?',
    options: choices(
      'During the same year, the city’s schools began requiring every student to hold a public library card in order to use a new online homework service.',
      'Libraries in neighboring cities that did not change their hours saw little change in the number of new cards issued.',
      'The extended hours increased the library system’s staffing costs.',
      'Cardholders who visit in the evening borrow more books per visit than those who visit in the morning.',
      'Before the change, Marlow’s libraries closed earlier than most other public buildings in the city.',
    ),
    correctAnswer: 'a',
    explanation:
      'A offers an alternative cause for the rise in new cards, undermining the claim that longer hours were responsible. B strengthens the conclusion; C, D and E do not bear on what caused the increase.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'argument'],
  },
  {
    id: 'gre-ft1-v2-rc-7',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-ft1-maps',
    questionType: 'single-choice',
    prompt: 'In the passage, the author is primarily concerned with',
    options: choices(
      'offering an alternative explanation for a feature of early printed maps',
      'defending the accuracy of early printed maps',
      'criticizing ship pilots for the information they supplied',
      'describing the techniques used to print early maps',
      'arguing that inland regions were largely unknown to their inhabitants',
    ),
    correctAnswer: 'a',
    explanation:
      'The author rejects the "indifference" reading and proposes "a more likely explanation" based on how information reached mapmakers.',
    difficulty: 'beginner',
    skills: ['reading comprehension', 'main idea'],
  },
]);

// ---------- Quantitative Reasoning — Section 2 (15) ----------
const Q2 = defineQuestions(d, [
  {
    id: 'gre-ft1-q2-qc-1',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt:
      'Quantity A: the number of positive divisors of 36\nQuantity B: the number of positive divisors of 48',
    options: QC,
    correctAnswer: 'b',
    explanation:
      '36 = 2² × 3² has (2 + 1)(2 + 1) = 9 divisors; 48 = 2⁴ × 3 has (4 + 1)(1 + 1) = 10 divisors.',
    difficulty: 'intermediate',
    skills: ['number properties', 'quantitative comparison'],
  },
  {
    id: 'gre-ft1-q2-qc-2',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt: '0 < x < 1\n\nQuantity A: √x\nQuantity B: x',
    options: QC,
    correctAnswer: 'a',
    explanation:
      'For 0 < x < 1, √x > 0 and √x < 1, so x = √x · √x < √x. For example, x = 0.25 gives √x = 0.5 > 0.25.',
    difficulty: 'intermediate',
    skills: ['number properties', 'quantitative comparison'],
  },
  {
    id: 'gre-ft1-q2-qc-3',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt:
      'In triangle PQR, angle P measures 50° and angle Q measures 60°.\n\nQuantity A: the length of side QR\nQuantity B: the length of side PQ',
    options: QC,
    correctAnswer: 'b',
    explanation:
      'Angle R = 180° − 50° − 60° = 70°. Side QR is opposite angle P (50°) and side PQ is opposite angle R (70°). The larger angle is opposite the longer side, so PQ > QR.',
    difficulty: 'intermediate',
    skills: ['geometry', 'quantitative comparison'],
  },
  {
    id: 'gre-ft1-q2-qc-4',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt:
      'k is a positive integer.\n\nQuantity A: the remainder when k² + k is divided by 2\nQuantity B: 0',
    options: QC,
    correctAnswer: 'c',
    explanation:
      'k² + k = k(k + 1) is a product of consecutive integers, one of which is even, so it is always divisible by 2 and the remainder is 0.',
    difficulty: 'intermediate',
    skills: ['number properties', 'quantitative comparison'],
  },
  {
    id: 'gre-ft1-q2-qc-5',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt: 'a and b are positive numbers, and a + b = 1.\n\nQuantity A: ab\nQuantity B: 1/4',
    options: QC,
    correctAnswer: 'd',
    explanation:
      'ab = a(1 − a) = 1/4 − (a − 1/2)². If a = b = 1/2, ab = 1/4 (equal); if a = 0.1, ab = 0.09 < 1/4 (B greater). Because both outcomes are possible, the relationship cannot be determined.',
    difficulty: 'advanced',
    skills: ['algebra', 'quantitative comparison'],
  },
  {
    id: 'gre-ft1-q2-mc-1',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt:
      'In how many different ways can a committee of 3 people be chosen from a group of 7 people?',
    options: choices('21', '35', '42', '105', '210'),
    correctAnswer: 'b',
    explanation: 'Order does not matter: C(7, 3) = (7 × 6 × 5)/(3 × 2 × 1) = 210/6 = 35.',
    difficulty: 'beginner',
    skills: ['counting'],
  },
  {
    id: 'gre-ft1-q2-mc-2',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt:
      'A circle is inscribed in a square whose sides have length 10. What is the area of the region inside the square but outside the circle?',
    options: choices('100 − 100π', '100 − 50π', '100 − 25π', '100 − 10π', '75π'),
    correctAnswer: 'c',
    explanation:
      'The circle’s diameter equals the side, 10, so its radius is 5 and its area is 25π. Square area = 100, so the region is 100 − 25π.',
    difficulty: 'beginner',
    skills: ['geometry'],
  },
  {
    id: 'gre-ft1-q2-mc-3',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt: 'If 2ˣ · 4ˣ⁺¹ = 2¹¹, what is the value of x?',
    options: choices('2', '3', '4', '5', '9/2'),
    correctAnswer: 'b',
    explanation: '4ˣ⁺¹ = 2²ˣ⁺², so the left side is 2³ˣ⁺². Then 3x + 2 = 11 and x = 3.',
    difficulty: 'intermediate',
    skills: ['algebra'],
  },
  {
    id: 'gre-ft1-q2-mc-4',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt:
      'A solution is 30 percent acid by volume. How many liters of pure water must be added to 20 liters of this solution to produce a solution that is 12 percent acid by volume?',
    options: choices('10', '20', '25', '30', '50'),
    correctAnswer: 'd',
    explanation:
      'Acid = 0.30 × 20 = 6 liters, which stays fixed. 6 / (20 + w) = 0.12 gives 20 + w = 50, so w = 30.',
    difficulty: 'intermediate',
    skills: ['percentages', 'algebra'],
  },
  {
    id: 'gre-ft1-q2-ma-1',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one or more answers)',
    questionType: 'multiple-choice',
    prompt:
      'The integer n is divisible by both 6 and 15. Which of the following must also be divisors of n? Select all that apply.',
    options: choices('4', '5', '9', '10', '30', '45'),
    correctAnswer: ['b', 'd', 'e'],
    explanation:
      'n must be a multiple of lcm(6, 15) = 30, and n = 30 is possible. So the divisors that must hold are the divisors of 30: 5, 10 and 30. 4, 9 and 45 do not divide 30.',
    difficulty: 'intermediate',
    skills: ['number properties'],
  },
  {
    id: 'gre-ft1-q2-ma-2',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one or more answers)',
    questionType: 'multiple-choice',
    prompt:
      'Which of the following values of x satisfy the inequality x² − 5x + 6 < 0? Select all that apply.',
    options: choices('2', '2.1', '2.5', '2.99', '3', '3.5'),
    correctAnswer: ['b', 'c', 'd'],
    explanation:
      'x² − 5x + 6 = (x − 2)(x − 3), which is negative exactly when 2 < x < 3. The endpoints give 0, which is not less than 0.',
    difficulty: 'intermediate',
    skills: ['algebra'],
  },
  {
    id: 'gre-ft1-q2-ne-1',
    sectionId: 'quant',
    taskType: 'Numeric Entry',
    questionType: 'numeric',
    prompt:
      'What is the sum of all the integers from 1 to 50, inclusive, that are NOT multiples of 5?',
    acceptedAnswers: ['1000'],
    explanation:
      'Sum of 1 to 50 = 50 × 51 / 2 = 1,275. Multiples of 5: 5 + 10 + … + 50 = 5 × (1 + … + 10) = 5 × 55 = 275. 1,275 − 275 = 1,000.',
    difficulty: 'intermediate',
    skills: ['arithmetic', 'number properties'],
  },
  {
    id: 'gre-ft1-q2-di-1',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    passageId: 'gre-ft1-revenue',
    questionType: 'single-choice',
    prompt: 'Which product line had the greatest percent increase in revenue from 2022 to 2023?',
    options: choices(
      'Apparel',
      'Footwear',
      'Accessories',
      'Outdoor gear',
      'Apparel and Footwear (tied)',
    ),
    correctAnswer: 'd',
    explanation:
      'Apparel: 10/40 = 25%. Footwear: 5/25 = 20%. Accessories: −4/20 = −20%. Outdoor gear: 9/15 = 60%.',
    difficulty: 'beginner',
    skills: ['data interpretation', 'percentages'],
  },
  {
    id: 'gre-ft1-q2-di-2',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    passageId: 'gre-ft1-revenue',
    questionType: 'single-choice',
    prompt: 'In 2023, Apparel accounted for approximately what percent of total revenue?',
    options: choices('33%', '38%', '42%', '50%', '55%'),
    correctAnswer: 'c',
    explanation: '50 / 120 ≈ 0.417, or about 42%.',
    difficulty: 'beginner',
    skills: ['data interpretation', 'percentages'],
  },
  {
    id: 'gre-ft1-q2-di-3',
    sectionId: 'quant',
    taskType: 'Numeric Entry',
    passageId: 'gre-ft1-revenue',
    questionType: 'numeric',
    prompt:
      'If Accessories revenue decreases from 2023 to 2024 by the same percent as it did from 2022 to 2023, what will Accessories revenue be in 2024, in millions of dollars?',
    acceptedAnswers: ['12.8'],
    explanation:
      'The 2022→2023 change was (16 − 20)/20 = −20%. Applying the same decrease: 16 × 0.80 = 12.8.',
    difficulty: 'intermediate',
    skills: ['data interpretation', 'percentages'],
  },
]);

export const GRE_FT1_QUESTIONS = [...AW, ...V1, ...Q1, ...V2, ...Q2];

export const GRE_FT1_FORM = defineForm({
  id: FORM_ID,
  examId: 'gre',
  blueprintId: 'gre-general-2023',
  title: 'GRE General Full-Length Mock Test 1',
  description:
    'A complete, original GRE General Test: one Analyze an Issue task, two Verbal Reasoning sections (12 + 15 questions) and two Quantitative Reasoning sections (12 + 15 questions), each with its own official time limit.',
  kind: 'full-length',
  timingNote:
    'Official GRE timing (ETS): Writing 30 min; Verbal 18 + 23 min; Quantitative 21 + 26 min. The real Verbal and Quantitative measures are section-level adaptive; this form is fixed.',
  segments: [
    {
      id: 'gre-ft1-aw',
      title: 'Analytical Writing — Analyze an Issue',
      sectionId: 'analytical-writing',
      minutes: 30,
      questions: AW,
    },
    {
      id: 'gre-ft1-v1',
      title: 'Verbal Reasoning — Section 1',
      sectionId: 'verbal',
      minutes: 18,
      questions: V1,
    },
    {
      id: 'gre-ft1-q1',
      title: 'Quantitative Reasoning — Section 1',
      sectionId: 'quant',
      minutes: 21,
      questions: Q1,
    },
    {
      id: 'gre-ft1-v2',
      title: 'Verbal Reasoning — Section 2',
      sectionId: 'verbal',
      minutes: 23,
      questions: V2,
    },
    {
      id: 'gre-ft1-q2',
      title: 'Quantitative Reasoning — Section 2',
      sectionId: 'quant',
      minutes: 26,
      questions: Q2,
    },
  ],
});
