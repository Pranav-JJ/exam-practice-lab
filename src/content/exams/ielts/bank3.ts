import type { Difficulty, Option } from '../../../domain/types';
import { choices, defineQuestions, originalPassage } from '../../shared/define';
import { RUBRICS } from '../../shared/rubrics';

// Third bank of original IELTS Academic practice items. Every script, passage and task is
// written for this app; names, places, studies and data are fictional.

const d = { examId: 'ielts', blueprintId: 'ielts-academic' };

type Item = Parameters<typeof defineQuestions>[1][number];

const TFNG: Option[] = [
  { id: 'true', text: 'TRUE' },
  { id: 'false', text: 'FALSE' },
  { id: 'not-given', text: 'NOT GIVEN' },
];
const YNNG: Option[] = [
  { id: 'yes', text: 'YES' },
  { id: 'no', text: 'NO' },
  { id: 'not-given', text: 'NOT GIVEN' },
];
const letters = (...ids: string[]): Option[] => ids.map((id) => ({ id, text: id }));

type Row = readonly [id: string, prompt: string, answer: string, explanation: string, Difficulty];

/** One objective item per row for a task that shares its options; the first row carries the instructions. */
const rows = (
  base: Omit<Item, 'id' | 'prompt' | 'explanation' | 'questionType'> &
    Partial<Pick<Item, 'questionType'>>,
  intro: string,
  list: readonly Row[],
): Item[] =>
  list.map(([id, prompt, answer, explanation, difficulty], i) => ({
    questionType: 'single-choice',
    ...base,
    id: `ielts-b3-${id}`,
    prompt: i === 0 ? `${intro}\n\n${prompt}` : prompt,
    correctAnswer: answer,
    explanation,
    difficulty,
  }));

type FillRow = readonly [
  id: string,
  prompt: string,
  answers: readonly string[],
  explanation: string,
  Difficulty,
];

/** One completion item per blank. */
const blanks = (
  base: Omit<Item, 'id' | 'prompt' | 'explanation' | 'questionType'>,
  instruction: string,
  list: readonly FillRow[],
): Item[] =>
  list.map(([id, prompt, answers, explanation, difficulty]) => ({
    ...base,
    id: `ielts-b3-${id}`,
    questionType: 'fill-blank',
    prompt: `${instruction}\n\n${prompt}`,
    acceptedAnswers: [...answers],
    explanation,
    difficulty,
  }));

// ---------------------------------------------------------------------------
// Listening scripts
// ---------------------------------------------------------------------------

const JOB_CALL = `Officer: Hello, Pinecrest Holiday Park, recruitment office. Dana speaking.
Caller: Hi. I saw your advert for summer staff, and I'd like to apply.
Officer: Great. I'll just take some details over the phone first. What's your name?
Caller: Callum Brierley. That's B-R-I-E-R-L-E-Y.
Officer: Thank you. And are you working or studying at the moment?
Caller: I'm a student. I started off doing history, but I changed to geography after my first year, so that's what I'm studying now.
Officer: Geography. And when could you start?
Caller: My exams finish on the twentieth of June, but it's my sister's graduation on the twenty-third, so I could start on the twenty-fourth.
Officer: The twenty-fourth. That's fine. Now, which job are you interested in? We need lifeguards, kitchen staff, activity leaders and reception staff.
Caller: I'd love to be an activity leader, but I see you need a sports coaching qualification for that, which I don't have. So I'd like to apply for reception.
Officer: Reception, OK. Have you done any similar work before?
Caller: I've worked in a bakery for the last two summers, serving customers, so I'm used to dealing with the public.
Officer: That's useful. Do you speak any other languages? We get a lot of visitors from abroad.
Caller: My mother's from Brazil, so I speak Portuguese fluently. I did a bit of Spanish at school too, but I've forgotten most of it.
Officer: Portuguese, excellent. Now, the pay for reception staff is eleven pounds forty an hour, and you'd work around thirty-five hours a week.
Caller: Eleven forty. That's fine. Is there any accommodation?
Officer: Yes, staff share caravans on site. It isn't free, I'm afraid. There's a small charge of twenty pounds a week, which comes out of your wages. You're welcome to live off site if you prefer, but most people stay.
Caller: I'd be happy to stay on site.
Officer: Good. The next step is an interview. We usually hold them here at the park, but as you live so far away, we'll do yours by video call instead.
Caller: That's much easier, thanks. Do I need to have anything ready?
Officer: You'll need to show us your passport during the interview, so we can check that you're allowed to work. Your references can be emailed to us beforehand, and you won't need a first-aid certificate for reception work.
Caller: OK, my passport. Thank you very much.`;

