import type { Difficulty, Question } from '../../../domain/types';
import { choices, defineForm, defineQuestions, originalPassage } from '../../shared/define';
import { RUBRICS } from '../../shared/rubrics';
import {
  INTERVIEW_PROMPT,
  REPEAT_PROMPT,
  RESPONSE_PROMPT,
  buildSentence,
  gapPrompt,
} from './helpers';
import { TOEFL_QUESTIONS } from './questions';

// TOEFL practice bank 2 (open for random practice) and timed section tests.
// Entirely original content written for this app.

const CTW = 'toefl-b2-ctw-bees';
const SHUTTLE = 'toefl-b2-daily-shuttle';
const TIME = 'toefl-b2-acad-time';

export const TOEFL_B2_PASSAGES = [
  originalPassage(
    CTW,
    'How Honeybees Share Directions',
    `Honeybees commun(1)___ with each other in surprising ways. When a worker finds a good source of food, it retu(2)___ to the hive and performs a special dance. The direction of the dance shows other bees which way to fly, and its len(3)___ indicates how far away the food is. Using this infor(4)___, other workers can locate the flowers without searching at random. This system allows a colony to gath(5)___ food very efficiently.`,
  ),
  originalPassage(
    SHUTTLE,
    'Route 7 Campus Shuttle: Schedule Change',
    `Starting 2 September, the Route 7 shuttle will no longer stop at Greenview Apartments. Riders from Greenview should use the new stop on Holloway Street, a five-minute walk away.

Weekday service will run every 15 minutes from 7:00 a.m. to 10:00 p.m. Weekend service is unchanged: every 30 minutes from 9:00 a.m. to 6:00 p.m.

Real-time arrival information is available in the CampusGo app.`,
  ),
  originalPassage(
    TIME,
    'The Origins of Standard Time',
    `Before the nineteenth century, most towns kept their own local time, based on the position of the sun. When the sun was highest in the sky, it was noon. Because the sun reaches its highest point at slightly different moments in different places, a town a short distance to the west might set its clocks a few minutes behind its neighbor. For most people, who rarely traveled far, these differences caused no difficulty.

The spread of railways changed this. Trains connected distant towns in a matter of hours, and each railway company had to publish timetables that passengers could understand. With dozens of local times in use, schedules became confusing, and the risk of two trains being on the same track at the same time increased. Railway companies therefore began to adopt a single standard time along their lines.

Eventually, governments followed the railways' example. Large regions agreed to share the same clock time, creating the time zones used today. The change was not always welcomed; some communities complained that their clocks no longer matched the sun. Over time, however, the convenience of a shared system outweighed these objections.`,
  ),
];

const CONV = `Man: Professor Varga, do you have a minute? I wanted to ask about the field trip to the wetlands next Tuesday.
Woman: Of course, Jonah. What's on your mind?
Man: I have a medical appointment that morning that I can't change. Is there any way I could still get credit for the trip?
Woman: Well, the trip is mainly about collecting water samples. Another section is going on Thursday. If you join them instead, that would count.
Man: That would be perfect. Do I need to sign up?
Woman: Just email the teaching assistant, Ms. Bell, so she knows to expect you.`;

const ANN = `Attention, residents. Starting Monday, Harmon Dining Hall will open for breakfast at six-thirty instead of seven, to serve students with early morning classes. The hall is also introducing a reusable container program. Pay a one-time deposit of five dollars, and you can take meals to go in a container that you return on your next visit. Disposable containers will no longer be offered.`;

const TALK = `Professor: When two languages come into contact, they often exchange words. We call these borrowed words loanwords. English, for example, has borrowed thousands of words from other languages. But borrowing isn't random. Languages usually borrow words for things that are new to their speakers. When a new food, tool or animal arrives, it's often easier to adopt the name it already has than to invent a new one.

Another pattern is that borrowed words usually change to fit the sounds of the new language. If a word contains a sound that doesn't exist in the borrowing language, speakers replace it with the closest sound they have. After a few generations, a loanword can become so familiar that most speakers have no idea it came from somewhere else.

Now, some basic vocabulary, words like "water" or "hand", or the numbers, tends to resist borrowing. People already have words for these things, and they use them so often that they rarely replace them.`;

