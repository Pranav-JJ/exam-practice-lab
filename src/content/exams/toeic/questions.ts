import { choices, defineQuestions, originalPassage } from '../../shared/define';

export const TOEIC_PASSAGES = [
  originalPassage(
    'toeic-memo-parking',
    'Memo: Parking Garage Maintenance',
    `To: All staff
From: Facilities Department
Subject: Parking garage maintenance

The north parking garage will be closed from May 3 to May 7 while the floors are resurfaced. During this time, employees may park in the visitor lot on Elm Street at no charge. ___(1)___, a shuttle will run between the visitor lot and the main entrance every ten minutes from 7:00 A.M. to 7:00 P.M.

We apologize for the inconvenience. ___(2)___`,
  ),
  originalPassage(
    'toeic-ad-cowork',
    'Advertisement: Harbor Street Workspace',
    `Harbor Street Workspace — Flexible offices downtown

Need a quiet place to work? Harbor Street Workspace offers private offices, shared desks and meeting rooms by the hour, day or month. All memberships include high-speed internet, printing and free coffee.

New this spring: members with a monthly plan can book the rooftop meeting room at no extra cost, up to four hours per month.

Tour our space any weekday between 9:00 A.M. and 5:00 P.M. Mention this ad when you sign up in April to receive 20 percent off your first month.`,
  ),
];

const d = { examId: 'toeic', blueprintId: 'toeic-lr' };

