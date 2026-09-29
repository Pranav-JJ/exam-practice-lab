import type { Difficulty } from '../../../domain/types';
import { choices, defineQuestions } from '../../shared/define';

// Extra TOEIC listening practice (bank 3). Original items; fictional companies and people.
// Not reserved for any form, so these appear in random practice.

type Authored = Parameters<typeof defineQuestions>[1][number];

let counter = 0;
const nextId = () => `toeic-b3-l-${String(++counter).padStart(3, '0')}`;

const base = {
  sectionId: 'listening',
  questionType: 'single-choice' as const,
};

const P2_PROMPT = 'Listen to the question or statement and choose the best response.';

function response(
  audioScript: string,
  options: [string, string, string],
  answer: 'a' | 'b' | 'c',
  explanation: string,
  difficulty: Difficulty,
): Authored {
  return {
    ...base,
    id: nextId(),
    taskType: 'Part 2: Question-Response',
    prompt: P2_PROMPT,
    audioScript,
    options: choices(...options),
    correctAnswer: answer,
    explanation,
    difficulty,
    skills: ['question-response'],
  };
}

interface SetItem {
  prompt: string;
  options: [string, string, string, string];
  answer: 'a' | 'b' | 'c' | 'd';
  explanation: string;
  difficulty: Difficulty;
  skills: string[];
}

function set(
  taskType: 'Part 3: Conversations' | 'Part 4: Talks',
  audioScript: string,
  items: [SetItem, SetItem, SetItem],
): Authored[] {
  return items.map((item) => ({
    ...base,
    id: nextId(),
    taskType,
    prompt: item.prompt,
    audioScript,
    options: choices(...item.options),
    correctAnswer: item.answer,
    explanation: item.explanation,
    difficulty: item.difficulty,
    skills: item.skills,
  }));
}

const conv = (script: string, items: [SetItem, SetItem, SetItem]) =>
  set('Part 3: Conversations', script, items);
const talk = (script: string, items: [SetItem, SetItem, SetItem]) =>
  set('Part 4: Talks', script, items);

// ---------------------------------------------------------------- Part 2

const PART2: Authored[] = [
  response(
    "Where's the nearest post office?",
    ['Two blocks down on the left.', 'I posted it yesterday.', 'Next to nothing.'],
    'a',
    '"Where" needs a place; A gives directions. B repeats "post", and C uses "next to" in an unrelated expression.',
    'beginner',
  ),
  response(
    "Who's in charge of the orientation for new employees?",
    ['It starts at nine.', 'Mr. Delacroix from Human Resources.', 'In the training room.'],
    'b',
    '"Who" needs a person; B names one. A gives a time and C gives a place.',
    'beginner',
  ),
  response(
    'Would you like me to print the agenda for you?',
    ["The printer's on the left.", 'Agenda item three.', 'Thanks, that would be helpful.'],
    'c',
    'C accepts the offer. A and B repeat words from the question ("print", "agenda").',
    'beginner',
  ),
  response(
    'How many people have signed up for the workshop?',
    ['Over forty so far.', 'Sign here, please.', "It's in the workshop."],
    'a',
    '"How many" asks for a number; A gives one. B repeats "sign", and C repeats "workshop".',
    'beginner',
  ),
  response(
    "Why hasn't the new software been installed yet?",
    ['Yes, next to the window.', "We're still waiting for the license key.", "It's very soft."],
    'b',
    'B gives a reason for the delay. A answers "yes" to a why-question, and C uses "soft", which sounds like "software".',
    'intermediate',
  ),
  response(
    "Aren't you presenting at the sales meeting?",
    ['Sales rose again.', 'It was a lovely present.', 'Only for the first ten minutes.'],
    'c',
    'C confirms and adds a detail. A repeats "sales", and B uses "present" as a noun meaning gift.',
    'intermediate',
  ),
  response(
    'Do you want the report printed in color or in black and white?',
    ['Black and white is fine.', 'Yes, I want it.', 'The walls are painted blue.'],
    'a',
    'A picks one of the choices. B says "yes" to a choice question, and C talks about color in an unrelated way.',
    'beginner',
  ),
  response(
    "The heating in the lobby isn't working.",
    ["It's in the lobby.", "I'll let the maintenance team know.", 'I work on weekends.'],
    'b',
    'B responds to the problem with an action. A repeats "lobby", and C plays on "working".',
    'intermediate',
  ),
  response(
    'When will the product samples be ready?',
    ["They're simple to use.", 'In the laboratory.', "Not until Friday, I'm afraid."],
    'c',
    '"When" needs a time; C gives one. A uses "simple", which sounds like "sample", and B gives a place.',
    'beginner',
  ),
  response(
    'Can I leave my bag here while I look around?',
    ["Sure, I'll keep an eye on it.", 'Turn around at the corner.', 'The bus left early.'],
    'a',
    'A grants the request. B repeats "around", and C uses "left" with a different meaning.',
    'intermediate',
  ),
  response(
    "Why don't we take a taxi to the airport?",
    ['Because the flight was late.', "Good idea. It'll be faster.", 'Taxes are due in April.'],
    'b',
    '"Why don\'t we…" is a suggestion; B agrees. A answers with "because", and C uses "taxes", which sounds like "taxi".',
    'intermediate',
  ),
  response(
    'Has the budget meeting been rescheduled?',
    ["We're over budget.", 'The meeting room is small.', "Yes, it's been moved to Thursday."],
    'c',
    'C answers the yes/no question and gives the new day. A and B repeat "budget" and "meeting".',
    'beginner',
  ),
];

