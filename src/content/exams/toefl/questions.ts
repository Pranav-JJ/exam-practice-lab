import { choices, defineQuestions, originalPassage } from '../../shared/define';
import { RUBRICS } from '../../shared/rubrics';

export const TOEFL_PASSAGES = [
  originalPassage(
    'toefl-library-notice',
    'Campus Library Notice',
    `Beginning Monday, the second-floor group study rooms must be reserved online at least 24 hours in advance. Reservations are limited to two hours per group per day.

Walk-in use is permitted only if a room is still unreserved 15 minutes after the hour begins. Please leave rooms clean for the next group; food is not allowed, but covered drinks are welcome.`,
  ),
  originalPassage(
    'toefl-urban-heat',
    'Urban Heat Islands',
    `Cities are often several degrees warmer than the countryside around them, a pattern known as the urban heat island effect. Dark surfaces such as asphalt and rooftops absorb sunlight during the day and release that heat slowly at night. Tall buildings also trap warm air and block breezes that would otherwise cool the streets.

The effect is more than a matter of comfort. Higher temperatures increase the demand for air conditioning, which raises energy use and can strain power grids during heat waves. Warmer nights also give people less relief from daytime heat, a particular risk for older residents.

Planners have several tools to mitigate the problem. Reflective "cool roofs" bounce sunlight back into the sky, and street trees provide shade while releasing water vapor that cools the air. Some cities now require new parking lots to include shade trees, treating vegetation as infrastructure rather than decoration.`,
  ),
];

const d = { examId: 'toefl', blueprintId: 'toefl-ibt-2026' };