const BEES_TUTORIAL = `Tutor: So, Ines, Marcus, your presentation on urban beekeeping is in two weeks. How's it going?
Ines: Pretty well. We've done most of the research.
Tutor: What made you choose the topic? It wasn't on the list I gave out.
Marcus: My uncle keeps bees, actually, but that's not really why. The university put three hives on the library roof last term, and we started wondering whether they were actually doing any good.
Tutor: And have you spoken to anyone who keeps bees in the city?
Ines: Yes, a beekeeper called Joe Farrant, who looks after hives on several office buildings. He told us that his city hives usually produce more honey than hives in the countryside, because gardens and parks have a much wider variety of plants, flowering over a longer season than farmland does.
Marcus: He did say that city bees get the same diseases as rural ones, though. There's no difference there.
Tutor: Interesting. Did anything in your reading surprise you?
Ines: Definitely. I'd assumed that more hives would always be good for the environment. But several studies suggest that when there are too many honeybee hives in one area, they compete with wild bees for flowers, and the wild bees lose out.
Tutor: Yes, that's an important point. Now, the presentation itself. You've got a lot of material from different cities.
Marcus: Too much, probably.
Tutor: I think so. Rather than cutting slides or adding a video, I'd concentrate on a single city and look at it in depth. You'll make a much clearer argument that way.
Ines: OK. And what about our survey of students? Only a few people have answered it so far.
Tutor: How long is it?
Ines: Twenty-five questions.
Tutor: That's probably why. I wouldn't give up on it, but cut it down to five or six questions and send it out again.
Marcus: Right. Shall we sort out who's doing what, then?
Ines: Yes. Marcus, you're better at design, so could you make the slides?
Marcus: Sure, I'll do the slides. Could you write the handout? You've read more of the studies than me.
Ines: Fine, the handout's mine. And I'll get in touch with Joe to ask if we can use his photos, since I've already met him.
Marcus: Thanks. What about the references? They need checking carefully.
Ines: Let's both go through them. It's easy to miss mistakes on your own.
Marcus: Agreed. And I'll time us when we rehearse, so we know we're under fifteen minutes.
Ines: Perfect.`;

// ---------------------------------------------------------------------------
// Reading passages
// ---------------------------------------------------------------------------

const P_KELP = 'ielts-b3-kelp';
const P_QUEUES = 'ielts-b3-queues';

export const IELTS_B3_PASSAGES = [
  originalPassage(
    P_KELP,
    'Forests Beneath the Waves',
    `A. Along cool, rocky coastlines, some of the most productive habitats on Earth lie hidden beneath the surface. Kelp forests are formed by large brown seaweeds that can grow more than thirty metres tall. Strictly speaking, kelp are not plants but algae. They have no roots; instead, each one grips the rock with a tangle of tough, finger-like growths called a holdfast, which anchors it but does not absorb nutrients. Kelp take everything they need directly from the surrounding water, and in ideal conditions some species can grow by as much as half a metre in a single day. Kelp forests are found along roughly a quarter of the world's coastlines, mostly in cold, nutrient-rich waters.

B. Like forests on land, kelp forests provide food and shelter for a great variety of animals, from fish and crabs to seals. Their health depends on a delicate balance between species. Sea urchins graze on kelp, and when their numbers are kept in check by predators, the forest thrives. In the North Pacific, the main predator of urchins is the sea otter. When otters were hunted for their fur in the eighteenth and nineteenth centuries, urchin populations multiplied and stripped whole areas of kelp, leaving bare, rocky seabeds known as urchin barrens. Where otters have since returned, the kelp has often recovered.

C. Today, the greatest threat to kelp comes from rising sea temperatures. Kelp need cold water, and they struggle to grow when temperatures rise even a few degrees above normal. Marine heatwaves, periods of unusually warm water that can last for months, have become more frequent in recent decades. Along the Merrow coast, more than ninety per cent of the kelp forest disappeared in the decade following a severe heatwave. The warm water weakened the kelp, and a sudden increase in urchin numbers finished the job.

D. Scientists and volunteers are now trying to bring the forests back. In one project led by the marine biologist Dr Ayla Brennan, divers removed urchins by hand from a series of test plots, and kelp had regrown in most of the cleared plots within two years. Diving is slow and expensive, however, so researchers have also developed a technique known as green gravel. Small stones are seeded with young kelp in a laboratory and grown in tanks for several weeks. They are then simply scattered over the seabed from a boat, and the young kelp attach themselves to the rock.

E. Kelp are also valuable to people. They have been harvested for centuries as food and as fertiliser, and substances extracted from kelp, known as alginates, are used to thicken products such as ice cream and toothpaste. More recently, kelp farming has attracted interest as a way of removing carbon dioxide from the atmosphere, because kelp absorb carbon as they grow. However, it is not yet clear how much of this carbon stays out of the atmosphere for long. Much of the kelp that dies is eaten or decomposes, releasing carbon again, and only a portion sinks to the deep ocean, where it may remain stored for centuries.

F. Some researchers are now breeding strains of kelp that can tolerate warmer water, in the hope of planting them where the original forests have been lost. Dr Brennan welcomes such efforts but is cautious about what they can achieve. "Restoration can buy us time," she says, "but it will not succeed in the long run unless we tackle the warming of the oceans themselves."`,
  ),
  originalPassage(
    P_QUEUES,
    'The Science of Standing in Line',
    `A. Nobody enjoys queuing, yet most of us spend a surprising amount of our lives doing it: at supermarket checkouts, in doctors' waiting rooms, on the phone to customer services. It is easy to assume that queues are simply a nuisance to be endured. In fact, they have become a subject of serious research for mathematicians, psychologists and engineers, and what they have discovered says a good deal about how people experience time.

B. The mathematical study of queues began in the early twentieth century with the telephone. Engineers working for the first telephone companies needed to know how many lines an exchange required so that callers would rarely find them all busy. The methods they developed, now known as queuing theory, are used to design everything from motorway toll booths to computer networks. One of the theory's most important findings is that waiting times do not grow steadily as a system gets busier. When a system is running close to full capacity, even a small increase in demand can make waits dramatically longer.

C. Yet the length of a wait is only part of the story, because the time we spend waiting is not the same as the time we feel. Psychologists have found that unoccupied time seems to pass more slowly than time spent doing something, and that uncertain waits feel longer than waits whose length is known. "An empty wait is a long wait," says Dr Priya Raman, who has studied waiting in hospitals. In one of her studies, a clinic installed a screen showing each patient's estimated waiting time. Complaints fell by about a third, even though the actual waits did not change.

D. People also care deeply about fairness. Few things cause more irritation in a queue than someone pushing in, or the sense that a neighbouring line is moving faster. For this reason, many banks and airports now use a single line that feeds several counters, rather than a separate line for each. Professor Tomas Lindgren tested the two arrangements in a supermarket. "Customers told us the single line looked longer and slower," he says, "but when we asked which they preferred, most chose it anyway, because nobody could get ahead by picking the right line."

E. Technology now offers ways of avoiding physical queues altogether. Theme parks, restaurants and government offices increasingly use virtual queues, in which people register on an app and receive a message when it is their turn. These systems free people to do something else while they wait, but Dr Nkechi Adeyemi warns that they have drawbacks. "People without a smartphone, or who are not confident using one, can find themselves shut out," she says. She is also concerned by the growth of paid fast-track options, which she believes create a two-tier system in which those who can afford it never have to wait at all.

F. It seems to me that the aim of queue management should not be to abolish waiting, which is neither possible nor always desirable, but to make it tolerable and fair. The lessons are simple enough: tell people how long they will wait, give them something to occupy the time, and make sure the rules are the same for everyone. It is the spread of paid queue-jumping that troubles me most. A queue is one of the few places where people from every background are treated alike, and allowing some to buy their way to the front erodes the sense that public spaces belong to us all.`,
  ),
];