// ---------------------------------------------------------------- Part 3

const C1 =
  "Man: Elena, are we still taking Ji-woo out for lunch on Friday to welcome her to the team? Woman: Yes, but I just called Bella Cucina, and they're fully booked. Man: What about the Thai place across the street? It's usually quiet at lunchtime. Woman: Good idea. Do you know if Ji-woo has any food allergies? Man: I'm not sure. I'll ask her this afternoon. Woman: Thanks. Once you find out, I'll make a reservation for six people.";

const C2 =
  "Woman: Good morning. How can I help you? Man: I recently opened a bakery on Pine Street, and I'd like to open a business account. Woman: Congratulations. Do you have your business registration certificate with you? Man: I brought my ID, but I didn't know I needed the certificate. Woman: I'm afraid we can't open the account without it. But I can fill out the rest of the application with you now, and you can bring the certificate later this week. Man: Great. I'll come back on Thursday.";

const C3 =
  "Man: Hi, Fatima. The client from Orion Media wants to move tomorrow's video call to eight A.M. Woman: Eight? I usually don't get in until nine. Man: I know. I can lead the first part of the call if you like. It's mostly a status update. Woman: That would be great. I'll join by nine to go over the budget section. Man: OK. Can you send me the latest project timeline tonight so I can share it with them?";

const PART3: Authored[] = [
  ...conv(C1, [
    {
      prompt: 'What are the speakers planning?',
      options: ['A welcome lunch', 'A retirement party', 'A client dinner', 'A cooking class'],
      answer: 'a',
      explanation: 'They are "taking Ji-woo out for lunch on Friday to welcome her to the team."',
      difficulty: 'beginner',
      skills: ['gist'],
    },
    {
      prompt: 'What problem does the woman mention?',
      options: [
        'A coworker is sick.',
        'A restaurant has no tables available.',
        'The budget has been reduced.',
        'The date has been changed.',
      ],
      answer: 'b',
      explanation: 'She called Bella Cucina, "and they\'re fully booked."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What will the man do this afternoon?',
      options: [
        'Make a reservation',
        'Visit a restaurant',
        'Ask a coworker a question',
        'Cancel a meeting',
      ],
      answer: 'c',
      explanation:
        'About Ji-woo\'s food allergies, he says, "I\'ll ask her this afternoon." The woman will make the reservation.',
      difficulty: 'intermediate',
      skills: ['next action'],
    },
  ]),
  ...conv(C2, [
    {
      prompt: 'Where does the conversation most likely take place?',
      options: ['At a bakery', 'At a city hall', 'At a real estate office', 'At a bank'],
      answer: 'd',
      explanation:
        'The man wants to "open a business account," and the woman takes his application. The bakery is his business, not the location.',
      difficulty: 'intermediate',
      skills: ['inference'],
    },
    {
      prompt: 'What does the man not have with him?',
      options: [
        'A photo ID',
        'A business registration document',
        'A cash deposit',
        'An application form',
      ],
      answer: 'b',
      explanation:
        'He says, "I brought my ID, but I didn\'t know I needed the certificate" — the business registration certificate.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What will the man most likely do on Thursday?',
      options: [
        'Return with a document',
        'Open his bakery',
        'Sign a lease',
        'Meet with an accountant',
      ],
      answer: 'a',
      explanation:
        'He can "bring the certificate later this week," and he says, "I\'ll come back on Thursday." The bakery is already open.',
      difficulty: 'intermediate',
      skills: ['next action'],
    },
  ]),
  ...conv(C3, [
    {
      prompt: 'What change has the client requested?',
      options: [
        'A different project manager',
        'A lower price',
        'An earlier start time for a call',
        'An in-person meeting',
      ],
      answer: 'c',
      explanation: 'The client "wants to move tomorrow\'s video call to eight A.M."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt: 'Why does the woman say, "I usually don\'t get in until nine"?',
      options: [
        'To express concern about the new time',
        'To ask for a later deadline',
        'To explain why she missed a call',
        'To complain about her commute',
      ],
      answer: 'a',
      explanation:
        'She says it in reaction to the eight A.M. call, implying the time is a problem for her. The man then offers to lead the first part.',
      difficulty: 'advanced',
      skills: ['speaker intent'],
    },
    {
      prompt: 'What does the man ask the woman to send?',
      options: ['A budget report', 'A signed contract', 'A video recording', 'A project timeline'],
      answer: 'd',
      explanation: '"Can you send me the latest project timeline tonight…?"',
      difficulty: 'beginner',
      skills: ['detail'],
    },
  ]),
];

