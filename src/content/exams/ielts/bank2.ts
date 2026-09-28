import type { Option, Question } from '../../../domain/types';
import { choices, defineForm, defineQuestions, originalPassage } from '../../shared/define';
import { RUBRICS } from '../../shared/rubrics';
import { IELTS_QUESTIONS } from './questions';

// Additional original IELTS Academic practice items plus timed section tests.
// All names, places and data are fictional.

const d = { examId: 'ielts', blueprintId: 'ielts-academic' };

const TFNG: Option[] = [
  { id: 'true', text: 'TRUE' },
  { id: 'false', text: 'FALSE' },
  { id: 'not-given', text: 'NOT GIVEN' },
];

const BIKE_CALL = `Assistant: Good morning, Greenway Bike Hire. How can I help?
Caller: Hi. I'd like to hire two bikes for this Saturday, please.
Assistant: Certainly. Our standard bikes are twelve pounds a day, and the electric bikes are twenty-two pounds a day.
Caller: Two standard ones will be fine.
Assistant: Lovely. Can I take a name for the booking?
Caller: Yes, it's Dominic Aldous. That's A-L-D-O-U-S.
Assistant: Thank you, Mr Aldous. When you collect the bikes, you'll need to bring some photo identification, such as a passport or a driving licence.
Caller: No problem. What time do you open on Saturdays?
Assistant: Half past eight.`;

const GARDEN_TOUR = `Guide: Welcome to Ashcombe Botanic Garden, everyone. Our walk today will take about ninety minutes. We'll begin in the Tropical House and finish at the visitor centre. Normally we'd walk back along the lake path, but it's closed this week while the bridge is repaired, so we'll take the woodland trail instead. You're welcome to take photographs anywhere in the garden except in the Orchid Room, where flash can damage the flowers. A little history before we set off: the garden was founded in 1872 by a local doctor, who grew medicinal herbs here to treat his patients. It only became famous for its roses much later, in the nineteen-thirties.`;

const P_TRAINS = 'ielts-b2-night-trains';

export const IELTS_B2_PASSAGES = [
  originalPassage(
    P_TRAINS,
    'The Return of the Night Train',
    `A. For much of the late twentieth century, overnight passenger trains seemed to be disappearing. Cheap flights and faster daytime rail services drew travellers away, and many operators cut their sleeper routes, arguing that the carriages were expensive to maintain and often ran half empty.

B. In recent years, however, the trend has begun to reverse. Several new routes have opened, and some that had closed have been restored. Much of the renewed interest comes from travellers who want to reduce the environmental impact of their journeys, since a train typically produces far less carbon dioxide per passenger than a short-haul flight over the same distance.

C. Night trains also offer a practical advantage. A passenger who boards in the evening and arrives the following morning saves the cost of a hotel room and loses no daytime hours to travel. For some business travellers, this makes an overnight train more convenient than an early flight, especially as airports are often a long way outside the city centre.

D. Yet the revival faces obstacles. Sleeper carriages are costly to build, and few manufacturers produce them. Tickets for international routes can be difficult to buy, because each country's rail company uses its own booking system. Operators say that until these problems are solved, night trains will remain a small part of the travel market.`,
  ),
];

const TRAIN_HEADINGS: Option[] = [
  { id: 'i', text: 'i. Saving time and money' },
  { id: 'ii', text: 'ii. The design of modern sleeper carriages' },
  { id: 'iii', text: 'iii. Renewed interest driven by environmental concern' },
  { id: 'iv', text: 'iv. Competition between rail companies' },
  { id: 'v', text: 'v. Why passengers prefer flying' },
];