const TASK_OWNERS: Option[] = [
  { id: 'A', text: 'A. Ines' },
  { id: 'B', text: 'B. Marcus' },
  { id: 'C', text: 'C. both Ines and Marcus' },
];

const KELP_PARAGRAPHS = letters('A', 'B', 'C', 'D', 'E', 'F');

const QUEUE_HEADINGS: Option[] = [
  { id: 'i', text: 'i. A mathematical tool that began with the telephone' },
  { id: 'ii', text: 'ii. The difference between real and experienced time' },
  { id: 'iii', text: 'iii. Why equal treatment matters in a queue' },
  { id: 'iv', text: 'iv. New ways to wait, and who they leave behind' },
  { id: 'v', text: 'v. A personal view of what queue management is for' },
  { id: 'vi', text: 'vi. The cost of queues to national economies' },
  { id: 'vii', text: 'vii. How queuing habits differ between cultures' },
  { id: 'viii', text: 'viii. Training staff to serve customers more quickly' },
];

const QUEUE_PEOPLE: Option[] = [
  { id: 'A', text: 'A. Dr Priya Raman' },
  { id: 'B', text: 'B. Professor Tomas Lindgren' },
  { id: 'C', text: 'C. Dr Nkechi Adeyemi' },
];

const TASK1 =
  'You should spend about 20 minutes on this task.\n\n{desc}\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.';
const TASK2 =
  'You should spend about 40 minutes on this task.\n\n{topic}\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.';

