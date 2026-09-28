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

// TOEFL iBT Full-Length Mock Test 1. Entirely original content written for this app.

const FORM_ID = 'toefl-ibt-2026-ft1';
const r = { reservedForForm: FORM_ID };

// ---------------------------------------------------------------------------
// Passages
// ---------------------------------------------------------------------------

const CTW1 = 'toefl-ft1-ctw-sleep';
const CTW2 = 'toefl-ft1-ctw-desert';
const CTW3 = 'toefl-ft1-ctw-volcano';
const DAILY1 = 'toefl-ft1-daily-texts';
const DAILY2 = 'toefl-ft1-daily-water';
const DAILY3 = 'toefl-ft1-daily-cafe';
const DAILY4 = 'toefl-ft1-daily-climbing';
const ACAD1 = 'toefl-ft1-acad-ants';
const ACAD2 = 'toefl-ft1-acad-ice';

export const TOEFL_FT1_PASSAGES = [
  originalPassage(
    CTW1,
    'Sleep and Memory',
    `Scientists have long suspected that sleep plays a role in memory. During the day, the brain coll(1)___ large amounts of new information. At night, some of this information is sorted and stor(2)___ for later use. In one experiment, volunteers lea(3)___ a list of words in the evening. Half of the group was allo(4)___ to sleep, while the other half stayed awake. The next morning, the volunteers who had sle(5)___ remembered more words. Researchers now beli(6)___ that the sleeping brain replays recent experiences. This process may stre(7)___ the connections between nerve cells. Even a short nap can impr(8)___ recall. These findings sugg(9)___ that students should not give up sleep in order to stu(10)___ longer.`,
  ),
  originalPassage(
    CTW2,
    'Desert Plants',
    `Plants that grow in deserts must survive with very little wat(1)___. Many of them have thick leaves or ste(2)___ that store moisture. Others have roots that spre(3)___ widely just below the surface, so they can absorb rain quic(4)___ after a storm. Some desert plants open the tiny pores on their lea(5)___ only at night, when the air is cool(6)___ than during the day and less water is lost. Cacti are a famous exam(7)___ of these adaptations. Their sharp spines prot(8)___ them from animals and also provide a little sha(9)___. Together, these features allow desert plants to live in places where most other spec(10)___ would quickly die.`,
  ),
  originalPassage(
    CTW3,
    'Living Near Volcanoes',
    `Although volcanoes can be destr(1)___, they also bring benefits. When volcanic ash settles on the gro(2)___, it slowly breaks down and adds minerals to the soil. Over time, this process creates some of the most fert(3)___ farmland in the world. For this reas(4)___, many farming communities live close to active volcanoes despite the dan(5)___. Modern technology has made this choice safer. Scientists now moni(6)___ volcanoes with sensors that detect small earthquakes and changes in gas lev(7)___. When these signals incr(8)___, officials can warn residents and, if nece(9)___, move them to safety before an erup(10)___ begins.`,
  ),
  originalPassage(
    DAILY1,
    'Text Messages: Study Group',
    `Priya (4:12 PM): Hey, the study group is moving from the library to Carver Hall, room 118. The library is closing early today for carpet cleaning.

Tomas (4:15 PM): Same time, 6:00?

Priya (4:16 PM): Pushed to 6:30 so Lena can make it after her shift. Can you bring an extension cord? The outlets in 118 are all on one wall.

Tomas (4:17 PM): Sure. I'll grab some snacks too.`,
  ),
  originalPassage(
    DAILY2,
    'Email: Water Shut-off',
    `Subject: Water shut-off on Thursday

Dear Residents of Elmstead Court,

On Thursday, 14 March, water to Buildings B and C will be turned off from 9:00 a.m. to approximately 1:00 p.m. while plumbers replace a main valve. Building A will not be affected.

We recommend filling containers with drinking water the night before. If the work finishes early, service will be restored immediately and you will receive a text alert. After the water comes back on, please run your cold tap for two minutes before drinking.

Thank you for your patience,
Rosa Ferreira, Property Manager`,
  ),
  originalPassage(
    DAILY3,
    'Hartwell Student Café: Weekday Specials',
    `Monday: Lentil soup with bread, $4.50
Tuesday: Build-your-own rice bowl, $6.00
Wednesday: Vegetable lasagna, $5.75
Thursday: Build-your-own rice bowl, $6.00
Friday: Fish tacos (two), $6.50

Specials are served from 11:00 a.m. until sold out. Show a valid student ID for 10% off any special. Refill your own reusable cup with coffee or tea for $1.00 at any time.`,
  ),
  originalPassage(
    DAILY4,
    'Northgate Recreation Center: Climbing Wall Update',
    `The climbing wall is currently closed while new handholds are installed. It will reopen on 3 April.

First-time climbers must complete a 30-minute safety orientation before using the wall. Orientations are offered on Mondays and Wednesdays at 5:00 p.m. and on Saturdays at 10:00 a.m. Sign up at the front desk.

Climbing shoes can be rented for $2. Harnesses are provided free of charge. Climbers who have already completed an orientation this academic year do not need to repeat it.`,
  ),
  originalPassage(
    ACAD1,
    'Ants as Seed Carriers',
    `Many plants depend on animals to carry their seeds away from the parent plant. While birds and mammals are the best-known seed carriers, ants also play a surprisingly large role. Thousands of plant species, from forest wildflowers to desert shrubs, produce seeds with a small, fatty attachment called an elaiosome. This structure has little value to the plant itself, but it is a rich food source for ants.

When an ant finds such a seed, it carries the whole seed back to its nest. There, the workers remove the elaiosome and feed it to their larvae. The seed itself, which is hard and difficult to eat, is then discarded, often in an underground waste chamber or just outside the nest entrance. Because ant nests are rich in nutrients from decaying material, the discarded seed lands in an ideal place to germinate.

This partnership benefits the plant in several ways. Seeds that are moved away from the parent do not have to compete with it for light and water. Seeds buried in or near a nest are also hidden from mice and birds that would otherwise eat them. Some researchers have even found that where ant populations decline, these plants become noticeably less common, which suggests how closely the two groups are linked.`,
  ),
  originalPassage(
    ACAD2,
    'Ice Cores as Climate Records',
    `Ice sheets in places such as Antarctica and Greenland are built up slowly as snow falls, is buried by later snow and is compressed into ice. Because this process continues year after year, the ice forms layers much like the pages of a book. By drilling deep into an ice sheet and pulling out a long cylinder called an ice core, scientists can read a record of conditions stretching back hundreds of thousands of years.

The most valuable information comes from tiny bubbles trapped in the ice. As snow turns to ice, small pockets of air are sealed inside, preserving samples of the atmosphere from the time they formed. By measuring the gases in these bubbles, researchers can determine how much carbon dioxide the air contained in the distant past. The ice itself also holds clues: the chemical makeup of the frozen water reveals the approximate temperature when the snow fell.

Ice cores are not a perfect archive, however. Near the bottom of an ice sheet, the weight of the ice above can squeeze and fold the deepest layers, making them hard to date accurately. For this reason, scientists compare cores from different locations and check them against other records, such as ocean sediments, before drawing firm conclusions.`,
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
    id: `toefl-ft1-r-${prefix}-${n}`,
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
    id: `toefl-ft1-l-resp-${n}`,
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
    id: `toefl-ft1-w-build-${n}`,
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
    id: `toefl-ft1-s-repeat-${n}`,
    sectionId: 'speaking',
    taskType: 'Listen and Repeat',
    questionType: 'speaking',
    audioScript: sentence,
    prompt: `You are at a campus welcome center. ${REPEAT_PROMPT}`,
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
    id: `toefl-ft1-s-interview-${n}`,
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

const CONV1 = `Woman: Hi, I live in Birchwood Hall, room 312, and the heater in my room hasn't worked since Sunday.
Man: I'm sorry about that. Did you submit a repair request online?
Woman: I tried, but the website kept giving me an error message.
Man: Okay, I'll enter the request for you now. Our maintenance crew is very busy this week, so it might be Thursday before someone can come. In the meantime, I can lend you a portable heater.
Woman: That would help a lot. Thanks.
Man: Just bring it back once your heater is fixed.`;

const CONV2 = `Man: Hey, Keiko, did you get my message about the marketing project?
Woman: I did. You want to split the survey into two parts?
Man: Right. I thought I'd write the questions about pricing, and you could do the ones about packaging, since you took that design course last year.
Woman: That makes sense. But we should meet before Friday to make sure our questions don't overlap.
Man: How about Wednesday after class?
Woman: Wednesday works for me.`;

const CONV3 = `Man: Hi, I got an email saying a book I requested is ready, but I can't find it on the hold shelf.
Woman: Let me check. What's your last name?
Man: Delacroix.
Woman: Ah, I see. The book came from another campus library, so it's kept here behind the desk instead of on the shelf. Here you go. You can keep it for two weeks, but it can't be renewed, because the other library owns it.
Man: Two weeks should be enough. Thanks.`;

const CONV4 = `Woman: Thanks for meeting with me, Mr. Harlow. I'm interested in the semester exchange program in Valmora next spring.
Man: Great. Have you looked at the course list there?
Woman: Yes. Most of the courses are taught in English, but I'd need to take one language course.
Man: That's fine. The main thing to watch is the application deadline. It's October fifteenth, and you'll need a recommendation letter from one of your professors.
Woman: October fifteenth? That's sooner than I thought. I'd better ask Professor Singh this week.
Man: Good plan. Professors appreciate plenty of notice.`;

const CONV5 = `Man: I heard you started working at the campus radio station. How is it?
Woman: I love it. Right now I mostly edit recorded interviews, but next month they're letting me host a music show.
Man: That's great. Are they still hiring? I've been looking for something part-time.
Woman: I think they need someone to update their website. You know how to code, don't you?
Man: A little. I built my own portfolio site.
Woman: Then you should email the station manager. I'll send you her address.`;

const ANN1 = `Attention, students. Because of a burst pipe, the east entrance of Thornbury Library is closed today. Please use the west entrance on Maple Walk instead. The ground-floor computer lab is also closed, but printing is still available on the second floor. We expect the east entrance to reopen tomorrow morning. We apologize for the inconvenience.`;

const ANN2 = `Good morning. This is a reminder that the spring career fair takes place this Thursday from ten to three in the Kessler Student Center ballroom. More than forty employers will attend, including several that offer summer internships. Students are encouraged to bring printed copies of their résumé. If you would like feedback on your résumé before the fair, the career office is offering fifteen-minute review sessions on Tuesday and Wednesday. No appointment is necessary; just drop in.`;

const ANN3 = `Hello, everyone. The campus Cycling Club is hosting a free bike repair workshop this Saturday at noon in the parking area behind Linwood Hall. Club members will show you how to fix a flat tire, adjust your brakes and keep your chain clean. Tools will be provided, but please bring your own bike if you want hands-on practice. In case of rain, the workshop will move indoors to the Linwood Hall lobby.`;

const ANN4 = `Professor: Before we finish, one quick announcement. Next Monday's lecture will not be held in this room. We're having a guest speaker, so we're moving to the larger auditorium in Fenwick Hall so that students from the other sections can attend too. The speaker is a marine engineer who designs floating wind turbines. Also, the problem set that was due on Monday is now due on Wednesday, to give you time to attend the talk.`;

const TALK1 = `Professor: Today I want to talk about bioluminescence, the ability of living things to produce light. Most bioluminescent species live in the ocean, especially in the deep sea, where sunlight doesn't reach. The light comes from a chemical reaction. A molecule called luciferin reacts with oxygen, and an enzyme speeds up the reaction. The energy is released mostly as light rather than heat, which is why it's sometimes called "cold light."

So why produce light at all? There are several reasons. Some deep-sea fish use a glowing lure to attract prey toward their mouths. Other animals use light for defense. Certain shrimp, for example, release a cloud of glowing fluid when a predator approaches. The glow distracts the predator long enough for the shrimp to escape. And some species use flashes of light to find mates, a bit like fireflies on land.

Keep in mind, though, that for many deep-sea species we still don't know what the light is used for, because observing these animals in their natural habitat is extremely difficult.`;

const TALK2 = `Professor: Let's talk about something that's directly useful to all of you: the spacing effect. Imagine two students preparing for the same exam. Both study for six hours in total. The first student studies for six hours the night before the exam. The second studies for one hour a day over six days. Research consistently shows that the second student will remember more, especially weeks later. That's the spacing effect: information is retained better when study sessions are spread out over time.

Why does this happen? One explanation is that when you return to material after a break, you've partly forgotten it, so your brain has to work harder to retrieve it. That extra effort seems to strengthen the memory.

Now, cramming isn't useless. It can help you pass a quiz the next morning. But if you need the information later, say for a final exam or for your career, spacing is far more effective. A practical tip: after a lecture, review your notes briefly that evening, again a few days later, and again the following week.`;

const TALK3 = `Professor: Most large caves in the world form in limestone, and the reason has to do with chemistry. Rainwater picks up carbon dioxide from the air and from the soil, which turns it into a weak acid. As this slightly acidic water seeps down through cracks in limestone, it slowly dissolves the rock. Over thousands of years, the cracks widen into passages, and passages can grow into huge chambers.

Now, here's the interesting part. The same process that creates a cave also decorates it. When water drips from the ceiling of a cave, some of its carbon dioxide escapes into the air, and the dissolved limestone is deposited again as solid mineral. Drop by drop, this builds up the icicle-shaped formations you've probably seen in photos: stalactites hanging from the ceiling and stalagmites rising from the floor.

These formations grow extremely slowly, often only a tiny fraction of a millimeter per year. That's why cave managers are so strict about visitors not touching them. The oils from a single hand can stop a formation from growing in that spot.`;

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
    id: `toefl-ft1-l-${id}`,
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
    id: `toefl-ft1-r-${id}`,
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
  // Complete the Words: Sleep and Memory
  ctw(
    CTW1,
    'ctw1',
    1,
    'coll',
    ['collects'],
    'The subject is "the brain" and the paragraph is in the present tense, so the verb is "collects" (gathers).',
    'beginner',
  ),
  ctw(
    CTW1,
    'ctw1',
    2,
    'stor',
    ['stored'],
    '"Is sorted and ___" needs a second past participle in the passive: "stored".',
    'beginner',
  ),
  ctw(
    CTW1,
    'ctw1',
    3,
    'lea',
    ['learned', 'learnt'],
    'The experiment is told in the past tense and volunteers memorize words, so the verb is "learned" ("learnt" is the equally correct British form).',
  ),
  ctw(
    CTW1,
    'ctw1',
    4,
    'allo',
    ['allowed'],
    '"Was ___ to sleep" is a passive form of "allow": "was allowed to sleep".',
    'beginner',
  ),
  ctw(
    CTW1,
    'ctw1',
    5,
    'sle',
    ['slept'],
    'After "had", the past participle of "sleep" is needed: "had slept". It contrasts with the group that stayed awake.',
    'beginner',
  ),
  ctw(
    CTW1,
    'ctw1',
    6,
    'beli',
    ['believe'],
    '"Researchers now ___ that" needs a present-tense verb with a plural subject: "believe".',
  ),
  ctw(
    CTW1,
    'ctw1',
    7,
    'stre',
    ['strengthen'],
    'After "may", a base verb is needed; replaying experiences "strengthens" connections, so the word is "strengthen".',
  ),
  ctw(
    CTW1,
    'ctw1',
    8,
    'impr',
    ['improve'],
    'After "can", a base verb is needed; a nap helps memory, so it can "improve" recall.',
  ),
  ctw(
    CTW1,
    'ctw1',
    9,
    'sugg',
    ['suggest'],
    '"These findings ___ that" needs a plural present verb meaning "indicate": "suggest".',
  ),
  ctw(
    CTW1,
    'ctw1',
    10,
    'stu',
    ['study'],
    '"In order to" is followed by a base verb; students give up sleep to "study" longer.',
    'beginner',
  ),
  // Complete the Words: Desert Plants
  ctw(
    CTW2,
    'ctw2',
    1,
    'wat',
    ['water'],
    'Deserts are dry, and the paragraph later mentions moisture and rain, so plants survive with little "water".',
    'beginner',
  ),
  ctw(
    CTW2,
    'ctw2',
    2,
    'ste',
    ['stems'],
    '"Thick leaves or ___" needs a plural plant part parallel to "leaves": "stems".',
  ),
  ctw(
    CTW2,
    'ctw2',
    3,
    'spre',
    ['spread'],
    'Roots that "spread widely" just below the surface can catch rain over a large area; the plural subject "roots" takes "spread".',
  ),
  ctw(
    CTW2,
    'ctw2',
    4,
    'quic',
    ['quickly'],
    'An adverb modifying "absorb" is needed: roots absorb rain "quickly" after a storm.',
  ),
  ctw(
    CTW2,
    'ctw2',
    5,
    'lea',
    ['leaves'],
    '"Pores on their ___" refers to a plural plant part where pores are found: "leaves".',
    'beginner',
  ),
  ctw(
    CTW2,
    'ctw2',
    6,
    'cool',
    ['cooler'],
    'The word "than" ("___ than during the day") calls for the comparative adjective: the night air is "cooler".',
  ),
  ctw(
    CTW2,
    'ctw2',
    7,
    'exam',
    ['example'],
    '"A famous ___ of these adaptations" needs a singular noun: cacti are an "example".',
    'beginner',
  ),
  ctw(
    CTW2,
    'ctw2',
    8,
    'prot',
    ['protect'],
    'Spines keep animals away, so they "protect" the cacti; the plural subject "spines" takes the base form.',
  ),
  ctw(
    CTW2,
    'ctw2',
    9,
    'sha',
    ['shade'],
    '"Provide a little ___" needs an uncountable noun; spines block some sunlight, giving "shade".',
  ),
  ctw(
    CTW2,
    'ctw2',
    10,
    'spec',
    ['species'],
    '"Most other ___" refers to other kinds of plants: "species".',
  ),
  // Complete the Words: Living Near Volcanoes
  ctw(
    CTW3,
    'ctw3',
    1,
    'destr',
    ['destructive'],
    'The sentence contrasts harm with "benefits", so the adjective after "can be" is "destructive".',
  ),
  ctw(
    CTW3,
    'ctw3',
    2,
    'gro',
    ['ground'],
    'Ash "settles on the ground" and then adds minerals to the soil.',
    'beginner',
  ),
  ctw(
    CTW3,
    'ctw3',
    3,
    'fert',
    ['fertile'],
    'Mineral-rich soil makes farmland productive, so the adjective is "fertile".',
  ),
  ctw(
    CTW3,
    'ctw3',
    4,
    'reas',
    ['reason'],
    'The fixed phrase "For this reason" introduces a result of the previous sentence.',
    'beginner',
  ),
  ctw(
    CTW3,
    'ctw3',
    5,
    'dan',
    ['danger', 'dangers'],
    '"Despite the ___" needs a noun describing the risk of living near volcanoes: "danger" (the plural "dangers" is equally correct).',
  ),
  ctw(
    CTW3,
    'ctw3',
    6,
    'moni',
    ['monitor'],
    'Scientists watch volcanoes with sensors, so the present-tense verb is "monitor".',
  ),
  ctw(
    CTW3,
    'ctw3',
    7,
    'lev',
    ['levels'],
    '"Changes in gas ___" refers to amounts of gas: "levels".',
  ),
  ctw(
    CTW3,
    'ctw3',
    8,
    'incr',
    ['increase'],
    '"When these signals ___" needs a plural present verb; stronger signals trigger warnings, so "increase".',
  ),
  ctw(
    CTW3,
    'ctw3',
    9,
    'nece',
    ['necessary'],
    'The fixed phrase "if necessary" means "if it is needed".',
    'beginner',
  ),
  ctw(
    CTW3,
    'ctw3',
    10,
    'erup',
    ['eruption'],
    '"Before an ___ begins" needs a noun for the volcanic event: "eruption".',
    'beginner',
  ),

  // Read in Daily Life
  read(
    'daily1-1',
    DL,
    DAILY1,
    'Why is the study group changing its location?',
    [
      'The library is closing early for cleaning.',
      'The library room has too few outlets.',
      'Lena cannot get to the library after work.',
      'Carver Hall is closer to where Tomas lives.',
    ],
    'a',
    'Priya writes that the group is moving because "The library is closing early today for carpet cleaning." The outlets and Lena\'s shift are mentioned, but for other reasons.',
    'beginner',
    ['detail'],
  ),
  read(
    'daily1-2',
    DL,
    DAILY1,
    'What does Priya ask Tomas to do?',
    [
      'Bring some snacks',
      'Bring an extension cord',
      'Pick Lena up after her shift',
      'Reserve room 118',
    ],
    'b',
    'Priya asks, "Can you bring an extension cord?" Tomas offers the snacks himself; Priya did not ask for them.',
    'beginner',
    ['detail'],
  ),
  read(
    'daily2-1',
    DL,
    DAILY2,
    'Who will be affected by the shut-off?',
    [
      'Residents of every building at Elmstead Court',
      'Residents of Building A only',
      'Residents of Buildings B and C',
      'Only residents who did not fill containers',
    ],
    'c',
    'The email says water "to Buildings B and C will be turned off" and "Building A will not be affected."',
    'beginner',
    ['detail'],
  ),
  read(
    'daily2-2',
    DL,
    DAILY2,
    'What are residents asked to do after the water service returns?',
    [
      'Fill containers with drinking water',
      'Reply to the text alert',
      'Contact the property manager',
      'Run the cold tap for two minutes before drinking',
    ],
    'd',
    'The last instruction reads, "After the water comes back on, please run your cold tap for two minutes before drinking." Filling containers is advised for the night before.',
    'intermediate',
    ['detail'],
  ),
  read(
    'daily3-1',
    DL,
    DAILY3,
    'On which days is the rice bowl offered?',
    ['Monday and Wednesday', 'Every weekday', 'Tuesday and Friday', 'Tuesday and Thursday'],
    'd',
    'The menu lists "Build-your-own rice bowl" on Tuesday and again on Thursday.',
    'beginner',
    ['detail'],
  ),
  read(
    'daily3-2',
    DL,
    DAILY3,
    "How much would a student with a valid ID pay for Monday's special?",
    ['$4.50', '$4.05', '$3.50', '$5.00'],
    'b',
    "Monday's lentil soup costs $4.50, and a student ID gives 10% off any special: $4.50 minus $0.45 is $4.05.",
    'intermediate',
    ['detail'],
  ),
  read(
    'daily3-3',
    DL,
    DAILY3,
    'What can be inferred about the daily specials?',
    [
      'They may not be available late in the day.',
      'They are sold only to students.',
      'They include a free cup of coffee.',
      'They are cheaper on Fridays.',
    ],
    'a',
    'Specials are served "until sold out", so a customer who comes late may find none left. Students get a discount, but nothing says only students may buy them.',
    'intermediate',
    ['inference'],
  ),
  read(
    'daily4-1',
    DL,
    DAILY4,
    'Why is the climbing wall closed?',
    [
      'Staff are running safety orientations.',
      'The center is closed for the holidays.',
      'New handholds are being installed.',
      'The harnesses are being replaced.',
    ],
    'c',
    'The notice says the wall "is currently closed while new handholds are installed."',
    'beginner',
    ['detail'],
  ),
  read(
    'daily4-2',
    DL,
    DAILY4,
    'What must a first-time climber do before using the wall?',
    [
      'Rent climbing shoes',
      'Complete a safety orientation',
      'Wait until a Saturday',
      'Buy a harness at the front desk',
    ],
    'b',
    '"First-time climbers must complete a 30-minute safety orientation before using the wall." Shoes are optional rentals, and orientations run on three days.',
    'beginner',
    ['detail'],
  ),
  read(
    'daily4-3',
    DL,
    DAILY4,
    'What is true about climbing equipment?',
    [
      'Shoes are free, but harnesses cost $2.',
      'Climbers must bring their own shoes.',
      'Both shoes and harnesses cost $2 each.',
      'Harnesses are free, but shoes cost $2 to rent.',
    ],
    'd',
    'The notice states, "Climbing shoes can be rented for $2. Harnesses are provided free of charge."',
    'intermediate',
    ['detail'],
  ),

  // Read an Academic Passage: Ants as Seed Carriers
  read(
    'acad1-1',
    AP,
    ACAD1,
    'What is the passage mainly about?',
    [
      'How some plants and ants both benefit when ants carry seeds',
      'Why birds and mammals are better seed carriers than ants',
      'How ant larvae develop inside underground nests',
      'Why desert shrubs produce fewer seeds than forest plants',
    ],
    'a',
    'Paragraph 1 introduces the elaiosome as food for ants, paragraph 2 describes how ants move and discard seeds, and paragraph 3 lists the benefits to the plant. The other choices are details or not stated.',
    'intermediate',
    ['main idea'],
  ),
  read(
    'acad1-2',
    AP,
    ACAD1,
    'According to paragraph 2, what happens to the elaiosome?',
    [
      'It is buried with the seed to help it grow.',
      'It is fed to the ant larvae.',
      'It is left outside the nest entrance.',
      'It is eaten by mice and birds.',
    ],
    'b',
    'Paragraph 2 says the workers "remove the elaiosome and feed it to their larvae." It is the seed, not the elaiosome, that is discarded.',
    'intermediate',
    ['detail'],
  ),
  read(
    'acad1-3',
    AP,
    ACAD1,
    'The word "discarded" in paragraph 2 is closest in meaning to',
    ['planted', 'examined', 'thrown away', 'broken open'],
    'c',
    'The seed is "hard and difficult to eat", so after taking the elaiosome the ants get rid of it in a "waste chamber": "discarded" means "thrown away".',
    'intermediate',
    ['vocabulary', 'reading in context'],
  ),
  read(
    'acad1-4',
    AP,
    ACAD1,
    'What can be inferred from paragraph 3 about the plants described in the passage?',
    [
      'They grow better in areas with many mice and birds.',
      'They produce larger elaiosomes when ants are scarce.',
      'They depend on ants to spread and grow successfully.',
      'They compete with ants for light and water.',
    ],
    'c',
    'Where ant populations decline, these plants "become noticeably less common", which implies the plants rely on ants to reproduce and spread.',
    'advanced',
    ['inference'],
  ),
  read(
    'acad1-5',
    AP,
    ACAD1,
    'Why does the author mention "mice and birds" in paragraph 3?',
    [
      'To contrast ants with more familiar seed carriers',
      'To describe animals that destroy ant nests',
      'To show that ants compete with other animals for elaiosomes',
      'To explain another advantage of seeds being buried near a nest',
    ],
    'd',
    'The sentence says seeds in or near a nest "are also hidden from mice and birds that would otherwise eat them", which is a second benefit of the partnership.',
    'advanced',
    ['rhetorical purpose'],
  ),

  // Read an Academic Passage: Ice Cores
  read(
    'acad2-1',
    AP,
    ACAD2,
    'What is the passage mainly about?',
    [
      'Why ice sheets in Antarctica are growing',
      'How ice cores record past climate and what limits their accuracy',
      'How ocean sediments are used to date rocks',
      'Why carbon dioxide levels were low in the distant past',
    ],
    'b',
    'Paragraph 1 explains how ice layers form a record, paragraph 2 what the bubbles and ice reveal, and paragraph 3 the limits of the method.',
    'intermediate',
    ['main idea'],
  ),
  read(
    'acad2-2',
    AP,
    ACAD2,
    'According to paragraph 2, what do the air bubbles in ice preserve?',
    [
      'The temperature of the ocean',
      'The age of the snow that fell',
      'Samples of the atmosphere from when the ice formed',
      'Minerals carried by the wind',
    ],
    'c',
    'The passage says the bubbles preserve "samples of the atmosphere from the time they formed." Temperature is revealed by the ice itself, not the bubbles.',
    'intermediate',
    ['detail'],
  ),
  read(
    'acad2-3',
    AP,
    ACAD2,
    'The word "archive" in paragraph 3 is closest in meaning to',
    ['collection of records', 'type of drill', 'frozen lake', 'scientific theory'],
    'a',
    'Throughout the passage ice cores are described as a "record" of past conditions, so an "archive" here is a stored collection of records.',
    'intermediate',
    ['vocabulary', 'reading in context'],
  ),
  read(
    'acad2-4',
    AP,
    ACAD2,
    'Why does the author compare ice layers to "the pages of a book" in paragraph 1?',
    [
      'To suggest that ice cores are easy to damage',
      'To show that ice sheets contain written information',
      'To explain why the deepest layers are the thinnest',
      'To illustrate that the layers build up in order and can be read one after another',
    ],
    'd',
    'The comparison follows the point that ice builds up "year after year", so each layer is like a page in a sequence that scientists can "read".',
    'advanced',
    ['rhetorical purpose'],
  ),
  read(
    'acad2-5',
    AP,
    ACAD2,
    'What can be inferred from paragraph 3 about the deepest layers of an ice sheet?',
    [
      'Their ages are less certain than those of higher layers.',
      'They contain no air bubbles at all.',
      'They are the most reliable part of the record.',
      'They were formed from ocean sediments.',
    ],
    'a',
    'The deepest layers can be squeezed and folded, "making them hard to date accurately", which implies their ages are less certain than layers higher up.',
    'advanced',
    ['inference'],
  ),
]);

