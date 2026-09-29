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

// TOEFL iBT Full-Length Mock Test 2. Entirely original content written for this app.

const FORM_ID = 'toefl-ibt-2026-ft2';
const r = { reservedForForm: FORM_ID };

// ---------------------------------------------------------------------------
// Passages
// ---------------------------------------------------------------------------

const CTW1 = 'toefl-ft2-ctw-hibernation';
const CTW2 = 'toefl-ft2-ctw-money';
const CTW3 = 'toefl-ft2-ctw-tides';
const DAILY1 = 'toefl-ft2-daily-airport';
const DAILY2 = 'toefl-ft2-daily-labsafety';
const DAILY3 = 'toefl-ft2-daily-market';
const DAILY4 = 'toefl-ft2-daily-lostfound';
const ACAD1 = 'toefl-ft2-acad-mangroves';
const ACAD2 = 'toefl-ft2-acad-coffeehouses';

export const TOEFL_FT2_PASSAGES = [
  originalPassage(
    CTW1,
    'Surviving the Winter',
    `When winter arrives, food becomes scarce for many animals. Some species solve this prob(1)___ by hibernating. During hibernation, an animal's body temper(2)___ drops, and its heart beats much more slo(3)___ than usual. Breathing also slows, so the animal uses very little ener(4)___. Before winter begins, hibernating animals eat very lar(5)___ amounts of food and store it as fat. This fat supp(6)___ the fuel they need for several months. Bears are often desc(7)___ as hibernators, but their body temperature falls only slig(8)___, so some scientists prefer to give their winter sleep a different name. Whatever it is called, this strat(9)___ helps animals surv(10)___ until spring returns.`,
  ),
  originalPassage(
    CTW2,
    'From Coins to Paper Money',
    `For most of history, people paid for goods with coins made of valuable met(1)___ such as gold and silver. Coins were heavy, how(2)___, and carrying large numbers of them over long distances was risky. Merchants began to leave their coins with trusted traders and rece(3)___ a written note in return. The note could later be exch(4)___ for the coins it represented. Over time, people realized that the notes themselves could be used to pay for goo(5)___ directly. Eventually, governments took control of prin(6)___ paper money so that its value would be more reli(7)___. Today, most money exists only as numbers stored on bank comp(8)___, and many shoppers rarely use cash at all. Still, the basic idea has not chan(9)___: money works because people trust that others will acc(10)___ it.`,
  ),
  originalPassage(
    CTW3,
    'Why the Sea Rises and Falls',
    `Along most coastlines, the level of the sea rises and falls twice each day. These regular chan(1)___ are called tides, and they are caused mainly by the Moon. The Moon's gravity pulls on the Earth's oceans, crea(2)___ a bulge of water on the side facing it. A second bulge forms on the oppo(3)___ side of the planet. As the Earth rotates, a coast pas(4)___ through both bulges, which expl(5)___ why there are two high tides each day. The Sun also affects tides, but its infl(6)___ is weaker because it is so much farther aw(7)___. When the Sun and Moon line up, their forces comb(8)___ and produce especially high tides. Understanding these patterns is impor(9)___ for sailors, who need enough deep water to ente(10)___ a harbor safely.`,
  ),
  originalPassage(
    DAILY1,
    'Text Messages: Ride to the Airport',
    `Malik (9:02 AM): Are you still okay to drive me to the airport on Friday? My flight leaves at 2:15.

Dana (9:10 AM): Yes! But my car is at the mechanic until Thursday afternoon. If it isn't ready by then, I'll borrow my sister's.

Malik (9:11 AM): Thanks so much. What time should I be ready?

Dana (9:13 AM): Traffic on the Route 9 bridge gets really bad around noon, so let's leave at 11:00. I'll pick you up in front of your building.

Malik (9:14 AM): Perfect. Lunch at the airport is on me.`,
  ),
  originalPassage(
    DAILY2,
    'Email: Required Lab Safety Training',
    `Subject: Required safety training for CHEM 210

Dear students,

Before your first lab session in CHEM 210, you must complete the online safety training module. The module takes about 45 minutes and ends with a short quiz. You need a score of at least 80% to pass, but you may retake the quiz as many times as necessary.

Please finish the training by 5:00 p.m. on Friday, 12 September. Students who have not passed by then will not be admitted to the lab and will need to attend a make-up session.

You will also need safety goggles. The department sells them at the chemistry office for $8, or you may bring your own if they meet the standards listed on the course website.

Best regards,
Dr. Imogen Tarrant`,
  ),
  originalPassage(
    DAILY3,
    'Riverside Campus Farmers’ Market',
    `Every Wednesday, 10:00 a.m. – 2:00 p.m., on the lawn outside Pemberton Library

Local growers sell fresh fruit, vegetables, bread and honey. Most vendors accept cards, but a few accept cash only, so bring some just in case.

New this term: Shoppers who bring their own bags receive a free piece of fruit at the information tent.

In bad weather, the market moves to the Pemberton Library lobby, with fewer vendors.`,
  ),
  originalPassage(
    DAILY4,
    'Aldren University Lost and Found',
    `Items found on campus are brought to the Campus Security Office in Weller Hall, Room 5. To claim an item, visit the office between 8:00 a.m. and 6:00 p.m., Monday through Friday, and describe the item. Wallets, phones and keys also require photo identification.

Items are kept for 30 days. After that, clothing and books are donated to local charities, and electronics are recycled. Found student ID cards are not kept at Weller Hall; they are sent directly to the ID Card Office in the Student Services Building.

To report a lost item, fill out the online form. We will email you if a matching item is turned in.`,
  ),
  originalPassage(
    ACAD1,
    'Mangrove Forests',
    `Mangroves are trees and shrubs that grow along tropical and subtropical coastlines, in the zone where land meets the sea. Few plants can tolerate these conditions. Twice a day, the tide covers the mangroves' roots with salt water, and the muddy soil beneath them contains very little oxygen. Yet mangroves have developed a remarkable set of adaptations that allow them to thrive where most trees would die.

Some species filter salt out of seawater at their roots, while others absorb the salt and then release it through special glands in their leaves. To deal with the lack of oxygen, many mangroves send up small, pencil-like roots that stick out of the mud. These structures take in air at low tide, functioning much like the snorkel a swimmer uses to breathe. Other mangroves are supported by arching prop roots that hold the trunk above the water and keep the tree stable in soft mud.

Mangrove forests are also valuable to people. The tangled roots slow the movement of water, which reduces coastal erosion and weakens the waves produced by storms. The calm, sheltered water among the roots serves as a nursery for many young fish, which later move out to the open sea, so the health of local fisheries often depends on nearby mangroves. Despite these benefits, large areas of mangrove forest have been cleared for farming and coastal construction. In recent decades, several countries have begun replanting projects, although young trees survive only if they are planted at the right height relative to the tide.`,
  ),
  originalPassage(
    ACAD2,
    'Early Coffeehouses as Public Spaces',
    `When coffee first became popular in European cities in the seventeenth century, it was served mainly in coffeehouses. These establishments quickly became more than places to buy a drink. For the price of a single cup, a customer could sit for hours, read newspapers provided by the owner and join conversations with strangers. Because coffee, unlike alcohol, kept people alert, coffeehouses gained a reputation as places for serious discussion.

Coffeehouses played an important role in the spread of information. At a time when few people could afford their own newspapers, a coffeehouse might subscribe to several and make them available to all its customers. Merchants gathered in particular coffeehouses to exchange news about ships and prices, and some of these meeting places gradually developed into formal business institutions. Scholars also met in coffeehouses to debate new scientific ideas, and some historians have described them as "universities" open to anyone who could pay for coffee.

Not everyone approved. Some rulers worried that coffeehouses encouraged criticism of the government and attempted to close them. These efforts generally failed, partly because coffeehouses had become so popular and partly because officials themselves relied on them for news. Historians caution, however, against idealizing these spaces. Although coffeehouses were more open than many other social institutions of the time, most excluded women, and the cost of regular visits still limited access for the poorest residents.`,
  ),
];

