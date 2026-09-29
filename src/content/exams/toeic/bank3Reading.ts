import type { Difficulty } from '../../../domain/types';
import { choices, defineQuestions, originalPassage } from '../../shared/define';

// Extra TOEIC reading practice (bank 3). Original items; fictional companies and people.

const MARKET = 'toeic-b3-p-millbrook-market';
const FERRY = 'toeic-b3-p-tallis-ferry';
const PRINTER = 'toeic-b3-p-printer-chat';
const WINDOWS = 'toeic-b3-p-brightstone-windows';
const P5 = 'Part 5: Incomplete Sentences';
const P6 = 'Part 6: Text Completion';
const P7 = 'Part 7: Reading Comprehension';

type Item = Parameters<typeof defineQuestions>[1][number];
type Key = 'a' | 'b' | 'c' | 'd';

interface Spec {
  id: string;
  prompt: string;
  opts: [string, string, string, string];
  ans: Key;
  why: string;
  level: Difficulty;
  skills: string[];
}

function build(taskType: string, s: Spec, passageId?: string): Item {
  return {
    id: `toeic-b3-${s.id}`,
    sectionId: 'reading',
    taskType,
    questionType: 'single-choice',
    ...(passageId ? { passageId } : {}),
    prompt: s.prompt,
    options: choices(...s.opts),
    correctAnswer: s.ans,
    explanation: s.why,
    difficulty: s.level,
    skills: s.skills,
  };
}

const p5 = (s: Spec) => build(P5, s);
const p6 = (s: Spec) => build(P6, s, MARKET);
const on = (passageId: string) => (s: Spec) => build(P7, s, passageId);
const ferry = on(FERRY);
const printer = on(PRINTER);
const windows = on(WINDOWS);

export const TOEIC_B3_READING_PASSAGES = [
  originalPassage(
    MARKET,
    "Email: Millbrook Farmers' Market Applications",
    `To: Returning Vendors
From: Millbrook Farmers' Market Committee
Subject: Summer season applications

Applications for the summer season are now open. As in previous years, the market will run every Saturday from June 7 to September 27. Stall fees ___(1)___ unchanged at $35 per day.

This year, we are introducing an online application system. ___(2)___ Vendors who prefer paper forms can still pick one up at Millbrook Town Hall.

Please note that all applications must be ___(3)___ by May 10. Because space is limited, stalls will be assigned in the order in which applications arrive. ___(4)___, we encourage you to apply early.`,
  ),
  originalPassage(
    FERRY,
    'Web Page: Tallis Bay Ferry Winter Timetable',
    `Tallis Bay Ferry Service — Winter Timetable

From November 1 to March 31, ferries from Port Arlen to Tallis Island will depart every two hours between 7:00 A.M. and 7:00 P.M., instead of every hour. The last ferry from Tallis Island back to Port Arlen will leave at 8:00 P.M.

Ticket prices will not change. Passengers traveling with a vehicle must book at least 24 hours in advance, as space on each ferry is limited to 20 cars. Foot passengers do not need to reserve.

The café on board will be closed during the winter months; vending machines selling drinks and snacks will be available on the upper deck.`,
  ),
  originalPassage(
    PRINTER,
    'Online Chat: Printing Handbooks',
    `Nadia Kowal [3:15 P.M.]
The printer on our floor is jammed again, and I need 40 copies of the training handbook for tomorrow morning.

Ben Otieno [3:17 P.M.]
The one in the marketing department on the fifth floor was repaired last week.

Nadia Kowal [3:18 P.M.]
I'll try that. Do you know if I need a code to use it?

Ben Otieno [3:19 P.M.]
Just your employee ID card.

Nadia Kowal [3:40 P.M.]
All done. Thanks for the tip!`,
  ),
  originalPassage(
    WINDOWS,
    'Price List and Email: Brightstone Window Cleaning',
    `Text 1: Price list

Brightstone Window Cleaning — Commercial Services

Exterior windows, buildings of 1–3 floors | $220 per visit
Exterior windows, buildings of 4–8 floors | $480 per visit
Interior windows | $6 per window
Gutter cleaning | $150 per visit

Customers who sign a 12-month contract for monthly visits receive 10% off each exterior visit. To avoid disturbing your business, all work is carried out between 6:00 A.M. and 9:00 A.M. on weekdays or at any time on weekends. Fully insured.

Text 2: Email

To: service@brightstone.example
From: Harriet Nguyen, Office Manager, Pemberton Dental Group
Date: March 3
Subject: Cleaning quote

Hello,

Our clinic occupies a six-story building on Albion Road. We would like the exterior windows cleaned once a month, and we are prepared to sign a one-year agreement.

We would also like the 40 interior windows in our waiting rooms cleaned, but only once, before our open house on March 22. Since our clinic opens at 8:00 A.M. on weekdays, please schedule all work for Saturdays.

Could you confirm the cost?

Harriet Nguyen`,
  ),
];

