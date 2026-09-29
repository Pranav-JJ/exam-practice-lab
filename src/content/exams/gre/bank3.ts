import { choices, defineQuestions, originalPassage } from '../../shared/define';
import { RUBRICS } from '../../shared/rubrics';

// GRE practice bank 3: 60 original items for random practice. All content is authored for this app.
export const GRE_B3_PASSAGES = [
  originalPassage(
    'gre-b3-seeds',
    'Dormant Seeds in the Desert',
    `In deserts where rainfall varies widely from year to year, many annual plants produce seeds that do not all germinate at the first opportunity. Even after a heavy rain, a portion of the seeds in the soil remains dormant, sometimes for several years. At first glance this seems wasteful: a seed that stays dormant in a wet year forgoes the best conditions it may ever encounter.

Ecologists interpret the behavior as a form of risk spreading. A rain heavy enough to trigger germination is not always followed by enough further rain for seedlings to mature and produce seeds of their own. If every seed germinated after the first good rain, a single false start could eliminate the population's entire reserve. By keeping some seeds in the soil, a plant sacrifices some reproduction in favorable years in exchange for protection against catastrophe in unfavorable ones. Consistent with this interpretation, studies have found that species whose seedlings are least likely to survive a dry spell tend to keep the largest fraction of their seeds dormant.`,
  ),
  originalPassage(
    'gre-b3-clocks',
    'Railway Time',
    `Before the late nineteenth century, most towns set their clocks by the sun, so that noon fell at a slightly different moment in each town, depending on its longitude. The spread of railways made this arrangement awkward: a timetable that listed departures in dozens of local times was difficult to print and easy to misread. Railway companies therefore adopted standard times for their own operations, and national governments eventually made similar standards official.

Accounts of this change often present it as the inevitable triumph of efficiency. The historical record suggests a more contested process. In some towns, public clocks displayed two minute hands, one for local and one for railway time, for years after the railways had adopted a standard. Critics objected that time belonged to the sun rather than to a company, and a number of towns kept local time for civic purposes long after travelers had abandoned it. Standard time did prevail, but its adoption depended less on the obvious advantages it offered than on the gradual accumulation of institutions—schools, courts, telegraph offices—that found it convenient to follow the railways' lead.`,
  ),
  originalPassage(
    'gre-b3-puns',
    'Translating Jokes',
    `Translators of comic writing face a difficulty that translators of other prose meet less often: much humor depends on features of a particular language, such as puns, rhymes and double meanings, that do not survive a change of words. A translator who renders a pun literally preserves the author's words but loses the joke, and a footnote explaining what was funny in the original rarely makes a reader laugh.

Some translators therefore replace an untranslatable joke with a different joke in the new language, one that serves the same purpose in the scene. Purists object that this substitutes the translator's invention for the author's. The objection assumes, however, that an author's words are more essential to a comic work than its effects. For a writer whose aim was to amuse, a translation that is accurate but never funny may be the less faithful of the two.`,
  ),
  originalPassage(
    'gre-b3-plans',
    'A Third Subscription Plan',
    `A software company offered two subscription plans: Basic at $10 per month and Premium at $25 per month. Most new customers chose Basic. The company then added a third plan, Enterprise, at $60 per month, leaving the prices and features of the other two plans unchanged. Over the next quarter, very few customers chose Enterprise, but the share of new customers choosing Premium rose from 30 percent to 45 percent. The company's marketing director concludes that the presence of the expensive Enterprise plan made Premium seem like a moderate, reasonable choice, and recommends keeping Enterprise on the price list even though it earns little revenue directly.`,
  ),
  originalPassage(
    'gre-b3-rain',
    'Rainfall at Two Stations',
    `Monthly rainfall, in millimeters, recorded at two weather stations during the first six months of a year:

Month  | Station P | Station Q
Jan    |    80     |    55
Feb    |    65     |    60
Mar    |    70     |    90
Apr    |    45     |    75
May    |    30     |    50
Jun    |    20     |    30
Total  |   310     |   360`,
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

const d = { examId: 'gre', blueprintId: 'gre-general-2023' };

// ---------- Analytical Writing (2) ----------
const AW = defineQuestions(d, [
  {
    id: 'gre-b3-aw-issue-1',
    sectionId: 'analytical-writing',
    taskType: 'Analyze an Issue',
    questionType: 'writing',
    prompt:
      'Claim: Museums would serve the public better by displaying a small number of objects explained in depth than by displaying as much of their collections as possible.\n\nWrite a response in which you discuss the extent to which you agree or disagree with the claim. In developing and supporting your position, consider ways in which the claim might or might not hold true, and explain how those considerations shape your position.',
    rubric: RUBRICS.greIssue,
    minWords: 300,
    difficulty: 'advanced',
    skills: ['argument', 'analytical writing'],
  },
  {
    id: 'gre-b3-aw-issue-2',
    sectionId: 'analytical-writing',
    taskType: 'Analyze an Issue',
    questionType: 'writing',
    prompt:
      'Policy: Employers should be required to state the salary range for every job they advertise.\n\nWrite a response in which you discuss your views on the policy and explain your reasoning for the position you take. In developing and supporting your position, consider the likely consequences of carrying out the policy and explain how those consequences shape your position.',
    rubric: RUBRICS.greIssue,
    minWords: 300,
    difficulty: 'advanced',
    skills: ['argument', 'analytical writing'],
  },
]);

// ---------- Text Completion (8) ----------
const TC = defineQuestions(d, [
  {
    id: 'gre-b3-v-tc-1',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "The reviewer found the novel's plot ______: every twist could be predicted from the first chapter.",
    options: choices('labyrinthine', 'hackneyed', 'harrowing', 'subtle', 'whimsical'),
    correctAnswer: 'b',
    explanation:
      'A plot whose every twist is predictable is stale and overused: "hackneyed". "Labyrinthine" and "subtle" suggest the opposite.',
    difficulty: 'beginner',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-b3-v-tc-2',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "Even the scientist's rivals conceded that her experimental technique was ______, though they disputed her interpretation of the results.",
    options: choices('slipshod', 'derivative', 'impeccable', 'controversial', 'outdated'),
    correctAnswer: 'c',
    explanation:
      '"Even … rivals conceded" signals praise, and "though they disputed" contrasts it with criticism of her interpretation: the technique was "impeccable". The other choices are criticisms rivals would not need to concede.',
    difficulty: 'beginner',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-b3-v-tc-3',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "Rather than ______ the controversy, the spokesperson's clumsy statement only prolonged it.",
    options: choices('defusing', 'fueling', 'reporting', 'provoking', 'recording'),
    correctAnswer: 'a',
    explanation:
      '"Rather than" contrasts the intended effect with "only prolonged it", so the statement was meant to calm the controversy: "defusing". "Fueling" and "provoking" match prolonging rather than contrasting with it.',
    difficulty: 'beginner',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-b3-v-tc-4',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "The explorer's journals are strikingly ______, recording distances, temperatures and supplies in detail but saying almost nothing about her own feelings, even in moments of great danger.",
    options: choices('effusive', 'fanciful', 'confessional', 'fragmentary', 'dispassionate'),
    correctAnswer: 'e',
    explanation:
      'Detailed facts with almost no feeling, even in danger, describe writing free of emotion: "dispassionate". "Effusive" and "confessional" are opposites; "fragmentary" is contradicted by "in detail".',
    difficulty: 'intermediate',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-b3-v-tc-5',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      'Because the evidence for the hypothesis is largely ______, relying on a few striking cases rather than on systematic study, many researchers remain unconvinced.',
    options: choices('quantitative', 'conclusive', 'recent', 'anecdotal', 'peer-reviewed'),
    correctAnswer: 'd',
    explanation:
      'Evidence resting on "a few striking cases rather than … systematic study" is "anecdotal", which explains why researchers are unconvinced.',
    difficulty: 'beginner',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-b3-v-tc-6',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "The mayor's ______ in the face of the crisis—she issued no statements and made no decisions for nearly a week—drew criticism from both parties.",
    options: choices('decisiveness', 'candor', 'inertia', 'bravado', 'compassion'),
    correctAnswer: 'c',
    explanation:
      'The dashes define the blank: no statements and no decisions for a week is a failure to act, "inertia". "Decisiveness" and "bravado" are contradicted.',
    difficulty: 'intermediate',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-b3-v-tc-7',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "Once considered ______, the beetle is now recognized as a serious threat to the region's forests, having spread rapidly over the past decade.",
    options: choices('innocuous', 'invasive', 'ubiquitous', 'herbivorous', 'nocturnal'),
    correctAnswer: 'a',
    explanation:
      '"Once considered" contrasts with "now recognized as a serious threat", so the beetle was thought harmless: "innocuous". "Invasive" agrees with the later view rather than contrasting with it; "ubiquitous" clashes with its recent spread; "herbivorous" and "nocturnal" are not opposed to being a threat.',
    difficulty: 'intermediate',
    skills: ['text completion', 'vocabulary'],
  },
  {
    id: 'gre-b3-v-tc-8',
    sectionId: 'verbal',
    taskType: 'Text Completion',
    questionType: 'single-choice',
    prompt:
      "Generations of students have found the philosopher's work ______: her arguments are compressed and full of technical terms she never defines.",
    options: choices('accessible', 'impenetrable', 'derivative', 'polemical', 'ephemeral'),
    correctAnswer: 'b',
    explanation:
      'Compressed arguments and undefined terms make a text very hard to understand: "impenetrable". "Accessible" is the opposite; the others are not explained by the colon.',
    difficulty: 'intermediate',
    skills: ['text completion', 'vocabulary'],
  },
]);

// ---------- Sentence Equivalence (8) ----------
const SE = defineQuestions(d, [
  {
    id: 'gre-b3-v-se-1',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `The critic argued that the film's ending was ______, tacked on to satisfy audiences rather than growing naturally out of the story.\n\n${SE_DIRECTIONS}`,
    options: choices(
      'contrived',
      'inevitable',
      'artificial',
      'ambiguous',
      'poignant',
      'understated',
    ),
    correctAnswer: ['a', 'c'],
    explanation:
      'An ending "tacked on" instead of "growing naturally" is forced: "contrived" and "artificial". "Inevitable" is the opposite; "ambiguous", "poignant" and "understated" do not capture the complaint.',
    difficulty: 'intermediate',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-b3-v-se-2',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `Though the company's quarterly profits were ______, analysts warned that its long-term prospects were poor.\n\n${SE_DIRECTIONS}`,
    options: choices('meager', 'robust', 'dismal', 'healthy', 'stagnant', 'unreported'),
    correctAnswer: ['b', 'd'],
    explanation:
      '"Though" contrasts current profits with poor prospects, so profits were strong: "robust" and "healthy". "Meager", "dismal" and "stagnant" would agree with the warning.',
    difficulty: 'beginner',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-b3-v-se-3',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `The assembly instructions were so ______ that even first-time buyers finished building the shelf in minutes.\n\n${SE_DIRECTIONS}`,
    options: choices('opaque', 'perspicuous', 'lucid', 'lengthy', 'technical', 'ambiguous'),
    correctAnswer: ['b', 'c'],
    explanation:
      'Quick success by novices shows the instructions were easy to follow: "perspicuous" and "lucid" (clearly expressed). "Opaque" and "ambiguous" are opposites.',
    difficulty: 'advanced',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-b3-v-se-4',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `Her ______ with the project's budget—she questioned every expense, however small—earned her a reputation as the most careful manager in the firm.\n\n${SE_DIRECTIONS}`,
    options: choices(
      'carelessness',
      'generosity',
      'impatience',
      'parsimony',
      'ambivalence',
      'frugality',
    ),
    correctAnswer: ['d', 'f'],
    explanation:
      'Questioning every small expense shows extreme reluctance to spend: "parsimony" and "frugality". "Carelessness" and "generosity" contradict the description.',
    difficulty: 'intermediate',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-b3-v-se-5',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `The senator's speech was more ______ than substantive, full of stirring phrases but offering few concrete proposals.\n\n${SE_DIRECTIONS}`,
    options: choices(
      'grandiloquent',
      'technical',
      'measured',
      'bombastic',
      'detailed',
      'conciliatory',
    ),
    correctAnswer: ['a', 'd'],
    explanation:
      'Stirring phrases without substance describe inflated, high-sounding language: "grandiloquent" and "bombastic". "Technical" and "detailed" would be substantive; "measured" and "conciliatory" describe tone, not empty rhetoric.',
    difficulty: 'advanced',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-b3-v-se-6',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `Although the researchers had expected the treatment to have a dramatic effect, the improvement they observed was ______, barely distinguishable from the result in the untreated control group.\n\n${SE_DIRECTIONS}`,
    options: choices(
      'negligible',
      'marginal',
      'substantial',
      'sudden',
      'permanent',
      'controversial',
    ),
    correctAnswer: ['a', 'b'],
    explanation:
      '"Although … dramatic" and "barely distinguishable from the … control group" call for an improvement so slight as to be almost nothing: "negligible" and "marginal" both give that meaning. "Substantial" matches the expectation rather than contrasting with it; "sudden", "permanent" and "controversial" do not describe size.',
    difficulty: 'beginner',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-b3-v-se-7',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `The archive's holdings on the company's early years are ______: only a handful of letters survive from its first decade.\n\n${SE_DIRECTIONS}`,
    options: choices('voluminous', 'sparse', 'meager', 'catalogued', 'inaccessible', 'authentic'),
    correctAnswer: ['b', 'c'],
    explanation:
      '"Only a handful of letters" defines the blank: "sparse" and "meager". "Voluminous" is the opposite; "inaccessible" concerns access, not quantity.',
    difficulty: 'beginner',
    skills: ['sentence equivalence', 'vocabulary'],
  },
  {
    id: 'gre-b3-v-se-8',
    sectionId: 'verbal',
    taskType: 'Sentence Equivalence',
    questionType: 'multiple-choice',
    selectCount: 2,
    prompt: `The guide was praised for her ______ knowledge of local history; no question from the visitors seemed to stump her.\n\n${SE_DIRECTIONS}`,
    options: choices(
      'superficial',
      'idiosyncratic',
      'encyclopedic',
      'outdated',
      'secondhand',
      'comprehensive',
    ),
    correctAnswer: ['c', 'f'],
    explanation:
      'Being able to answer any question shows broad, complete knowledge: "encyclopedic" and "comprehensive". "Superficial" is the opposite.',
    difficulty: 'intermediate',
    skills: ['sentence equivalence', 'vocabulary'],
  },
]);

// ---------- Reading Comprehension (12) ----------
const RC = defineQuestions(d, [
  {
    id: 'gre-b3-v-rc-1',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-b3-seeds',
    questionType: 'single-choice',
    prompt: 'The primary purpose of the passage is to',
    options: choices(
      'explain a behavior of certain desert plants that might at first appear disadvantageous',
      'argue that desert annuals are poorly adapted to their environment',
      'describe how rainfall in deserts is measured',
      'compare the germination of desert plants with that of forest plants',
      'challenge an accepted ecological interpretation of seed dormancy',
    ),
    correctAnswer: 'a',
    explanation:
      'Paragraph 1 presents dormancy as seemingly "wasteful"; paragraph 2 explains it as risk spreading and cites supporting evidence. E reverses the passage, which endorses the interpretation.',
    difficulty: 'beginner',
    skills: ['reading comprehension', 'main idea'],
  },
  {
    id: 'gre-b3-v-rc-2',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-b3-seeds',
    questionType: 'single-choice',
    prompt: 'The final sentence of the passage functions primarily to',
    options: choices(
      'introduce a puzzle that the risk-spreading interpretation cannot explain',
      'offer evidence that supports the interpretation presented earlier in the paragraph',
      'qualify the claim made in the first paragraph that dormancy is wasteful',
      'summarize a competing theory of seed dormancy',
      'describe an exception to a general pattern',
    ),
    correctAnswer: 'b',
    explanation:
      '"Consistent with this interpretation" signals supporting evidence: species facing the greatest risk to seedlings hold back the most seeds, exactly as risk spreading predicts.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'function'],
  },
  {
    id: 'gre-b3-v-rc-3',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-b3-seeds',
    questionType: 'multiple-choice',
    prompt: `Based on the passage, a desert annual species would be expected to keep a relatively small fraction of its seeds dormant if ${SELECT_ALL}`,
    options: choices(
      'its seedlings can usually survive long dry spells',
      'rains heavy enough to trigger germination are almost always followed by enough further rain for seedlings to mature',
      'its seeds can remain alive in the soil for many years',
    ),
    correctAnswer: ['a', 'b'],
    explanation:
      'Dormancy is insurance against false starts. A: hardy seedlings mean little risk (the reverse of the final sentence). B: if good rains are reliably followed by more rain, false starts are rare. C: seed longevity makes dormancy possible but gives no reason to reduce it.',
    difficulty: 'advanced',
    skills: ['reading comprehension', 'inference'],
  },
  {
    id: 'gre-b3-v-rc-4',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-b3-clocks',
    questionType: 'single-choice',
    prompt: 'The author’s primary purpose is to',
    options: choices(
      'explain how nineteenth-century railway timetables were printed',
      'argue that the adoption of standard time was a mistake',
      'describe the astronomical basis of local solar time',
      'praise railway companies for introducing standard time',
      'complicate a common account of how standard time came to be adopted',
    ),
    correctAnswer: 'e',
    explanation:
      'The second paragraph rejects the "inevitable triumph of efficiency" story in favor of "a more contested process". B goes too far: the author says standard time "did prevail" without condemning it.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'main idea'],
  },
  {
    id: 'gre-b3-v-rc-5',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-b3-clocks',
    questionType: 'single-choice',
    prompt:
      'The author mentions public clocks that displayed two minute hands primarily in order to',
    options: choices(
      'show that clockmakers profited from the change to standard time',
      'suggest that railway time was less accurate than local time',
      'illustrate that local time continued to be used alongside railway time',
      'explain why timetables listing many local times were hard to read',
      'show that most towns rejected standard time',
    ),
    correctAnswer: 'c',
    explanation:
      'The clocks are the first example of the "contested process": for years both times were kept side by side. E overstates—the passage says "some towns".',
    difficulty: 'beginner',
    skills: ['reading comprehension', 'function'],
  },
  {
    id: 'gre-b3-v-rc-6',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-b3-clocks',
    questionType: 'single-choice',
    prompt:
      'According to the passage, which of the following contributed to the eventual adoption of standard time?',
    options: choices(
      'Critics’ arguments that time belonged to the sun',
      'The decision of institutions such as schools and courts to follow the railways’ practice',
      'The invention of more accurate clocks',
      'A decision by many towns to remove their public clocks',
      'Laws requiring towns to keep local solar time',
    ),
    correctAnswer: 'b',
    explanation:
      'The last sentence credits "the gradual accumulation of institutions—schools, courts, telegraph offices—that found it convenient to follow the railways’ lead". A worked against adoption; C, D and E are not mentioned.',
    difficulty: 'beginner',
    skills: ['reading comprehension', 'detail'],
  },
  {
    id: 'gre-b3-v-rc-7',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-b3-puns',
    questionType: 'single-choice',
    prompt: 'The passage is primarily concerned with',
    options: choices(
      'cataloguing the kinds of wordplay found in comic writing',
      'defending a translation practice against a particular objection',
      'arguing that comic writing cannot be translated',
      'explaining how footnotes are used in translations',
      'comparing the translation of comic works with that of tragic works',
    ),
    correctAnswer: 'b',
    explanation:
      'The passage describes replacing untranslatable jokes, states the purists’ objection, and argues that the objection rests on a questionable assumption. C is contradicted by the substitution strategy the author supports.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'main idea'],
  },
  {
    id: 'gre-b3-v-rc-8',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-b3-puns',
    questionType: 'single-choice',
    prompt: 'The author suggests that the purists’ objection',
    options: choices(
      'is shared by most translators of comic writing',
      'applies equally to the translation of all kinds of prose',
      'shows that footnotes are the best way to handle puns',
      'rests on an assumption about what matters most in a comic work',
      'has been refuted by studies of readers’ reactions',
    ),
    correctAnswer: 'd',
    explanation:
      'The author writes that "the objection assumes … that an author’s words are more essential to a comic work than its effects", and then challenges that assumption. The other choices are unsupported.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'inference'],
  },
  {
    id: 'gre-b3-v-rc-9',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-b3-puns',
    questionType: 'multiple-choice',
    prompt: `The passage presents which of the following as drawbacks of translating a pun literally? ${SELECT_ALL}`,
    options: choices(
      'The joke is usually lost.',
      'The author’s words are changed.',
      'A footnote explaining the joke seldom restores the humor.',
    ),
    correctAnswer: ['a', 'c'],
    explanation:
      'A literal rendering "loses the joke" (A), and an explanatory footnote "rarely makes a reader laugh" (C). B is wrong: a literal translation "preserves the author’s words".',
    difficulty: 'beginner',
    skills: ['reading comprehension', 'detail'],
  },
  {
    id: 'gre-b3-v-rc-10',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-b3-plans',
    questionType: 'single-choice',
    prompt:
      'Which of the following, if true, most seriously weakens the marketing director’s conclusion?',
    options: choices(
      'Enterprise includes features that few small businesses need.',
      'During the same quarter, the company ran a large advertising campaign that promoted only the Premium plan.',
      'Competing companies offer plans at similar prices.',
      'Customers who choose Premium renew their subscriptions more often than Basic customers do.',
      'Enterprise is advertised prominently on the company’s website.',
    ),
    correctAnswer: 'b',
    explanation:
      'B supplies an alternative cause for the rise in Premium’s share (an advertising campaign for Premium alone, which leaves prices and features unchanged), so Enterprise’s presence need not explain it. E, if anything, supports the idea that customers saw Enterprise; A, C and D do not bear on why Premium’s share rose.',
    difficulty: 'intermediate',
    skills: ['reading comprehension', 'argument'],
  },
  {
    id: 'gre-b3-v-rc-11',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-b3-plans',
    questionType: 'single-choice',
    prompt: 'The director’s conclusion depends on which of the following assumptions?',
    options: choices(
      'Enterprise will eventually attract many customers.',
      'Basic customers are dissatisfied with their plan.',
      'Premium earns more revenue per customer than Enterprise does.',
      'Premium customers are more likely than Basic customers to upgrade to Enterprise later.',
      'The increase in Premium’s share was not caused mainly by some other change during the same quarter.',
    ),
    correctAnswer: 'e',
    explanation:
      'The argument infers a cause from a before-and-after change; it fails if something else happening at the same time produced the increase. D concerns later upgrades, which the argument about initial plan choices never relies on. C is false by the prices given; A and B are not needed, since the director concedes Enterprise earns little and claims nothing about Basic customers’ satisfaction.',
    difficulty: 'advanced',
    skills: ['reading comprehension', 'argument'],
  },
  {
    id: 'gre-b3-v-rc-12',
    sectionId: 'verbal',
    taskType: 'Reading Comprehension',
    passageId: 'gre-b3-plans',
    questionType: 'multiple-choice',
    prompt: `According to the passage, which of the following was true after Enterprise was introduced? ${SELECT_ALL}`,
    options: choices(
      'Enterprise became the company’s most profitable plan.',
      'The prices of Basic and Premium did not change.',
      'Premium’s share of new customers rose by 15 percentage points.',
    ),
    correctAnswer: ['b', 'c'],
    explanation:
      'B: the company left "the prices and features of the other two plans unchanged". C: 45% − 30% = 15 percentage points. A is contradicted: Enterprise "earns little revenue directly".',
    difficulty: 'beginner',
    skills: ['reading comprehension', 'detail'],
  },
]);

// ---------- Quantitative Comparison (10) ----------
const QCS = defineQuestions(d, [
  {
    id: 'gre-b3-q-qc-1',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt: 'Quantity A: √50 − √32\nQuantity B: √2',
    options: QC,
    correctAnswer: 'c',
    explanation: '√50 = 5√2 and √32 = 4√2, so A = 5√2 − 4√2 = √2.',
    difficulty: 'intermediate',
    skills: ['arithmetic', 'roots', 'quantitative comparison'],
  },
  {
    id: 'gre-b3-q-qc-2',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt: 'n is a positive integer.\n\nQuantity A: (−2)²ⁿ\nQuantity B: −2²ⁿ',
    options: QC,
    correctAnswer: 'a',
    explanation:
      'In A the base is −2 raised to an even power, so A = 4ⁿ > 0. In B only 2 is raised to the power and then negated, so B = −4ⁿ < 0.',
    difficulty: 'intermediate',
    skills: ['exponents', 'quantitative comparison'],
  },
  {
    id: 'gre-b3-q-qc-3',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt:
      'In a class, 60 percent of the students are women. Of the women, 25 percent wear glasses; of the men, 40 percent wear glasses.\n\nQuantity A: the percent of all students in the class who wear glasses\nQuantity B: 32',
    options: QC,
    correctAnswer: 'b',
    explanation:
      'Weighted average: 0.60 × 25% + 0.40 × 40% = 15% + 16% = 31%, which is less than 32.',
    difficulty: 'intermediate',
    skills: ['percentages', 'weighted average', 'quantitative comparison'],
  },
  {
    id: 'gre-b3-q-qc-4',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt:
      'A circle is inscribed in a square.\n\nQuantity A: the ratio of the area of the circle to the area of the square\nQuantity B: 3/4',
    options: QC,
    correctAnswer: 'a',
    explanation:
      'If the radius is r, the square has side 2r. Ratio = πr²/(4r²) = π/4 ≈ 0.785, which is greater than 0.75.',
    difficulty: 'intermediate',
    skills: ['geometry', 'quantitative comparison'],
  },
  {
    id: 'gre-b3-q-qc-5',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt: 'xy < 0\n\nQuantity A: (x + y)²\nQuantity B: (x − y)²',
    options: QC,
    correctAnswer: 'b',
    explanation:
      'A − B = (x² + 2xy + y²) − (x² − 2xy + y²) = 4xy, which is negative. So B is greater.',
    difficulty: 'intermediate',
    skills: ['algebra', 'quantitative comparison'],
  },
  {
    id: 'gre-b3-q-qc-6',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt: 'x³ = x\n\nQuantity A: x\nQuantity B: 0',
    options: QC,
    correctAnswer: 'd',
    explanation:
      'x³ − x = x(x − 1)(x + 1) = 0, so x can be −1, 0 or 1. These give B greater, equal and A greater respectively. (Dividing both sides by x would wrongly discard x = 0.)',
    difficulty: 'intermediate',
    skills: ['algebra', 'quantitative comparison'],
  },
  {
    id: 'gre-b3-q-qc-7',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt:
      'A fair coin is tossed 3 times.\n\nQuantity A: the probability of getting exactly 1 head\nQuantity B: the probability of getting exactly 2 heads',
    options: QC,
    correctAnswer: 'c',
    explanation:
      'There are 8 equally likely outcomes. Exactly 1 head: HTT, THT, TTH = 3/8. Exactly 2 heads: HHT, HTH, THH = 3/8. They are equal.',
    difficulty: 'beginner',
    skills: ['probability', 'quantitative comparison'],
  },
  {
    id: 'gre-b3-q-qc-8',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt: 'a > b > 0\n\nQuantity A: (a + 1)/(b + 1)\nQuantity B: a/b',
    options: QC,
    correctAnswer: 'b',
    explanation:
      'Compare by cross-multiplying (both denominators positive): b(a + 1) vs a(b + 1), i.e. ab + b vs ab + a. Since a > b, the right side is larger, so a/b > (a + 1)/(b + 1). Example: a = 2, b = 1 gives 1.5 vs 2.',
    difficulty: 'advanced',
    skills: ['algebra', 'fractions', 'quantitative comparison'],
  },
  {
    id: 'gre-b3-q-qc-9',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt:
      'In triangle ABC, AB = AC and angle A measures 36°.\n\nQuantity A: the measure of angle B\nQuantity B: 70°',
    options: QC,
    correctAnswer: 'a',
    explanation:
      'Equal sides AB and AC mean angles B and C are equal: B = (180° − 36°)/2 = 72°, which is greater than 70°.',
    difficulty: 'beginner',
    skills: ['geometry', 'quantitative comparison'],
  },
  {
    id: 'gre-b3-q-qc-10',
    sectionId: 'quant',
    taskType: 'Quantitative Comparison',
    questionType: 'single-choice',
    prompt: 'm and n are positive integers, and m + n = 12.\n\nQuantity A: mn\nQuantity B: 30',
    options: QC,
    correctAnswer: 'd',
    explanation:
      'Possible products: 1 × 11 = 11, 2 × 10 = 20, 3 × 9 = 27, 4 × 8 = 32, 5 × 7 = 35, 6 × 6 = 36. Some are less than 30 and some greater.',
    difficulty: 'intermediate',
    skills: ['number properties', 'quantitative comparison'],
  },
]);

// ---------- Multiple Choice, one answer (10) ----------
const MC = defineQuestions(d, [
  {
    id: 'gre-b3-q-mc-1',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt: 'If 2x + 3y = 12 and 3x + 2y = 13, what is the value of x + y?',
    options: choices('4', '5', '6', '7', '25'),
    correctAnswer: 'b',
    explanation:
      'Add the equations: 5x + 5y = 25, so x + y = 5. (Solving fully gives x = 3, y = 2.)',
    difficulty: 'beginner',
    skills: ['algebra'],
  },
  {
    id: 'gre-b3-q-mc-2',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt: 'A right circular cylinder has radius 3 and height 8. What is its volume?',
    options: choices('18π', '24π', '36π', '48π', '72π'),
    correctAnswer: 'e',
    explanation: 'V = πr²h = π × 9 × 8 = 72π. (24π would result from using r instead of r².)',
    difficulty: 'beginner',
    skills: ['geometry'],
  },
  {
    id: 'gre-b3-q-mc-3',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt: 'How many positive integers less than 100 are divisible by 3 or by 5 (or both)?',
    options: choices('38', '42', '44', '46', '52'),
    correctAnswer: 'd',
    explanation:
      'Multiples of 3 below 100: 33. Multiples of 5: 19. Multiples of 15 (counted twice): 6. By inclusion–exclusion, 33 + 19 − 6 = 46.',
    difficulty: 'intermediate',
    skills: ['counting', 'number properties'],
  },
  {
    id: 'gre-b3-q-mc-4',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt:
      'Two different cards are drawn at random from five cards numbered 1, 2, 3, 4 and 5. What is the probability that the sum of the two numbers is even?',
    options: choices('1/5', '3/10', '2/5', '1/2', '3/5'),
    correctAnswer: 'c',
    explanation:
      'There are C(5, 2) = 10 equally likely pairs. The sum is even when both are odd (C(3, 2) = 3 pairs) or both are even (C(2, 2) = 1 pair): 4/10 = 2/5.',
    difficulty: 'intermediate',
    skills: ['probability', 'counting'],
  },
  {
    id: 'gre-b3-q-mc-5',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt:
      'Train X leaves a station at 9:00 a.m. traveling at 60 miles per hour. Train Y leaves the same station at 10:00 a.m. on a parallel track in the same direction at 80 miles per hour. At what time does train Y catch up with train X?',
    options: choices('11:30 a.m.', '12:00 noon', '12:30 p.m.', '1:00 p.m.', '2:00 p.m.'),
    correctAnswer: 'd',
    explanation:
      'At 10:00 train X is 60 miles ahead. Y closes the gap at 80 − 60 = 20 mph, taking 60/20 = 3 hours: 1:00 p.m. Check: X has gone 4 × 60 = 240 miles, Y 3 × 80 = 240 miles.',
    difficulty: 'intermediate',
    skills: ['rates', 'word problems'],
  },
  {
    id: 'gre-b3-q-mc-6',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt:
      'The average (arithmetic mean) of 4 numbers is 15, and the average of 6 other numbers is 20. What is the average of all 10 numbers?',
    options: choices('17.5', '18', '18.5', '19', '20'),
    correctAnswer: 'b',
    explanation:
      'Total = 4 × 15 + 6 × 20 = 60 + 120 = 180, so the average is 180/10 = 18. (17.5 is the unweighted average of 15 and 20.)',
    difficulty: 'beginner',
    skills: ['statistics', 'weighted average'],
  },
  {
    id: 'gre-b3-q-mc-7',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt:
      'In the xy-plane, what is the area of the triangle with vertices (0, 0), (6, 0) and (2, 5)?',
    options: choices('10', '11', '12', '13', '15'),
    correctAnswer: 'e',
    explanation:
      'Take the side on the x-axis as the base (length 6). The height is the y-coordinate of the third vertex, 5. Area = (6 × 5)/2 = 15.',
    difficulty: 'beginner',
    skills: ['coordinate geometry'],
  },
  {
    id: 'gre-b3-q-mc-8',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt: 'If f(x) = x² − 3x for all x, what is f(a + 1) − f(a)?',
    options: choices('2a − 2', '2a − 3', '2a + 1', 'a − 2', '−2'),
    correctAnswer: 'a',
    explanation:
      'f(a + 1) = (a + 1)² − 3(a + 1) = a² + 2a + 1 − 3a − 3 = a² − a − 2. Subtract f(a) = a² − 3a: (a² − a − 2) − (a² − 3a) = 2a − 2.',
    difficulty: 'intermediate',
    skills: ['algebra', 'functions'],
  },
  {
    id: 'gre-b3-q-mc-9',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    questionType: 'single-choice',
    prompt:
      'The ratio of boys to girls in a club is 3 to 5. After 6 more boys join and no one leaves, the ratio of boys to girls is 3 to 4. How many girls are in the club?',
    options: choices('20', '30', '35', '40', '45'),
    correctAnswer: 'd',
    explanation:
      'Let boys = 3k and girls = 5k. Then (3k + 6)/5k = 3/4, so 12k + 24 = 15k and k = 8. Girls = 40 (boys go from 24 to 30; 30:40 = 3:4).',
    difficulty: 'intermediate',
    skills: ['ratios', 'algebra'],
  },
  {
    id: 'gre-b3-q-di-1',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one answer)',
    passageId: 'gre-b3-rain',
    questionType: 'single-choice',
    prompt: 'What was the median monthly rainfall at Station P for the six months shown?',
    options: choices('55 mm', '57.5 mm', '62.5 mm', '65 mm', '67.5 mm'),
    correctAnswer: 'a',
    explanation:
      'In order: 20, 30, 45, 65, 70, 80. With six values the median is the average of the 3rd and 4th: (45 + 65)/2 = 55.',
    difficulty: 'beginner',
    skills: ['data interpretation', 'statistics'],
  },
]);

// ---------- Multiple Choice, one or more answers (5) ----------
const MA = defineQuestions(d, [
  {
    id: 'gre-b3-q-ma-1',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one or more answers)',
    questionType: 'multiple-choice',
    prompt: 'Which of the following values of x satisfy |2x − 1| < 5? Select all that apply.',
    options: choices('−3', '−2', '−1', '0', '2.5', '3'),
    correctAnswer: ['c', 'd', 'e'],
    explanation:
      '|2x − 1| < 5 means −5 < 2x − 1 < 5, so −4 < 2x < 6 and −2 < x < 3. The endpoints −2 and 3 give exactly 5, which is not less than 5.',
    difficulty: 'intermediate',
    skills: ['algebra', 'inequalities'],
  },
  {
    id: 'gre-b3-q-ma-2',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one or more answers)',
    questionType: 'multiple-choice',
    prompt:
      'A rectangle has area 24, and the length of each side is an integer. Which of the following could be the perimeter of the rectangle? Select all that apply.',
    options: choices('20', '22', '24', '28', '48', '50'),
    correctAnswer: ['a', 'b', 'd', 'f'],
    explanation:
      'Integer side pairs with product 24: 1 × 24 (perimeter 50), 2 × 12 (28), 3 × 8 (22), 4 × 6 (20). 24 and 48 are not possible.',
    difficulty: 'intermediate',
    skills: ['geometry', 'number properties'],
  },
  {
    id: 'gre-b3-q-ma-3',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one or more answers)',
    questionType: 'multiple-choice',
    prompt:
      'If p is a prime number greater than 3, which of the following must be true? Select all that apply.',
    options: choices('p + 1 is even.', 'p² − 1 is divisible by 3.', 'p + 2 is prime.'),
    correctAnswer: ['a', 'b'],
    explanation:
      'A: every prime greater than 2 is odd, so p + 1 is even. B: p² − 1 = (p − 1)(p + 1); of the three consecutive integers p − 1, p, p + 1, one is divisible by 3, and it is not p, so the product is. C fails for p = 7 (9 is not prime).',
    difficulty: 'advanced',
    skills: ['number properties'],
  },
  {
    id: 'gre-b3-q-ma-4',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one or more answers)',
    questionType: 'multiple-choice',
    prompt:
      'Data list: 3, 5, 5, 8, 9, 12\n\nWhich of the following statements about the list are true? Select all that apply.',
    options: choices(
      'The mean is greater than the median.',
      'The mode is 8.',
      'The range is 9.',
      'The median is 6.',
    ),
    correctAnswer: ['a', 'c'],
    explanation:
      'Mean = 42/6 = 7. Median = (5 + 8)/2 = 6.5. Mode = 5. Range = 12 − 3 = 9. So A (7 > 6.5) and C are true; B and D are false.',
    difficulty: 'intermediate',
    skills: ['statistics'],
  },
  {
    id: 'gre-b3-q-di-2',
    sectionId: 'quant',
    taskType: 'Multiple Choice (one or more answers)',
    passageId: 'gre-b3-rain',
    questionType: 'multiple-choice',
    prompt:
      'In which months was the rainfall at Station Q at least 50 percent greater than the rainfall at Station P? Select all that apply.',
    options: choices('March', 'April', 'May', 'June'),
    correctAnswer: ['b', 'c', 'd'],
    explanation:
      'Q must be at least 1.5 × P. March: 1.5 × 70 = 105 > 90 (no). April: 1.5 × 45 = 67.5 ≤ 75 (yes). May: 1.5 × 30 = 45 ≤ 50 (yes). June: 1.5 × 20 = 30, exactly 30 (yes—"at least" includes equality).',
    difficulty: 'intermediate',
    skills: ['data interpretation', 'percentages'],
  },
]);

// ---------- Numeric Entry (5) ----------
const NE = defineQuestions(d, [
  {
    id: 'gre-b3-q-ne-1',
    sectionId: 'quant',
    taskType: 'Numeric Entry',
    questionType: 'numeric',
    prompt: 'What is the greatest common divisor of 84 and 126?',
    acceptedAnswers: ['42'],
    explanation:
      '84 = 2² × 3 × 7 and 126 = 2 × 3² × 7. Take the lowest power of each shared prime: 2 × 3 × 7 = 42.',
    difficulty: 'beginner',
    skills: ['number properties'],
  },
  {
    id: 'gre-b3-q-ne-2',
    sectionId: 'quant',
    taskType: 'Numeric Entry',
    questionType: 'numeric',
    prompt:
      'A jar contains 4 red marbles and 6 green marbles. Two marbles are drawn at random without replacement. What is the probability that exactly one of them is red? Give your answer as a fraction.',
    acceptedAnswers: ['8/15'],
    explanation:
      'Number of pairs = C(10, 2) = 45. Pairs with one red and one green = 4 × 6 = 24. Probability = 24/45 = 8/15. (Check: P(red, green) + P(green, red) = (4/10)(6/9) + (6/10)(4/9) = 48/90 = 8/15.)',
    difficulty: 'intermediate',
    skills: ['probability'],
  },
  {
    id: 'gre-b3-q-ne-3',
    sectionId: 'quant',
    taskType: 'Numeric Entry',
    questionType: 'numeric',
    prompt:
      'A right triangle has a hypotenuse of length 26 and one leg of length 10. What is the area of the triangle?',
    acceptedAnswers: ['120'],
    explanation: 'Other leg = √(26² − 10²) = √(676 − 100) = √576 = 24. Area = (10 × 24)/2 = 120.',
    difficulty: 'intermediate',
    skills: ['geometry'],
  },
  {
    id: 'gre-b3-q-ne-4',
    sectionId: 'quant',
    taskType: 'Numeric Entry',
    questionType: 'numeric',
    prompt:
      'The sum of three consecutive even integers is 138. What is the greatest of the three integers?',
    acceptedAnswers: ['48'],
    explanation:
      'The middle integer is the average: 138/3 = 46. The integers are 44, 46 and 48, so the greatest is 48.',
    difficulty: 'beginner',
    skills: ['algebra', 'number properties'],
  },
  {
    id: 'gre-b3-q-di-3',
    sectionId: 'quant',
    taskType: 'Numeric Entry',
    passageId: 'gre-b3-rain',
    questionType: 'numeric',
    prompt:
      "Station P's total rainfall for the six months was what percent of Station Q's total? Round your answer to the nearest whole percent.",
    acceptedAnswers: ['86'],
    explanation: '310/360 ≈ 0.8611, or about 86 percent.',
    difficulty: 'beginner',
    skills: ['data interpretation', 'percentages'],
  },
]);

export const GRE_B3_QUESTIONS = [...AW, ...TC, ...SE, ...RC, ...QCS, ...MC, ...MA, ...NE];
