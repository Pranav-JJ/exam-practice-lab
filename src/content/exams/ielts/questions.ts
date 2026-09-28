import { choices, defineQuestions, originalPassage } from '../../shared/define';
import { RUBRICS } from '../../shared/rubrics';

export const IELTS_PASSAGES = [
  originalPassage(
    'ielts-vertical-farming',
    'The Rise of Vertical Farming',
    `A. In warehouses on the edges of several large cities, lettuce and herbs now grow in stacked trays under purple LED lights. These "vertical farms" use no soil. Instead, plant roots sit in a nutrient-rich mist or shallow water. Supporters argue that growing food close to where people live could shorten supply chains and reduce the fuel used to transport fresh produce.

B. The approach has clear advantages. Because the environment is sealed, growers can control temperature, humidity and light precisely, which allows harvests all year round regardless of weather. Many operators report using a small fraction of the water needed by field agriculture, since moisture is captured and recycled.

C. Yet the economics remain difficult. Lighting and climate control consume large amounts of electricity, and several well-funded companies have closed after failing to cover their energy costs. For now, most vertical farms grow leafy greens, which mature quickly and sell at high prices, rather than staple crops such as wheat or rice.`,
  ),
];

const d = { examId: 'ielts', blueprintId: 'ielts-academic' };

const LIBRARY_CALL =
  "Receptionist: Good morning, Riverside Community Library. How can I help? Caller: Hi, I'd like to join the library. Receptionist: Of course. Could I have your surname? Caller: Yes, it's Hartley. H-A-R-T-L-E-Y. Receptionist: Thank you. And your postcode? Caller: It's C-B-2, 4-R-T. Receptionist: Lovely. Membership is free, but a replacement card costs three pounds fifty.";