type Item = Parameters<typeof defineQuestions>[1][number];

function mc(
  id: string,
  sectionId: 'reading' | 'listening',
  taskType: string,
  stimulus: { passageId?: string; audioScript?: string },
  prompt: string,
  options: string[],
  correctAnswer: string,
  explanation: string,
  difficulty: Difficulty,
  skills: string[],
): Item {
  return {
    id: `toefl-b2-${id}`,
    sectionId,
    taskType,
    questionType: 'single-choice',
    ...stimulus,
    prompt,
    options: choices(...options),
    correctAnswer,
    explanation,
    difficulty,
    skills,
  };
}

function ctw(n: number, stem: string, answer: string, explanation: string): Item {
  return {
    id: `toefl-b2-r-ctw-${n}`,
    sectionId: 'reading',
    taskType: 'Complete the Words',
    questionType: 'fill-blank',
    passageId: CTW,
    prompt: gapPrompt(n, stem),
    acceptedAnswers: [answer],
    explanation,
    difficulty: 'intermediate',
    skills: ['vocabulary', 'reading in context'],
  };
}

function build(
  n: number,
  context: string,
  correct: string[],
  display: number[],
  explanation: string,
  difficulty: Difficulty = 'intermediate',
): Item {
  return {
    id: `toefl-b2-w-build-${n}`,
    sectionId: 'writing',
    taskType: 'Build a Sentence',
    questionType: 'ordering',
    passage: context,
    prompt: 'Put the words in order to make a correct reply.',
    ...buildSentence(correct, display),
    explanation,
    difficulty,
    skills: ['sentence structure', 'grammar'],
  };
}

function repeat(n: number, sentence: string, difficulty: Difficulty, seconds: number): Item {
  return {
    id: `toefl-b2-s-repeat-${n}`,
    sectionId: 'speaking',
    taskType: 'Listen and Repeat',
    questionType: 'speaking',
    audioScript: sentence,
    prompt: `You are visiting a science museum. ${REPEAT_PROMPT}`,
    rubric: RUBRICS.repeat,
    responseSeconds: seconds,
    suggestedSeconds: seconds + 15,
    difficulty,
    skills: ['pronunciation'],
  };
}

function interview(n: number, question: string, difficulty: Difficulty): Item {
  return {
    id: `toefl-b2-s-interview-${n}`,
    sectionId: 'speaking',
    taskType: 'Take an Interview',
    questionType: 'speaking',
    audioScript: question,
    prompt: INTERVIEW_PROMPT,
    rubric: RUBRICS.speaking,
    prepSeconds: 0,
    responseSeconds: 45,
    suggestedSeconds: 60,
    difficulty,
    skills: ['personal response'],
  };
}

const d = { examId: 'toefl', blueprintId: 'toefl-ibt-2026' };