export const TOEFL_QUESTIONS = defineQuestions(d, [
  {
    id: 'toefl26-r-ctw-1',
    sectionId: 'reading',
    taskType: 'Complete the Words',
    questionType: 'fill-blank',
    passage:
      'Bees are important pollinators. Without them, many crops would produce far less fr___.',
    prompt: 'Type the complete word that fills the gap "fr___".',
    acceptedAnswers: ['fruit'],
    explanation:
      'Crops that depend on pollination produce "fruit"; the letters f-r and the context of crops point to this word.',
    difficulty: 'beginner',
    skills: ['vocabulary', 'reading in context'],
    tags: ['science'],
  },
  {
    id: 'toefl26-r-ctw-2',
    sectionId: 'reading',
    taskType: 'Complete the Words',
    questionType: 'fill-blank',
    passage: "The museum's new exhibit attracted thousands of visi____ in its first week.",
    prompt: 'Type the complete word that fills the gap "visi____".',
    acceptedAnswers: ['visitors'],
    explanation:
      '"Thousands of" requires a plural noun; people who attend an exhibit are "visitors".',
    difficulty: 'beginner',
    skills: ['vocabulary', 'grammar'],
  },
  {
    id: 'toefl26-r-daily-1',
    sectionId: 'reading',
    taskType: 'Read in Daily Life',
    passageId: 'toefl-library-notice',
    questionType: 'single-choice',
    prompt: 'What must a group do to be sure it can use a study room?',
    options: choices(
      'Reserve the room online at least a day ahead',
      'Arrive 15 minutes before the hour begins',
      'Ask a librarian at the front desk',
      'Limit the visit to one hour',
    ),
    correctAnswer: 'a',
    explanation:
      'The notice says rooms "must be reserved online at least 24 hours in advance". Walk-in use is only possible if a room happens to be free.',
    difficulty: 'beginner',
    skills: ['detail'],
  },
  {
    id: 'toefl26-r-daily-2',
    sectionId: 'reading',
    taskType: 'Read in Daily Life',
    passageId: 'toefl-library-notice',
    questionType: 'single-choice',
    prompt: 'Which item may students bring into a study room?',
    options: choices(
      'A sandwich',
      'A covered drink',
      'An open cup of soup',
      'Any snack wrapped in paper',
    ),
    correctAnswer: 'b',
    explanation: 'The notice states that food is not allowed, "but covered drinks are welcome".',
    difficulty: 'beginner',
    skills: ['detail'],
  },
  {
    id: 'toefl26-r-acad-1',
    sectionId: 'reading',
    taskType: 'Read an Academic Passage',
    passageId: 'toefl-urban-heat',
    questionType: 'single-choice',
    prompt: 'What is the passage mainly about?',
    options: choices(
      'Why cities are warmer than surrounding areas, why it matters and how it can be reduced',
      'How air conditioners were invented to cool large buildings',
      'The history of asphalt as a building material',
      'Why older residents prefer living in rural areas',
    ),
    correctAnswer: 'a',
    explanation:
      'Paragraph 1 explains causes, paragraph 2 consequences and paragraph 3 solutions. The other choices are minor details or not mentioned.',
    difficulty: 'intermediate',
    skills: ['main idea'],
    tags: ['environment'],
  },
  {
    id: 'toefl26-r-acad-2',
    sectionId: 'reading',
    taskType: 'Read an Academic Passage',
    passageId: 'toefl-urban-heat',
    questionType: 'single-choice',
    prompt: 'The word "mitigate" in paragraph 3 is closest in meaning to',
    options: choices('reduce', 'study', 'ignore', 'predict'),
    correctAnswer: 'a',
    explanation:
      'The tools described (cool roofs, trees) lessen the heat problem, so "mitigate" means "reduce".',
    difficulty: 'intermediate',
    skills: ['vocabulary', 'reading in context'],
  },
  {
    id: 'toefl26-r-acad-3',
    sectionId: 'reading',
    taskType: 'Read an Academic Passage',
    passageId: 'toefl-urban-heat',
    questionType: 'single-choice',
    prompt: 'Why does the author mention parking lots in paragraph 3?',
    options: choices(
      'To show that some cities now treat trees as a required part of infrastructure',
      'To argue that cities should build fewer parking lots',
      'To explain why asphalt absorbs so much heat',
      'To give an example of a surface that reflects sunlight',
    ),
    correctAnswer: 'a',
    explanation:
      'The requirement for shade trees in new parking lots illustrates "treating vegetation as infrastructure rather than decoration".',
    difficulty: 'advanced',
    skills: ['rhetorical purpose'],
  },
  {
    id: 'toefl26-l-response-1',
    sectionId: 'listening',
    taskType: 'Listen and Choose a Response',
    questionType: 'single-choice',
    audioScript: 'Do you know if the chemistry lab is open this evening?',
    prompt: 'Listen to the question. Choose the best response.',
    options: choices(
      'I think it closes at six today.',
      'Yes, I took chemistry last year.',
      'The lab report is ten pages long.',
      'No, I usually take the morning bus.',
    ),
    correctAnswer: 'a',
    explanation:
      'The speaker asks about opening hours; only the first choice answers that. The others repeat words ("chemistry", "lab") without answering.',
    difficulty: 'beginner',
    skills: ['conversational response'],
  },
  {
    id: 'toefl26-l-conv-1',
    sectionId: 'listening',
    taskType: 'Listen to a Conversation',
    questionType: 'single-choice',
    audioScript:
      "Student: Hi, Professor Lin. I wanted to ask about the research paper. I've found a lot of sources on coral reefs, but I'm not sure how to narrow my topic. Professor: That's a common problem. Why not focus on one threat, like rising water temperatures, and look at a single region? Student: So maybe just the Caribbean? Professor: Exactly. A narrower question will let you go deeper.",
    prompt: 'Why does the student go to see the professor?',
    options: choices(
      'To get advice on narrowing a paper topic',
      'To ask for an extension on a deadline',
      'To report a problem with the library database',
      'To discuss a field trip to the Caribbean',
    ),
    correctAnswer: 'a',
    explanation:
      'The student says they are "not sure how to narrow my topic", and the professor suggests focusing on one threat and one region.',
    difficulty: 'intermediate',
    skills: ['purpose', 'gist'],
  },
  {
    id: 'toefl26-l-talk-1',
    sectionId: 'listening',
    taskType: 'Listen to an Academic Talk',
    questionType: 'single-choice',
    audioScript:
      "Today let's look at how some migrating birds find their way. Experiments suggest that many species can sense Earth's magnetic field, almost like an internal compass. But a compass alone isn't enough. Young birds on their first migration also rely on the position of the sun and stars, and older birds use landmarks they learned on earlier trips. So navigation is really a combination of several systems working together.",
    prompt: 'What is the main point the professor makes about bird navigation?',
    options: choices(
      'Birds combine several cues to navigate',
      'Birds rely only on landmarks',
      'Young birds cannot migrate without adults',
      "Earth's magnetic field is getting weaker",
    ),
    correctAnswer: 'a',
    explanation:
      'The professor concludes that "navigation is really a combination of several systems working together".',
    difficulty: 'intermediate',
    skills: ['main idea'],
    tags: ['biology'],
  },
  {
    id: 'toefl26-w-build-1',
    sectionId: 'writing',
    taskType: 'Build a Sentence',
    questionType: 'ordering',
    passage: 'Your coworker asks: "Where did you leave the report?"',
    prompt: 'Put the words in order to make a correct reply.',
    options: [
      { id: 'desk', text: 'desk' },
      { id: 'it', text: 'it' },
      { id: 'your', text: 'your' },
      { id: 'I', text: 'I' },
      { id: 'on', text: 'on' },
      { id: 'left', text: 'left' },
    ],
    correctAnswer: ['I', 'left', 'it', 'on', 'your', 'desk'],
    explanation: 'Subject + verb + object + prepositional phrase: "I left it on your desk."',
    difficulty: 'beginner',
    skills: ['sentence structure'],
  },
  {
    id: 'toefl26-w-build-2',
    sectionId: 'writing',
    taskType: 'Build a Sentence',
    questionType: 'ordering',
    passage: 'A friend asks: "Have you finished the reading for class?"',
    prompt: 'Put the words in order to make a correct reply.',
    options: [
      { id: 'yet', text: 'yet' },
      { id: 'have', text: 'have' },
      { id: 'I', text: 'I' },
      { id: 'started', text: 'started' },
      { id: 'not', text: 'not' },
      { id: 'it', text: 'it' },
    ],
    correctAnswer: ['I', 'have', 'not', 'started', 'it', 'yet'],
    explanation:
      'Present perfect negative: subject + have + not + past participle + object, with "yet" at the end.',
    difficulty: 'intermediate',
    skills: ['sentence structure', 'grammar'],
  },
  {
    id: 'toefl26-w-email-1',
    sectionId: 'writing',
    taskType: 'Write an Email',
    questionType: 'writing',
    prompt:
      'You borrowed a camera from the university media center for a class project, but it stopped working on the second day. Write an email to the media center manager. In your email: explain what happened, describe what you have already tried, and ask what you should do next.',
    rubric: RUBRICS.email,
    minWords: 80,
    suggestedSeconds: 420,
    difficulty: 'intermediate',
    skills: ['email writing'],
  },
  {
    id: 'toefl26-w-disc-1',
    sectionId: 'writing',
    taskType: 'Write for an Academic Discussion',
    questionType: 'writing',
    passage:
      'Professor: Next week we will discuss remote work. Some companies now let employees work from home permanently. Do the benefits for workers outweigh the costs for teams?\n\nMaya: I think yes. Commuting wastes hours every week, and people can focus better at home.\n\nDaniel: I disagree. New employees learn a lot by overhearing experienced colleagues. That is hard to replace online.',
    prompt:
      'Write a response that contributes to the discussion. Express and support your own opinion.',
    rubric: RUBRICS.academicDiscussion,
    minWords: 100,
    suggestedSeconds: 600,
    difficulty: 'advanced',
    skills: ['argument'],
  },
  {
    id: 'toefl26-s-repeat-1',
    sectionId: 'speaking',
    taskType: 'Listen and Repeat',
    questionType: 'speaking',
    audioScript: 'The orientation session has been moved to room two-oh-five.',
    prompt:
      'Listen to the sentence, then repeat it aloud exactly as you heard it. Use the notes box to write what you said.',
    rubric: RUBRICS.repeat,
    responseSeconds: 15,
    suggestedSeconds: 30,
    difficulty: 'beginner',
    skills: ['pronunciation'],
  },
  {
    id: 'toefl26-s-interview-1',
    sectionId: 'speaking',
    taskType: 'Take an Interview',
    questionType: 'speaking',
    audioScript:
      'Think about a skill you learned outside of school. What was it, and how did you learn it?',
    prompt:
      'Listen to the interviewer, then answer aloud. Aim to speak for about 45 seconds. Use the notes box to jot down your key points.',
    rubric: RUBRICS.speaking,
    prepSeconds: 0,
    responseSeconds: 45,
    suggestedSeconds: 60,
    difficulty: 'intermediate',
    skills: ['personal response'],
  },
]);