// ---------------------------------------------------------------- Part 4

const T1 =
  "Attention, library patrons. The Westfield Public Library will close in fifteen minutes, at eight o'clock. Please bring any materials you'd like to borrow to the checkout desk now. We'd also like to remind you that starting next month, the library will be open on Sundays from noon to five. And don't forget our used-book sale this Saturday in the community room. All the money raised will go toward new computers for the children's section.";

const T2 =
  "Welcome to your first day at Corvel Logistics. I'm Dana, and I'll be taking you through orientation this morning. First, you'll each have your photo taken for your security badge. You'll need it to enter the building starting tomorrow. After that, the IT team will help you set up your laptops and e-mail accounts. At noon, we'll have lunch with your department managers in the cafeteria. Please leave your coats and bags in the lockers behind you, since we'll be walking around a lot today.";

const T3 =
  "In business news, Solano Electric announced today that it will open a new battery factory in the town of Carver next spring. The company says the factory will create about four hundred jobs. Hiring will begin in January, and Solano will hold a job fair at the Carver Community Center on the twelfth. Local officials welcomed the news, saying the factory will bring much-needed investment to the area. Solano's chief executive will speak to reporters about the project tomorrow morning.";

const PART4: Authored[] = [
  ...talk(T1, [
    {
      prompt: 'When will the library close today?',
      options: ['In five minutes', 'In fifteen minutes', "At nine o'clock", 'At noon'],
      answer: 'b',
      explanation:
        '"The Westfield Public Library will close in fifteen minutes, at eight o\'clock."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt: 'What will change next month?',
      options: [
        'Late fees will increase.',
        'The community room will close.',
        'New computers will be installed.',
        'The library will open on Sundays.',
      ],
      answer: 'd',
      explanation:
        '"Starting next month, the library will be open on Sundays from noon to five." The computers depend on the book sale and have no set date.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What will the money from the book sale be used for?',
      options: ['New computers', 'Staff training', "Children's books", 'Building repairs'],
      answer: 'a',
      explanation:
        'The money "will go toward new computers for the children\'s section." Option C repeats "children\'s" but mentions books.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...talk(T2, [
    {
      prompt: 'Who most likely are the listeners?',
      options: ['Delivery drivers', 'Tour visitors', 'New staff members', 'Department managers'],
      answer: 'c',
      explanation:
        'The speaker welcomes them to "your first day at Corvel Logistics" and leads their orientation.',
      difficulty: 'beginner',
      skills: ['inference'],
    },
    {
      prompt: 'What will the listeners need starting tomorrow?',
      options: ['A security badge', 'A laptop', 'A parking permit', 'A uniform'],
      answer: 'a',
      explanation:
        'About the badge, the speaker says, "You\'ll need it to enter the building starting tomorrow."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What does the speaker ask the listeners to do?',
      options: [
        'Change their passwords',
        'Store their belongings',
        'Take their own photos',
        'Meet in the cafeteria at eleven',
      ],
      answer: 'b',
      explanation: '"Please leave your coats and bags in the lockers behind you."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...talk(T3, [
    {
      prompt: 'What is the news report mainly about?',
      options: ['A company merger', 'A product recall', 'A local election', 'A factory opening'],
      answer: 'd',
      explanation:
        'Solano Electric "will open a new battery factory in the town of Carver next spring."',
      difficulty: 'beginner',
      skills: ['gist'],
    },
    {
      prompt: 'What will take place on the twelfth?',
      options: [
        'A factory tour',
        'A recruitment event',
        'A press conference',
        'A town council meeting',
      ],
      answer: 'b',
      explanation:
        '"Solano will hold a job fair at the Carver Community Center on the twelfth." A job fair is a recruitment event.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'According to the speaker, what will happen tomorrow morning?',
      options: [
        'The factory will open.',
        'Hiring will begin.',
        'A company leader will speak to journalists.',
        'Officials will vote on a plan.',
      ],
      answer: 'c',
      explanation:
        '"Solano\'s chief executive will speak to reporters about the project tomorrow morning." Hiring begins in January.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
];

export const TOEIC_B3_LISTENING = defineQuestions({ examId: 'toeic', blueprintId: 'toeic-lr' }, [
  ...PART2,
  ...PART3,
  ...PART4,
]);