// ---------------------------------------------------------------------------
// Item factories
// ---------------------------------------------------------------------------

type Item = Parameters<typeof defineQuestions>[1][number];

function ctw(
  passageId: string,
  prefix: string,
  n: number,
  stem: string,
  answers: string[],
  explanation: string,
  difficulty: Difficulty = 'intermediate',
): Item {
  return {
    ...r,
    id: `toefl-ft2-r-${prefix}-${n}`,
    sectionId: 'reading',
    taskType: 'Complete the Words',
    questionType: 'fill-blank',
    passageId,
    prompt: gapPrompt(n, stem),
    acceptedAnswers: answers,
    explanation,
    difficulty,
    skills: ['vocabulary', 'reading in context'],
  };
}

function response(
  n: number,
  audioScript: string,
  options: string[],
  correctAnswer: string,
  explanation: string,
  difficulty: Difficulty = 'beginner',
): Item {
  return {
    ...r,
    id: `toefl-ft2-l-resp-${n}`,
    sectionId: 'listening',
    taskType: 'Listen and Choose a Response',
    questionType: 'single-choice',
    audioScript,
    prompt: RESPONSE_PROMPT,
    options: choices(...options),
    correctAnswer,
    explanation,
    difficulty,
    skills: ['conversational response'],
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
    ...r,
    id: `toefl-ft2-w-build-${n}`,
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
    ...r,
    id: `toefl-ft2-s-repeat-${n}`,
    sectionId: 'speaking',
    taskType: 'Listen and Repeat',
    questionType: 'speaking',
    audioScript: sentence,
    prompt: `You are at a university fitness center. ${REPEAT_PROMPT}`,
    rubric: RUBRICS.repeat,
    responseSeconds: seconds,
    suggestedSeconds: seconds + 15,
    difficulty,
    skills: ['pronunciation'],
  };
}