// ---------------------------------------------------------------------------
// Listening
// ---------------------------------------------------------------------------

const LISTENING = defineQuestions(d, [
  response(
    1,
    "Would you mind closing the window? It's getting a little cold in here.",
    [
      "Not at all. I'll do it now.",
      "Yes, it's supposed to rain tonight.",
      'The window faces the parking lot.',
      'I had a bad cold last winter.',
    ],
    'a',
    '"Would you mind...?" is a polite request; "Not at all" agrees to it. The other replies only repeat "window" or "cold".',
  ),
  response(
    2,
    'When is the deadline for the lab report?',
    [
      'In the chemistry building.',
      "It's due next Tuesday.",
      'About five pages long.',
      'Dr. Okafor wrote it.',
    ],
    'b',
    'A "when" question asks for a time; only "next Tuesday" gives one.',
  ),
  response(
    3,
    'Have you seen my blue notebook anywhere?',
    [
      'Yes, blue is my favorite color.',
      'I prefer taking notes on my laptop.',
      'I think you left it in the lounge.',
      "No, I've never been there.",
    ],
    'c',
    'The speaker is looking for a notebook; telling them where it was left answers the question.',
  ),
  response(
    4,
    "Why don't we grab lunch before the seminar?",
    [
      'Good idea. I skipped breakfast.',
      'Because the seminar was canceled.',
      'I had soup yesterday.',
      'The seminar room is upstairs.',
    ],
    'a',
    '"Why don\'t we...?" is a suggestion, not a request for a reason, so accepting it is the natural reply. "Because..." misreads it as a real why-question.',
    'intermediate',
  ),
  response(
    5,
    'Excuse me, is this seat taken?',
    [
      'It took about an hour.',
      "Yes, I'm taking five classes.",
      'The seats are all blue.',
      'No, go ahead.',
    ],
    'd',
    'The speaker wants to know if the seat is free; "No, go ahead" says it is and invites them to sit.',
  ),
  response(
    6,
    'How did your presentation go this morning?',
    ["I'll go by bus.", 'Better than I expected, actually.', 'It starts at nine.', 'In room 204.'],
    'b',
    '"How did it go?" asks about the result; "Better than I expected" answers that. The others give a travel method, a time or a place.',
  ),
  response(
    7,
    'Could you tell me where the financial aid office is?',
    [
      "It's on the first floor of Mercer Hall.",
      'I applied for aid last year.',
      'They offered me a scholarship.',
      'About two hundred dollars.',
    ],
    'a',
    'The speaker asks for a location, and only the first reply gives one.',
  ),
  response(
    8,
    "I can't believe the bookstore is out of the textbook again.",
    [
      "I believe it's a good book.",
      'The store opens at eight.',
      'You could try ordering it online.',
      'I read it again last night.',
    ],
    'c',
    'The speaker is complaining about a problem; suggesting another way to get the book responds helpfully. The others echo "believe", "store" or "again".',
    'intermediate',
  ),
  response(
    9,
    'Do you want me to save you a seat at the concert?',
    [
      'I saved some money last month.',
      'The hall seats two thousand people.',
      'I played the violin in high school.',
      'That would be great, thanks.',
    ],
    'd',
    'This is an offer; accepting it with thanks is the appropriate reply.',
  ),
  response(
    10,
    'Which bus goes to the science park?',
    [
      'It takes about twenty minutes.',
      'The number twelve stops right over there.',
      'I usually drive to work.',
      'The park has a small lake.',
    ],
    'b',
    '"Which bus" asks for a specific bus; "the number twelve" names one. Travel time does not answer "which".',
  ),
  response(
    11,
    "Aren't you supposed to be at work right now?",
    [
      'My manager gave me the afternoon off.',
      'Work is on Oak Street.',
      "I've been working on my essay.",
      'Yes, it is right now.',
    ],
    'a',
    'The speaker is surprised the listener is not at work; explaining that the manager gave the afternoon off accounts for it.',
    'intermediate',
  ),
  response(
    12,
    'The printer on this floor is jammed again.',
    [
      'I like jam on my toast.',
      'It prints in color.',
      "Let's use the one downstairs, then.",
      'This floor was cleaned yesterday.',
    ],
    'c',
    'The reply offers a solution to the jammed printer. The other choices only repeat "jam", "print" or "floor".',
  ),
  response(
    13,
    'Should I bring anything to the potluck on Saturday?',
    [
      'It was on Saturday last year too.',
      'I brought my brother.',
      'There will be about twenty people.',
      'Maybe a salad or a dessert.',
    ],
    'd',
    'At a potluck guests bring food; suggesting a salad or dessert answers "Should I bring anything?"',
    'intermediate',
  ),
  response(
    14,
    "Professor Adeyemi's office hours have changed, haven't they?",
    [
      "Yes, they're on Thursday afternoons now.",
      'She teaches economics.',
      'I changed my major.',
      'Her office is very small.',
    ],
    'a',
    'The tag question asks for confirmation; "Yes" plus the new time confirms and adds useful detail.',
  ),
  response(
    15,
    'How long have you been waiting?',
    ['About six feet tall.', 'At the bus stop.', 'Only a few minutes.', "I'll wait for you."],
    'c',
    '"How long" with "waiting" asks about time; "Only a few minutes" answers it.',
    'beginner',
  ),
  response(
    16,
    "I'm thinking of dropping my statistics class.",
    [
      'I dropped my phone yesterday.',
      'Really? You seemed to enjoy it.',
      'Statistics is a branch of mathematics.',
      'The class meets on Mondays.',
    ],
    'b',
    'The speaker shares a plan; showing surprise and commenting on it continues the conversation. The others play on "dropping" or "statistics".',
    'intermediate',
  ),
  response(
    17,
    'Where should I put these boxes?',
    [
      "They're quite heavy.",
      'I bought them last week.',
      'Put on a jacket first.',
      'Just stack them by the door.',
    ],
    'd',
    'The speaker asks for a place; "by the door" gives one.',
  ),

  // Conversations
  listen(
    'conv1-1',
    CONV,
    CONV1,
    "What is the woman's problem?",
    [
      'The heater in her room is not working.',
      'She was charged for a repair she did not need.',
      'She wants to move to a different room.',
      'She lost the key to her room.',
    ],
    'a',
    'The woman says "the heater in my room hasn\'t worked since Sunday."',
    'beginner',
    ['gist', 'purpose'],
  ),
  listen(
    'conv1-2',
    CONV,
    CONV1,
    'What does the man offer to do?',
    [
      'Send a repair worker the same day',
      'Fix the housing website',
      'Lend her a portable heater',
      'Move her to another building',
    ],
    'c',
    'The man says, "In the meantime, I can lend you a portable heater." He also says repairs may not happen until Thursday.',
    'beginner',
    ['detail'],
  ),
  listen(
    'conv2-1',
    CONV,
    CONV2,
    'Why does the man suggest that Keiko write the packaging questions?',
    [
      'She has more free time this week.',
      'She took a design course.',
      'She already wrote the pricing questions.',
      'She works in a store.',
    ],
    'b',
    'He suggests she do packaging "since you took that design course last year."',
    'intermediate',
    ['detail'],
  ),
  listen(
    'conv2-2',
    CONV,
    CONV2,
    'What do the students decide to do?',
    [
      'Meet on Wednesday after class',
      'Meet on Friday before the deadline',
      'Write all the questions together',
      'Ask the professor to review the survey',
    ],
    'a',
    'The man proposes "Wednesday after class", and Keiko replies, "Wednesday works for me."',
    'beginner',
    ['detail'],
  ),
  listen(
    'conv3-1',
    CONV,
    CONV3,
    'Why could the man not find his book?',
    [
      'It had been given to another student by mistake.',
      'It had not arrived at the library yet.',
      'It was on a different floor of the library.',
      'It was kept behind the desk because it came from another library.',
    ],
    'd',
    'The woman explains, "The book came from another campus library, so it\'s kept here behind the desk instead of on the shelf."',
    'intermediate',
    ['detail'],
  ),
  listen(
    'conv3-2',
    CONV,
    CONV3,
    'What does the woman say about the loan?',
    [
      'It lasts only one week.',
      'It cannot be renewed.',
      'It requires a small fee.',
      'It must be returned to the other library.',
    ],
    'b',
    'She says, "You can keep it for two weeks, but it can\'t be renewed, because the other library owns it."',
    'intermediate',
    ['detail'],
  ),
  listen(
    'conv4-1',
    CONV,
    CONV4,
    'What is the main purpose of the conversation?',
    [
      'To choose a language course for next semester',
      'To discuss applying for an exchange program',
      'To complain about a missed deadline',
      'To ask a professor for a grade change',
    ],
    'b',
    'The woman opens by saying she is "interested in the semester exchange program", and they discuss courses, the deadline and a recommendation letter.',
    'intermediate',
    ['gist', 'purpose'],
  ),
  listen(
    'conv4-2',
    CONV,
    CONV4,
    'What will the woman probably do this week?',
    [
      'Submit her application',
      'Enroll in a language course',
      'Ask a professor for a recommendation letter',
      'Travel to Valmora',
    ],
    'c',
    'After hearing she needs a recommendation letter, she says, "I\'d better ask Professor Singh this week."',
    'intermediate',
    ['inference'],
  ),
  listen(
    'conv5-1',
    CONV,
    CONV5,
    'What does the woman mainly do at the radio station now?',
    [
      'She hosts a music show.',
      'She updates the website.',
      'She edits recorded interviews.',
      'She manages the station.',
    ],
    'c',
    'She says, "Right now I mostly edit recorded interviews." Hosting a show starts next month, and the website job is open.',
    'intermediate',
    ['detail'],
  ),
  listen(
    'conv5-2',
    CONV,
    CONV5,
    'What does the woman suggest the man do?',
    [
      'Build a portfolio website',
      'Take a coding class',
      'Apply to host a radio show',
      'Email the station manager',
    ],
    'd',
    'She tells him, "you should email the station manager" about the website work.',
    'beginner',
    ['detail'],
  ),

  // Announcements
  listen(
    'ann1-1',
    ANN,
    ANN1,
    'What is the main purpose of the announcement?',
    [
      'To explain why the library is closing permanently',
      'To tell students about a closed entrance and other changes',
      'To announce new printing prices',
      'To ask students to report a burst pipe',
    ],
    'b',
    'The announcement reports that the east entrance and the ground-floor lab are closed and tells students which entrance and printers to use.',
    'beginner',
    ['gist', 'purpose'],
  ),
  listen(
    'ann1-2',
    ANN,
    ANN1,
    'Where can students print today?',
    [
      'In the ground-floor computer lab',
      'At the east entrance',
      'On the second floor',
      'On Maple Walk',
    ],
    'c',
    '"Printing is still available on the second floor." The ground-floor lab is closed.',
    'beginner',
    ['detail'],
  ),
  listen(
    'ann2-1',
    ANN,
    ANN2,
    'What are students encouraged to bring to the career fair?',
    [
      'Printed copies of their résumé',
      'A letter from a professor',
      'Their student ID and a laptop',
      'A list of internship questions',
    ],
    'a',
    'The speaker says, "Students are encouraged to bring printed copies of their résumé."',
    'beginner',
    ['detail'],
  ),
  listen(
    'ann2-2',
    ANN,
    ANN2,
    'What is true about the résumé review sessions?',
    [
      'They take place on Thursday during the fair.',
      'They last one hour each.',
      'Students must book them online.',
      'Students do not need an appointment.',
    ],
    'd',
    'The sessions are on Tuesday and Wednesday, last fifteen minutes, and "No appointment is necessary; just drop in."',
    'intermediate',
    ['detail'],
  ),
  listen(
    'ann3-1',
    ANN,
    ANN3,
    'What will happen if it rains on Saturday?',
    [
      'The workshop will be canceled.',
      'The workshop will move to the Linwood Hall lobby.',
      'The workshop will start later.',
      'The workshop will move to Sunday.',
    ],
    'b',
    '"In case of rain, the workshop will move indoors to the Linwood Hall lobby."',
    'beginner',
    ['detail'],
  ),
  listen(
    'ann3-2',
    ANN,
    ANN3,
    'What should participants bring if they want hands-on practice?',
    ['Their own tools', 'A new tire', 'Their own bike', 'A membership card'],
    'c',
    'Tools are provided, "but please bring your own bike if you want hands-on practice."',
    'beginner',
    ['detail'],
  ),
  listen(
    'ann4-1',
    ANN,
    ANN4,
    "Why will Monday's lecture be held in a different place?",
    [
      'The usual room is being repaired.',
      'The class will visit a wind farm.',
      'The professor will be away.',
      'A guest talk is expected to draw students from other sections.',
    ],
    'd',
    'The class moves to a larger auditorium "so that students from the other sections can attend too" the guest speaker\'s talk.',
    'intermediate',
    ['detail'],
  ),
  listen(
    'ann4-2',
    ANN,
    ANN4,
    'What change does the professor make to the problem set?',
    [
      'It is now due on Wednesday.',
      'It will be shorter.',
      'It is canceled.',
      'It must be handed in at the talk.',
    ],
    'a',
    '"The problem set that was due on Monday is now due on Wednesday."',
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
      'How fireflies attract mates',
      'Why sunlight does not reach the deep sea',
      'How living things produce light and why they use it',
      'How scientists build equipment to explore the ocean',
    ],
    'c',
    'The professor defines bioluminescence, explains the chemical reaction, then gives reasons organisms use light.',
    'intermediate',
    ['main idea'],
  ),
  listen(
    'talk1-2',
    TALK,
    TALK1,
    'Why is bioluminescence sometimes called "cold light"?',
    [
      'It occurs mainly in cold ocean water.',
      'Its energy is released mostly as light rather than heat.',
      'It only appears at night.',
      'It is produced by oxygen in the air.',
    ],
    'b',
    'The professor says the energy "is released mostly as light rather than heat, which is why it\'s sometimes called cold light."',
    'intermediate',
    ['detail'],
  ),
  listen(
    'talk1-3',
    TALK,
    TALK1,
    'Why does the professor mention certain shrimp?',
    [
      'To give an example of light used for defense',
      'To show how animals attract prey',
      'To compare ocean animals with fireflies',
      'To explain how luciferin is produced',
    ],
    'a',
    'The shrimp are introduced right after "Other animals use light for defense": their glowing cloud distracts predators so they can escape.',
    'intermediate',
    ['rhetorical purpose'],
  ),
  listen(
    'talk1-4',
    TALK,
    TALK1,
    'What does the professor imply about research on deep-sea bioluminescence?',
    [
      'It has shown that all glowing animals use light to find mates.',
      'It is mostly finished.',
      'It focuses only on fish.',
      'Much remains unknown because the animals are hard to observe.',
    ],
    'd',
    'The professor notes that for many species "we still don\'t know what the light is used for, because observing these animals in their natural habitat is extremely difficult."',
    'advanced',
    ['inference'],
  ),
  listen(
    'talk2-1',
    TALK,
    TALK2,
    'What is the main idea of the talk?',
    [
      'Students should study for more hours in total.',
      'Spreading out study sessions improves long-term memory.',
      'Cramming is the best way to prepare for final exams.',
      'Short naps help students learn faster.',
    ],
    'b',
    'The professor defines the spacing effect: "information is retained better when study sessions are spread out over time."',
    'intermediate',
    ['main idea'],
  ),
  listen(
    'talk2-2',
    TALK,
    TALK2,
    'Why does the professor describe two students who each study for six hours?',
    [
      'To show that some students are more talented than others',
      'To argue that six hours is the ideal study time',
      'To illustrate the difference between cramming and spaced study',
      'To explain why exams should be given more often',
    ],
    'c',
    'Both study the same total time, but one crams and one spreads it out, which isolates the effect of spacing.',
    'intermediate',
    ['rhetorical purpose'],
  ),
  listen(
    'talk2-3',
    TALK,
    TALK2,
    'According to the professor, why might spaced study be effective?',
    [
      'Retrieving partly forgotten material takes effort that strengthens memory.',
      'Students feel less stressed when they study every day.',
      'Shorter sessions allow students to cover more material.',
      'The brain stores information only during sleep.',
    ],
    'a',
    'The professor explains that after a break "your brain has to work harder to retrieve it. That extra effort seems to strengthen the memory."',
    'advanced',
    ['detail'],
  ),
  listen(
    'talk2-4',
    TALK,
    TALK2,
    "What is the professor's attitude toward cramming?",
    [
      'It is always a waste of time.',
      'It is the most efficient method for any exam.',
      'It works as well as spacing if students sleep enough.',
      'It has some short-term value but is weaker for long-term learning.',
    ],
    'd',
    'The professor says "cramming isn\'t useless" for a quiz the next morning, but "spacing is far more effective" when you need the information later.',
    'advanced',
    ['inference'],
  ),
  listen(
    'talk3-1',
    TALK,
    TALK3,
    'What is the talk mainly about?',
    [
      'How to explore caves safely',
      'How water forms limestone caves and the formations inside them',
      'Why limestone is used as a building material',
      'How caves are protected by law',
    ],
    'b',
    'The professor explains how acidic water dissolves limestone to form caves and then how dripping water builds stalactites and stalagmites.',
    'intermediate',
    ['main idea'],
  ),
  listen(
    'talk3-2',
    TALK,
    TALK3,
    'According to the professor, what allows rainwater to dissolve limestone?',
    [
      'It absorbs carbon dioxide and becomes slightly acidic.',
      'It carries sand that wears the rock away.',
      'It freezes inside cracks and breaks the rock.',
      'It is heated deep underground.',
    ],
    'a',
    'Rainwater "picks up carbon dioxide from the air and from the soil, which turns it into a weak acid" that dissolves the rock.',
    'intermediate',
    ['detail'],
  ),
  listen(
    'talk3-3',
    TALK,
    TALK3,
    'What does the professor mean when they say, "The same process that creates a cave also decorates it"?',
    [
      'Visitors often decorate caves with paint.',
      'Caves form faster when they contain formations.',
      'Limestone dissolved by water is later deposited as formations inside the cave.',
      'Water destroys cave formations as quickly as it creates them.',
    ],
    'c',
    'The professor goes on to explain that when dripping water loses carbon dioxide, "the dissolved limestone is deposited again", building stalactites and stalagmites.',
    'advanced',
    ['inference'],
  ),
  listen(
    'talk3-4',
    TALK,
    TALK3,
    "Why does the professor mention the oils from a visitor's hand?",
    [
      'To explain how formations change color',
      'To explain why touching cave formations is not allowed',
      'To show that formations grow faster in busy caves',
      'To describe how stalactites are cleaned',
    ],
    'b',
    'The professor says managers are strict about touching because "The oils from a single hand can stop a formation from growing in that spot."',
    'intermediate',
    ['rhetorical purpose'],
  ),
]);