export const IELTS_B2_QUESTIONS = defineQuestions(d, [
  // Listening
  {
    id: 'ielts-b2-l1',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'fill-blank',
    audioScript: BIKE_CALL,
    prompt:
      'Complete the booking form. Write ONE WORD ONLY.\n\nGreenway Bike Hire — Name: Dominic ______',
    acceptedAnswers: ['Aldous'],
    explanation: 'The caller spells his surname: A-L-D-O-U-S.',
    difficulty: 'beginner',
    skills: ['form completion', 'spelling'],
  },
  {
    id: 'ielts-b2-l2',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'numeric',
    audioScript: BIKE_CALL,
    prompt:
      'Complete the booking form. Write A NUMBER.\n\nCost per standard bike per day: £ ______',
    acceptedAnswers: ['12'],
    explanation:
      '"Our standard bikes are twelve pounds a day." Twenty-two pounds is the price of an electric bike.',
    difficulty: 'beginner',
    skills: ['form completion', 'numbers and letters'],
  },
  {
    id: 'ielts-b2-l3',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'fill-blank',
    audioScript: BIKE_CALL,
    prompt: 'Complete the booking form. Write ONE WORD ONLY.\n\nOn collection, bring photo ______',
    acceptedAnswers: ['identification'],
    explanation:
      '"You\'ll need to bring some photo identification, such as a passport or a driving licence."',
    difficulty: 'intermediate',
    skills: ['form completion', 'spelling'],
  },
  {
    id: 'ielts-b2-l4',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: GARDEN_TOUR,
    prompt: 'Choose the correct letter.\n\nWhy will the group return along the woodland trail?',
    options: choices(
      'It is the shortest route.',
      'The lake path is closed for repairs.',
      'The weather is too wet for the lake path.',
      'The woodland is at its best this week.',
    ),
    correctAnswer: 'b',
    explanation:
      'The lake path is "closed this week while the bridge is repaired, so we\'ll take the woodland trail instead".',
    difficulty: 'beginner',
    skills: ['detail'],
  },
  {
    id: 'ielts-b2-l5',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: GARDEN_TOUR,
    prompt: 'Choose the correct letter.\n\nWhere are visitors not allowed to take photographs?',
    options: choices(
      'the Tropical House',
      'the Orchid Room',
      'the rose garden',
      'the visitor centre',
    ),
    correctAnswer: 'b',
    explanation:
      'Photographs are welcome "anywhere in the garden except in the Orchid Room, where flash can damage the flowers".',
    difficulty: 'beginner',
    skills: ['detail'],
  },
  {
    id: 'ielts-b2-l6',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: GARDEN_TOUR,
    prompt: 'Choose the correct letter.\n\nThe garden was first created in order to',
    options: choices(
      'display rare roses.',
      'grow plants used as medicine.',
      'provide a park for local families.',
      'support scientific research.',
    ),
    correctAnswer: 'b',
    explanation:
      'The founder, a doctor, "grew medicinal herbs here to treat his patients". The roses came "much later".',
    difficulty: 'intermediate',
    skills: ['detail'],
  },

  // Reading
  {
    id: 'ielts-b2-r1',
    sectionId: 'reading',
    taskType: 'True/False/Not Given',
    passageId: P_TRAINS,
    questionType: 'true-false',
    prompt:
      'Do the statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.\n\nOne reason operators cut sleeper routes was the cost of maintaining the carriages.',
    options: TFNG,
    correctAnswer: 'true',
    explanation:
      'Paragraph A: operators argued "that the carriages were expensive to maintain and often ran half empty".',
    difficulty: 'beginner',
    skills: ['true false not given'],
  },
  {
    id: 'ielts-b2-r2',
    sectionId: 'reading',
    taskType: 'True/False/Not Given',
    passageId: P_TRAINS,
    questionType: 'true-false',
    prompt: 'Night trains are cheaper to operate than daytime trains.',
    options: TFNG,
    correctAnswer: 'not-given',
    explanation:
      'The passage mentions the cost of sleeper carriages but never compares the operating costs of night and daytime trains.',
    difficulty: 'advanced',
    skills: ['true false not given'],
  },
  {
    id: 'ielts-b2-r3',
    sectionId: 'reading',
    taskType: 'True/False/Not Given',
    passageId: P_TRAINS,
    questionType: 'true-false',
    prompt: 'Buying tickets for international night trains is usually straightforward.',
    options: TFNG,
    correctAnswer: 'false',
    explanation:
      'Paragraph D: international tickets "can be difficult to buy, because each country\'s rail company uses its own booking system".',
    difficulty: 'intermediate',
    skills: ['true false not given'],
  },
  {
    id: 'ielts-b2-r4',
    sectionId: 'reading',
    taskType: 'Matching headings',
    passageId: P_TRAINS,
    questionType: 'single-choice',
    prompt:
      'Choose the correct heading from the list. There are more headings than paragraphs.\n\nWhich heading best fits paragraph B?',
    options: TRAIN_HEADINGS,
    correctAnswer: 'iii',
    explanation:
      'Paragraph B: "the trend has begun to reverse", with interest coming from travellers who want to "reduce the environmental impact of their journeys".',
    difficulty: 'intermediate',
    skills: ['matching headings', 'main idea'],
  },
  {
    id: 'ielts-b2-r5',
    sectionId: 'reading',
    taskType: 'Matching headings',
    passageId: P_TRAINS,
    questionType: 'single-choice',
    prompt:
      'Choose the correct heading from the list. There are more headings than paragraphs.\n\nWhich heading best fits paragraph C?',
    options: TRAIN_HEADINGS,
    correctAnswer: 'i',
    explanation:
      'Paragraph C: passengers save "the cost of a hotel room" and lose "no daytime hours to travel".',
    difficulty: 'intermediate',
    skills: ['matching headings', 'main idea'],
  },
  {
    id: 'ielts-b2-r6',
    sectionId: 'reading',
    taskType: 'Sentence completion',
    passageId: P_TRAINS,
    questionType: 'fill-blank',
    prompt:
      'Complete the sentence. Write NO MORE THAN TWO WORDS from the passage.\n\nPassengers on overnight trains do not need to pay for a ______.',
    acceptedAnswers: ['hotel room', 'hotel'],
    explanation: 'Paragraph C: a night-train passenger "saves the cost of a hotel room".',
    difficulty: 'intermediate',
    skills: ['sentence completion'],
  },
  {
    id: 'ielts-b2-r7',
    sectionId: 'reading',
    taskType: 'Sentence completion',
    passageId: P_TRAINS,
    questionType: 'fill-blank',
    prompt:
      'Complete the sentence. Write ONE WORD ONLY from the passage.\n\nOne obstacle to the revival is that few manufacturers produce sleeper ______.',
    acceptedAnswers: ['carriages'],
    explanation:
      'Paragraph D: "Sleeper carriages are costly to build, and few manufacturers produce them."',
    difficulty: 'beginner',
    skills: ['sentence completion'],
  },
  {
    id: 'ielts-b2-r8',
    sectionId: 'reading',
    taskType: 'Multiple choice',
    passageId: P_TRAINS,
    questionType: 'single-choice',
    prompt:
      'Choose the correct letter.\n\nAccording to paragraph C, some business travellers prefer night trains because',
    options: choices(
      'trains are more comfortable than planes.',
      'airports are often far from the city centre.',
      'their employers insist on rail travel.',
      'night-train tickets are cheaper than flights.',
    ),
    correctAnswer: 'b',
    explanation:
      'Paragraph C: an overnight train can be "more convenient than an early flight, especially as airports are often a long way outside the city centre".',
    difficulty: 'intermediate',
    skills: ['detail'],
  },

  // Writing
  {
    id: 'ielts-b2-w1',
    sectionId: 'writing',
    taskType: 'Task 1',
    questionType: 'writing',
    passage:
      'Visitors to three attractions in the city of Harbury, by season, 2024 (thousands; fictional data)\n\nAttraction        | Spring | Summer | Autumn | Winter\nCastle            |   40   |   95   |   35   |   10\nScience museum    |   55   |   60   |   50   |   65\nBotanical garden  |   70   |   80   |   30   |    5',
    prompt:
      'You should spend about 20 minutes on this task.\n\nThe table shows the number of visitors to three attractions in one city in each season of 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
    rubric: RUBRICS.ieltsTask1,
    minWords: 150,
    suggestedSeconds: 1200,
    difficulty: 'intermediate',
    skills: ['data description'],
  },

  // Speaking
  {
    id: 'ielts-b2-s3',
    sectionId: 'speaking',
    taskType: 'Part 3',
    questionType: 'speaking',
    audioScript:
      "Examiner: We've been talking about a place you would like to go back to. Now I'd like to ask you some more general questions about travel and tourism. Why do you think some people prefer to return to the same holiday destination every year? How has tourism changed popular places in your country? Should popular tourist destinations limit the number of visitors? Why, or why not?",
    prompt:
      "Part 3. Discuss each of the examiner's questions aloud. Give extended answers with reasons, examples and, where possible, more than one point of view. Note your key points below.",
    rubric: RUBRICS.speaking,
    responseSeconds: 240,
    suggestedSeconds: 300,
    difficulty: 'advanced',
    skills: ['discussion'],
  },
]);