export const TOEIC_QUESTIONS = defineQuestions(d, [
  {
    id: 'toeic-l-qr-1',
    sectionId: 'listening',
    taskType: 'Part 2: Question-Response',
    questionType: 'single-choice',
    audioScript: 'When is the quarterly budget meeting?',
    prompt: 'Listen to the question and choose the best response.',
    options: choices(
      'On Thursday afternoon.',
      'About twenty pages.',
      "In the finance department's budget.",
    ),
    correctAnswer: 'a',
    explanation: 'A "when" question needs a time. Choice C repeats "budget" as a distractor.',
    difficulty: 'beginner',
    skills: ['question-response'],
  },
  {
    id: 'toeic-l-qr-2',
    sectionId: 'listening',
    taskType: 'Part 2: Question-Response',
    questionType: 'single-choice',
    audioScript: 'Would you like me to print the agenda for you?',
    prompt: 'Listen to the question and choose the best response.',
    options: choices(
      'Yes, that would be helpful.',
      "It's on page three.",
      'He printed it yesterday.',
    ),
    correctAnswer: 'a',
    explanation:
      'This is an offer; accepting it ("Yes, that would be helpful") is the natural reply.',
    difficulty: 'beginner',
    skills: ['question-response'],
  },
  {
    id: 'toeic-l-conv-1',
    sectionId: 'listening',
    taskType: 'Part 3: Conversations',
    questionType: 'single-choice',
    audioScript:
      "Man: Hi, Rosa. The printer paper we ordered still hasn't arrived, and we're almost out. Woman: I just checked with the supplier. Their truck broke down, so the delivery won't come until Friday. Man: That's a problem, we have the client reports to print tomorrow. Woman: I'll run to the office supply store on Main Street this afternoon and pick up a few boxes.",
    prompt: 'What problem are the speakers discussing?',
    options: choices(
      'A delayed delivery',
      'A broken printer',
      'A missing client report',
      'A closed store',
    ),
    correctAnswer: 'a',
    explanation:
      "The paper order hasn't arrived because the supplier's truck broke down, so the delivery is delayed.",
    difficulty: 'intermediate',
    skills: ['gist'],
  },
  {
    id: 'toeic-l-conv-2',
    sectionId: 'listening',
    taskType: 'Part 3: Conversations',
    questionType: 'single-choice',
    audioScript:
      "Man: Hi, Rosa. The printer paper we ordered still hasn't arrived, and we're almost out. Woman: I just checked with the supplier. Their truck broke down, so the delivery won't come until Friday. Man: That's a problem, we have the client reports to print tomorrow. Woman: I'll run to the office supply store on Main Street this afternoon and pick up a few boxes.",
    prompt: 'What will the woman most likely do this afternoon?',
    options: choices('Buy some paper', 'Call the client', 'Repair a truck', 'Cancel the order'),
    correctAnswer: 'a',
    explanation:
      'She says she will go to the office supply store "and pick up a few boxes" of paper.',
    difficulty: 'intermediate',
    skills: ['inference', 'next action'],
  },
  {
    id: 'toeic-l-talk-1',
    sectionId: 'listening',
    taskType: 'Part 4: Talks',
    questionType: 'single-choice',
    audioScript:
      'Attention, passengers on the 4:15 train to Riverside. Because of track maintenance near Oak Park station, this train will depart from platform six instead of platform two. The departure time has not changed. We thank you for your patience.',
    prompt: 'What is the purpose of the announcement?',
    options: choices(
      'To report a platform change',
      'To announce a delayed departure',
      'To advertise a new train route',
      'To close Oak Park station',
    ),
    correctAnswer: 'a',
    explanation:
      'The train will leave "from platform six instead of platform two"; the speaker says the time has not changed.',
    difficulty: 'beginner',
    skills: ['purpose'],
  },
  {
    id: 'toeic-r-inc-1',
    sectionId: 'reading',
    taskType: 'Part 5: Incomplete Sentences',
    questionType: 'single-choice',
    prompt: 'The new software will be installed ______ all employees have completed the training.',
    options: choices('once', 'during', 'despite', 'because of'),
    correctAnswer: 'a',
    explanation:
      'A clause ("all employees have completed…") follows, so a conjunction is needed. "Once" means "as soon as". The others are prepositions.',
    difficulty: 'intermediate',
    skills: ['grammar', 'conjunctions'],
  },
  {
    id: 'toeic-r-inc-2',
    sectionId: 'reading',
    taskType: 'Part 5: Incomplete Sentences',
    questionType: 'single-choice',
    prompt: 'Ms. Tanaka was ______ for her outstanding contributions to the project.',
    options: choices('recognized', 'recognizing', 'recognition', 'recognizable'),
    correctAnswer: 'a',
    explanation: 'A passive verb (was + past participle) is needed: "was recognized for".',
    difficulty: 'beginner',
    skills: ['grammar', 'word forms'],
  },
  {
    id: 'toeic-r-inc-3',
    sectionId: 'reading',
    taskType: 'Part 5: Incomplete Sentences',
    questionType: 'single-choice',
    prompt:
      'Please submit your expense reports ______ Friday so that they can be processed this month.',
    options: choices('by', 'until', 'since', 'within'),
    correctAnswer: 'a',
    explanation:
      '"By" marks a deadline for a one-time action. "Until" describes an action that continues up to a time.',
    difficulty: 'intermediate',
    skills: ['prepositions'],
  },
  {
    id: 'toeic-r-tc-1',
    sectionId: 'reading',
    taskType: 'Part 6: Text Completion',
    passageId: 'toeic-memo-parking',
    questionType: 'single-choice',
    prompt: 'Choose the best word or phrase for blank (1).',
    options: choices('In addition', 'However', 'For example', 'Otherwise'),
    correctAnswer: 'a',
    explanation:
      'The shuttle is an extra arrangement on top of the free parking, so "In addition" fits.',
    difficulty: 'intermediate',
    skills: ['cohesion'],
  },
  {
    id: 'toeic-r-tc-2',
    sectionId: 'reading',
    taskType: 'Part 6: Text Completion',
    passageId: 'toeic-memo-parking',
    questionType: 'single-choice',
    prompt: 'Choose the sentence that best completes blank (2).',
    options: choices(
      'Please contact the Facilities Department with any questions.',
      'The visitor lot will be resurfaced next year.',
      'Employees must pay a daily parking fee.',
      'The shuttle has been canceled.',
    ),
    correctAnswer: 'a',
    explanation:
      'A closing offer of help follows the apology naturally. Choices C and D contradict the memo.',
    difficulty: 'intermediate',
    skills: ['sentence insertion', 'cohesion'],
  },
  {
    id: 'toeic-r-rc-1',
    sectionId: 'reading',
    taskType: 'Part 7: Reading Comprehension',
    passageId: 'toeic-ad-cowork',
    questionType: 'single-choice',
    prompt: 'What is new at Harbor Street Workspace this spring?',
    options: choices(
      'Free use of a rooftop meeting room for monthly members',
      'Longer opening hours on weekends',
      'Free printing for all visitors',
      'A second downtown location',
    ),
    correctAnswer: 'a',
    explanation:
      '"New this spring: members with a monthly plan can book the rooftop meeting room at no extra cost."',
    difficulty: 'beginner',
    skills: ['detail'],
  },
  {
    id: 'toeic-r-rc-2',
    sectionId: 'reading',
    taskType: 'Part 7: Reading Comprehension',
    passageId: 'toeic-ad-cowork',
    questionType: 'single-choice',
    prompt: 'How can a new member receive a discount?',
    options: choices(
      'By mentioning the advertisement when signing up in April',
      'By booking a tour on a weekend',
      'By buying a daily membership',
      'By reserving the rooftop room for four hours',
    ),
    correctAnswer: 'a',
    explanation:
      'The ad offers 20 percent off to people who "mention this ad when you sign up in April".',
    difficulty: 'intermediate',
    skills: ['detail', 'inference'],
  },
]);