export const TOEIC_B3_READING = defineQuestions({ examId: 'toeic', blueprintId: 'toeic-lr' }, [
  // ---------- Part 5 ----------
  p5({
    id: 'r-inc-1',
    prompt:
      "The ______ of the two companies' software systems took longer than the IT team expected.",
    opts: ['integrate', 'integrated', 'integration', 'integrates'],
    ans: 'c',
    why: 'After "The" and before "of", a noun is needed as the subject: "The integration of ... took longer".',
    level: 'beginner',
    skills: ['word forms'],
  }),
  p5({
    id: 'r-inc-2',
    prompt: 'Guided tours of the factory are available to visitors ______ request.',
    opts: ['upon', 'within', 'against', 'among'],
    ans: 'a',
    why: '"Upon request" (= when asked) is a fixed expression. The other prepositions do not combine with "request" in this way.',
    level: 'intermediate',
    skills: ['prepositions', 'collocations'],
  }),
  p5({
    id: 'r-inc-3',
    prompt:
      'Mr. Sandoval ______ with a client in Lisbon when the signed contract arrived by courier.',
    opts: ['meets', 'will meet', 'has met', 'was meeting'],
    ans: 'd',
    why: 'The past continuous "was meeting" describes an action in progress when another past event ("arrived") happened.',
    level: 'intermediate',
    skills: ['grammar'],
  }),
  p5({
    id: 'r-inc-4',
    prompt:
      'Ms. Ebert completed the audit by ______ because the rest of the team was attending a training course.',
    opts: ['she', 'herself', 'her', 'hers'],
    ans: 'b',
    why: '"By herself" means "alone, without help". The other pronoun forms do not create this meaning after "by".',
    level: 'beginner',
    skills: ['grammar'],
  }),
  p5({
    id: 'r-inc-5',
    prompt: 'To ______ the risk of data loss, all company files are backed up every night.',
    opts: ['minimize', 'shorten', 'decline', 'subtract'],
    ans: 'a',
    why: '"Minimize the risk" is the natural collocation meaning "reduce the risk as much as possible". A risk is not "shortened", "declined" or "subtracted".',
    level: 'intermediate',
    skills: ['vocabulary', 'collocations'],
  }),
  p5({
    id: 'r-inc-6',
    prompt: 'The seminar was well attended ______ it was held on a public holiday.',
    opts: ['because of', 'in spite of', 'even though', 'so that'],
    ans: 'c',
    why: 'A full clause follows, and the meaning is contrast (people came despite the holiday), so the conjunction "even though" is correct. "In spite of" and "because of" need a noun phrase.',
    level: 'intermediate',
    skills: ['conjunctions'],
  }),
  p5({
    id: 'r-inc-7',
    prompt: 'The finance director gave a ______ summary of the quarterly results at the meeting.',
    opts: ['conciseness', 'concisely', 'concision', 'concise'],
    ans: 'd',
    why: 'An adjective is needed between "a" and the noun "summary": "a concise summary".',
    level: 'beginner',
    skills: ['word forms'],
  }),
  p5({
    id: 'r-inc-8',
    prompt: 'All visitors ______ to sign the guest book at the reception desk.',
    opts: ['ask', 'are asked', 'asking', 'have asked'],
    ans: 'b',
    why: 'Visitors receive the request, so the passive "are asked" is needed. The active forms would mean the visitors are doing the asking.',
    level: 'beginner',
    skills: ['grammar'],
  }),
  p5({
    id: 'r-inc-9',
    prompt: 'Ms. Hartono is responsible ______ training all newly hired sales associates.',
    opts: ['for', 'to', 'with', 'of'],
    ans: 'a',
    why: '"Responsible for" + noun or gerund is the standard pattern for a duty.',
    level: 'beginner',
    skills: ['prepositions'],
  }),
  p5({
    id: 'r-inc-10',
    prompt: "The hotel's rooftop restaurant offers ______ views of the harbor.",
    opts: ['spectacle', 'spectacularly', 'spectacles', 'spectacular'],
    ans: 'd',
    why: 'An adjective is needed before the noun "views": "spectacular views".',
    level: 'beginner',
    skills: ['word forms'],
  }),
  p5({
    id: 'r-inc-11',
    prompt:
      'Employees ______ contracts end in December should contact Human Resources about renewal.',
    opts: ['who', 'which', 'whose', 'whom'],
    ans: 'c',
    why: 'The contracts belong to the employees, so the possessive relative "whose" is needed.',
    level: 'intermediate',
    skills: ['grammar'],
  }),
  p5({
    id: 'r-inc-12',
    prompt: '______ you need help with your luggage, please call the front desk.',
    opts: ['Unless', 'Should', 'Whereas', 'Despite'],
    ans: 'b',
    why: '"Should you need" is an inverted conditional meaning "If you need". "Unless" would reverse the meaning, and "despite" cannot introduce a clause.',
    level: 'advanced',
    skills: ['grammar', 'conjunctions'],
  }),
  p5({
    id: 'r-inc-13',
    prompt: 'The new branch manager has ten years of ______ in the banking industry.',
    opts: ['experiment', 'expertly', 'experience', 'expert'],
    ans: 'c',
    why: '"Ten years of experience" is the natural expression. "Experiment" means a test, "expertly" is an adverb, and "expert" refers to a person.',
    level: 'beginner',
    skills: ['vocabulary', 'word forms'],
  }),
  p5({
    id: 'r-inc-14',
    prompt:
      'Only ______ of the survey participants said they would recommend the product to friends.',
    opts: ['a few', 'a little', 'much', 'every'],
    ans: 'a',
    why: '"Participants" is a countable plural noun, so "a few of" is correct. "A little" and "much" are for uncountable nouns, and "every" cannot be followed by "of the".',
    level: 'intermediate',
    skills: ['grammar'],
  }),
  p5({
    id: 'r-inc-15',
    prompt: 'Each of the new office printers ______ a two-year manufacturer warranty.',
    opts: ['include', 'are including', 'have included', 'includes'],
    ans: 'd',
    why: 'The subject is "Each", which is singular, so the verb must be singular: "includes".',
    level: 'intermediate',
    skills: ['grammar'],
  }),

  // ---------- Part 6 ----------
  p6({
    id: 'r-tc-1',
    prompt: 'Choose the best word or phrase for blank (1).',
    opts: ['remaining', 'will remain', 'remainder', 'to remain'],
    ans: 'b',
    why: 'The sentence needs a main verb for the subject "Stall fees". Only "will remain" is a finite verb.',
    level: 'beginner',
    skills: ['grammar'],
  }),
  p6({
    id: 'r-tc-2',
    prompt: 'Choose the sentence that best completes blank (2).',
    opts: [
      'Paper forms are no longer available.',
      'The summer market has been canceled.',
      'Last season, the market was held on Sundays.',
      "The system can be accessed through the market's Web site.",
    ],
    ans: 'd',
    why: 'The sentence adds a detail about the new online system just introduced. Paper forms are still available, the market is going ahead, and it has always run on Saturdays ("As in previous years").',
    level: 'intermediate',
    skills: ['sentence insertion', 'cohesion'],
  }),
  p6({
    id: 'r-tc-3',
    prompt: 'Choose the best word or phrase for blank (3).',
    opts: ['received', 'receiving', 'receipt', 'receive'],
    ans: 'a',
    why: 'Applications are the receivers of the action, so the passive "must be received" is needed.',
    level: 'beginner',
    skills: ['grammar', 'word forms'],
  }),
  p6({
    id: 'r-tc-4',
    prompt: 'Choose the best word or phrase for blank (4).',
    opts: ['However', 'Instead', 'Therefore', 'Otherwise'],
    ans: 'c',
    why: 'Stalls go to the earliest applicants, and as a result vendors should apply early, so "Therefore" shows the logical consequence.',
    level: 'intermediate',
    skills: ['cohesion'],
  }),

  // ---------- Part 7: single passages ----------
  ferry({
    id: 'r-rc-1',
    prompt: 'What is the main purpose of the Web page?',
    opts: [
      'To describe a seasonal change in service',
      'To announce an increase in ticket prices',
      'To advertise a new route to Tallis Island',
      'To explain how to buy tickets online',
    ],
    ans: 'a',
    why: 'It explains the winter timetable, when ferries run every two hours instead of every hour. Ticket prices "will not change".',
    level: 'beginner',
    skills: ['main idea'],
  }),
  ferry({
    id: 'r-rc-2',
    prompt: 'Who must make a reservation in advance?',
    opts: [
      'All passengers traveling after 7:00 P.M.',
      'Passengers using the café',
      'Passengers bringing a car',
      'Foot passengers traveling in groups',
    ],
    ans: 'c',
    why: '"Passengers traveling with a vehicle must book at least 24 hours in advance." Foot passengers do not need to reserve.',
    level: 'beginner',
    skills: ['detail'],
  }),
  ferry({
    id: 'r-rc-3',
    prompt: 'What will NOT be available during the winter?',
    opts: [
      'Space for vehicles',
      'Snacks on the upper deck',
      'A ferry leaving Tallis Island at 8:00 P.M.',
      'Food service from the onboard café',
    ],
    ans: 'd',
    why: 'The café "will be closed during the winter months". Vending machines sell snacks, cars can still be carried, and the last return ferry leaves at 8:00 P.M.',
    level: 'intermediate',
    skills: ['detail'],
  }),
  printer({
    id: 'r-rc-4',
    prompt: 'What problem does Ms. Kowal mention?',
    opts: [
      'She has lost her employee ID card.',
      'A machine on her floor is not working.',
      'A training session has been canceled.',
      'She does not have a copy of the handbook.',
    ],
    ans: 'b',
    why: 'She writes that "The printer on our floor is jammed again."',
    level: 'beginner',
    skills: ['detail'],
  }),
  printer({
    id: 'r-rc-5',
    prompt:
      'At 3:17 P.M., why does Mr. Otieno write, "The one in the marketing department on the fifth floor was repaired last week"?',
    opts: [
      'To explain why the marketing department is busy',
      'To ask Ms. Kowal to report the jammed printer',
      'To suggest a printer that Ms. Kowal could use',
      'To complain about the cost of repairs',
    ],
    ans: 'c',
    why: 'He is pointing her to a working printer; she replies "I\'ll try that."',
    level: 'intermediate',
    skills: ['inference'],
  }),
  printer({
    id: 'r-rc-6',
    prompt: 'What is suggested about Ms. Kowal?',
    opts: [
      'She printed the handbooks on the fifth floor.',
      'She needed a code from Mr. Otieno.',
      'She will lead a training session this afternoon.',
      'She works in the marketing department.',
    ],
    ans: 'a',
    why: 'After deciding to try the fifth-floor printer, she writes "All done" at 3:40 P.M. She needed only her ID card, the training is tomorrow morning, and the marketing printer is not on her floor.',
    level: 'intermediate',
    skills: ['inference'],
  }),

  // ---------- Part 7: double passage ----------
  windows({
    id: 'r-rc-7',
    prompt: 'What is indicated about Brightstone Window Cleaning?',
    opts: [
      'It cleans only buildings of three floors or fewer.',
      'It works outside normal business hours.',
      'It charges extra for weekend visits.',
      'It requires all customers to sign a contract.',
    ],
    ans: 'b',
    why: 'Work is done "between 6:00 A.M. and 9:00 A.M. on weekdays or at any time on weekends" to avoid disturbing businesses. It also lists prices for 4–8 floors, and contracts are optional.',
    level: 'intermediate',
    skills: ['detail'],
  }),
  windows({
    id: 'r-rc-8',
    prompt: 'What does Ms. Nguyen request?',
    opts: [
      'Gutter cleaning every month',
      'A visit on the day of an open house',
      'A discount for a new customer',
      'A single cleaning of interior windows',
    ],
    ans: 'd',
    why: 'She wants the 40 interior windows cleaned "only once, before our open house". The gutters are not mentioned.',
    level: 'beginner',
    skills: ['detail'],
  }),
  windows({
    id: 'r-rc-9',
    prompt: 'How much will Pemberton Dental Group most likely pay for each monthly exterior visit?',
    opts: ['$198', '$432', '$480', '$528'],
    ans: 'b',
    why: 'A six-story building falls in the 4–8 floor category ($480). With a 12-month contract for monthly visits, 10% is taken off: $480 × 0.9 = $432.',
    level: 'advanced',
    skills: ['cross-reference'],
  }),
  windows({
    id: 'r-rc-10',
    prompt: 'How much will the interior window cleaning most likely cost?',
    opts: ['$240', '$216', '$150', '$480'],
    ans: 'a',
    why: 'Interior windows cost $6 each, and Ms. Nguyen has 40: 40 × $6 = $240. The 10% contract discount applies only to exterior visits.',
    level: 'intermediate',
    skills: ['cross-reference'],
  }),
  windows({
    id: 'r-rc-11',
    prompt: 'Why does Ms. Nguyen most likely ask for the work to be done on Saturdays?',
    opts: [
      'Her open house will take place on a Saturday.',
      'Weekend visits are less expensive.',
      "Brightstone's weekday hours overlap with her clinic's opening time.",
      'Her staff are not available to open the building early.',
    ],
    ans: 'c',
    why: 'Weekday work runs until 9:00 A.M., but the clinic opens at 8:00 A.M., so weekday cleaning would disturb patients. Prices are the same on weekends, and the open house date is not described as a Saturday.',
    level: 'advanced',
    skills: ['cross-reference', 'inference'],
  }),
]);