const pick = (ids: string[]): Question[] => {
  const all = [...IELTS_QUESTIONS, ...IELTS_B2_QUESTIONS];
  return ids.map((id) => {
    const q = all.find((x) => x.id === id);
    if (!q) throw new Error(`IELTS section test references missing question "${id}"`);
    return q;
  });
};

export const IELTS_SECTION_TESTS = [
  defineForm({
    id: 'ielts-academic-writing-st1',
    examId: 'ielts',
    blueprintId: 'ielts-academic',
    title: 'IELTS Writing Test',
    description:
      'A timed IELTS Academic Writing test: Task 1 (describe data from a table) and Task 2 (discussion essay).',
    kind: 'section-test',
    timingNote:
      'Official timing: 60 minutes for both tasks. Spend about 20 minutes on Task 1 and 40 minutes on Task 2.',
    segments: [
      {
        id: 'writing',
        title: 'Writing (Tasks 1 and 2)',
        sectionId: 'writing',
        minutes: 60,
        questions: pick(['ielts-b2-w1', 'ielts-w-task2-1']),
      },
    ],
  }),
  defineForm({
    id: 'ielts-academic-speaking-st1',
    examId: 'ielts',
    blueprintId: 'ielts-academic',
    title: 'IELTS Speaking Test',
    description:
      'A timed three-part IELTS Speaking practice test: familiar topics, a long turn and a related discussion.',
    kind: 'section-test',
    timingNote: 'Official timing: 11–14 minutes in total (14 used here).',
    segments: [
      {
        id: 'speaking',
        title: 'Speaking (Parts 1–3)',
        sectionId: 'speaking',
        minutes: 14,
        questions: pick(['ielts-s-part1-1', 'ielts-s-part2-1', 'ielts-b2-s3']),
      },
    ],
  }),
];
