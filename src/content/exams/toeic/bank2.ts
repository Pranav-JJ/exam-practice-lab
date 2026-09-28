import type { Difficulty } from '../../../domain/types';
import { choices, defineQuestions, originalPassage } from '../../shared/define';

// Extra TOEIC reading practice (bank 2). Original items; fictional companies and people.

const RECYCLING = 'toeic-b2-p-recycling-memo';
const KETTLE = 'toeic-b2-p-kettle-notice';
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
    id: `toeic-b2-${s.id}`,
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
const p6 = (s: Spec) => build(P6, s, RECYCLING);
const p7 = (s: Spec) => build(P7, s, KETTLE);

export const TOEIC_B2_PASSAGES = [
  originalPassage(
    RECYCLING,
    'Memo: Office Recycling Program',
    `To: All Staff
From: Gordon Sayer, Operations
Subject: Office recycling program

Starting next month, Pellham & Crane will ___(1)___ a new recycling program in all three of its offices. Blue bins for paper and green bins for plastic and cans will be placed in each kitchen area. ___(2)___

We ask all employees to rinse containers before placing them in the bins. Items that are not clean cannot be recycled and must be thrown away ___(3)___.

Our goal is to reduce the amount of waste we send to landfill by 40 percent by the end of the year. With everyone's ___(4)___, we are confident that we can reach it.`,
  ),
  originalPassage(
    KETTLE,
    'Notice: Kettle Replacement Program',
    `Customer Notice: Voluntary Replacement Program — Arlo Home Appliances

Arlo Home Appliances has identified a problem affecting some Model K-40 electric kettles manufactured between January and April of this year. In rare cases, the lid may not lock properly, allowing hot water to spill when the kettle is tilted. No injuries have been reported.

To find out whether your kettle is affected, check the serial number printed on its base. Kettles with serial numbers beginning with 24A through 24D are included in the program.

Owners of affected kettles should stop using them and visit www.arlohome.example/k40 to request a free replacement. A prepaid shipping label will then be emailed to you so that you can return the original kettle. Replacement kettles will be shipped within ten business days of our receiving the returned product.

Kettles purchased from May onward, as well as all other Arlo models, are not affected.`,
  ),
];