// ---------------------------------------------------------------------------
// Writing
// ---------------------------------------------------------------------------

const WRITING = defineQuestions(d, [
  build(
    1,
    'You are lost on campus and stop a student.',
    ['Do', 'you', 'know', 'where', 'the student center', 'is?'],
    [3, 1, 5, 0, 4, 2],
    'An embedded question keeps statement order after the question word: "Do you know where the student center is?" (not "where is the student center").',
    'beginner',
  ),
  build(
    2,
    'Your professor asks: "Why did you miss the quiz?"',
    ['My', 'train', 'was', 'delayed', 'by almost', 'an hour.'],
    [3, 5, 0, 4, 2, 1],
    'Possessive + noun subject, then the passive "was delayed", then the phrase of amount "by almost an hour".',
    'beginner',
  ),
  build(
    3,
    'Your roommate asks: "What did the librarian say?"',
    ['She', 'told me', 'that', 'the book', 'had already', 'been returned.'],
    [3, 5, 1, 4, 0, 2],
    'Reported speech: "She told me that" + clause; the past perfect passive is "had already been returned".',
  ),
  build(
    4,
    'A classmate asks: "Which lab section are you taking?"',
    ['I', 'chose', 'the section', 'that meets', 'on Tuesday mornings.'],
    [2, 4, 0, 3, 1],
    'Subject + verb + object, then a relative clause ("that meets...") placed directly after the noun it describes.',
  ),
  build(
    5,
    'A coworker asks: "Why haven\'t you published the article yet?"',
    ['I am', 'waiting', 'for the editor', 'to approve', 'it.'],
    [3, 0, 4, 2, 1],
    'The pattern "wait for someone to do something": "I am waiting for the editor to approve it."',
  ),
  build(
    6,
    'A friend asks: "How was the museum?"',
    ['It', 'was', 'more interesting', 'than', 'I', 'expected.'],
    [2, 4, 0, 5, 3, 1],
    'A comparative adjective is followed by "than" and a clause: "more interesting than I expected".',
    'beginner',
  ),
  build(
    7,
    'Your academic advisor asks: "What would you like to discuss today?"',
    ['I want', 'to know', 'which courses', 'I', 'should', 'take.'],
    [4, 2, 0, 5, 1, 3],
    'After "I want to know", the embedded question uses statement order: "which courses I should take", not "which courses should I take".',
    'advanced',
  ),
  build(
    8,
    'A student asks: "Is the cafeteria still open?"',
    ['No,', 'it', 'closed', 'about', 'an hour', 'ago.'],
    [2, 4, 0, 5, 1, 3],
    '"Ago" follows the time expression: "about an hour ago", after the subject and verb "it closed".',
    'beginner',
  ),
  build(
    9,
    'A classmate asks: "Why do you look so tired today?"',
    ['The essay', 'that', 'I', 'was writing', 'took', 'all night.'],
    [4, 2, 5, 0, 3, 1],
    'The subject "The essay" is modified by the relative clause "that I was writing"; the main verb "took" comes after the whole subject.',
    'advanced',
  ),
  build(
    10,
    'A friend asks: "Did you enjoy the concert?"',
    ['Yes,', 'it was', 'the best show', 'I', 'have ever', 'seen.'],
    [2, 5, 0, 4, 1, 3],
    'A superlative is often followed by a reduced relative clause with the present perfect: "the best show I have ever seen".',
  ),
  {
    ...r,
    id: 'toefl-ft1-w-email',
    sectionId: 'writing',
    taskType: 'Write an Email',
    questionType: 'writing',
    prompt:
      'You signed up to volunteer at the Alderbrook Community Garden this Saturday morning, but your university has just scheduled a make-up exam at the same time. Write an email to the volunteer coordinator, Ms. Oduya. In your email: explain why you cannot come on Saturday, suggest another way you could help the garden, and ask about future volunteer dates.',
    rubric: RUBRICS.email,
    minWords: 100,
    suggestedSeconds: 420,
    difficulty: 'intermediate',
    skills: ['email writing'],
  },
  {
    ...r,
    id: 'toefl-ft1-w-discussion',
    sectionId: 'writing',
    taskType: 'Write for an Academic Discussion',
    questionType: 'writing',
    passage:
      "Professor Reyes: This week we are looking at urban transportation. Several cities have experimented with making buses and trains free for everyone. Supporters say free transit reduces traffic and helps low-income residents. Critics argue the money would be better spent improving service, such as running buses more often. What do you think: should public transportation be free? Why or why not?\n\nAmara: I think it should be free. When I lived with my aunt, she spent a large part of her income on bus fares. Free transit would give people like her more money for food and rent, and more riders would mean fewer cars on the road.\n\nLucas: I see Amara's point, but people don't avoid buses only because of the price. They avoid them because the buses are late and crowded. If a city removes fares without improving reliability, the service might get even worse.",
    prompt:
      "Your professor is teaching a class on urban planning. Write a post that responds to the professor's question and contributes to the discussion. Express and support your own opinion, and go beyond what the other students have said.",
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
  repeat(1, 'Please sign in at the front desk.', 'beginner', 10),
  repeat(2, 'Your student card also works as a library card.', 'beginner', 10),
  repeat(3, 'The shuttle to the north campus leaves every twenty minutes.', 'beginner', 12),
  repeat(4, 'If you need a locker, ask for a key at the equipment counter.', 'intermediate', 12),
  repeat(
    5,
    'The art gallery is closed on Mondays but stays open late on Thursdays.',
    'intermediate',
    12,
  ),
  repeat(
    6,
    'Remember to bring a photo ID and your confirmation number to the testing center.',
    'advanced',
    15,
  ),
  repeat(
    7,
    'Students who register for the workshop before Friday will receive a free copy of the handbook.',
    'advanced',
    15,
  ),
  interview(
    1,
    "Let's start with an easy one. How do you usually get to school or work, and do you enjoy the trip? Why or why not?",
    'beginner',
  ),
  interview(
    2,
    'Some people prefer to study alone, while others like to study in groups. Which do you prefer, and why?',
    'intermediate',
  ),
  interview(
    3,
    'Think about a time you had to learn how to use a new piece of technology. What was it, and how did you learn to use it?',
    'intermediate',
  ),
  interview(
    4,
    'Some people believe schools should spend more time teaching practical skills, such as managing money, and less time on traditional subjects. Do you agree or disagree? Explain your view.',
    'advanced',
  ),
]);

export const TOEFL_FT1_QUESTIONS: Question[] = [...READING, ...LISTENING, ...WRITING, ...SPEAKING];

const byTask = (qs: Question[], task: string) => qs.filter((q) => q.taskType === task);

export const TOEFL_FT1_FORM = defineForm({
  id: FORM_ID,
  examId: 'toefl',
  blueprintId: 'toefl-ibt-2026',
  title: 'TOEFL iBT Full-Length Mock Test 1',
  description:
    'A complete, timed practice test in the updated TOEFL iBT format: Reading (50 items), Listening (47), Writing (12) and Speaking (11). All content is original and written for this app.',
  kind: 'full-length',
  timingNote:
    'Official section times from ETS (Reading ~30, Listening ~29, Writing 23, Speaking 8 minutes). The real test is adaptive; this form is fixed.',
  unverified: ['Split of Read in Daily Life vs Academic Passage items (spec allows 5–15 each)'],
  segments: [
    {
      id: 'ft1-reading',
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
      id: 'ft1-listening',
      title: 'Listening',
      sectionId: 'listening',
      minutes: 29,
      note: 'Choose a Response (17), Conversations (10), Announcements (8), Academic Talks (12).',
      questions: LISTENING,
    },
    {
      id: 'ft1-writing',
      title: 'Writing',
      sectionId: 'writing',
      minutes: 23,
      note: 'Build a Sentence (10), Write an Email (1), Write for an Academic Discussion (1).',
      questions: WRITING,
    },
    {
      id: 'ft1-speaking',
      title: 'Speaking',
      sectionId: 'speaking',
      minutes: 8,
      note: 'Listen and Repeat (7), Take an Interview (4).',
      questions: SPEAKING,
    },
  ],
});