export const IELTS_QUESTIONS = defineQuestions(d, [
  {
    id: 'ielts-l-form-1',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'fill-blank',
    audioScript: LIBRARY_CALL,
    prompt: 'Complete the form. Write ONE WORD ONLY.\n\nLibrary membership form — Surname: ______',
    acceptedAnswers: ['Hartley'],
    explanation: 'The caller spells the name: H-A-R-T-L-E-Y. Spelling must be exact.',
    difficulty: 'beginner',
    skills: ['form completion', 'spelling'],
  },
  {
    id: 'ielts-l-form-2',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'fill-blank',
    audioScript: LIBRARY_CALL,
    prompt: 'Complete the form. Write ONE WORD AND/OR A NUMBER.\n\nPostcode: ______',
    acceptedAnswers: ['CB2 4RT', 'CB24RT'],
    explanation: 'The caller gives the postcode as C-B-2, 4-R-T.',
    difficulty: 'intermediate',
    skills: ['form completion', 'numbers and letters'],
  },
  {
    id: 'ielts-l-form-3',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'numeric',
    audioScript: LIBRARY_CALL,
    prompt: 'Complete the form. Write A NUMBER.\n\nCost of a replacement card: £ ______',
    acceptedAnswers: ['3.50'],
    explanation:
      '"A replacement card costs three pounds fifty": £3.50. Membership itself is free, which is a distractor.',
    difficulty: 'intermediate',
    skills: ['form completion', 'numbers and letters'],
  },
  {
    id: 'ielts-l-mc-1',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript:
      "In today's lecture I want to challenge a common assumption. Many people believe that the first maps were drawn mainly to help travellers find their way. In fact, the earliest surviving maps we have were more often records of land ownership. They helped rulers decide who should pay tax on which fields.",
    prompt: 'According to the lecturer, the earliest surviving maps were mainly used to',
    options: choices(
      'guide travellers',
      'record who owned land',
      'show the position of stars',
      'plan military campaigns',
    ),
    correctAnswer: 'b',
    explanation:
      'The lecturer rejects the travel idea and says the maps "were more often records of land ownership".',
    difficulty: 'intermediate',
    skills: ['detail', 'speaker attitude'],
  },
  {
    id: 'ielts-r-tfng-1',
    sectionId: 'reading',
    taskType: 'True/False/Not Given',
    passageId: 'ielts-vertical-farming',
    questionType: 'true-false',
    prompt: 'Vertical farms grow plants without soil.',
    options: [
      { id: 'true', text: 'TRUE' },
      { id: 'false', text: 'FALSE' },
      { id: 'not-given', text: 'NOT GIVEN' },
    ],
    correctAnswer: 'true',
    explanation: 'Paragraph A: "These vertical farms use no soil."',
    difficulty: 'beginner',
    skills: ['true false not given'],
  },
  {
    id: 'ielts-r-tfng-2',
    sectionId: 'reading',
    taskType: 'True/False/Not Given',
    passageId: 'ielts-vertical-farming',
    questionType: 'true-false',
    prompt: 'Vertical farms use more water than traditional field farming.',
    options: [
      { id: 'true', text: 'TRUE' },
      { id: 'false', text: 'FALSE' },
      { id: 'not-given', text: 'NOT GIVEN' },
    ],
    correctAnswer: 'false',
    explanation:
      'Paragraph B says operators use "a small fraction of the water needed by field agriculture", which contradicts the statement.',
    difficulty: 'intermediate',
    skills: ['true false not given'],
  },
  {
    id: 'ielts-r-tfng-3',
    sectionId: 'reading',
    taskType: 'True/False/Not Given',
    passageId: 'ielts-vertical-farming',
    questionType: 'true-false',
    prompt: 'Vertical-farm lettuce tastes better than field-grown lettuce.',
    options: [
      { id: 'true', text: 'TRUE' },
      { id: 'false', text: 'FALSE' },
      { id: 'not-given', text: 'NOT GIVEN' },
    ],
    correctAnswer: 'not-given',
    explanation:
      'The passage never compares taste, so there is no information to confirm or contradict the statement.',
    difficulty: 'advanced',
    skills: ['true false not given'],
  },
  {
    id: 'ielts-r-headings-1',
    sectionId: 'reading',
    taskType: 'Matching headings',
    passageId: 'ielts-vertical-farming',
    questionType: 'matching',
    prompt:
      'Choose the correct heading for each paragraph. There are more headings than paragraphs.',
    matchItems: [
      { id: 'A', text: 'Paragraph A' },
      { id: 'B', text: 'Paragraph B' },
      { id: 'C', text: 'Paragraph C' },
    ],
    options: [
      { id: 'i', text: 'i. Financial obstacles to growth' },
      { id: 'ii', text: 'ii. A new way of growing food near cities' },
      { id: 'iii', text: 'iii. Government support for farmers' },
      { id: 'iv', text: 'iv. The benefits of a controlled environment' },
      { id: 'v', text: 'v. The history of greenhouse design' },
    ],
    correctAnswer: ['ii', 'iv', 'i'],
    explanation:
      'A introduces vertical farms near cities (ii); B lists advantages of the sealed environment (iv); C discusses energy costs and closures (i).',
    difficulty: 'intermediate',
    skills: ['matching headings', 'main idea'],
  },
  {
    id: 'ielts-r-sent-1',
    sectionId: 'reading',
    taskType: 'Sentence completion',
    passageId: 'ielts-vertical-farming',
    questionType: 'fill-blank',
    prompt:
      'Complete the sentence. Write NO MORE THAN TWO WORDS from the passage.\n\nMost vertical farms currently grow ______ because they mature quickly and sell at high prices.',
    acceptedAnswers: ['leafy greens'],
    explanation:
      'Paragraph C: "most vertical farms grow leafy greens, which mature quickly and sell at high prices".',
    difficulty: 'intermediate',
    skills: ['sentence completion', 'detail'],
  },
  {
    id: 'ielts-w-task1-1',
    sectionId: 'writing',
    taskType: 'Task 1',
    questionType: 'writing',
    passage:
      'Average weekly hours spent on leisure activities by adults in one town (original data)\n\nActivity        | 2005 | 2025\nWatching TV     |  14  |   8\nOnline video    |   1  |  11\nSport/exercise  |   3  |   4\nReading         |   5  |   3',
    prompt:
      'The table shows changes in how adults in one town spent their leisure time. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
    rubric: RUBRICS.ieltsTask1,
    minWords: 150,
    suggestedSeconds: 1200,
    difficulty: 'intermediate',
    skills: ['data description'],
  },
  {
    id: 'ielts-w-task2-1',
    sectionId: 'writing',
    taskType: 'Task 2',
    questionType: 'writing',
    prompt:
      'Some people believe that universities should focus on preparing students for employment. Others think the main purpose of a university is to develop knowledge for its own sake. Discuss both views and give your own opinion. Write at least 250 words.',
    rubric: RUBRICS.ieltsTask2,
    minWords: 250,
    suggestedSeconds: 2400,
    difficulty: 'advanced',
    skills: ['argument'],
  },
  {
    id: 'ielts-s-part1-1',
    sectionId: 'speaking',
    taskType: 'Part 1',
    questionType: 'speaking',
    audioScript:
      "Let's talk about where you live. Do you live in a house or an apartment? What do you like most about the area?",
    prompt:
      "Answer the examiner's questions aloud in two or three sentences each. Note your key points below.",
    rubric: RUBRICS.speaking,
    responseSeconds: 60,
    suggestedSeconds: 120,
    difficulty: 'beginner',
    skills: ['familiar topics'],
  },
  {
    id: 'ielts-s-part2-1',
    sectionId: 'speaking',
    taskType: 'Part 2',
    questionType: 'speaking',
    prompt:
      'Describe a place you visited that you would like to go back to.\n\nYou should say:\n• where it is\n• when you went there\n• what you did there\nand explain why you would like to return.\n\nYou have one minute to prepare, then speak for one to two minutes.',
    rubric: RUBRICS.speaking,
    prepSeconds: 60,
    responseSeconds: 120,
    suggestedSeconds: 240,
    difficulty: 'intermediate',
    skills: ['long turn'],
  },
]);