export const IELTS_B3_QUESTIONS = defineQuestions(d, [
  // ------------------------------- Listening: job enquiry -------------------------------
  ...blanks(
    {
      sectionId: 'listening',
      taskType: 'Form completion',
      audioScript: JOB_CALL,
      skills: ['form completion', 'detail'],
    },
    'Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.\n\nPinecrest Holiday Park — summer staff application',
    [
      [
        'l01',
        'Name: Callum ______',
        ['Brierley'],
        'The caller spells his surname: B-R-I-E-R-L-E-Y.',
        'beginner',
      ],
      [
        'l02',
        'Subject currently studied: ______',
        ['geography'],
        'He started with history but "changed to geography after my first year, so that\'s what I\'m studying now".',
        'intermediate',
      ],
      [
        'l03',
        'Available from: ______ June',
        ['24', '24th', 'twenty-fourth', 'twenty fourth'],
        'Exams end on the twentieth and the graduation is on the twenty-third, "so I could start on the twenty-fourth".',
        'intermediate',
      ],
      [
        'l04',
        'Job applied for: ______',
        ['reception'],
        'He would like to be an activity leader but lacks the qualification: "So I\'d like to apply for reception."',
        'intermediate',
      ],
      [
        'l05',
        'Previous experience: worked in a ______ for two summers',
        ['bakery'],
        '"I\'ve worked in a bakery for the last two summers."',
        'beginner',
      ],
      [
        'l06',
        'Other language spoken fluently: ______',
        ['Portuguese'],
        '"I speak Portuguese fluently." He has forgotten most of his Spanish.',
        'intermediate',
      ],
    ],
  ),
  {
    id: 'ielts-b3-l07',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'numeric',
    audioScript: JOB_CALL,
    prompt:
      'Complete the form. Write ONE WORD AND/OR A NUMBER.\n\nPinecrest Holiday Park — summer staff application\nPay: £ ______ per hour',
    acceptedAnswers: ['11.40'],
    explanation:
      '"The pay for reception staff is eleven pounds forty an hour." Thirty-five is the number of hours per week.',
    difficulty: 'intermediate',
    skills: ['form completion', 'numbers and letters'],
  },
  {
    id: 'ielts-b3-l08',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: JOB_CALL,
    prompt: 'Choose the correct letter.\n\nWhat accommodation does the holiday park offer staff?',
    options: choices(
      'a free place in a shared caravan',
      'a place in a shared caravan for a weekly charge',
      'a tent on the campsite',
      'none; staff must live off site',
    ),
    correctAnswer: 'b',
    explanation:
      'Staff share caravans, but "it isn\'t free… there\'s a small charge of twenty pounds a week". Living off site is optional.',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    id: 'ielts-b3-l09',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: JOB_CALL,
    prompt: "Choose the correct letter.\n\nHow will Callum's interview take place?",
    options: choices('at the holiday park', 'by video call', 'by telephone', 'at a careers fair'),
    correctAnswer: 'b',
    explanation:
      'Interviews are usually held at the park, "but as you live so far away, we\'ll do yours by video call instead".',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    id: 'ielts-b3-l10',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: JOB_CALL,
    prompt: 'Choose the correct letter.\n\nWhat does Callum need to show during the interview?',
    options: choices('his passport', 'his references', 'a first-aid certificate', 'a photograph'),
    correctAnswer: 'a',
    explanation:
      '"You\'ll need to show us your passport during the interview." References are emailed beforehand, and no first-aid certificate is needed.',
    difficulty: 'beginner',
    skills: ['detail'],
  },

  // ------------------------------- Listening: tutorial -------------------------------
  {
    id: 'ielts-b3-l11',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: BEES_TUTORIAL,
    prompt:
      'Choose the correct letter.\n\nWhy did the students choose urban beekeeping as their topic?',
    options: choices(
      "Marcus's uncle keeps bees.",
      "It was on the tutor's list of topics.",
      'Hives had recently been placed on a university building.',
      'They had watched a documentary about bees.',
    ),
    correctAnswer: 'c',
    explanation:
      'Marcus\'s uncle keeps bees, "but that\'s not really why. The university put three hives on the library roof last term."',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    id: 'ielts-b3-l12',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: BEES_TUTORIAL,
    prompt: 'Choose the correct letter.\n\nWhat did the beekeeper tell the students?',
    options: choices(
      'City hives often produce more honey than country hives.',
      'City bees suffer from more diseases than country bees.',
      'Office buildings are unsuitable places for hives.',
      'Honey from the city tastes different from country honey.',
    ),
    correctAnswer: 'a',
    explanation:
      '"His city hives usually produce more honey than hives in the countryside." He said diseases are the same in both.',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    id: 'ielts-b3-l13',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: BEES_TUTORIAL,
    prompt: 'Choose the correct letter.\n\nWhat surprised Ines in her reading?',
    options: choices(
      'Honeybees prefer farmland to gardens.',
      'Too many hives in one area can harm wild bees.',
      'Wild bees produce more honey than honeybees.',
      'Hives on roofs are rarely successful.',
    ),
    correctAnswer: 'b',
    explanation:
      'She assumed more hives were always good, "but… when there are too many honeybee hives in one area, they compete with wild bees for flowers, and the wild bees lose out".',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    id: 'ielts-b3-l14',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: BEES_TUTORIAL,
    prompt: 'Choose the correct letter.\n\nWhat does the tutor advise the students to do?',
    options: choices(
      'use fewer slides',
      'include a short video',
      'concentrate on one city',
      'compare more cities',
    ),
    correctAnswer: 'c',
    explanation:
      '"Rather than cutting slides or adding a video, I\'d concentrate on a single city and look at it in depth."',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    id: 'ielts-b3-l15',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: BEES_TUTORIAL,
    prompt: 'Choose the correct letter.\n\nWhat will the students do about their survey?',
    options: choices(
      'stop using it',
      'shorten it and send it out again',
      'send it to beekeepers instead of students',
      'give people more time to answer it',
    ),
    correctAnswer: 'b',
    explanation:
      '"I wouldn\'t give up on it, but cut it down to five or six questions and send it out again."',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  ...rows(
    {
      sectionId: 'listening',
      taskType: 'Matching',
      audioScript: BEES_TUTORIAL,
      options: TASK_OWNERS,
      skills: ['matching features'],
    },
    'Who will do each task for the presentation? Choose the correct letter, A, B or C. You may use any letter more than once.',
    [
      [
        'l16',
        'make the slides',
        'B',
        'Ines asks Marcus to make the slides, and he agrees: "Sure, I\'ll do the slides."',
        'beginner',
      ],
      [
        'l17',
        'write the handout',
        'A',
        'Marcus asks Ines to write the handout: "Fine, the handout\'s mine."',
        'beginner',
      ],
      [
        'l18',
        'contact the beekeeper about photographs',
        'A',
        'Ines: "I\'ll get in touch with Joe to ask if we can use his photos."',
        'intermediate',
      ],
      [
        'l19',
        'check the references',
        'C',
        'Ines: "Let\'s both go through them." Marcus agrees.',
        'intermediate',
      ],
      [
        'l20',
        'time the rehearsal',
        'B',
        'Marcus: "I\'ll time us when we rehearse."',
        'intermediate',
      ],
    ],
  ),

  // ------------------------------- Reading: kelp -------------------------------
  ...rows(
    {
      sectionId: 'reading',
      taskType: 'True/False/Not Given',
      passageId: P_KELP,
      questionType: 'true-false',
      options: TFNG,
      skills: ['true false not given'],
    },
    'Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.',
    [
      [
        'r01',
        'Kelp absorb nutrients from the rock through their roots.',
        'false',
        'Paragraph A: kelp "have no roots", and the holdfast "does not absorb nutrients".',
        'beginner',
      ],
      [
        'r02',
        "Kelp forests grow along most of the world's coastlines.",
        'false',
        'Paragraph A: they are found along "roughly a quarter of the world\'s coastlines".',
        'intermediate',
      ],
      [
        'r03',
        'The hunting of sea otters led to an increase in the number of sea urchins.',
        'true',
        'Paragraph B: "When otters were hunted for their fur… urchin populations multiplied."',
        'intermediate',
      ],
      [
        'r04',
        'The loss of kelp on the Merrow coast followed a period of unusually warm water.',
        'true',
        'Paragraph C: over ninety per cent of the forest disappeared "in the decade following a severe heatwave".',
        'intermediate',
      ],
      [
        'r05',
        "Dr Brennan's urchin-removal project was funded by the government.",
        'not-given',
        'Paragraph D describes the project and its results but says nothing about how it was funded.',
        'advanced',
      ],
    ],
  ),
  ...rows(
    {
      sectionId: 'reading',
      taskType: 'Matching information',
      passageId: P_KELP,
      options: KELP_PARAGRAPHS,
      skills: ['matching information', 'scanning'],
    },
    'The passage has six paragraphs, A–F. Which paragraph contains the following information? You may use any letter more than once.',
    [
      [
        'r06',
        'a restoration method that does not require divers',
        'D',
        'Paragraph D: "Diving is slow and expensive", so with green gravel, stones "are then simply scattered over the seabed from a boat".',
        'intermediate',
      ],
      [
        'r07',
        'examples of everyday products that contain substances from kelp',
        'E',
        'Paragraph E: alginates "are used to thicken products such as ice cream and toothpaste".',
        'beginner',
      ],
      [
        'r08',
        'the speed at which kelp can grow',
        'A',
        'Paragraph A: "some species can grow by as much as half a metre in a single day".',
        'intermediate',
      ],
      [
        'r09',
        'a warning that restoration alone will not be enough',
        'F',
        'Paragraph F, Dr Brennan: restoration "will not succeed in the long run unless we tackle the warming of the oceans themselves".',
        'intermediate',
      ],
    ],
  ),
  ...blanks(
    {
      sectionId: 'reading',
      taskType: 'Sentence completion',
      passageId: P_KELP,
      skills: ['sentence completion'],
    },
    'Complete the sentence. Choose NO MORE THAN TWO WORDS from the passage.',
    [
      [
        'r10',
        'Each kelp is attached to the rock by a structure called a ______.',
        ['holdfast'],
        'Paragraph A: "each one grips the rock with a tangle of tough, finger-like growths called a holdfast".',
        'beginner',
      ],
      [
        'r11',
        'Seabeds from which urchins have removed all the kelp are known as ______.',
        ['urchin barrens'],
        'Paragraph B: "leaving bare, rocky seabeds known as urchin barrens".',
        'intermediate',
      ],
      [
        'r12',
        'Scattering stones seeded with young kelp is a technique called ______.',
        ['green gravel'],
        'Paragraph D: "researchers have also developed a technique known as green gravel".',
        'intermediate',
      ],
    ],
  ),
  {
    id: 'ielts-b3-r13',
    sectionId: 'reading',
    taskType: 'Multiple choice',
    passageId: P_KELP,
    questionType: 'single-choice',
    prompt:
      'Choose the correct letter.\n\nAccording to paragraph C, the kelp on the Merrow coast was lost because of',
    options: choices(
      'pollution from nearby farms.',
      'the effects of warm water together with more urchins.',
      'the return of sea otters.',
      'excessive harvesting of kelp.',
    ),
    correctAnswer: 'b',
    explanation:
      'Paragraph C: "The warm water weakened the kelp, and a sudden increase in urchin numbers finished the job."',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    id: 'ielts-b3-r14',
    sectionId: 'reading',
    taskType: 'Multiple choice',
    passageId: P_KELP,
    questionType: 'single-choice',
    prompt: 'Choose the correct letter.\n\nWhat does paragraph E say about kelp and carbon?',
    options: choices(
      'Kelp farming has been proven to reduce carbon dioxide levels.',
      'Most of the carbon absorbed by kelp is stored in the deep ocean.',
      'It is uncertain how long the carbon absorbed by kelp stays out of the atmosphere.',
      'Kelp absorb carbon only when they are farmed.',
    ),
    correctAnswer: 'c',
    explanation:
      'Paragraph E: "it is not yet clear how much of this carbon stays out of the atmosphere for long"; only "a portion" sinks to the deep ocean.',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    id: 'ielts-b3-r15',
    sectionId: 'reading',
    taskType: 'Multiple choice',
    passageId: P_KELP,
    questionType: 'single-choice',
    prompt:
      "Choose the correct letter.\n\nWhat is Dr Brennan's view of breeding kelp that tolerates warmer water?",
    options: choices(
      'It is a waste of scientific resources.',
      'It is useful but cannot solve the problem on its own.',
      'It will allow the original forests to return in full.',
      'It is more effective than removing urchins.',
    ),
    correctAnswer: 'b',
    explanation:
      'Paragraph F: she "welcomes such efforts but is cautious"; restoration "can buy us time" but will not succeed unless ocean warming is tackled.',
    difficulty: 'intermediate',
    skills: ['speaker attitude'],
  },

  // ------------------------------- Reading: queues -------------------------------
  ...rows(
    {
      sectionId: 'reading',
      taskType: 'Matching headings',
      passageId: P_QUEUES,
      options: QUEUE_HEADINGS,
      skills: ['matching headings', 'main idea'],
    },
    'The passage has six paragraphs, A–F. Choose the correct heading for paragraphs B–F from the list. There are more headings than paragraphs, and each heading can be used only once.',
    [
      [
        'r16',
        'Paragraph B',
        'i',
        'Paragraph B: "The mathematical study of queues began… with the telephone", leading to queuing theory.',
        'intermediate',
      ],
      [
        'r17',
        'Paragraph C',
        'ii',
        'Paragraph C: "the time we spend waiting is not the same as the time we feel".',
        'intermediate',
      ],
      [
        'r18',
        'Paragraph D',
        'iii',
        'Paragraph D: "People also care deeply about fairness", which is why single lines are used.',
        'intermediate',
      ],
      [
        'r19',
        'Paragraph E',
        'iv',
        'Paragraph E describes virtual queues and warns that people without smartphones "can find themselves shut out".',
        'intermediate',
      ],
      [
        'r20',
        'Paragraph F',
        'v',
        'Paragraph F gives the writer\'s own opinion ("It seems to me…") on what the aim of queue management should be.',
        'intermediate',
      ],
    ],
  ),
  ...rows(
    {
      sectionId: 'reading',
      taskType: 'Matching features',
      passageId: P_QUEUES,
      options: QUEUE_PEOPLE,
      skills: ['matching features'],
    },
    'Match each statement with the correct person, A, B or C. You may use any letter more than once.',
    [
      [
        'r21',
        'Telling people how long they will wait can reduce dissatisfaction.',
        'A',
        'Paragraph C: in Dr Raman\'s study, a screen showing estimated waiting times cut complaints "by about a third".',
        'intermediate',
      ],
      [
        'r22',
        'Some people may be excluded by queuing systems that use apps.',
        'C',
        'Paragraph E, Dr Adeyemi: "People without a smartphone… can find themselves shut out."',
        'beginner',
      ],
      [
        'r23',
        'People may prefer an arrangement even though it appears slower.',
        'B',
        'Paragraph D, Professor Lindgren: customers said the single line looked slower, "but… most chose it anyway".',
        'intermediate',
      ],
      [
        'r24',
        'A wait with nothing to do feels long.',
        'A',
        'Paragraph C, Dr Raman: "An empty wait is a long wait." The same finding is also credited to psychologists in general, but Dr Raman is the only listed person who expresses it.',
        'intermediate',
      ],
    ],
  ),
  ...blanks(
    {
      sectionId: 'reading',
      taskType: 'Summary completion',
      passageId: P_QUEUES,
      skills: ['summary completion'],
    },
    'Complete the summary. Choose ONE WORD ONLY from the passage for each answer.',
    [
      [
        'r25',
        'Queuing theory was first developed to calculate how many lines a telephone ______ needed.',
        ['exchange'],
        'Paragraph B: engineers "needed to know how many lines an exchange required".',
        'intermediate',
      ],
      [
        'r26',
        'The theory shows that when a system is close to full ______, a small rise in demand can make waits much longer.',
        ['capacity'],
        'Paragraph B: "When a system is running close to full capacity, even a small increase in demand can make waits dramatically longer."',
        'intermediate',
      ],
      [
        'r27',
        'Psychologists have found that ______ waits feel longer than waits whose length is known.',
        ['uncertain'],
        'Paragraph C: "uncertain waits feel longer than waits whose length is known".',
        'intermediate',
      ],
    ],
  ),
  ...rows(
    {
      sectionId: 'reading',
      taskType: 'Yes/No/Not Given',
      passageId: P_QUEUES,
      questionType: 'true-false',
      options: YNNG,
      skills: ['yes no not given', "writer's views"],
    },
    "Do the following statements agree with the views of the writer? Choose YES if the statement agrees with the writer's views, NO if it contradicts them, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
    [
      [
        'r28',
        'The main goal of queue management should be to remove waiting altogether.',
        'no',
        'Paragraph F: the aim "should not be to abolish waiting, which is neither possible nor always desirable".',
        'intermediate',
      ],
      [
        'r29',
        'Allowing people to pay to skip queues weakens the idea that public spaces are shared.',
        'yes',
        'Paragraph F: letting some "buy their way to the front erodes the sense that public spaces belong to us all".',
        'intermediate',
      ],
      [
        'r30',
        'Virtual queues are more popular with customers than physical queues.',
        'not-given',
        'Paragraph E says virtual queues free people to do other things and describes drawbacks, but the writer never compares their popularity with physical queues.',
        'advanced',
      ],
    ],
  ),

  // ------------------------------- Writing Task 1 -------------------------------
  {
    id: 'ielts-b3-w1',
    sectionId: 'writing',
    taskType: 'Task 1',
    questionType: 'writing',
    passage:
      'Main method of travel to work in the city of Carrow, 2004, 2014 and 2024 (% of workers; fictional data)\n\nMethod     | 2004 | 2014 | 2024\nCar        |  58  |  49  |  37\nBus        |  18  |  20  |  17\nBicycle    |   6  |  11  |  19\nWalking    |  12  |  11  |  13\nTrain      |   6  |   9  |  14',
    prompt: TASK1.replace(
      '{desc}',
      'The table shows the main methods that workers in one city used to travel to work in 2004, 2014 and 2024.',
    ),
    rubric: RUBRICS.ieltsTask1,
    minWords: 150,
    suggestedSeconds: 1200,
    difficulty: 'intermediate',
    skills: ['data description'],
  },
  {
    id: 'ielts-b3-w2',
    sectionId: 'writing',
    taskType: 'Task 1',
    questionType: 'writing',
    passage:
      'The coastal village of Porthwen in 1995 and 2025 (text version of two maps; fictional)\n\n1995\n• A harbour on the east side, with a fishing quay and a fish market beside it.\n• One narrow road running west from the harbour to the main road, with about twenty houses along it.\n• Farmland covering the north of the village; a small primary school south of the road.\n• A sandy beach south of the harbour, with sand dunes behind it.\n\n2025\n• The fish market has become a seafood restaurant, and the fishing quay is now a marina for leisure boats.\n• The road has been widened, and a car park has been built on part of the farmland north of the road.\n• The rest of the farmland has been replaced by a housing estate of around sixty homes.\n• A block of holiday apartments stands where the sand dunes were; the beach remains.\n• The primary school has been extended, and a cycle path now runs south along the coast.',
    prompt: TASK1.replace('{desc}', 'The maps show the village of Porthwen in 1995 and in 2025.'),
    rubric: RUBRICS.ieltsTask1,
    minWords: 150,
    suggestedSeconds: 1200,
    difficulty: 'intermediate',
    skills: ['map description'],
  },
  {
    id: 'ielts-b3-w3',
    sectionId: 'writing',
    taskType: 'Task 1',
    questionType: 'writing',
    passage:
      "How a reusable coffee cup scheme works (text version of a diagram; fictional)\n\n1. A customer pays a £1 deposit and receives a drink in a reusable cup at a participating café.\n2. After use, the customer returns the cup to any participating café or to a return bin at a station or office.\n3. The £1 deposit is refunded, either in cash or through the scheme's app.\n4. Returned cups are collected by electric bicycle and taken to a central washing facility.\n5. Cups are inspected. Damaged cups (about 2%) are removed and ground into pellets, which are used to make new cups.\n6. The remaining cups are washed at high temperature, dried and stacked.\n7. Clean cups are delivered back to cafés, and the cycle begins again. Each cup can be used around 200 times.",
    prompt: TASK1.replace(
      '{desc}',
      'The diagram shows how a scheme for reusable coffee cups operates in one city.',
    ),
    rubric: RUBRICS.ieltsTask1,
    minWords: 150,
    suggestedSeconds: 1200,
    difficulty: 'intermediate',
    skills: ['process description'],
  },

  // ------------------------------- Writing Task 2 -------------------------------
  {
    id: 'ielts-b3-w4',
    sectionId: 'writing',
    taskType: 'Task 2',
    questionType: 'writing',
    prompt: TASK2.replace(
      '{topic}',
      'Many people now read reviews written by other customers online before they buy a product or choose a service.\n\nDo the advantages of this development outweigh the disadvantages?',
    ),
    rubric: RUBRICS.ieltsTask2,
    minWords: 250,
    suggestedSeconds: 2400,
    difficulty: 'advanced',
    skills: ['argument'],
  },
  {
    id: 'ielts-b3-w5',
    sectionId: 'writing',
    taskType: 'Task 2',
    questionType: 'writing',
    prompt: TASK2.replace(
      '{topic}',
      'Some people believe that older employees should retire earlier in order to create more jobs for young people. Others argue that experienced workers should be encouraged to stay in employment for longer.\n\nDiscuss both these views and give your own opinion.',
    ),
    rubric: RUBRICS.ieltsTask2,
    minWords: 250,
    suggestedSeconds: 2400,
    difficulty: 'advanced',
    skills: ['argument', 'discussion'],
  },
  {
    id: 'ielts-b3-w6',
    sectionId: 'writing',
    taskType: 'Task 2',
    questionType: 'writing',
    prompt: TASK2.replace(
      '{topic}',
      'In many countries, children spend much less time playing outdoors than previous generations did.\n\nWhat are the causes of this? What can be done to encourage children to spend more time outside?',
    ),
    rubric: RUBRICS.ieltsTask2,
    minWords: 250,
    suggestedSeconds: 2400,
    difficulty: 'intermediate',
    skills: ['argument', 'problem and solution'],
  },

  // ------------------------------- Speaking -------------------------------
  {
    id: 'ielts-b3-s1',
    sectionId: 'speaking',
    taskType: 'Part 2',
    questionType: 'speaking',
    prompt:
      'Part 2. Describe a piece of advice someone gave you that turned out to be useful.\n\nYou should say:\n• who gave you the advice\n• what the advice was\n• what you did after receiving it\nand explain why it turned out to be useful.\n\nYou have one minute to prepare, then speak for one to two minutes.',
    rubric: RUBRICS.speaking,
    prepSeconds: 60,
    responseSeconds: 120,
    suggestedSeconds: 240,
    difficulty: 'intermediate',
    skills: ['long turn'],
  },
  {
    id: 'ielts-b3-s2',
    sectionId: 'speaking',
    taskType: 'Part 3',
    questionType: 'speaking',
    audioScript:
      "Examiner: We've been talking about a piece of useful advice you received. Now I'd like to discuss some more general questions about advice. Who do young people in your country usually go to for advice? Is advice from friends more useful than advice from experts? Why? Some people now look for advice mainly on the internet. What are the risks of this?",
    prompt:
      "Part 3. Discuss each of the examiner's questions aloud. Give extended answers with reasons, examples and, where possible, more than one point of view. Note your key points below.",
    rubric: RUBRICS.speaking,
    responseSeconds: 240,
    suggestedSeconds: 300,
    difficulty: 'advanced',
    skills: ['discussion'],
  },
  {
    id: 'ielts-b3-s3',
    sectionId: 'speaking',
    taskType: 'Part 2',
    questionType: 'speaking',
    prompt:
      'Part 2. Describe a building in your town or city that you find interesting.\n\nYou should say:\n• where the building is\n• what it looks like\n• what it is used for\nand explain why you find it interesting.\n\nYou have one minute to prepare, then speak for one to two minutes.',
    rubric: RUBRICS.speaking,
    prepSeconds: 60,
    responseSeconds: 120,
    suggestedSeconds: 240,
    difficulty: 'intermediate',
    skills: ['long turn'],
  },
  {
    id: 'ielts-b3-s4',
    sectionId: 'speaking',
    taskType: 'Part 3',
    questionType: 'speaking',
    audioScript:
      "Examiner: We've been talking about an interesting building. I'd like to ask you some more general questions about buildings and cities. Should old buildings always be protected, even when a city needs space for new housing? Why do you think some modern buildings are unpopular with the public? How might the buildings we live and work in change over the next fifty years?",
    prompt:
      "Part 3. Discuss each of the examiner's questions aloud. Give extended answers with reasons, examples and, where possible, more than one point of view. Note your key points below.",
    rubric: RUBRICS.speaking,
    responseSeconds: 240,
    suggestedSeconds: 300,
    difficulty: 'advanced',
    skills: ['discussion'],
  },
]);