function interview(n: number, question: string, difficulty: Difficulty): Item {
  return {
    ...r,
    id: `toefl-ft2-s-interview-${n}`,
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

// ---------------------------------------------------------------------------
// Listening scripts (shared by every question about the same audio)
// ---------------------------------------------------------------------------

const CONV1 = `Man: Hi, I rented a locker here at the start of the semester, but my key doesn't open it anymore.
Woman: Let me look it up. What's the locker number?
Man: One forty-six.
Woman: Okay, I see the problem. Your rental was only for eight weeks, and it ended on Sunday. When a rental ends, we change the lock and move the contents to the office.
Man: Oh, I thought it was for the whole semester. So are my things here?
Woman: Yes, they're in a bag behind the desk. If you'd like to keep the locker, you can renew it for the rest of the semester for twelve dollars.
Man: I'll do that. Can I pay by card?
Woman: Sure.`;

const CONV2 = `Woman: Professor Lindqvist, could I ask you about my lab report grade?
Man: Of course, Sadie. What's your question?
Woman: I lost points in the results section, but I was sure my data was correct.
Man: Your data was fine. The problem was that you described the results only in words, without any graphs or tables. In this course, results always need to be shown visually as well as in writing.
Woman: Oh, I didn't realize that. Is there any way I can fix it?
Man: I don't accept revisions, but you'll write another report in two weeks. If you'd like, bring me a draft of your graphs a few days before it's due, and I'll give you some feedback.
Woman: That would be really helpful. Thank you.`;

const CONV3 = `Man: So, for the hiking club fundraiser, I was thinking we could sell baked goods outside the student union.
Woman: We did that last year, and we barely made any money. So many groups hold bake sales that there's too much competition.
Man: Good point. What else could we do?
Woman: What about renting out our camping gear? We have tents and sleeping bags that sit in storage most of the year. Students could rent them for weekend trips.
Man: I like that. We'd need to check whether the university allows it, though.
Woman: I'll ask at the student activities office tomorrow.`;

const CONV4 = `Woman: Hi, I'd like to get a flu shot. Do I need an appointment?
Man: On weekdays, we take walk-ins between one and four. It's eleven now, so you could come back this afternoon or book a time online.
Woman: I have classes all afternoon. Is there anything available this morning?
Man: Let me check. We've just had a cancellation at eleven-thirty. Would that work?
Woman: Yes, great. Is there a charge?
Man: It's free for students who have health insurance through the university. Otherwise, it's fifteen dollars.
Woman: I'm on the university plan, so that's fine.`;

const CONV5 = `Man: Hi, Ms. Abernathy. I was wondering if I could change my shift next Thursday.
Woman: What's going on, Tobias?
Man: My geology class is taking a field trip that day, and we won't be back until six. My shift starts at four.
Woman: I see. Normally I'd ask you to trade shifts with another assistant. Have you asked anyone?
Man: I asked Wren, but she's busy that evening.
Woman: Then how about this: you could work Saturday morning instead. We're always short of people on Saturdays.
Man: Saturday morning works. Thanks for being flexible.
Woman: Just write the change in the schedule book at the front desk so I don't forget.`;

const ANN1 = `Attention, residents of Calloway Hall. A fire drill will take place tomorrow, Wednesday, at some point between ten a.m. and noon. When the alarm sounds, leave the building immediately by the nearest stairway. Do not use the elevators. Once you are outside, gather on the tennis courts across the street so that your floor leader can check that everyone is out. The drill should take about fifteen minutes. Residents who have a disability and may need help leaving the building should contact the front desk today.`;

const ANN2 = `Good afternoon. The Ashby Gallery, on the ground floor of the Fine Arts Building, opens a new exhibition this Friday. It features photographs by students from last summer's documentary photography course, who spent six weeks recording daily life in small fishing villages. The opening reception begins at five, and several of the photographers will be there to talk about their work. The exhibition runs through the end of the month, and admission is free. Visitors who want to vote for their favorite photograph can use the ballot box near the entrance. The winning photograph will appear on the poster for next year's course.`;

const ANN3 = `Hi, everyone. Registration for spring intramural sports opens this Monday and closes on the twentieth. This term we're offering soccer and basketball as usual, and, for the first time, ultimate frisbee. Teams need at least eight players, but if you don't have a team, you can still sign up as an individual, and we'll place you on one. All players must attend one of the sportsmanship meetings held during the first week of the season. Games are played on weeknights at Delgado Fields.`;

const ANN4 = `Professor: Okay, before you go. I've had a lot of questions about the midterm, so I've decided to hold an optional review session this Thursday evening at seven in room three-ten. I won't be introducing any new material. Instead, I'll go over the practice problems I posted last week, so please try them before you come. And a reminder: you may bring one page of handwritten notes to the exam. Typed notes are not allowed.`;

const TALK1 = `Professor: Octopuses are famous for their camouflage. An octopus resting on a rock can change the color and pattern of its skin in less than a second and practically disappear. How does it do this?

The key structures are called chromatophores. These are tiny, elastic sacs of pigment, and an octopus has thousands of them in its skin. Each sac is surrounded by small muscles connected to nerves. When the muscles contract, they pull the sac open and stretch it wide, so the pigment spreads out and becomes visible. When the muscles relax, the sac shrinks back to a tiny dot that's hard to see. Because the system is controlled directly by nerves, the change is extremely fast.

Color isn't the whole story, though. Octopuses can also raise small bumps on their skin to match the texture of rocks or seaweed.

Now here's the puzzle. Most octopuses appear to be colorblind. Their eyes seem to have only one type of light receptor. So how do they match the colors around them? Some studies have found light-sensitive proteins in octopus skin itself, which suggests the skin might detect light directly. But whether this actually helps them match colors is still an open question.`;

const TALK2 = `Professor: Suppose you walk into a store and see a jacket with a tag that says, "Was three hundred dollars, now one hundred fifty." Suddenly a hundred and fifty dollars seems like a bargain, even if you've never paid that much for a jacket before. What's happening here is called anchoring. When people make a judgment involving a number, they're strongly influenced by the first number they encounter, even when that number is irrelevant.

In one well-known type of experiment, participants see a random number, say, from spinning a wheel, and are then asked to estimate something unrelated, like the population of a city. People who saw a high random number give higher estimates than people who saw a low one. They know the number is random, and they still can't ignore it.

Anchoring isn't only something stores use on customers. It shows up in salary negotiations, too. Whoever mentions a figure first often shapes the entire discussion. So the practical lesson is this: before you hear anyone else's number, decide on your own estimate, based on real information.`;

const TALK3 = `Professor: Many Roman structures, like harbor walls and domed buildings, are still standing nearly two thousand years after they were built. Modern concrete, by comparison, often begins to crack within a few decades. So what made Roman concrete so durable?

Part of the answer is an ingredient: volcanic ash. The Romans mixed lime with ash from volcanic deposits, and the combination produced a material that kept getting stronger over time. In harbor structures, something even more surprising happened. When seawater seeped into the concrete, it reacted with the ash and formed new minerals that filled small cracks and gaps. So salt water, which damages most modern concrete, actually helped Roman concrete.

Researchers have also found small white lumps of lime scattered through Roman concrete. For a long time, these lumps were assumed to be a sign of careless mixing. Now some scientists think they were useful. When a crack forms and water gets in, the lime can dissolve and then harden again, sealing the crack.

Of course, we can't simply copy the Romans. Roman concrete took a long time to reach its full strength, and modern construction schedules can't wait that long. But engineers are studying these ancient recipes for ideas.`;

function listen(
  id: string,
  taskType: string,
  audioScript: string,
  prompt: string,
  options: string[],
  correctAnswer: string,
  explanation: string,
  difficulty: Difficulty,
  skills: string[],
): Item {
  return {
    ...r,
    id: `toefl-ft2-l-${id}`,
    sectionId: 'listening',
    taskType,
    questionType: 'single-choice',
    audioScript,
    prompt,
    options: choices(...options),
    correctAnswer,
    explanation,
    difficulty,
    skills,
  };
}

function read(
  id: string,
  taskType: string,
  passageId: string,
  prompt: string,
  options: string[],
  correctAnswer: string,
  explanation: string,
  difficulty: Difficulty,
  skills: string[],
): Item {
  return {
    ...r,
    id: `toefl-ft2-r-${id}`,
    sectionId: 'reading',
    taskType,
    questionType: 'single-choice',
    passageId,
    prompt,
    options: choices(...options),
    correctAnswer,
    explanation,
    difficulty,
    skills,
  };
}

const DL = 'Read in Daily Life';
const AP = 'Read an Academic Passage';
const CONV = 'Listen to a Conversation';
const ANN = 'Listen to an Announcement';
const TALK = 'Listen to an Academic Talk';

const d = { examId: 'toefl', blueprintId: 'toefl-ibt-2026' };

// ---------------------------------------------------------------------------
// Reading
// ---------------------------------------------------------------------------

const READING = defineQuestions(d, [
  // Complete the Words: Surviving the Winter
  ctw(
    CTW1,
    'ctw1',
    1,
    'prob',
    ['problem'],
    '"Solve this ___" needs a noun; the difficulty just described (scarce food) is a "problem".',
    'beginner',
  ),
  ctw(
    CTW1,
    'ctw1',
    2,
    'temper',
    ['temperature'],
    'An animal\'s body "temperature" is what drops during hibernation; the passage repeats the phrase "body temperature" later.',
    'beginner',
  ),
  ctw(
    CTW1,
    'ctw1',
    3,
    'slo',
    ['slowly'],
    'An adverb is needed to describe how the heart "beats": "much more slowly than usual". "Slower" cannot follow "more".',
  ),
  ctw(
    CTW1,
    'ctw1',
    4,
    'ener',
    ['energy'],
    'Slower breathing means the animal "uses very little energy"; "very little" goes with an uncountable noun.',
    'beginner',
  ),
  ctw(
    CTW1,
    'ctw1',
    5,
    'lar',
    ['large'],
    '"Very ___ amounts" needs a plain adjective (a comparative cannot follow "very"): "very large amounts".',
  ),
  ctw(
    CTW1,
    'ctw1',
    6,
    'supp',
    ['supplies'],
    'The singular subject "This fat" needs a present-tense verb meaning "provides": "supplies the fuel".',
  ),
  ctw(
    CTW1,
    'ctw1',
    7,
    'desc',
    ['described'],
    'The passive "are often ___ as" takes a past participle: bears "are often described as" hibernators.',
  ),
  ctw(
    CTW1,
    'ctw1',
    8,
    'slig',
    ['slightly'],
    'An adverb modifies "falls"; "only slightly" explains why some scientists use a different name.',
  ),
  ctw(
    CTW1,
    'ctw1',
    9,
    'strat',
    ['strategy'],
    '"This ___" refers back to hibernation as a way of coping with winter: a "strategy".',
  ),
  ctw(
    CTW1,
    'ctw1',
    10,
    'surv',
    ['survive'],
    '"Helps animals ___" takes a base verb; hibernation helps animals "survive" until spring.',
    'beginner',
  ),
  // Complete the Words: From Coins to Paper Money
  ctw(
    CTW2,
    'ctw2',
    1,
    'met',
    ['metals', 'metal'],
    'Gold and silver are examples of valuable "metals" ("metal", used as an uncountable noun, is also correct).',
    'beginner',
  ),
  ctw(
    CTW2,
    'ctw2',
    2,
    'how',
    ['however'],
    'A linking adverb set off by commas signals a contrast with the previous sentence (coins were valuable, but heavy and risky to carry): "however".',
  ),
  ctw(
    CTW2,
    'ctw2',
    3,
    'rece',
    ['receive'],
    'Parallel with "leave", a base verb is needed: merchants would leave coins "and receive a written note".',
  ),
  ctw(
    CTW2,
    'ctw2',
    4,
    'exch',
    ['exchanged'],
    'The passive "could later be ___ for the coins" needs a past participle: "exchanged".',
  ),
  ctw(
    CTW2,
    'ctw2',
    5,
    'goo',
    ['goods'],
    'The notes were used to pay for "goods" directly, echoing "paid for goods" in the first sentence.',
    'beginner',
  ),
  ctw(
    CTW2,
    'ctw2',
    6,
    'prin',
    ['printing'],
    '"Took control of ___ paper money" needs a gerund after the preposition "of": "printing".',
  ),
  ctw(
    CTW2,
    'ctw2',
    7,
    'reli',
    ['reliable'],
    '"More ___" after "would be" needs an adjective; government control made money\'s value more "reliable".',
  ),
  ctw(
    CTW2,
    'ctw2',
    8,
    'comp',
    ['computers'],
    'Numbers are "stored on" machines, not organizations, so money that exists only as numbers is kept on bank "computers" ("companies" does not fit "stored on").',
  ),
  ctw(
    CTW2,
    'ctw2',
    9,
    'chan',
    ['changed'],
    '"Has not ___" is the present perfect and needs a past participle: "has not changed".',
    'beginner',
  ),
  ctw(
    CTW2,
    'ctw2',
    10,
    'acc',
    ['accept'],
    'Money works if others will "accept" it as payment; "will" is followed by a base verb.',
  ),
  // Complete the Words: Why the Sea Rises and Falls
  ctw(
    CTW3,
    'ctw3',
    1,
    'chan',
    ['changes'],
    '"These regular ___" refers to the rising and falling of the sea; the plural noun is "changes".',
    'beginner',
  ),
  ctw(
    CTW3,
    'ctw3',
    2,
    'crea',
    ['creating'],
    'A participle phrase after the comma describes the result of the pull: "creating a bulge of water".',
  ),
  ctw(
    CTW3,
    'ctw3',
    3,
    'oppo',
    ['opposite'],
    'A second bulge forms on the side facing away from the Moon: "the opposite side".',
  ),
  ctw(
    CTW3,
    'ctw3',
    4,
    'pas',
    ['passes'],
    'The singular subject "a coast" needs a present verb; with "through", the coast "passes through" both bulges.',
  ),
  ctw(
    CTW3,
    'ctw3',
    5,
    'expl',
    ['explains'],
    '"Which ___ why" needs a singular present verb; the rotation "explains" the two daily tides.',
  ),
  ctw(
    CTW3,
    'ctw3',
    6,
    'infl',
    ['influence'],
    '"Its ___ is weaker" needs a singular noun for the Sun\'s effect on tides: "influence".',
  ),
  ctw(
    CTW3,
    'ctw3',
    7,
    'aw',
    ['away'],
    'The fixed expression "farther away" describes the Sun\'s greater distance.',
    'beginner',
  ),
  ctw(
    CTW3,
    'ctw3',
    8,
    'comb',
    ['combine'],
    'When Sun and Moon line up, their forces "combine" (add together) to make especially high tides.',
  ),
  ctw(
    CTW3,
    'ctw3',
    9,
    'impor',
    ['important'],
    '"Is ___ for sailors" needs an adjective: understanding tides "is important".',
    'beginner',
  ),
  ctw(
    CTW3,
    'ctw3',
    10,
    'ente',
    ['enter'],
    '"To ___ a harbor" needs a base verb; ships need deep water to "enter" a harbor safely.',
    'beginner',
  ),

  // Read in Daily Life
  read(
    'daily1-1',
    DL,
    DAILY1,
    'Why does Dana suggest leaving at 11:00?',
    [
      'Her car will not be ready until then.',
      "Malik's flight leaves at 11:00.",
      'She wants to avoid heavy traffic on the bridge.',
      'She has to pick up her sister first.',
    ],
    'c',
    'Dana writes, "Traffic on the Route 9 bridge gets really bad around noon, so let\'s leave at 11:00." Her car should be ready on Thursday, and the flight is at 2:15.',
    'beginner',
    ['detail'],
  ),
  read(
    'daily1-2',
    DL,
    DAILY1,
    'What does Malik mean when he writes, "Lunch at the airport is on me"?',
    [
      "He will pay for Dana's lunch.",
      'He will eat lunch before they leave.',
      'He wants Dana to bring him lunch.',
      'He will be too busy to eat lunch.',
    ],
    'a',
    'The expression "X is on me" means the speaker will pay. Malik is thanking Dana for the ride by offering to buy lunch.',
    'intermediate',
    ['inference', 'idiom'],
  ),
  read(
    'daily2-1',
    DL,
    DAILY2,
    'What is the main purpose of the email?',
    [
      'To announce that the lab has moved to a new room',
      'To tell students about a requirement to complete before the first lab',
      'To explain how lab reports will be graded',
      'To remind students to buy the course textbook',
    ],
    'b',
    'The email opens, "Before your first lab session in CHEM 210, you must complete the online safety training module," and the rest gives details about it.',
    'beginner',
    ['main idea', 'purpose'],
  ),
  read(
    'daily2-2',
    DL,
    DAILY2,
    'What happens if a student scores 70% on the quiz?',
    [
      'The student must attend a make-up session.',
      'The student will not be admitted to the lab.',
      'The student must buy new safety goggles.',
      'The student can take the quiz again.',
    ],
    'd',
    'A 70% score is below the 80% pass mark, but "you may retake the quiz as many times as necessary." Only students who have not passed by the deadline are kept out of the lab.',
    'intermediate',
    ['detail', 'inference'],
  ),
  read(
    'daily2-3',
    DL,
    DAILY2,
    'What is stated about safety goggles?',
    [
      'Students may use their own goggles if they meet the required standards.',
      'Goggles will be provided free at the first lab session.',
      'Goggles can be bought only through the course website.',
      'Students must buy goggles before taking the quiz.',
    ],
    'a',
    'The department sells goggles for $8, "or you may bring your own if they meet the standards listed on the course website." The website lists standards; it does not sell goggles.',
    'intermediate',
    ['detail'],
  ),
  read(
    'daily3-1',
    DL,
    DAILY3,
    'Where is the market held when the weather is bad?',
    [
      'On the lawn outside Pemberton Library',
      'At the information tent',
      'It is cancelled until the following Wednesday.',
      'In the lobby of Pemberton Library',
    ],
    'd',
    'The notice says, "In bad weather, the market moves to the Pemberton Library lobby, with fewer vendors."',
    'beginner',
    ['detail'],
  ),
  read(
    'daily3-2',
    DL,
    DAILY3,
    'Why does the notice suggest bringing some cash?',
    [
      'Cash payments receive a discount.',
      'Some vendors do not accept cards.',
      'The information tent sells bags for cash.',
      'Card machines do not work in bad weather.',
    ],
    'b',
    '"Most vendors accept cards, but a few accept cash only, so bring some just in case."',
    'beginner',
    ['detail'],
  ),
  read(
    'daily4-1',
    DL,
    DAILY4,
    'What must a person do to claim a lost phone?',
    [
      'Fill out the online form and wait for an email',
      'Visit the ID Card Office in the Student Services Building',
      'Describe the phone and show photo identification',
      'Pay a small fee at the Campus Security Office',
    ],
    'c',
    'To claim an item, visitors "describe the item," and "Wallets, phones and keys also require photo identification." The online form is for reporting a loss.',
    'intermediate',
    ['detail'],
  ),
  read(
    'daily4-2',
    DL,
    DAILY4,
    'What will most likely happen to a jacket that nobody claims within 30 days?',
    [
      'It will be given to a local charity.',
      'It will be recycled.',
      'It will be sent to the Student Services Building.',
      'It will be kept for another 30 days.',
    ],
    'a',
    'A jacket is clothing, and after 30 days "clothing and books are donated to local charities." Recycling applies to electronics.',
    'intermediate',
    ['inference'],
  ),
  read(
    'daily4-3',
    DL,
    DAILY4,
    'A student lost a student ID card on campus. Where should the student go to get it back?',
    [
      'Weller Hall, Room 5',
      'A local charity',
      'The Campus Security Office website',
      'The ID Card Office in the Student Services Building',
    ],
    'd',
    'Found ID cards "are not kept at Weller Hall; they are sent directly to the ID Card Office in the Student Services Building."',
    'intermediate',
    ['detail'],
  ),

  // Read an Academic Passage: Mangrove Forests
  read(
    'acad1-1',
    AP,
    ACAD1,
    'What is the passage mainly about?',
    [
      'Why tropical coastlines are losing their fisheries',
      'How mangroves survive in a difficult environment and why they matter',
      'How ocean tides shape the soil of tropical coasts',
      'Why replanting mangrove forests has failed in most countries',
    ],
    'b',
    'Paragraph 1 describes the harsh conditions, paragraph 2 explains the adaptations that let mangroves survive, and paragraph 3 describes their value to people. The other choices are minor details or not stated.',
    'intermediate',
    ['main idea'],
  ),
  read(
    'acad1-2',
    AP,
    ACAD1,
    'According to paragraph 2, how do some mangroves obtain oxygen?',
    [
      'By releasing salt through glands in their leaves',
      'By growing tall enough to stay above the tide',
      'Through small roots that stick up out of the mud',
      'By absorbing oxygen from seawater at high tide',
    ],
    'c',
    'Paragraph 2: "To deal with the lack of oxygen, many mangroves send up small, pencil-like roots that stick out of the mud. These structures take in air at low tide." The salt glands deal with salt, not oxygen.',
    'intermediate',
    ['detail'],
  ),
  read(
    'acad1-3',
    AP,
    ACAD1,
    'The word "thrive" in paragraph 1 is closest in meaning to',
    ['compete', 'spread slowly', 'reproduce', 'grow well'],
    'd',
    'Mangroves "thrive where most trees would die," so the word means to grow strongly and successfully.',
    'intermediate',
    ['vocabulary'],
  ),
  read(
    'acad1-4',
    AP,
    ACAD1,
    'Why does the author mention "the snorkel a swimmer uses to breathe" in paragraph 2?',
    [
      'To help explain how certain roots take in air',
      'To show that mangroves grow in water where people swim',
      'To suggest that mangrove roots are hollow tubes',
      'To contrast mangrove roots with prop roots',
    ],
    'a',
    'The comparison follows the statement that the roots "take in air at low tide": like a snorkel, they reach above the surface so air can get in.',
    'intermediate',
    ['rhetorical purpose'],
  ),
  read(
    'acad1-5',
    AP,
    ACAD1,
    'What can be inferred from paragraph 3 about areas where mangrove forests are cleared?',
    [
      'Farming there quickly becomes more productive.',
      'Replanting projects are no longer possible.',
      'Local fish catches may decline.',
      'Storm waves become less frequent.',
    ],
    'c',
    'Young fish grow up among mangrove roots, and "the health of local fisheries often depends on nearby mangroves," so losing the forests is likely to reduce fish catches. Storms would become more damaging, not less frequent.',
    'advanced',
    ['inference'],
  ),

  // Read an Academic Passage: Early Coffeehouses
  read(
    'acad2-1',
    AP,
    ACAD2,
    'What is the passage mainly about?',
    [
      'How coffee was first grown and brought to Europe',
      'Why rulers succeeded in controlling early coffeehouses',
      'How newspapers replaced conversation as a source of news',
      'The social role that early coffeehouses played and its limits',
    ],
    'd',
    'The passage describes coffeehouses as places for discussion, news and debate (paragraphs 1–2), then notes opposition and who was excluded (paragraph 3). Rulers\' attempts to close them "generally failed."',
    'intermediate',
    ['main idea'],
  ),
  read(
    'acad2-2',
    AP,
    ACAD2,
    'According to paragraph 2, why did merchants gather in particular coffeehouses?',
    [
      'To buy coffee at lower prices',
      'To share information about ships and prices',
      'To debate new scientific ideas',
      'To avoid government officials',
    ],
    'b',
    'Paragraph 2: "Merchants gathered in particular coffeehouses to exchange news about ships and prices." Scientific debate is attributed to scholars.',
    'intermediate',
    ['detail'],
  ),
  read(
    'acad2-3',
    AP,
    ACAD2,
    'The word "idealizing" in paragraph 3 is closest in meaning to',
    [
      'studying in great detail',
      'criticizing unfairly',
      'describing as better than they really were',
      'forgetting completely',
    ],
    'c',
    'Historians caution against idealizing coffeehouses and then point out their flaws (excluding women and the poor), so the word means presenting something as more perfect than it was.',
    'advanced',
    ['vocabulary'],
  ),
  read(
    'acad2-4',
    AP,
    ACAD2,
    'Why does the author mention that some historians called coffeehouses "universities"?',
    [
      'To emphasize that they were places where many people could learn and debate',
      'To show that many coffeehouses later became real universities',
      'To explain why coffee was expensive in the seventeenth century',
      'To argue that universities of the time were closed to merchants',
    ],
    'a',
    'The comparison follows the point that scholars debated scientific ideas there, and it stresses that such learning was open "to anyone who could pay for coffee."',
    'intermediate',
    ['rhetorical purpose'],
  ),
  read(
    'acad2-5',
    AP,
    ACAD2,
    'According to paragraph 3, one reason attempts to close coffeehouses failed was that',
    [
      'coffeehouse owners agreed to stop selling newspapers',
      'government officials depended on coffeehouses for news',
      'women were not allowed to enter coffeehouses',
      'coffee was cheaper than alcohol',
    ],
    'b',
    'The efforts failed "partly because coffeehouses had become so popular and partly because officials themselves relied on them for news." The exclusion of women is mentioned as a limitation, not a reason.',
    'intermediate',
    ['detail'],
  ),
]);

// ---------------------------------------------------------------------------
// Listening
// ---------------------------------------------------------------------------

const LISTENING = defineQuestions(d, [
  response(
    1,
    'Excuse me, do you know what time the pharmacy closes?',
    [
      "I think it's open until nine.",
      'It sells vitamins and medicine.',
      "Yes, it's close to the bank.",
      'I bought some cough drops there.',
    ],
    'a',
    'The speaker asks for a closing time; "open until nine" gives it. Choice c plays on "close" but answers a different question.',
  ),
  response(
    2,
    "I can't believe I left my umbrella on the bus again.",
    [
      'The bus was right on time.',
      'Yes, it was a blue umbrella.',
      'Here, you can borrow mine until it stops raining.',
      'I usually take the train.',
    ],
    'c',
    'The speaker is frustrated about losing an umbrella; offering to lend one is a helpful reply. The others only repeat "bus" or "umbrella".',
  ),
  response(
    3,
    'Which room is the statistics exam in?',
    [
      'It starts at nine sharp.',
      "It's in Harlan Hall, room 204.",
      'I studied for it all weekend.',
      'About fifty questions.',
    ],
    'b',
    '"Which room" asks for a location; only choice b names one.',
  ),
  response(
    4,
    'Would you like to join our volleyball team this semester?',
    [
      'The team won last season.',
      'We play in the old gym.',
      'This semester ends in May.',
      "I'd love to, but I hurt my ankle last week.",
    ],
    'd',
    'An invitation calls for acceptance or refusal; "I\'d love to, but..." politely declines with a reason.',
  ),
  response(
    5,
    'Why is the cafeteria so empty today?',
    [
      'The soup is very good today.',
      'Most students went home for the long weekend.',
      "It's on the first floor.",
      'I emptied my tray already.',
    ],
    'b',
    'A "why" question needs a reason; students leaving for the weekend explains the empty cafeteria.',
    'intermediate',
  ),
  response(
    6,
    'Did Professor Ncube post the reading list yet?',
    [
      'Yes, it went up on the course page this morning.',
      'I like reading mystery novels.',
      'The post office is closed today.',
      'He teaches three classes.',
    ],
    'a',
    'A yes/no question about the list; choice a answers it and says where it was posted.',
  ),
  response(
    7,
    'How often do you go to the gym?',
    [
      'For about an hour.',
      'The one near my apartment.',
      'Since last summer.',
      'About three times a week.',
    ],
    'd',
    '"How often" asks about frequency; "three times a week" answers it. The others answer "how long", "which" or "since when".',
  ),
  response(
    8,
    'Could you help me carry these chairs to the meeting room?',
    [
      'The meeting starts at two.',
      'These chairs are very comfortable.',
      'Sure. Where would you like them?',
      'I carried my bag all day.',
    ],
    'c',
    'A request for help; agreeing and asking where to put the chairs is the natural reply.',
  ),
  response(
    9,
    "I'm thinking of switching my major to economics.",
    [
      'Really? What made you decide that?',
      'The economy is doing well this year.',
      'I switched off the lights.',
      'My major is due on Friday.',
    ],
    'a',
    'The speaker shares a plan; asking about the reason continues the conversation. The others play on "switching" and "economics".',
    'intermediate',
  ),
  response(
    10,
    "You've already turned in the application, haven't you?",
    [
      'Turn left at the corner.',
      'The application is four pages long.',
      'I applied for the job last year.',
      'Not yet. I still need one more signature.',
    ],
    'd',
    'The tag question expects confirmation; "Not yet" corrects the speaker and explains why.',
    'intermediate',
  ),
  response(
    11,
    'Where did you get that poster printed?',
    [
      'It shows a map of the old city.',
      'Last Friday, I think.',
      'At the copy shop across from the station.',
      "I'll put it on my wall.",
    ],
    'c',
    '"Where" asks for a place; the copy shop answers it. Choice b answers "when".',
  ),
  response(
    12,
    'The concert tickets are sold out, unfortunately.',
    [
      'Oh no. Maybe they will add another show.',
      'I sold my old guitar.',
      'The concert hall is downtown.',
      "Yes, I'm going out tonight.",
    ],
    'a',
    'The speaker shares disappointing news; expressing disappointment and hoping for another show is a fitting response.',
  ),
  response(
    13,
    "Shouldn't we leave now if we want to catch the eight o'clock train?",
    [
      'The train station was renovated.',
      "You're right. Let me grab my coat.",
      'I caught a cold last week.',
      "It's eight kilometers away.",
    ],
    'b',
    'The negative question suggests leaving now; agreeing and getting ready is the appropriate reply.',
    'intermediate',
  ),
  response(
    14,
    'Whose turn is it to clean the kitchen?',
    [
      'The kitchen is next to the living room.',
      'I cleaned my room yesterday.',
      'We need more dish soap.',
      "I think it's Marco's this week.",
    ],
    'd',
    '"Whose turn" asks about a person; naming Marco answers it.',
  ),
  response(
    15,
    'How did you like the documentary last night?',
    [
      'It was a little long, but I learned a lot.',
      'I watched it on my laptop.',
      'It started at eight.',
      'I like documentaries about space.',
    ],
    'a',
    '"How did you like..." asks for an opinion of that particular film; choice a gives one.',
    'intermediate',
  ),
  response(
    16,
    'Do you mind if I record the lecture on my phone?',
    [
      'My phone battery is almost dead.',
      'Go ahead, as long as you do not post it online.',
      'The lecture is about ancient Rome.',
      'I have a record player at home.',
    ],
    'b',
    '"Do you mind if..." asks permission; "Go ahead" gives it, with a condition.',
    'intermediate',
  ),
  response(
    17,
    "I haven't seen Elena in class all week.",
    [
      'The class meets in room 12.',
      'I saw a good film this week.',
      "She's been at home with the flu.",
      'Elena is a nice name.',
    ],
    'c',
    'The speaker notices Elena is absent; explaining why she has been away is the relevant reply.',
    'intermediate',
  ),

  // Conversations
  listen(
    'conv1-1',
    CONV,
    CONV1,
    "Why can't the man open his locker?",
    [
      'He is using the key to a different locker.',
      'His rental period ended and the lock was changed.',
      'The lock was broken by another student.',
      'He forgot to pay for the locker at the start of the semester.',
    ],
    'b',
    'The woman explains, "Your rental was only for eight weeks, and it ended on Sunday. When a rental ends, we change the lock."',
    'beginner',
    ['gist', 'detail'],
  ),
  listen(
    'conv1-2',
    CONV,
    CONV1,
    'What will the man probably do next?',
    [
      'Rent a locker at a different gym',
      'Look for a new key',
      'Take his belongings home',
      'Pay to renew the locker',
    ],
    'd',
    'After hearing he can renew for twelve dollars, the man says, "I\'ll do that. Can I pay by card?"',
    'intermediate',
    ['inference'],
  ),
  listen(
    'conv2-1',
    CONV,
    CONV2,
    'Why did the woman lose points on her lab report?',
    [
      'She did not include graphs or tables for her results.',
      'Her data contained several errors.',
      'She submitted the report after the deadline.',
      'Her results section was too long.',
    ],
    'a',
    'The professor says, "Your data was fine. The problem was that you described the results only in words, without any graphs or tables."',
    'beginner',
    ['detail'],
  ),
  listen(
    'conv2-2',
    CONV,
    CONV2,
    'What does the professor offer to do?',
    [
      'Let her revise and resubmit the report',
      'Give her extra time on the next report',
      'Give feedback on a draft of her graphs',
      'Explain the grading rules to the whole class',
    ],
    'c',
    'The professor does not accept revisions but adds, "bring me a draft of your graphs a few days before it\'s due, and I\'ll give you some feedback."',
    'intermediate',
    ['detail'],
  ),
  listen(
    'conv3-1',
    CONV,
    CONV3,
    'Why does the woman object to holding a bake sale?',
    [
      'The student union does not allow food sales.',
      'Nobody in the club knows how to bake.',
      'It would take too much time to organize.',
      'Too many groups hold them, so little money is made.',
    ],
    'd',
    'She says they "barely made any money" last year because "So many groups hold bake sales that there\'s too much competition."',
    'intermediate',
    ['detail'],
  ),
  listen(
    'conv3-2',
    CONV,
    CONV3,
    'What will the woman do tomorrow?',
    [
      'Take the camping gear out of storage',
      'Find out if the university permits renting out gear',
      'Plan a weekend hiking trip',
      'Put up posters for the fundraiser',
    ],
    'b',
    'The man says they need to check whether the university allows rentals; the woman replies, "I\'ll ask at the student activities office tomorrow."',
    'beginner',
    ['detail'],
  ),
  listen(
    'conv4-1',
    CONV,
    CONV4,
    'Why is the woman unable to come during walk-in hours?',
    [
      'She works at the health center in the afternoon.',
      'She has to book a time online first.',
      'She has classes in the afternoon.',
      'The walk-in hours are only on weekends.',
    ],
    'c',
    'Walk-ins are between one and four, and the woman says, "I have classes all afternoon."',
    'beginner',
    ['detail'],
  ),
  listen(
    'conv4-2',
    CONV,
    CONV4,
    "What can be inferred about the woman's flu shot?",
    [
      'She will not have to pay for it.',
      'She will get it the next afternoon.',
      'It will cost her fifteen dollars.',
      'She will need to bring her insurance card on another day.',
    ],
    'a',
    'The shot "is free for students who have health insurance through the university," and she says, "I\'m on the university plan, so that\'s fine."',
    'intermediate',
    ['inference'],
  ),
  listen(
    'conv5-1',
    CONV,
    CONV5,
    'Why does the man want to change his shift?',
    [
      'He has an exam on Thursday afternoon.',
      'He will be on a class field trip that day.',
      'He wants to work more hours on weekends.',
      'Another assistant asked him to trade shifts.',
    ],
    'b',
    'He explains, "My geology class is taking a field trip that day, and we won\'t be back until six. My shift starts at four."',
    'beginner',
    ['purpose'],
  ),
  listen(
    'conv5-2',
    CONV,
    CONV5,
    'What does the woman ask the man to do?',
    [
      'Ask Wren again to trade shifts',
      'Come in early on Thursday',
      'Email her a copy of his class schedule',
      'Write the change in the schedule book',
    ],
    'd',
    'At the end she says, "Just write the change in the schedule book at the front desk so I don\'t forget."',
    'intermediate',
    ['detail'],
  ),

  // Announcements
  listen(
    'ann1-1',
    ANN,
    ANN1,
    'What is the main purpose of the announcement?',
    [
      'To prepare residents for a fire drill',
      'To report that the elevators are out of service',
      'To announce new tennis courts across the street',
      'To introduce the new floor leaders',
    ],
    'a',
    'The speaker announces "A fire drill will take place tomorrow" and explains what residents should do.',
    'beginner',
    ['main idea', 'purpose'],
  ),
  listen(
    'ann1-2',
    ANN,
    ANN1,
    'What should residents do after leaving the building?',
    [
      'Return to their rooms after fifteen minutes',
      'Report to the front desk',
      'Gather on the tennis courts',
      'Wait near the nearest stairway',
    ],
    'c',
    '"Once you are outside, gather on the tennis courts across the street so that your floor leader can check that everyone is out."',
    'beginner',
    ['detail'],
  ),
  listen(
    'ann2-1',
    ANN,
    ANN2,
    'What does the exhibition show?',
    [
      'Paintings of fishing boats by local artists',
      'Photographs taken by professional news photographers',
      'Posters from past photography courses',
      'Photographs of daily life in fishing villages taken by students',
    ],
    'd',
    'The exhibition "features photographs by students ... who spent six weeks recording daily life in small fishing villages."',
    'beginner',
    ['detail'],
  ),
  listen(
    'ann2-2',
    ANN,
    ANN2,
    'What will happen to the photograph that receives the most votes?',
    [
      'It will be sold at the opening reception.',
      "It will appear on the poster for next year's course.",
      'It will stay in the gallery permanently.',
      'Its photographer will win a free course.',
    ],
    'b',
    '"The winning photograph will appear on the poster for next year\'s course."',
    'intermediate',
    ['detail'],
  ),
  listen(
    'ann3-1',
    ANN,
    ANN3,
    'What is new about intramural sports this term?',
    [
      'Games are played on weeknights.',
      'Teams need fewer players than before.',
      'Ultimate frisbee is being offered.',
      'Registration is now online.',
    ],
    'c',
    'The speaker says the program offers soccer and basketball "as usual, and, for the first time, ultimate frisbee."',
    'beginner',
    ['detail'],
  ),
  listen(
    'ann3-2',
    ANN,
    ANN3,
    'What can students who do not have a team do?',
    [
      'Sign up as individuals and be placed on a team',
      'Watch games until a team needs a substitute',
      'Join a team only after the first week of the season',
      'Form a team with fewer than eight players',
    ],
    'a',
    '"If you don\'t have a team, you can still sign up as an individual, and we\'ll place you on one." Teams need at least eight players.',
    'intermediate',
    ['detail'],
  ),
  listen(
    'ann4-1',
    ANN,
    ANN4,
    'What will the professor do at the review session?',
    [
      'Introduce material that will appear on the exam',
      'Go over the practice problems posted last week',
      'Give students a practice exam',
      'Return graded homework',
    ],
    'b',
    'The professor says, "I won\'t be introducing any new material. Instead, I\'ll go over the practice problems I posted last week."',
    'intermediate',
    ['detail'],
  ),
  listen(
    'ann4-2',
    ANN,
    ANN4,
    'What does the professor say about notes for the exam?',
    [
      'Students may not bring any notes.',
      'Students may bring as many typed pages as they need.',
      'Notes must be handed in before the exam.',
      'Students may bring one page of handwritten notes.',
    ],
    'd',
    '"You may bring one page of handwritten notes to the exam. Typed notes are not allowed."',
    'beginner',
    ['detail'],
  ),

  // Academic talks
  listen(
    'talk1-1',
    TALK,
    TALK1,
    'What is the talk mainly about?',
    [
      'How octopuses change their appearance to blend in',
      'Why octopuses rest on rocks during the day',
      'How octopus eyes differ from human eyes',
      'Why octopuses are difficult to study in the wild',
    ],
    'a',
    'The professor asks how octopuses change color and pattern, explains chromatophores and skin texture, then discusses how they match colors.',
    'intermediate',
    ['main idea'],
  ),
  listen(
    'talk1-2',
    TALK,
    TALK1,
    'According to the professor, what makes a pigment sac become visible?',
    [
      'Light striking the surface of the skin',
      'Chemicals released into the bloodstream',
      'Muscles that pull the sac open and stretch it',
      'Bumps that rise on the skin',
    ],
    'c',
    '"When the muscles contract, they pull the sac open and stretch it wide, so the pigment spreads out and becomes visible."',
    'intermediate',
    ['detail'],
  ),
  listen(
    'talk1-3',
    TALK,
    TALK1,
    'Why does the professor mention that most octopuses appear to be colorblind?',
    [
      'To explain why octopuses hunt mainly at night',
      'To present a puzzle about how they match colors',
      'To show that camouflage is not important to them',
      'To compare octopuses with other sea animals',
    ],
    'b',
    'The professor introduces it with "Now here\'s the puzzle" and asks, "So how do they match the colors around them?"',
    'intermediate',
    ['rhetorical purpose'],
  ),
  listen(
    'talk1-4',
    TALK,
    TALK1,
    'What does the professor imply about the light-sensitive proteins found in octopus skin?',
    [
      'They have been shown to control the chromatophores.',
      'They allow octopuses to see colors with their eyes.',
      'They are found in every species of sea animal.',
      'Their role in camouflage has not been confirmed.',
    ],
    'd',
    'The proteins suggest the skin "might detect light directly," but "whether this actually helps them match colors is still an open question."',
    'advanced',
    ['inference'],
  ),
  listen(
    'talk2-1',
    TALK,
    TALK2,
    'What is the main idea of the talk?',
    [
      'Stores often lie about the original prices of their goods.',
      'Random numbers are useful for making estimates.',
      'A number people see first can strongly affect their later judgments.',
      'Salary negotiations should always begin with a high figure.',
    ],
    'c',
    'The professor defines anchoring: people "are strongly influenced by the first number they encounter, even when that number is irrelevant," and gives examples.',
    'intermediate',
    ['main idea'],
  ),
  listen(
    'talk2-2',
    TALK,
    TALK2,
    'Why does the professor describe a jacket with a sale tag?',
    [
      'To introduce the concept with a familiar example',
      'To criticize stores that raise their prices',
      'To show that shoppers usually pay too much for clothing',
      'To explain how stores choose sale prices',
    ],
    'a',
    'The jacket scene opens the talk, and the professor then says, "What\'s happening here is called anchoring."',
    'intermediate',
    ['rhetorical purpose'],
  ),
  listen(
    'talk2-3',
    TALK,
    TALK2,
    'According to the professor, what is surprising about the experiments with random numbers?',
    [
      'Participants guessed city populations accurately.',
      'Low numbers had more influence than high numbers.',
      'Most participants refused to make an estimate.',
      'Participants were influenced even though they knew the number was random.',
    ],
    'd',
    '"They know the number is random, and they still can\'t ignore it."',
    'intermediate',
    ['detail'],
  ),
  listen(
    'talk2-4',
    TALK,
    TALK2,
    'What does the professor recommend?',
    [
      'Always wait for the other person to name a number first',
      "Decide on your own estimate before hearing anyone else's number",
      'Avoid shopping during sales',
      'Ask for a salary much higher than you expect',
    ],
    'b',
    '"Before you hear anyone else\'s number, decide on your own estimate, based on real information."',
    'intermediate',
    ['detail'],
  ),
  listen(
    'talk3-1',
    TALK,
    TALK3,
    'What is the talk mainly about?',
    [
      'How the Romans built domed buildings',
      'Why modern builders no longer use volcanic ash',
      'How harbors were designed in ancient times',
      'Why Roman concrete has lasted so long',
    ],
    'd',
    'The professor asks, "So what made Roman concrete so durable?" and spends the talk answering that question.',
    'intermediate',
    ['main idea'],
  ),
  listen(
    'talk3-2',
    TALK,
    TALK3,
    'According to the professor, what happened when seawater entered Roman harbor concrete?',
    [
      'It slowly dissolved the lime and weakened the walls.',
      'It reacted with the ash to form minerals that filled cracks.',
      'It washed the volcanic ash out of the concrete.',
      'It caused the concrete to crack within a few decades.',
    ],
    'b',
    '"When seawater seeped into the concrete, it reacted with the ash and formed new minerals that filled small cracks and gaps."',
    'intermediate',
    ['detail'],
  ),
  listen(
    'talk3-3',
    TALK,
    TALK3,
    'How has the view of the white lime lumps changed?',
    [
      'They were once seen as a mistake but may have helped seal cracks.',
      'They were once thought useful but are now considered a weakness.',
      'They were once thought to be ash but are now known to be lime.',
      'They were once ignored but are now used in modern concrete.',
    ],
    'a',
    'The lumps "were assumed to be a sign of careless mixing," but now some scientists think the lime "can dissolve and then harden again, sealing the crack."',
    'advanced',
    ['detail', 'organization'],
  ),
  listen(
    'talk3-4',
    TALK,
    TALK3,
    'Why does the professor say modern builders cannot simply copy Roman concrete?',
    [
      'The volcanic ash the Romans used no longer exists.',
      'Roman concrete is too expensive to produce.',
      'It takes too long to reach its full strength.',
      'It cannot be used near salt water.',
    ],
    'c',
    '"Roman concrete took a long time to reach its full strength, and modern construction schedules can\'t wait that long."',
    'intermediate',
    ['detail'],
  ),
]);

// ---------------------------------------------------------------------------
// Writing
// ---------------------------------------------------------------------------

const WRITING = defineQuestions(d, [
  build(
    1,
    'A friend asks: "What are you doing this weekend?"',
    ['I', 'am going', 'to visit', 'my grandparents,', 'who live', 'by the sea.'],
    [3, 5, 1, 4, 0, 2],
    '"Am going to visit" expresses a plan; the relative clause "who live by the sea" follows the noun it describes, "my grandparents".',
    'beginner',
  ),
  build(
    2,
    'A classmate asks: "Have you finished the reading for today?"',
    ['Not yet.', 'I', 'have', 'only read', 'the first', 'two chapters.'],
    [4, 2, 5, 0, 3, 1],
    '"Not yet." is a complete reply, followed by a present perfect sentence: "I have only read the first two chapters."',
    'beginner',
  ),
  build(
    3,
    'Your professor asks: "Why was your assignment late?"',
    ['My laptop', 'stopped', 'working', 'the night before', 'it was', 'due.'],
    [2, 5, 0, 3, 1, 4],
    '"Stop + -ing" means to cease doing something: "stopped working". The time phrase "the night before it was due" comes at the end; "the night before" is a single chunk, so it cannot be split into "before the night".',
    'beginner',
  ),
  build(
    4,
    'A friend asks: "Do you want to get dinner tonight?"',
    ['I would', 'love to,', 'but', 'I have', 'to work', 'late.'],
    [3, 5, 1, 4, 0, 2],
    'A polite refusal: "I would love to," then "but" introduces the reason, "I have to work late."',
    'beginner',
  ),
  build(
    5,
    'A new student asks: "How do I get a parking permit?"',
    ['You', 'need to', 'fill out', 'a form', 'at the', 'security office.'],
    [2, 4, 0, 5, 3, 1],
    '"Need to" + base verb, then the object "a form", then the place phrase "at the security office".',
  ),
  build(
    6,
    'Your roommate asks: "What did the landlord want?"',
    ['He', 'wanted to know', 'when', 'we', 'would be', 'moving out.'],
    [4, 2, 5, 0, 3, 1],
    'After "wanted to know", the embedded question uses statement order: "when we would be moving out", not "when would we be".',
    'advanced',
  ),
  build(
    7,
    'A coworker asks: "Have you met the new manager yet?"',
    ['Yes,', 'she', 'seems', 'much', 'friendlier than', 'I expected.'],
    [3, 5, 1, 4, 0, 2],
    '"Much" intensifies a comparative: "much friendlier than I expected", after the linking verb "seems".',
  ),
  build(
    8,
    'A classmate asks: "Why weren\'t you at the lecture yesterday?"',
    ['I had', 'an appointment', 'that', 'I', "couldn't", 'reschedule.'],
    [4, 2, 5, 0, 3, 1],
    'The relative clause "that I couldn\'t reschedule" follows and describes "an appointment".',
  ),
  build(
    9,
    'Your advisor asks: "Have you chosen a topic for your thesis?"',
    ['Not', 'completely,', 'but', 'I am', 'leaning toward', 'urban history.'],
    [2, 5, 0, 3, 1, 4],
    '"Not completely" answers the question; "but" introduces the tentative choice with "leaning toward" + noun.',
    'advanced',
  ),
  build(
    10,
    'A friend asks: "Is that new bakery any good?"',
    ['It', 'is', 'the only place', 'in town', 'where you can', 'buy fresh bagels.'],
    [3, 5, 1, 4, 0, 2],
    '"The only place in town" is followed by the relative clause "where you can buy fresh bagels".',
  ),
  {
    ...r,
    id: 'toefl-ft2-w-email',
    sectionId: 'writing',
    taskType: 'Write an Email',
    questionType: 'writing',
    prompt:
      "You borrowed a video camera from your university's media center for a class project. While you were filming, the camera's battery charger stopped working, and you must finish filming by Thursday. Write an email to the media center supervisor, Mr. Brandt. In your email: explain what happened, ask whether you can borrow a replacement charger, and ask whether you will have to pay for the broken one.",
    rubric: RUBRICS.email,
    minWords: 100,
    suggestedSeconds: 420,
    difficulty: 'intermediate',
    skills: ['email writing'],
  },
  {
    ...r,
    id: 'toefl-ft2-w-discussion',
    sectionId: 'writing',
    taskType: 'Write for an Academic Discussion',
    questionType: 'writing',
    passage:
      "Dr. Castellanos: Many universities now record lectures and post them online so that students can watch them later. Some instructors worry that this leads students to skip class and miss the benefits of live discussion. Others believe recordings help students review difficult material and support those who must miss class because of work or illness. Should universities require all lectures to be recorded and posted online? Why or why not?\n\nHana: I think they should. Last semester I had the flu for a week, and without recordings I would have fallen far behind. Recordings are also useful when a professor speaks quickly and you want to hear an explanation again.\n\nDiego: I'm not so sure. In my large psychology class, attendance dropped a lot after the professor started posting videos. When fewer people come, the discussions become less interesting for everyone who does attend.",
    prompt:
      "Your professor is teaching a class on education and technology. Write a post that responds to the professor's question and contributes to the discussion. Express and support your own opinion, and go beyond what the other students have said.",
    rubric: RUBRICS.academicDiscussion,
    minWords: 100,
    suggestedSeconds: 600,
    difficulty: 'advanced',
    skills: ['argument'],
  },
]);

// ---------------------------------------------------------------------------
// Speaking
// ---------------------------------------------------------------------------

const SPEAKING = defineQuestions(d, [
  repeat(1, 'The pool opens at six every morning.', 'beginner', 10),
  repeat(2, 'Please wipe down the machines after you use them.', 'beginner', 10),
  repeat(3, 'Towels are available at the front desk for one dollar.', 'beginner', 12),
  repeat(4, 'Yoga classes are held in the studio on the second floor.', 'intermediate', 12),
  repeat(
    5,
    'If you would like to work with a personal trainer, fill out the form by the entrance.',
    'intermediate',
    12,
  ),
  repeat(
    6,
    'Members must show their student card every time they enter the building.',
    'advanced',
    15,
  ),
  repeat(
    7,
    'Because the gym is busiest in the evening, we recommend coming before noon if you can.',
    'advanced',
    15,
  ),
  interview(
    1,
    'To begin, tell me about a meal you enjoy making or eating. What do you like about it?',
    'beginner',
  ),
  interview(
    2,
    'Do you prefer to plan your weekends in advance, or to decide what to do at the last minute? Why?',
    'intermediate',
  ),
  interview(
    3,
    'Describe a time when you worked with other people to solve a problem. What did you learn from the experience?',
    'intermediate',
  ),
  interview(
    4,
    'Some people think universities should require every student to do volunteer work in the community before graduating. Do you agree or disagree? Explain your view.',
    'advanced',
  ),
]);

export const TOEFL_FT2_QUESTIONS: Question[] = [...READING, ...LISTENING, ...WRITING, ...SPEAKING];

const byTask = (qs: Question[], task: string) => qs.filter((q) => q.taskType === task);

export const TOEFL_FT2_FORM = defineForm({
  id: FORM_ID,
  examId: 'toefl',
  blueprintId: 'toefl-ibt-2026',
  title: 'TOEFL iBT Full-Length Mock Test 2',
  description:
    'A second complete, timed practice test in the updated TOEFL iBT format: Reading (50 items), Listening (47), Writing (12) and Speaking (11). All content is original and written for this app.',
  kind: 'full-length',
  timingNote:
    'Official section times from ETS (Reading ~30, Listening ~29, Writing 23, Speaking 8 minutes). The real test is adaptive; this form is fixed.',
  unverified: ['Split of Read in Daily Life vs Academic Passage items (spec allows 5–15 each)'],
  segments: [
    {
      id: 'ft2-reading',
      title: 'Reading',
      sectionId: 'reading',
      minutes: 30,
      note: 'Complete the Words (30), Read in Daily Life (10), Read an Academic Passage (10).',
      questions: [
        ...byTask(READING, 'Complete the Words'),
        ...byTask(READING, DL),
        ...byTask(READING, AP),
      ],
    },
    {
      id: 'ft2-listening',
      title: 'Listening',
      sectionId: 'listening',
      minutes: 29,
      note: 'Choose a Response (17), Conversations (10), Announcements (8), Academic Talks (12).',
      questions: LISTENING,
    },
    {
      id: 'ft2-writing',
      title: 'Writing',
      sectionId: 'writing',
      minutes: 23,
      note: 'Build a Sentence (10), Write an Email (1), Write for an Academic Discussion (1).',
      questions: WRITING,
    },
    {
      id: 'ft2-speaking',
      title: 'Speaking',
      sectionId: 'speaking',
      minutes: 8,
      note: 'Listen and Repeat (7), Take an Interview (4).',
      questions: SPEAKING,
    },
  ],
});