export const TOEFL_B2_QUESTIONS: Question[] = defineQuestions(d, [
  // Reading: Complete the Words
  ctw(
    1,
    'commun',
    'communicate',
    'The paragraph is about how bees exchange information; "with each other" follows the verb "communicate".',
  ),
  ctw(
    2,
    'retu',
    'returns',
    'The singular subject "it" (the worker) goes back to the hive: "returns".',
  ),
  ctw(
    3,
    'len',
    'length',
    '"Its ___ indicates how far" needs a noun describing how long the dance lasts: "length".',
  ),
  ctw(
    4,
    'infor',
    'information',
    '"Using this ___" refers back to the direction and distance the dance communicates: "information".',
  ),
  ctw(
    5,
    'gath',
    'gather',
    '"Allows a colony to ___ food" needs a base verb meaning "collect": "gather".',
  ),
  // Reading: Read in Daily Life
  mc(
    'r-daily-1',
    'reading',
    'Read in Daily Life',
    { passageId: SHUTTLE },
    'What change affects riders who live at Greenview Apartments?',
    [
      'The shuttle will stop there only on weekends.',
      'They will need to use a stop on Holloway Street.',
      'They must buy a ticket in the CampusGo app.',
      'Their stop will open earlier in the morning.',
    ],
    'b',
    'The notice says the shuttle "will no longer stop at Greenview Apartments" and riders "should use the new stop on Holloway Street".',
    'beginner',
    ['detail'],
  ),
  mc(
    'r-daily-2',
    'reading',
    'Read in Daily Life',
    { passageId: SHUTTLE },
    'How often does the shuttle run on Saturdays?',
    ['Every 15 minutes', 'Every 30 minutes', 'Every hour', 'It does not run on Saturdays.'],
    'b',
    'Saturday is a weekend day, and "Weekend service is unchanged: every 30 minutes".',
    'intermediate',
    ['detail'],
  ),
  // Reading: Read an Academic Passage
  mc(
    'r-acad-1',
    'reading',
    'Read an Academic Passage',
    { passageId: TIME },
    'What is the passage mainly about?',
    [
      'Why the sun appears at different heights in the sky',
      'How the growth of railways led to shared standard time',
      'How early clocks were built and repaired',
      'Why some towns refused to build railways',
    ],
    'b',
    'Paragraph 1 describes local sun time, paragraph 2 explains the problems railways faced, and paragraph 3 shows governments adopting shared time zones.',
    'intermediate',
    ['main idea'],
  ),
  mc(
    'r-acad-2',
    'reading',
    'Read an Academic Passage',
    { passageId: TIME },
    'The word "adopt" in paragraph 2 is closest in meaning to',
    ['reject', 'measure', 'begin to use', 'argue about'],
    'c',
    'Railway companies responded to confusing schedules by choosing one time to use along their lines, so "adopt" means "begin to use".',
    'intermediate',
    ['vocabulary', 'reading in context'],
  ),
  mc(
    'r-acad-3',
    'reading',
    'Read an Academic Passage',
    { passageId: TIME },
    'Why does the author mention the risk of "two trains being on the same track at the same time"?',
    [
      'To show that local times could create a safety problem',
      'To explain why trains traveled slowly',
      'To argue that railways should have fewer tracks',
      'To describe a famous railway accident',
    ],
    'a',
    'The sentence explains a consequence of "dozens of local times": confusing schedules made collisions more likely, which is why companies adopted a standard time.',
    'advanced',
    ['rhetorical purpose'],
  ),

  // Listening: Choose a Response
  mc(
    'l-resp-1',
    'listening',
    'Listen and Choose a Response',
    { audioScript: 'Did you remember to buy tickets for the play?' },
    RESPONSE_PROMPT,
    [
      'I remember the play was long.',
      'Yes, I picked them up this morning.',
      "I'd like to be an actor someday.",
      'The theater is downtown.',
    ],
    'b',
    'The question asks whether the tickets were bought; "Yes, I picked them up" answers it directly.',
    'beginner',
    ['conversational response'],
  ),
  mc(
    'l-resp-2',
    'listening',
    'Listen and Choose a Response',
    { audioScript: 'Why is the lecture hall so crowded today?' },
    RESPONSE_PROMPT,
    [
      'It holds three hundred people.',
      'It was built in the 1960s.',
      "There's a review session before the exam.",
      "I'll sit in the back.",
    ],
    'c',
    'A "why" question needs a reason; a review session explains the crowd.',
    'intermediate',
    ['conversational response'],
  ),
  mc(
    'l-resp-3',
    'listening',
    'Listen and Choose a Response',
    { audioScript: 'Would you rather meet this afternoon or tomorrow morning?' },
    RESPONSE_PROMPT,
    [
      'Yes, I would.',
      'This afternoon works better for me.',
      'We met last week.',
      'It was in the morning paper.',
    ],
    'b',
    'A choice question needs one of the options; "Yes" does not choose anything.',
    'beginner',
    ['conversational response'],
  ),
  // Listening: Conversation
  mc(
    'l-conv-1',
    'listening',
    'Listen to a Conversation',
    { audioScript: CONV },
    'Why does the man go to see the professor?',
    [
      'He wants to change his lab partner.',
      'He cannot attend the field trip on the scheduled day.',
      'He lost the water samples he collected.',
      'He wants to lead the field trip.',
    ],
    'b',
    'Jonah says he has "a medical appointment that morning that I can\'t change" and asks how to still get credit.',
    'intermediate',
    ['purpose', 'gist'],
  ),
  mc(
    'l-conv-2',
    'listening',
    'Listen to a Conversation',
    { audioScript: CONV },
    'What does the professor tell the man to do?',
    [
      'Email the teaching assistant',
      'Reschedule his appointment',
      'Write a report instead of going',
      'Sign up at the department office',
    ],
    'a',
    'She says, "Just email the teaching assistant, Ms. Bell, so she knows to expect you."',
    'beginner',
    ['detail'],
  ),
  // Listening: Announcement
  mc(
    'l-ann-1',
    'listening',
    'Listen to an Announcement',
    { audioScript: ANN },
    'Why will the dining hall open earlier for breakfast?',
    [
      'To reduce crowding at lunch',
      'To serve students with early classes',
      'To introduce a new menu',
      'To give staff more time to clean',
    ],
    'b',
    'Breakfast moves to 6:30 "to serve students with early morning classes."',
    'beginner',
    ['detail'],
  ),
  mc(
    'l-ann-2',
    'listening',
    'Listen to an Announcement',
    { audioScript: ANN },
    'What must students do to take a meal to go?',
    [
      'Bring their own plate',
      'Buy a disposable container',
      'Order the meal a day in advance',
      'Pay a deposit for a reusable container',
    ],
    'd',
    'Students "pay a one-time deposit of five dollars" to use a reusable container, and disposable ones will no longer be offered.',
    'intermediate',
    ['detail'],
  ),
  // Listening: Academic Talk
  mc(
    'l-talk-1',
    'listening',
    'Listen to an Academic Talk',
    { audioScript: TALK },
    'What is the talk mainly about?',
    [
      'Patterns in how languages borrow words',
      'The history of the English alphabet',
      'Why some languages have more sounds than others',
      'How children learn a second language',
    ],
    'a',
    'The professor introduces loanwords and describes patterns: what gets borrowed, how sounds change and which words resist borrowing.',
    'intermediate',
    ['main idea'],
  ),
  mc(
    'l-talk-2',
    'listening',
    'Listen to an Academic Talk',
    { audioScript: TALK },
    'According to the professor, why do languages often borrow words for new things?',
    [
      'Borrowed words are shorter.',
      'Speakers want to sound educated.',
      'Adopting the existing name is easier than inventing one.',
      'Governments require it.',
    ],
    'c',
    'The professor says "it\'s often easier to adopt the name it already has than to invent a new one."',
    'intermediate',
    ['detail'],
  ),
  mc(
    'l-talk-3',
    'listening',
    'Listen to an Academic Talk',
    { audioScript: TALK },
    'Why does the professor mention words like "water" and "hand"?',
    [
      'To show how sounds change in loanwords',
      'To give examples of words English borrowed',
      'To explain how new foods get their names',
      'To give examples of basic words that are rarely borrowed',
    ],
    'd',
    'They illustrate "basic vocabulary" that "tends to resist borrowing" because speakers already use their own words for them constantly.',
    'advanced',
    ['rhetorical purpose'],
  ),

  // Writing: Build a Sentence
  build(
    1,
    'A new student asks: "Where can I get a parking permit?"',
    ['Ask', 'the person', 'who', 'works', 'at the front desk.'],
    [2, 4, 0, 3, 1],
    'An imperative ("Ask") + object, followed by a relative clause "who works at the front desk" describing the person.',
    'beginner',
  ),
  build(
    2,
    'Your professor asks: "Did you understand the assignment?"',
    ['Could you', 'explain', 'what', 'the second question', 'means?'],
    [3, 1, 4, 0, 2],
    'The embedded question keeps statement order: "what the second question means", not "what means the second question".',
  ),
  build(
    3,
    'A friend asks: "Why did you move to a new apartment?"',
    ['My', 'old one', 'was', 'too far', 'from campus.'],
    [3, 0, 4, 2, 1],
    '"Too far from campus" follows the linking verb "was"; "old one" replaces "old apartment".',
    'beginner',
  ),
  build(
    4,
    'A classmate asks: "What did you think of the guest lecture?"',
    ['I found', 'it', 'much more', 'useful', 'than', 'the textbook.'],
    [3, 5, 0, 4, 2, 1],
    'The pattern "find + object + adjective": "I found it much more useful than the textbook."',
  ),
  build(
    5,
    'A teammate asks: "When is our next meeting?"',
    ['Nobody', 'has told', 'me', 'when', 'it', 'will be.'],
    [4, 1, 5, 0, 3, 2],
    'An embedded question after "told me" uses statement order: "when it will be", not "when will it be".',
    'advanced',
  ),
  build(
    6,
    'A friend asks: "Did you like the novel?"',
    ['The ending', 'was not', 'what', 'I', 'had', 'expected.'],
    [2, 5, 0, 3, 1, 4],
    'A "what" clause acts as the complement: "The ending was not what I had expected."',
    'advanced',
  ),
  build(
    7,
    'A lab partner asks: "Should we start the experiment now?"',
    ['We need', 'to wait', 'until', 'the solution', 'cools down.'],
    [3, 0, 4, 1, 2],
    '"Need to wait until" + a clause with subject and verb: "until the solution cools down".',
  ),
  build(
    8,
    'A coworker asks: "Who is giving the presentation on Friday?"',
    ['The intern', 'who', 'joined', 'last month', 'is giving', 'it.'],
    [4, 1, 5, 3, 0, 2],
    'The subject "The intern" is modified by "who joined last month"; the main verb "is giving it" follows the whole subject.',
    'advanced',
  ),
  // Writing: Email and Academic Discussion
  {
    id: 'toefl-b2-w-email',
    sectionId: 'writing',
    taskType: 'Write an Email',
    questionType: 'writing',
    prompt:
      'You ordered a textbook for your biology course from the campus bookstore website, but the package contained an older edition than the one your instructor requires. Write an email to the bookstore manager, Mr. Castellano. In your email: describe the problem, explain why you need the correct edition soon, and ask how the bookstore can solve the problem.',
    rubric: RUBRICS.email,
    minWords: 100,
    suggestedSeconds: 420,
    difficulty: 'intermediate',
    skills: ['email writing'],
  },
  {
    id: 'toefl-b2-w-discussion',
    sectionId: 'writing',
    taskType: 'Write for an Academic Discussion',
    questionType: 'writing',
    passage:
      'Dr. Whitfield: Some universities require all first-year students to live in campus housing. Supporters say it helps new students make friends and adjust to university life. Others think students should be free to choose where they live, especially because campus housing can be expensive. Should universities require first-year students to live on campus? Why or why not?\n\nNadia: Yes. In my first year, most of my close friends were people from my residence hall. If I had lived off campus, I think I would have felt lonely and missed many events.\n\nOwen: I disagree. Some students have family nearby or jobs off campus. Forcing them to pay for a dorm room could make university harder to afford, which is not fair.',
    prompt:
      "Your professor is teaching a class on education policy. Write a post that responds to the professor's question and contributes to the discussion. Express and support your own opinion, and go beyond what the other students have said.",
    rubric: RUBRICS.academicDiscussion,
    minWords: 100,
    suggestedSeconds: 600,
    difficulty: 'advanced',
    skills: ['argument'],
  },

  // Speaking: Listen and Repeat
  repeat(1, 'Welcome to the Halvorsen Museum of Science.', 'beginner', 10),
  repeat(2, 'Coats and large bags can be left in the cloakroom.', 'beginner', 10),
  repeat(3, 'The planetarium show begins at the top of every hour.', 'intermediate', 12),
  repeat(4, 'Photography is allowed, but please do not use a flash.', 'intermediate', 12),
  repeat(
    5,
    'The dinosaur hall is on the second floor, just past the gift shop.',
    'intermediate',
    12,
  ),
  repeat(
    6,
    'Visitors who become members receive free entry for a full year and a discount at the café.',
    'advanced',
    15,
  ),
  // Speaking: Take an Interview
  interview(
    1,
    'Tell me about a place in your town or city where you like to spend your free time. Why do you enjoy going there?',
    'beginner',
  ),
  interview(
    2,
    'Do you think it is better to grow up in a big city or in a small town? Explain why.',
    'intermediate',
  ),
  interview(
    3,
    'Some people say local governments should spend more money on parks and less on roads. What is your opinion, and why?',
    'advanced',
  ),
]);