export const TOEIC_B2_QUESTIONS = defineQuestions({ examId: 'toeic', blueprintId: 'toeic-lr' }, [
  // ---------- Part 5 ----------
  p5({
    id: 'r-inc-1',
    prompt: 'The quarterly report must be ______ by the finance director before it is distributed.',
    opts: ['approved', 'approval', 'approving', 'approves'],
    ans: 'a',
    why: 'After "must be" and before "by the finance director", the passive past participle is needed: "must be approved".',
    level: 'beginner',
    skills: ['grammar', 'word forms'],
  }),
  p5({
    id: 'r-inc-2',
    prompt: 'Mr. Lindgren is ______ qualified to lead the new research team.',
    opts: ['high', 'highly', 'height', 'higher'],
    ans: 'b',
    why: 'An adverb is needed to modify the adjective "qualified": "highly qualified".',
    level: 'beginner',
    skills: ['word forms'],
  }),
  p5({
    id: 'r-inc-3',
    prompt: 'The seminar has been rescheduled ______ the keynote speaker can attend.',
    opts: ['in order to', 'due to', 'so that', 'as for'],
    ans: 'c',
    why: 'A clause expressing purpose follows ("the keynote speaker can attend"), so the conjunction "so that" is needed. "In order to" takes a verb, and "due to" and "as for" take a noun.',
    level: 'intermediate',
    skills: ['conjunctions'],
  }),
  p5({
    id: 'r-inc-4',
    prompt: 'Customers can return items ______ 30 days of purchase.',
    opts: ['among', 'between', 'along', 'within'],
    ans: 'd',
    why: '"Within 30 days of purchase" means "no more than 30 days after purchase".',
    level: 'beginner',
    skills: ['prepositions'],
  }),
  p5({
    id: 'r-inc-5',
    prompt:
      'Ms. Oyelaran reminded the staff that the deadline for submitting proposals ______ moved to next Tuesday.',
    opts: ['has been', 'have been', 'being', 'to be'],
    ans: 'a',
    why: 'The singular subject "the deadline" needs a finite singular verb, and the deadline receives the action: "has been moved".',
    level: 'intermediate',
    skills: ['grammar'],
  }),
  p5({
    id: 'r-inc-6',
    prompt: "The factory's new equipment operates more ______ than the machines it replaced.",
    opts: ['efficient', 'efficiently', 'efficiency', 'efficiencies'],
    ans: 'b',
    why: 'An adverb is needed to describe how the equipment "operates": "more efficiently".',
    level: 'intermediate',
    skills: ['word forms'],
  }),
  p5({
    id: 'r-inc-7',
    prompt: 'Audience members are asked to ______ from using mobile phones during the performance.',
    opts: ['avoid', 'prevent', 'refrain', 'stop'],
    ans: 'c',
    why: '"Refrain from doing" is the only pattern that fits. "Avoid" and "stop" take a gerund directly ("avoid using"), and "prevent" needs an object ("prevent someone from").',
    level: 'intermediate',
    skills: ['vocabulary', 'prepositions'],
  }),
  p5({
    id: 'r-inc-8',
    prompt:
      '______ of the applicants had the required certification, so the position was advertised again.',
    opts: ['Nothing', 'No', 'Nobody', 'None'],
    ans: 'd',
    why: '"None of the applicants" is correct. "No" must be followed directly by a noun, and "Nothing" and "Nobody" are not used with "of the" + plural noun.',
    level: 'intermediate',
    skills: ['grammar'],
  }),
  p5({
    id: 'r-inc-9',
    prompt:
      'The instructions were written ______ clearly that even new employees could follow them.',
    opts: ['so', 'such', 'too', 'very'],
    ans: 'a',
    why: '"So + adverb + that" expresses a result: "so clearly that...". "Such" is used before a noun phrase.',
    level: 'beginner',
    skills: ['grammar'],
  }),
  p5({
    id: 'r-inc-10',
    prompt: "The hotel's conference facilities are ______ to guests and non-guests alike.",
    opts: ['availability', 'available', 'avail', 'availably'],
    ans: 'b',
    why: 'After the linking verb "are", an adjective is needed: "available to guests".',
    level: 'beginner',
    skills: ['word forms'],
  }),
  p5({
    id: 'r-inc-11',
    prompt: 'Mr. Brandt will send you a tracking number ______ your order has been shipped.',
    opts: ['as long as', 'as well as', 'as soon as', 'as far as'],
    ans: 'c',
    why: '"As soon as" means "immediately after": he will send the number right after shipping. "As long as" sets a condition that makes no sense here.',
    level: 'intermediate',
    skills: ['conjunctions'],
  }),
  p5({
    id: 'r-inc-12',
    prompt: 'The marketing team is looking for ways to ______ its presence on social media.',
    opts: ['strength', 'strong', 'strongly', 'strengthen'],
    ans: 'd',
    why: 'After "to", a base-form verb is needed: "to strengthen its presence".',
    level: 'beginner',
    skills: ['word forms'],
  }),

  // ---------- Part 6 ----------
  p6({
    id: 'r-tc-1',
    prompt: 'Choose the best word or phrase for blank (1).',
    opts: ['launching', 'launch', 'launches', 'launched'],
    ans: 'b',
    why: 'The base form follows the modal "will": "will launch".',
    level: 'beginner',
    skills: ['word forms'],
  }),
  p6({
    id: 'r-tc-2',
    prompt: 'Choose the sentence that best completes blank (2).',
    opts: [
      'Larger bins for cardboard will be placed near the loading dock.',
      'The kitchen areas will be closed for renovation.',
      'Employees should no longer separate paper from plastic.',
      'The program was canceled because of low interest.',
    ],
    ans: 'a',
    why: 'The paragraph describes where recycling bins will go, and this sentence adds another bin location. The other sentences contradict the memo.',
    level: 'intermediate',
    skills: ['sentence insertion', 'cohesion'],
  }),
  p6({
    id: 'r-tc-3',
    prompt: 'Choose the best word or phrase for blank (3).',
    opts: ['therefore', 'besides', 'likewise', 'instead'],
    ans: 'd',
    why: 'Dirty items are thrown away "instead" of being recycled. The other adverbs do not express this replacement.',
    level: 'intermediate',
    skills: ['cohesion'],
  }),
  p6({
    id: 'r-tc-4',
    prompt: 'Choose the best word or phrase for blank (4).',
    opts: ['cooperate', 'cooperative', 'cooperation', 'cooperatively'],
    ans: 'c',
    why: 'A noun is needed after the possessive "everyone\'s": "With everyone\'s cooperation".',
    level: 'beginner',
    skills: ['word forms'],
  }),

  // ---------- Part 7 ----------
  p7({
    id: 'r-rc-1',
    prompt: 'What is the purpose of the notice?',
    opts: [
      'To advertise a new line of kettles',
      'To announce a price reduction',
      'To inform customers about a defect and a replacement offer',
      'To explain how to clean an appliance',
    ],
    ans: 'c',
    why: 'The notice describes a lid problem in some Model K-40 kettles and explains how to get a free replacement.',
    level: 'beginner',
    skills: ['main idea'],
  }),
  p7({
    id: 'r-rc-2',
    prompt: 'How can owners find out whether their kettle is affected?',
    opts: [
      'By checking a number on the bottom of the kettle',
      'By calling a customer service line',
      'By looking at the purchase receipt',
      'By testing whether the lid locks',
    ],
    ans: 'a',
    why: 'Owners should "check the serial number printed on its base" and see whether it begins with 24A through 24D.',
    level: 'intermediate',
    skills: ['detail', 'vocabulary in context'],
  }),
  p7({
    id: 'r-rc-3',
    prompt: 'What will owners of affected kettles receive by email?',
    opts: ['A discount code', 'A refund receipt', 'Repair instructions', 'A shipping label'],
    ans: 'd',
    why: '"A prepaid shipping label will then be emailed to you so that you can return the original kettle."',
    level: 'beginner',
    skills: ['detail'],
  }),
  p7({
    id: 'r-rc-4',
    prompt: 'What is indicated about the replacement kettles?',
    opts: [
      'They are available in stores from May.',
      'They are sent after the original kettle is received.',
      'They are a different model from the K-40.',
      'They require a small shipping fee.',
    ],
    ans: 'b',
    why: 'Replacements ship "within ten business days of our receiving the returned product", so the original must arrive first. The label is prepaid.',
    level: 'intermediate',
    skills: ['inference'],
  }),
]);