// ---------------------------------------------------------------------------
// Section tests
// ---------------------------------------------------------------------------

const ALL = [...TOEFL_QUESTIONS, ...TOEFL_B2_QUESTIONS];
function pick(ids: string[]): Question[] {
  return ids.map((id) => {
    const q = ALL.find((x) => x.id === id);
    if (!q) throw new Error(`TOEFL section test references unknown question "${id}"`);
    return q;
  });
}
const range = (prefix: string, n: number) =>
  Array.from({ length: n }, (_, i) => `${prefix}${i + 1}`);

const WRITING_ST = defineForm({
  id: 'toefl-ibt-2026-writing-st1',
  examId: 'toefl',
  blueprintId: 'toefl-ibt-2026',
  title: 'TOEFL Writing Section Test',
  description:
    'A timed Writing section in the updated TOEFL iBT format: 10 Build a Sentence items, one email and one academic discussion post.',
  kind: 'section-test',
  timingNote: 'Official section timing (ETS).',
  segments: [
    {
      id: 'writing-st1',
      title: 'Writing',
      sectionId: 'writing',
      minutes: 23,
      note: 'Build a Sentence (10), Write an Email (1), Write for an Academic Discussion (1).',
      questions: pick([
        'toefl26-w-build-1',
        'toefl26-w-build-2',
        ...range('toefl-b2-w-build-', 8),
        'toefl26-w-email-1',
        'toefl-b2-w-discussion',
      ]),
    },
  ],
});

const SPEAKING_ST = defineForm({
  id: 'toefl-ibt-2026-speaking-st1',
  examId: 'toefl',
  blueprintId: 'toefl-ibt-2026',
  title: 'TOEFL Speaking Section Test',
  description:
    'A timed Speaking section in the updated TOEFL iBT format: 7 Listen and Repeat items followed by a 4-question interview.',
  kind: 'section-test',
  timingNote: 'Official section timing (ETS).',
  segments: [
    {
      id: 'speaking-st1',
      title: 'Speaking',
      sectionId: 'speaking',
      minutes: 8,
      note: 'Listen and Repeat (7), Take an Interview (4).',
      questions: pick([
        'toefl26-s-repeat-1',
        ...range('toefl-b2-s-repeat-', 6),
        'toefl26-s-interview-1',
        ...range('toefl-b2-s-interview-', 3),
      ]),
    },
  ],
});

export const TOEFL_SECTION_TESTS = [WRITING_ST, SPEAKING_ST];
