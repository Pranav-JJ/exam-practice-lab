import type { Option } from '../../../domain/types';
import { choices, defineForm, defineQuestions, originalPassage } from '../../shared/define';
import { RUBRICS } from '../../shared/rubrics';

// IELTS Academic Full-Length Mock Test 1. Every script, passage and task here is original
// and written for this app; names, places and studies are fictional.

const FORM_ID = 'ielts-academic-ft1';
const d = { examId: 'ielts', blueprintId: 'ielts-academic' };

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

// ---------------------------------------------------------------------------
// Listening scripts
// ---------------------------------------------------------------------------

const L_PART1 = `Receptionist: Good afternoon, Lakeside Outdoor Centre, Owen speaking. How can I help?
Caller: Hello. I'm calling about your weekend kayaking courses. I'd like to book a place, if there's still room.
Receptionist: Certainly. Let me take some details. What's your name, please?
Caller: It's Clara Fenwick.
Receptionist: Could you spell the surname for me?
Caller: Yes, it's F-E-N-W-I-C-K.
Receptionist: Thank you. And a contact number?
Caller: My mobile is 07831 562 904.
Receptionist: So that's 07831 562 904. Lovely. Now, we run two courses at weekends: the Introductory course, for complete beginners, and the Improvers course, for people who've paddled before. Have you done any kayaking?
Caller: I tried it once on holiday years ago, but I've forgotten everything, so I'd better go for the Introductory one.
Receptionist: Good choice. That runs over one weekend, and at the moment we have spaces starting on the seventh of June and the fourteenth of June.
Caller: The seventh is my sister's wedding, so it'll have to be the fourteenth.
Receptionist: The fourteenth it is. The course normally costs ninety-five pounds, but because you're booking more than four weeks in advance, you get the early rate, which is eighty-five pounds.
Caller: That's great. Does that include equipment?
Receptionist: Yes. We provide the kayak, paddle, helmet and buoyancy aid, and a wetsuit if you need one. You just need to bring a towel and a pair of old trainers that you don't mind getting wet.
Caller: Should I bring lunch as well?
Receptionist: No, lunch is provided in our café, so there's no need.
Receptionist: Do you have any medical conditions or injuries our instructors should know about?
Caller: Well, I had a shoulder injury last year. It's much better now, but it can still get a bit stiff.
Receptionist: I'll make a note of that so the instructor can adjust the exercises for you. Will you be coming by car?
Caller: Yes, I will.
Receptionist: The main car park is often full at weekends, so please use the car park next to the boathouse. It's free for anyone on a course.
Caller: Next to the boathouse. Got it.
Receptionist: Can I ask how you heard about us?
Caller: I think I saw an advert in the local newspaper. No, actually, it was a leaflet I picked up at the library.
Receptionist: A leaflet, thanks. Finally, we'll send you a confirmation with a map. We normally send it by email. Is that all right?
Caller: I'd rather you sent it by post, if that's possible. I don't check my email very often.
Receptionist: No problem at all. Post it is. We look forward to seeing you on the fourteenth.`;

const L_PART2 = `Manager: Good evening, everyone, and thank you for coming to this open evening. My name's Hannah Brecon, and I'm the manager here at Millbrook Community Hub. As most of you know, the building has been closed for eighteen months while it was refurbished, so I'd like to tell you a little about what's changed before you look around.

The original building dates from the nineteen-sixties, when it was designed as a sports hall. Its biggest problem was never its size; it was simply that it cost a fortune to heat. So the main aim of the refurbishment was to cut the amount of energy we use. We've added insulation to the walls and the roof, and there are now solar panels on the south-facing side. We've also put in a lift, although that was something the law required rather than our main goal. The work was paid for partly by the town council, and local businesses contributed too, but by far the largest share of the money came from a national lottery grant.

Opening times are the same as before at weekends, but on weekdays we now stay open an hour later, until ten p.m., because so many of you asked for evening classes. Membership is still free for local residents. Rooms can be booked online or at reception, up to three months ahead, and for the first time there is a small charge for this, five pounds an hour, which helps us with running costs.

We're always grateful for volunteers. At the moment the café is fully staffed, and the gardening group actually has more helpers than it can use. The computer club is run by the library staff, so that's covered too. Where we really need people is on the reception desk, greeting visitors and answering questions, especially on Saturday mornings.

Now, let me show you where everything is. If you look at your plan, you're standing at the main entrance, with the reception desk on your right. The first room on your left as you walk up the corridor is the café, so you can pick up a drink on your way in. The second room on the left, just before the stairs, is the main hall, where most of the classes take place. Beyond the stairs, on the same side, is the quiet study room, which is ideal if you need somewhere to work. Going back to the right-hand side of the corridor: past reception, the next room on your right is the children's playroom. After that comes my office, which isn't open to the public. At the far end of the corridor, by the garden doors, there are two corner rooms. The one in the corner to your right as you face the garden is our new teaching kitchen, where we'll be running cookery courses. The room in the other corner, on your left by the garden doors, is the first-aid room.`;

const PLAN = `Ground-floor plan of Millbrook Community Hub (text version)

• The main entrance is in the middle of the south wall. A straight corridor runs north from the entrance to the garden doors in the north wall.
• West side of the corridor, from south to north: room A, room B, the staircase, room C.
• East side of the corridor, from south to north: the reception desk (beside the entrance), room D, room E.
• Beside the garden doors at the north end: room F (north-west corner) and room G (north-east corner).`;

const L_PART3 = `Tutor: Come in, Maya, Tomasz. So, you've sent me the draft of your project on food waste in the campus canteens. How do you feel it's going?
Maya: Better than we expected, actually. At the start we were worried we wouldn't get enough people to fill in our questionnaire.
Tomasz: But we ended up with over three hundred responses, which was far more than we needed.
Tutor: That's impressive. How did you manage it?
Maya: We put up posters first, but they didn't make much difference. We thought about asking lecturers to mention it in class, but we didn't have time to organise that in the end. What really worked was offering a free coffee voucher to anyone who completed it.
Tutor: Good thinking. Now, what was the most surprising finding for you?
Tomasz: I'd assumed most of the waste came from students taking more food than they wanted. But the biggest single cause was actually that the portions the canteen serves are too large. People simply can't finish them.
Maya: And we expected rice or meat to be left most often, but it was vegetables. Bread, on the other hand, was hardly wasted at all.
Tutor: Interesting. Did you talk to the catering staff?
Maya: Yes, the canteen manager. She was a bit defensive at first, but once she realised we weren't trying to criticise her team, she was really helpful. She even gave us access to the records of how much food is thrown away each day.
Tutor: That's excellent. What about your timetable? You've got four weeks left.
Tomasz: We think the main risk is the interviews. We still need to do five with kitchen staff, and they're very busy.
Tutor: Actually, I'd worry less about that. The staff interviews are optional. What concerns me more is that you haven't analysed the waste records yet. They're the core of your evidence, so that has to come first.
Maya: OK. Could we go through the draft section by section?
Tutor: Of course. Your introduction first.
Maya: We weren't sure whether it was too long.
Tutor: No, the length is fine, and it's clearly structured. In fact, it's one of the best-organised parts of the report.
Tomasz: What about the literature review?
Tutor: Hmm. You've only referred to three studies, and two of them are newspaper articles. You need to find more academic sources.
Maya: And the methodology?
Tutor: That's accurate, but you've included every single question from the survey in it. Put the full questionnaire at the back, in an appendix, and just summarise it here.
Tomasz: The results section was the hardest to write.
Tutor: I can tell. It doesn't need any more detail, but I checked your chart against your table and the percentages don't match. In the table, vegetables are thirty-eight per cent of the waste, but the chart shows thirty-three. You'll need to check your calculations.
Maya: And finally, the recommendations. Should we combine them with the conclusion?
Tutor: No, keep them separate. The ideas themselves are good, but you've written them as if you were sending a text message to a friend. "Canteens should totally ditch the massive plates" isn't the tone you want. Make them sound more academic.`;

const L_PART4 = `Lecturer: Good morning. Today I'm going to talk about a phenomenon known as the urban heat island. The term describes the way that cities tend to be noticeably warmer than the countryside that surrounds them. I'll look first at the causes, then at the effects, and finally at what cities are doing about it.

Let's start with causes. The first is the materials that cities are built from. Surfaces such as asphalt and concrete absorb heat from the sun during the day and release it slowly after sunset. This is why the difference between city and countryside temperatures is often greatest not in the afternoon, as you might expect, but at night.

The second cause is a lack of vegetation. In the countryside, plants release water vapour through their leaves, and this process cools the surrounding air, rather in the way that sweating cools the human body. Where fields and trees are replaced by buildings, that cooling effect is lost.

Third, there's the shape of the city itself. Tall buildings standing close together trap heat between them, and they also block the wind, which would otherwise carry warm air away. Finally, human activity adds heat directly: vehicles, factories and cooling systems all release waste heat into the streets.

So what are the effects? The most serious concern is health. During heatwaves, the elderly are particularly at risk, especially those who live alone. Higher temperatures also mean greater demand for electricity in summer, as people turn on fans and cooling systems, which in turn produces more waste heat. And there's an effect on water, too. When rain falls on hot pavements, it warms up before it drains into rivers, and this sudden rise in water temperature can harm fish.

Now, solutions. One of the simplest is the so-called cool roof. When roofs are painted white or another pale colour, they reflect sunlight instead of absorbing it, and buildings stay cooler inside. Green roofs, which are covered with plants, go further. As well as cooling the building, they absorb rain, which reduces flooding, and they provide a habitat for insects.

Many experts consider street trees to be the most cost-effective measure of all, because they provide shade as well as cooling the air. However, planners have to choose species carefully, since some trees need a great deal of water, which may be scarce during a hot summer.

I'll finish with a general point. The lesson from almost every project I've studied is that technology alone is not enough. Schemes succeed when local residents are involved from the start, for example in choosing where new trees are planted and in helping to look after them.`;

// ---------------------------------------------------------------------------
// Reading passages
// ---------------------------------------------------------------------------

const P1 = 'ielts-ft1-moss';
const P2 = 'ielts-ft1-school-start';
const P3 = 'ielts-ft1-boredom';

export const IELTS_FT1_PASSAGES = [
  originalPassage(
    P1,
    'The Quiet Success of Mosses',
    `A. Mosses are among the oldest groups of land plants, and they are found on every continent, including Antarctica. There are thought to be around twelve thousand species. Despite this, they are often overlooked, dismissed as the green fuzz on old walls or as weeds that spoil a lawn. Botanists who specialise in them, known as bryologists, argue that mosses deserve far more attention than they usually receive.

B. Unlike most familiar plants, mosses have no true roots. Instead, they anchor themselves with thin, hair-like structures called rhizoids, which hold the plant in place but play almost no part in taking up water. Mosses absorb water and nutrients directly through their leaves, which in many species are only a single cell thick. This is why mosses are most common in damp, shady places, and why many species can grow on bare rock or tree bark, where there is no soil at all.

C. Mosses also lack the internal vessels that carry water through larger plants. As a result, they cannot grow tall, and most species are only a few centimetres high. What they lack in height, however, they make up for in endurance. Many mosses can survive being dried out almost completely. In this state their cells simply stop working, and the plant may look brown and lifeless for months. When rain returns, the moss rehydrates and can begin to photosynthesise again within hours.

D. Mosses also reproduce in an unusual way. Rather than producing seeds, they release tiny spores, which are carried away by the wind. Many species can also reproduce when small fragments break off and grow into new plants. This ability to spread from fragments helps to explain how mosses so quickly colonise new surfaces, from roofs to ground left bare after a landslide.

E. One group of mosses, known as sphagnum, is of particular importance. Sphagnum can hold many times its own dry weight in water, and it helps to create the acidic, waterlogged conditions in which peat forms. Because dead plant material decays extremely slowly in these conditions, peat bogs store vast quantities of carbon. Although peatlands cover only around three per cent of the world's land surface, they are estimated to hold more carbon than all of the world's forests combined. When bogs are drained for farming, or when peat is dug up for use as fuel, much of this carbon is released into the atmosphere.

F. People have found practical uses for mosses for centuries. The absorbency of sphagnum made it a valuable material for wound dressings, and it was collected in large quantities for this purpose during the First World War, when cotton was in short supply. Mosses have also been used to stuff mattresses, to fill gaps in the walls of houses and, in some traditions, to line babies' cradles. More recently, gardeners in several countries have begun to grow moss lawns, which need no mowing or fertiliser once they are established.

G. Scientists are now exploring the value of mosses as indicators of environmental health. Because mosses take in water and nutrients from the air and rain rather than from the soil, they also absorb pollutants such as heavy metals. By analysing moss samples collected over many years, researchers can track changes in air quality in a particular area. Some cities have even experimented with "moss walls" designed to trap fine dust from traffic, although whether such walls are effective on a large scale has yet to be proven.`,
  ),
  originalPassage(
    P2,
    'Should School Start Later?',
    `A. For many teenagers, the alarm clock is the enemy. Parents complain that their adolescent children cannot get out of bed in the morning, and teachers report pupils yawning through first-period lessons. For a long time, this was put down to laziness, or to late nights spent in front of screens. Over the past few decades, however, sleep researchers have built up a rather different picture.

B. During adolescence, the body's internal clock shifts. The hormone melatonin, which makes people feel sleepy, begins to be released later in the evening than it is in younger children or in adults. As a result, many teenagers genuinely find it hard to fall asleep before eleven o'clock at night. "This is a biological change, not a choice," says Dr Ingrid Solberg, a sleep scientist who has studied the sleep patterns of more than two thousand secondary-school students. "Asking a fifteen-year-old to be alert at eight in the morning is, for their body, rather like asking an adult to be alert at five."

C. Teenagers still need between eight and ten hours of sleep a night, so a late bedtime combined with an early start leaves many of them chronically short of sleep. The consequences go beyond tiredness. Studies have linked insufficient sleep in adolescents to poorer concentration and memory, low mood and a higher risk of accidents, including among young drivers. Professor Marcus Oduya, an education researcher, points out that lack of sleep also affects how pupils behave. "Tired students are more irritable and less able to control their emotions," he says. "Some problems that schools treat as discipline issues may in fact be sleep issues."

D. A number of school districts have experimented with later start times, and the results have generally been encouraging. In one well-documented trial, a group of secondary schools moved the start of the school day from 8.00 to 8.50 a.m. Over the following two years, attendance improved and fewer students arrived late. Students reported sleeping longer on school nights rather than simply staying up later, which had been a concern for many parents. Exam results also rose slightly, although the researchers were careful to point out that other changes at the schools may have contributed.

E. Despite such findings, later start times remain unusual. The obstacles are largely practical. School buses are often shared between primary and secondary schools, so changing one timetable affects the other. Sports clubs and other after-school activities would finish later, leaving less daylight for outdoor training in winter. Many families rely on older children to look after younger brothers and sisters in the afternoon, and working parents worry about who will supervise teenagers in the morning. Dr Leila Farahani, who has advised local governments on school reform, believes these concerns are real but manageable. "Every school that has made the change faced the same list of objections," she says. "What made the difference was consulting families early, rather than presenting them with a decision that had already been made."

F. Not everyone is convinced that later starts are the answer. Some researchers argue that the problem could be reduced more cheaply by teaching students about sleep and by limiting the use of phones in bedrooms. Others suggest that if school starts later, teenagers will simply go to bed later still. Dr Solberg rejects this last view. "The evidence so far suggests that most teenagers use the extra time to sleep," she says. "But I accept that no timetable will help if pupils spend half the night on their phones. Education about sleep and later start times should go together."`,
  ),
  originalPassage(
    P3,
    'In Praise of Boredom',
    `A. There was a time when boredom was an ordinary part of life. Waiting for a bus, sitting in a doctor's waiting room or enduring a long car journey, people had little choice but to let their minds wander. Today, such moments have almost disappeared. A smartphone offers an endless supply of messages, news and videos, and most of us reach for it the moment we have nothing to do. It is tempting to see this as progress. Why should anyone put up with boredom when it can so easily be avoided? I want to argue that something valuable is being lost.

B. It is worth being clear about what boredom is. It is not the same as relaxation, which is pleasant, nor is it simply having nothing to do. Boredom is an uncomfortable feeling: the sense that we want to be engaged in something satisfying but cannot find it. Psychologists have sometimes described it as a signal, much like hunger or pain, which tells us that our current situation is not meeting our needs. Seen this way, boredom is not a problem to be removed but something to be listened to.

C. What happens when we ignore it? The immediate discomfort goes away, but so does the push to change something. A person who is bored at work might, if they stayed with the feeling, begin to ask whether the job really suits them, or start to imagine a new project. The same person who fills every idle minute with a screen is less likely to arrive at such questions. In this sense, constant distraction may keep people in situations that they would otherwise try to improve.

D. There is also a connection between boredom and creativity, though it is easy to overstate. Several small experiments have found that people who first complete a dull task, such as copying out long lists of numbers, go on to produce more ideas in a creative test than people who have not been bored. The usual explanation is that a bored mind begins to daydream, and that daydreaming allows unexpected connections to form. These studies are interesting, but they involved small groups of participants and short tasks, and I would not claim that boredom will turn anyone into an artist. What they do suggest is that a mind with nothing to do is not necessarily idle.

E. Children are a special case. Many parents feel that a bored child is a sign of failure on their part, and they respond by filling the school holidays with clubs, lessons and organised trips. There are good reasons to offer children rich experiences. Yet teachers and play specialists often observe that children who are given unstructured time eventually invent their own games, build things and tell stories. These activities teach them to rely on their own resources, a skill that is hard to learn when every hour is planned by adults.

F. None of this means that we should seek out boredom for its own sake, or throw our phones away. Some boredom is simply unpleasant and serves no purpose, as anyone who has done highly repetitive work for long periods will know. Chronic boredom has also been linked to a range of problems, from overeating to risky behaviour. The point is rather that the occasional experience of having nothing to do is not an emergency. Before reaching for a device, we might try waiting a few minutes to see where our thoughts lead.

G. Some technology companies have begun to offer features that limit how long we can spend on certain apps. These are welcome, but they treat the problem as one of self-control. I suspect that the deeper change needed is one of attitude: learning to see an empty moment not as time wasted but as time available. That shift costs nothing, and it may give us back something we did not realise we had lost.`,
  ),
];

const HEADINGS: Option[] = [
  { id: 'i', text: 'i. The history of the school timetable' },
  { id: 'ii', text: 'ii. Results of moving the school day later' },
  { id: 'iii', text: 'iii. A familiar complaint seen in a new light' },
  { id: 'iv', text: 'iv. Doubts about whether later starts are the best solution' },
  { id: 'v', text: 'v. Effects of too little sleep beyond feeling tired' },
  { id: 'vi', text: 'vi. The role of diet in teenage sleep' },
  { id: 'vii', text: "vii. How the body's clock changes in the teenage years" },
  { id: 'viii', text: 'viii. Reasons why few schools have made the change' },
  { id: 'ix', text: 'ix. Pressure on teachers to improve exam results' },
];
const HEADING_PROMPT = (p: string) =>
  `Questions 14–19. The reading passage has six paragraphs, A–F. Choose the correct heading from the list. There are more headings than paragraphs, and each heading can be used only once.\n\nWhich heading best fits paragraph ${p}?`;

const RESEARCHERS: Option[] = [
  { id: 'A', text: 'A. Dr Ingrid Solberg' },
  { id: 'B', text: 'B. Professor Marcus Oduya' },
  { id: 'C', text: 'C. Dr Leila Farahani' },
];
const FEATURE_PROMPT = (s: string) =>
  `Questions 20–23. Match the statement with the correct person, A, B or C. You may use any letter more than once.\n\n${s}`;

const SECTIONS_OPTIONS: Option[] = [
  { id: 'A', text: 'A. needs more detail' },
  { id: 'B', text: 'B. contains a mistake in the figures' },
  { id: 'C', text: 'C. is well organised' },
  { id: 'D', text: 'D. should move some material to an appendix' },
  { id: 'E', text: 'E. needs more academic sources' },
  { id: 'F', text: 'F. is written in a style that is too informal' },
  { id: 'G', text: 'G. should be combined with another section' },
];
const SECTION_PROMPT = (s: string) =>
  `Questions 26–30. What comment does the tutor make about each section of the students' report? Choose the correct letter, A–G. There are more comments than sections.\n\n${s}`;

const PLAN_OPTIONS = letters('A', 'B', 'C', 'D', 'E', 'F', 'G');
const PLAN_PROMPT = (room: string) =>
  `Questions 16–20. Label the plan. Choose the correct letter, A–G.\n\n${room}`;

// Reservation applied to every item; it keeps this mock unseen in random practice.
const r = { reservedForForm: FORM_ID };

export const IELTS_FT1_QUESTIONS = defineQuestions(d, [
  // ------------------------------- Listening Part 1 -------------------------------
  {
    ...r,
    id: 'ielts-ft1-l01',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'fill-blank',
    audioScript: L_PART1,
    prompt:
      'Part 1, Questions 1–10. Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.\n\nLakeside Outdoor Centre — course booking\nName: Clara ______',
    acceptedAnswers: ['Fenwick'],
    explanation: 'The caller spells her surname: F-E-N-W-I-C-K.',
    difficulty: 'beginner',
    skills: ['form completion', 'spelling'],
  },
  {
    ...r,
    id: 'ielts-ft1-l02',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'fill-blank',
    audioScript: L_PART1,
    prompt: 'Complete the form. Write ONE WORD AND/OR A NUMBER.\n\nMobile number: ______',
    acceptedAnswers: ['07831 562 904', '07831562904', '07831 562904'],
    explanation: 'The caller gives "07831 562 904" and the receptionist repeats it.',
    difficulty: 'beginner',
    skills: ['form completion', 'numbers and letters'],
  },
  {
    ...r,
    id: 'ielts-ft1-l03',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'fill-blank',
    audioScript: L_PART1,
    prompt: 'Complete the form. Write ONE WORD AND/OR A NUMBER.\n\nCourse: ______ course',
    acceptedAnswers: ['Introductory'],
    explanation:
      'She has "forgotten everything", so she chooses "the Introductory one" rather than the Improvers course.',
    difficulty: 'intermediate',
    skills: ['form completion', 'detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-l04',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'fill-blank',
    audioScript: L_PART1,
    prompt: 'Complete the form. Write ONE WORD AND/OR A NUMBER.\n\nStart date: ______ June',
    acceptedAnswers: ['14', '14th', 'fourteenth'],
    explanation:
      'The seventh is her sister\'s wedding, "so it\'ll have to be the fourteenth". The seventh is a distractor.',
    difficulty: 'intermediate',
    skills: ['form completion', 'numbers and letters'],
  },
  {
    ...r,
    id: 'ielts-ft1-l05',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'numeric',
    audioScript: L_PART1,
    prompt: 'Complete the form. Write A NUMBER.\n\nPrice (early rate): £ ______',
    acceptedAnswers: ['85'],
    explanation:
      'The normal price is £95, but booking more than four weeks ahead gives "the early rate, which is eighty-five pounds".',
    difficulty: 'intermediate',
    skills: ['form completion', 'numbers and letters'],
  },
  {
    ...r,
    id: 'ielts-ft1-l06',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'fill-blank',
    audioScript: L_PART1,
    prompt:
      'Complete the form. Write ONE WORD AND/OR A NUMBER.\n\nBring: a ______ and a pair of old trainers',
    acceptedAnswers: ['towel'],
    explanation:
      '"You just need to bring a towel and a pair of old trainers." Equipment and lunch are provided.',
    difficulty: 'beginner',
    skills: ['form completion', 'detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-l07',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'fill-blank',
    audioScript: L_PART1,
    prompt:
      'Complete the form. Write ONE WORD AND/OR A NUMBER.\n\nMedical note: previous ______ injury',
    acceptedAnswers: ['shoulder'],
    explanation: '"I had a shoulder injury last year."',
    difficulty: 'beginner',
    skills: ['form completion', 'detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-l08',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'fill-blank',
    audioScript: L_PART1,
    prompt:
      'Complete the form. Write ONE WORD AND/OR A NUMBER.\n\nParking: use the car park next to the ______',
    acceptedAnswers: ['boathouse'],
    explanation:
      'The main car park is often full, so she should "use the car park next to the boathouse".',
    difficulty: 'intermediate',
    skills: ['form completion', 'spelling'],
  },
  {
    ...r,
    id: 'ielts-ft1-l09',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'fill-blank',
    audioScript: L_PART1,
    prompt:
      'Complete the form. Write ONE WORD AND/OR A NUMBER.\n\nHeard about the centre from: a ______',
    acceptedAnswers: ['leaflet'],
    explanation:
      'She first mentions a newspaper advert but corrects herself: "No, actually, it was a leaflet I picked up at the library."',
    difficulty: 'intermediate',
    skills: ['form completion', 'detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-l10',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'fill-blank',
    audioScript: L_PART1,
    prompt: 'Complete the form. Write ONE WORD AND/OR A NUMBER.\n\nSend confirmation by: ______',
    acceptedAnswers: ['post'],
    explanation:
      'Email is the usual method, but she says "I\'d rather you sent it by post", and the receptionist agrees.',
    difficulty: 'intermediate',
    skills: ['form completion', 'detail'],
  },

  // ------------------------------- Listening Part 2 -------------------------------
  {
    ...r,
    id: 'ielts-ft1-l11',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART2,
    prompt:
      'Part 2, Questions 11–15. Choose the correct letter.\n\nWhat was the main aim of the refurbishment of Millbrook Community Hub?',
    options: choices(
      'to make the building larger',
      'to reduce the amount of energy used',
      'to improve access with a lift',
      'to add new sports facilities',
    ),
    correctAnswer: 'b',
    explanation:
      '"The main aim of the refurbishment was to cut the amount of energy we use." The lift was a legal requirement "rather than our main goal", and size "was never" the problem.',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-l12',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART2,
    prompt: 'Choose the correct letter.\n\nMost of the money for the work came from',
    options: choices(
      'the town council.',
      'local businesses.',
      'a national lottery grant.',
      'membership fees.',
    ),
    correctAnswer: 'c',
    explanation:
      'The council and businesses contributed, "but by far the largest share of the money came from a national lottery grant".',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-l13',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART2,
    prompt: 'Choose the correct letter.\n\nWhat has changed about the opening hours?',
    options: choices(
      'The hub now opens earlier at weekends.',
      'The hub now closes later on weekdays.',
      'The hub is now open on Sundays.',
      'The hub now closes at lunchtime.',
    ),
    correctAnswer: 'b',
    explanation:
      'Weekend times "are the same as before, but on weekdays we now stay open an hour later, until ten p.m."',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-l14',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART2,
    prompt: 'Choose the correct letter.\n\nWhat does the manager say about booking rooms?',
    options: choices(
      'Rooms must be booked at least three months ahead.',
      'Only members may book rooms.',
      'There is now a charge for booking.',
      'Rooms can only be booked online.',
    ),
    correctAnswer: 'c',
    explanation:
      '"For the first time there is a small charge for this, five pounds an hour." Rooms can be booked online or at reception, "up to" (not at least) three months ahead.',
    difficulty: 'advanced',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-l15',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART2,
    prompt: 'Choose the correct letter.\n\nVolunteers are most needed to',
    options: choices(
      'work in the café.',
      'help in the garden.',
      'teach computer skills.',
      'welcome visitors at reception.',
    ),
    correctAnswer: 'd',
    explanation:
      'The café is fully staffed, the garden group has too many helpers and the library runs the computer club. "Where we really need people is on the reception desk."',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-l16',
    sectionId: 'listening',
    taskType: 'Plan labelling',
    questionType: 'single-choice',
    audioScript: L_PART2,
    passage: PLAN,
    prompt: PLAN_PROMPT('Main hall'),
    options: PLAN_OPTIONS,
    correctAnswer: 'B',
    explanation:
      '"The second room on the left, just before the stairs, is the main hall." On the west side, B is the second room, just before the staircase.',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-l17',
    sectionId: 'listening',
    taskType: 'Plan labelling',
    questionType: 'single-choice',
    audioScript: L_PART2,
    passage: PLAN,
    prompt: PLAN_PROMPT("Children's playroom"),
    options: PLAN_OPTIONS,
    correctAnswer: 'D',
    explanation:
      '"Past reception, the next room on your right is the children\'s playroom." D is the first room after the reception desk on the east side.',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-l18',
    sectionId: 'listening',
    taskType: 'Plan labelling',
    questionType: 'single-choice',
    audioScript: L_PART2,
    passage: PLAN,
    prompt: PLAN_PROMPT('Quiet study room'),
    options: PLAN_OPTIONS,
    correctAnswer: 'C',
    explanation:
      '"Beyond the stairs, on the same side, is the quiet study room." C is the west-side room beyond the staircase.',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-l19',
    sectionId: 'listening',
    taskType: 'Plan labelling',
    questionType: 'single-choice',
    audioScript: L_PART2,
    passage: PLAN,
    prompt: PLAN_PROMPT('Teaching kitchen'),
    options: PLAN_OPTIONS,
    correctAnswer: 'G',
    explanation:
      'The kitchen is "in the corner to your right as you face the garden". Facing north, right is east, so it is G (north-east corner).',
    difficulty: 'advanced',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-l20',
    sectionId: 'listening',
    taskType: 'Plan labelling',
    questionType: 'single-choice',
    audioScript: L_PART2,
    passage: PLAN,
    prompt: PLAN_PROMPT('First-aid room'),
    options: PLAN_OPTIONS,
    correctAnswer: 'F',
    explanation:
      'The first-aid room is "in the other corner, on your left by the garden doors", which is F (north-west corner). A is the café and E the manager\'s office.',
    difficulty: 'advanced',
    skills: ['detail'],
  },

  // ------------------------------- Listening Part 3 -------------------------------
  {
    ...r,
    id: 'ielts-ft1-l21',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART3,
    prompt:
      'Part 3, Questions 21–25. Choose the correct letter.\n\nHow did the students get so many responses to their questionnaire?',
    options: choices(
      'by putting up posters',
      'by asking lecturers to mention it in class',
      'by offering a free coffee voucher',
      'by advertising it on social media',
    ),
    correctAnswer: 'c',
    explanation:
      'Posters "didn\'t make much difference" and they never organised the lecturer idea. "What really worked was offering a free coffee voucher."',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-l22',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART3,
    prompt:
      'Choose the correct letter.\n\nAccording to the survey, the main cause of food waste was that',
    options: choices(
      'students took more food than they wanted.',
      'the portions served were too large.',
      'the food was of poor quality.',
      'food was kept beyond its use-by date.',
    ),
    correctAnswer: 'b',
    explanation:
      'Tomasz had assumed students took too much, "but the biggest single cause was actually that the portions the canteen serves are too large".',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-l23',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART3,
    prompt: 'Choose the correct letter.\n\nWhich food was left most often?',
    options: choices('rice', 'meat', 'vegetables', 'bread'),
    correctAnswer: 'c',
    explanation:
      '"We expected rice or meat to be left most often, but it was vegetables." Bread "was hardly wasted at all".',
    difficulty: 'beginner',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-l24',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART3,
    prompt:
      'Choose the correct letter.\n\nHow did the canteen manager eventually respond to the project?',
    options: choices(
      'She was uninterested in it.',
      'She was very cooperative.',
      "She criticised the students' methods.",
      'She remained suspicious of it.',
    ),
    correctAnswer: 'b',
    explanation:
      'She was "a bit defensive at first", but then "really helpful" and gave access to the waste records.',
    difficulty: 'intermediate',
    skills: ['speaker attitude'],
  },
  {
    ...r,
    id: 'ielts-ft1-l25',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART3,
    prompt: 'Choose the correct letter.\n\nWhat does the tutor think the students should do first?',
    options: choices(
      'arrange interviews with kitchen staff',
      'analyse the daily waste records',
      'redesign the questionnaire',
      'write the conclusion',
    ),
    correctAnswer: 'b',
    explanation:
      'The interviews "are optional". The records "are the core of your evidence, so that has to come first".',
    difficulty: 'intermediate',
    skills: ['speaker attitude', 'detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-l26',
    sectionId: 'listening',
    taskType: 'Matching',
    questionType: 'single-choice',
    audioScript: L_PART3,
    prompt: SECTION_PROMPT('Introduction'),
    options: SECTIONS_OPTIONS,
    correctAnswer: 'C',
    explanation:
      '"It\'s clearly structured. In fact, it\'s one of the best-organised parts of the report." The length is fine.',
    difficulty: 'intermediate',
    skills: ['matching features', 'speaker attitude'],
  },
  {
    ...r,
    id: 'ielts-ft1-l27',
    sectionId: 'listening',
    taskType: 'Matching',
    questionType: 'single-choice',
    audioScript: L_PART3,
    prompt: SECTION_PROMPT('Literature review'),
    options: SECTIONS_OPTIONS,
    correctAnswer: 'E',
    explanation:
      'Only three studies, two of them newspaper articles: "You need to find more academic sources."',
    difficulty: 'intermediate',
    skills: ['matching features'],
  },
  {
    ...r,
    id: 'ielts-ft1-l28',
    sectionId: 'listening',
    taskType: 'Matching',
    questionType: 'single-choice',
    audioScript: L_PART3,
    prompt: SECTION_PROMPT('Methodology'),
    options: SECTIONS_OPTIONS,
    correctAnswer: 'D',
    explanation:
      '"Put the full questionnaire at the back, in an appendix, and just summarise it here."',
    difficulty: 'intermediate',
    skills: ['matching features'],
  },
  {
    ...r,
    id: 'ielts-ft1-l29',
    sectionId: 'listening',
    taskType: 'Matching',
    questionType: 'single-choice',
    audioScript: L_PART3,
    prompt: SECTION_PROMPT('Results'),
    options: SECTIONS_OPTIONS,
    correctAnswer: 'B',
    explanation:
      'It "doesn\'t need any more detail" (ruling out A), but the chart shows 33% where the table shows 38%: "check your calculations".',
    difficulty: 'advanced',
    skills: ['matching features'],
  },
  {
    ...r,
    id: 'ielts-ft1-l30',
    sectionId: 'listening',
    taskType: 'Matching',
    questionType: 'single-choice',
    audioScript: L_PART3,
    prompt: SECTION_PROMPT('Recommendations'),
    options: SECTIONS_OPTIONS,
    correctAnswer: 'F',
    explanation:
      'The tutor rejects combining them with the conclusion (G) and says they read like "a text message to a friend": "Make them sound more academic."',
    difficulty: 'advanced',
    skills: ['matching features'],
  },

  // ------------------------------- Listening Part 4 -------------------------------
  ...(
    [
      [
        'l31',
        'The temperature difference between city and countryside is often greatest at ______.',
        ['night'],
        '"The difference … is often greatest not in the afternoon, as you might expect, but at night."',
        'intermediate',
      ],
      [
        'l32',
        'Plants cool the air by releasing water ______ through their leaves.',
        ['vapour', 'vapor'],
        '"Plants release water vapour through their leaves." The American spelling "vapor" is also accepted.',
        'intermediate',
      ],
      [
        'l33',
        'Tall buildings trap heat and block the ______.',
        ['wind'],
        'Tall buildings "block the wind, which would otherwise carry warm air away".',
        'beginner',
      ],
      [
        'l34',
        'During heatwaves, the ______ are particularly at risk.',
        ['elderly'],
        '"During heatwaves, the elderly are particularly at risk."',
        'intermediate',
      ],
      [
        'l35',
        'Summer brings greater demand for ______.',
        ['electricity'],
        '"Higher temperatures also mean greater demand for electricity in summer."',
        'intermediate',
      ],
      [
        'l36',
        'Rain that warms up on hot pavements can harm ______ in rivers.',
        ['fish'],
        'The sudden rise in river temperature "can harm fish".',
        'beginner',
      ],
      [
        'l37',
        'Cool roofs are painted a pale colour so that they ______ sunlight.',
        ['reflect'],
        'Pale roofs "reflect sunlight instead of absorbing it".',
        'intermediate',
      ],
      [
        'l38',
        'Green roofs absorb rain, which reduces ______.',
        ['flooding'],
        'Green roofs "absorb rain, which reduces flooding".',
        'intermediate',
      ],
      [
        'l39',
        'When choosing street trees, planners must consider how much ______ each species needs.',
        ['water'],
        '"Some trees need a great deal of water, which may be scarce during a hot summer."',
        'advanced',
      ],
      [
        'l40',
        'Schemes succeed when local ______ are involved from the start.',
        ['residents'],
        '"Schemes succeed when local residents are involved from the start."',
        'advanced',
      ],
    ] as const
  ).map(([n, note, answers, explanation, difficulty], i) => ({
    ...r,
    id: `ielts-ft1-${n}`,
    sectionId: 'listening',
    taskType: 'Note completion',
    questionType: 'fill-blank' as const,
    audioScript: L_PART4,
    prompt: `${i === 0 ? 'Part 4, Questions 31–40. ' : ''}Complete the notes. Write ONE WORD ONLY for each answer.\n\nUrban heat islands\n${note}`,
    acceptedAnswers: [...answers],
    explanation,
    difficulty,
    skills: ['sentence completion', 'detail'],
  })),

  // ------------------------------- Reading Passage 1 -------------------------------
  {
    ...r,
    id: 'ielts-ft1-r01',
    sectionId: 'reading',
    taskType: 'True/False/Not Given',
    passageId: P1,
    questionType: 'true-false',
    prompt:
      'Questions 1–7. Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.\n\nMosses grow on every continent.',
    options: TFNG,
    correctAnswer: 'true',
    explanation: 'Paragraph A: mosses "are found on every continent, including Antarctica".',
    difficulty: 'beginner',
    skills: ['true false not given'],
  },
  {
    ...r,
    id: 'ielts-ft1-r02',
    sectionId: 'reading',
    taskType: 'True/False/Not Given',
    passageId: P1,
    questionType: 'true-false',
    prompt: 'Rhizoids are the main way in which mosses take in water.',
    options: TFNG,
    correctAnswer: 'false',
    explanation:
      'Paragraph B: rhizoids "play almost no part in taking up water"; mosses absorb water "directly through their leaves".',
    difficulty: 'intermediate',
    skills: ['true false not given'],
  },
  {
    ...r,
    id: 'ielts-ft1-r03',
    sectionId: 'reading',
    taskType: 'True/False/Not Given',
    passageId: P1,
    questionType: 'true-false',
    prompt: 'Moss lawns are more expensive to establish than grass lawns.',
    options: TFNG,
    correctAnswer: 'not-given',
    explanation:
      'Paragraph F says moss lawns need no mowing or fertiliser once established, but the cost of establishing them is never compared with grass.',
    difficulty: 'advanced',
    skills: ['true false not given'],
  },
  {
    ...r,
    id: 'ielts-ft1-r04',
    sectionId: 'reading',
    taskType: 'True/False/Not Given',
    passageId: P1,
    questionType: 'true-false',
    prompt: 'A moss that has turned brown after drying out can never recover.',
    options: TFNG,
    correctAnswer: 'false',
    explanation:
      'Paragraph C: a dried moss "may look brown and lifeless for months", but when rain returns it "rehydrates and can begin to photosynthesise again".',
    difficulty: 'intermediate',
    skills: ['true false not given'],
  },
  {
    ...r,
    id: 'ielts-ft1-r05',
    sectionId: 'reading',
    taskType: 'True/False/Not Given',
    passageId: P1,
    questionType: 'true-false',
    prompt: 'Moss spores can remain alive for more than a hundred years.',
    options: TFNG,
    correctAnswer: 'not-given',
    explanation:
      'Paragraph D says spores are carried by the wind, but nothing is said about how long they survive.',
    difficulty: 'intermediate',
    skills: ['true false not given'],
  },
  {
    ...r,
    id: 'ielts-ft1-r06',
    sectionId: 'reading',
    taskType: 'True/False/Not Given',
    passageId: P1,
    questionType: 'true-false',
    prompt:
      'Sphagnum was used to dress wounds during the First World War partly because cotton was scarce.',
    options: TFNG,
    correctAnswer: 'true',
    explanation:
      'Paragraph F: it was collected for wound dressings "during the First World War, when cotton was in short supply".',
    difficulty: 'intermediate',
    skills: ['true false not given'],
  },
  {
    ...r,
    id: 'ielts-ft1-r07',
    sectionId: 'reading',
    taskType: 'True/False/Not Given',
    passageId: P1,
    questionType: 'true-false',
    prompt: 'It has been proven that moss walls reduce dust pollution across large urban areas.',
    options: TFNG,
    correctAnswer: 'false',
    explanation:
      'Paragraph G: whether such walls "are effective on a large scale has yet to be proven", which contradicts the statement.',
    difficulty: 'advanced',
    skills: ['true false not given'],
  },
  ...(
    [
      [
        'r08',
        'Sphagnum helps to create acidic, waterlogged conditions in which ______ forms.',
        ['peat'],
        'Paragraph E: "the acidic, waterlogged conditions in which peat forms".',
        'intermediate',
      ],
      [
        'r09',
        'Because dead plant material decays so slowly, peat bogs store large amounts of ______.',
        ['carbon'],
        'Paragraph E: "peat bogs store vast quantities of carbon".',
        'beginner',
      ],
      [
        'r10',
        'This is released when bogs are drained for farming or when peat is used as ______.',
        ['fuel'],
        'Paragraph E: "when peat is dug up for use as fuel, much of this carbon is released".',
        'intermediate',
      ],
      [
        'r11',
        'Because they take in water from the air and rain, mosses absorb pollutants such as ______.',
        ['heavy metals'],
        'Paragraph G: "they also absorb pollutants such as heavy metals".',
        'intermediate',
      ],
      [
        'r12',
        'Researchers track changes in air quality by analysing moss ______ collected over many years.',
        ['samples'],
        'Paragraph G: "By analysing moss samples collected over many years".',
        'intermediate',
      ],
      [
        'r13',
        'Moss walls in some cities are designed to trap fine ______ from traffic.',
        ['dust'],
        'Paragraph G: "moss walls designed to trap fine dust from traffic".',
        'beginner',
      ],
    ] as const
  ).map(([n, sentence, answers, explanation, difficulty], i) => ({
    ...r,
    id: `ielts-ft1-${n}`,
    sectionId: 'reading',
    taskType: 'Summary completion',
    passageId: P1,
    questionType: 'fill-blank' as const,
    prompt: `${i === 0 ? 'Questions 8–13. ' : ''}Complete the summary. Write NO MORE THAN TWO WORDS from the passage for each answer.\n\n${sentence}`,
    acceptedAnswers: [...answers],
    explanation,
    difficulty,
    skills: ['summary completion', 'detail'],
  })),

  // ------------------------------- Reading Passage 2 -------------------------------
  ...(
    [
      [
        'r14',
        'A',
        'iii',
        'Paragraph A describes the old complaint that teenagers are lazy and says researchers now have "a rather different picture".',
      ],
      [
        'r15',
        'B',
        'vii',
        'Paragraph B explains that "during adolescence, the body\'s internal clock shifts", with melatonin released later.',
      ],
      [
        'r16',
        'C',
        'v',
        'Paragraph C: "The consequences go beyond tiredness": concentration, mood, accidents and behaviour.',
      ],
      [
        'r17',
        'D',
        'ii',
        'Paragraph D reports a trial moving the start from 8.00 to 8.50 and its outcomes. Exam results are only a minor detail, so ix does not fit.',
      ],
      [
        'r18',
        'E',
        'viii',
        'Paragraph E: "later start times remain unusual. The obstacles are largely practical."',
      ],
      [
        'r19',
        'F',
        'iv',
        'Paragraph F: "Not everyone is convinced that later starts are the answer."',
      ],
    ] as const
  ).map(([n, para, answer, explanation]) => ({
    ...r,
    id: `ielts-ft1-${n}`,
    sectionId: 'reading',
    taskType: 'Matching headings',
    passageId: P2,
    questionType: 'single-choice' as const,
    prompt: HEADING_PROMPT(para),
    options: HEADINGS,
    correctAnswer: answer,
    explanation,
    difficulty: 'intermediate' as const,
    skills: ['matching headings', 'main idea'],
  })),
  {
    ...r,
    id: 'ielts-ft1-r20',
    sectionId: 'reading',
    taskType: 'Matching features',
    passageId: P2,
    questionType: 'single-choice',
    prompt: FEATURE_PROMPT(
      'Some behaviour problems in school may actually be caused by lack of sleep.',
    ),
    options: RESEARCHERS,
    correctAnswer: 'B',
    explanation:
      'Paragraph C, Professor Oduya: "Some problems that schools treat as discipline issues may in fact be sleep issues."',
    difficulty: 'intermediate',
    skills: ['matching features'],
  },
  {
    ...r,
    id: 'ielts-ft1-r21',
    sectionId: 'reading',
    taskType: 'Matching features',
    passageId: P2,
    questionType: 'single-choice',
    prompt: FEATURE_PROMPT(
      'Involving families at an early stage helps schools to introduce change.',
    ),
    options: RESEARCHERS,
    correctAnswer: 'C',
    explanation:
      'Paragraph E, Dr Farahani: "What made the difference was consulting families early."',
    difficulty: 'intermediate',
    skills: ['matching features'],
  },
  {
    ...r,
    id: 'ielts-ft1-r22',
    sectionId: 'reading',
    taskType: 'Matching features',
    passageId: P2,
    questionType: 'single-choice',
    prompt: FEATURE_PROMPT('A later start should be combined with teaching students about sleep.'),
    options: RESEARCHERS,
    correctAnswer: 'A',
    explanation:
      'Paragraph F, Dr Solberg: "Education about sleep and later start times should go together."',
    difficulty: 'advanced',
    skills: ['matching features'],
  },
  {
    ...r,
    id: 'ielts-ft1-r23',
    sectionId: 'reading',
    taskType: 'Matching features',
    passageId: P2,
    questionType: 'single-choice',
    prompt: FEATURE_PROMPT("Teenagers' difficulty with early mornings has a physical cause."),
    options: RESEARCHERS,
    correctAnswer: 'A',
    explanation: 'Paragraph B, Dr Solberg: "This is a biological change, not a choice."',
    difficulty: 'intermediate',
    skills: ['matching features'],
  },
  {
    ...r,
    id: 'ielts-ft1-r24',
    sectionId: 'reading',
    taskType: 'Multiple choice',
    passageId: P2,
    questionType: 'single-choice',
    prompt:
      'Questions 24–26. Choose the correct letter.\n\nIn the trial described in paragraph D, students',
    options: choices(
      'went to bed much later than before.',
      'slept for longer on school nights.',
      'attended school less regularly.',
      'achieved much better exam results.',
    ),
    correctAnswer: 'b',
    explanation:
      'Paragraph D: "Students reported sleeping longer on school nights rather than simply staying up later." Attendance improved, and exam results rose only "slightly".',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-r25',
    sectionId: 'reading',
    taskType: 'Multiple choice',
    passageId: P2,
    questionType: 'single-choice',
    prompt: 'According to paragraph E, one practical problem with later start times is that',
    options: choices(
      'teachers would need to be paid more.',
      'school buses are often used by more than one school.',
      'students would have less time for homework.',
      'primary schools would have to close earlier.',
    ),
    correctAnswer: 'b',
    explanation:
      'Paragraph E: "School buses are often shared between primary and secondary schools, so changing one timetable affects the other."',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-r26',
    sectionId: 'reading',
    taskType: 'Multiple choice',
    passageId: P2,
    questionType: 'single-choice',
    prompt: "What is the writer's main purpose in the passage?",
    options: choices(
      'to argue that every school should start later',
      "to blame parents for teenagers' sleep habits",
      'to present research on teenage sleep and the debate about school start times',
      'to explain in detail how melatonin is produced',
    ),
    correctAnswer: 'c',
    explanation:
      'The passage reports research (B–D), practical obstacles (E) and doubts (F) without taking a firm side, so it presents the evidence and the debate.',
    difficulty: 'advanced',
    skills: ['main idea'],
  },

  // ------------------------------- Reading Passage 3 -------------------------------
  {
    ...r,
    id: 'ielts-ft1-r27',
    sectionId: 'reading',
    taskType: 'Yes/No/Not Given',
    passageId: P3,
    questionType: 'true-false',
    prompt:
      'Questions 27–32. Do the following statements agree with the views of the writer? Choose YES, NO or NOT GIVEN.\n\nBoredom and relaxation are essentially the same experience.',
    options: YNNG,
    correctAnswer: 'no',
    explanation: 'Paragraph B: boredom "is not the same as relaxation, which is pleasant".',
    difficulty: 'beginner',
    skills: ['true false not given'],
  },
  {
    ...r,
    id: 'ielts-ft1-r28',
    sectionId: 'reading',
    taskType: 'Yes/No/Not Given',
    passageId: P3,
    questionType: 'true-false',
    prompt: 'Constant distraction may stop people from improving their circumstances.',
    options: YNNG,
    correctAnswer: 'yes',
    explanation:
      'Paragraph C: "constant distraction may keep people in situations that they would otherwise try to improve".',
    difficulty: 'intermediate',
    skills: ['true false not given'],
  },
  {
    ...r,
    id: 'ielts-ft1-r29',
    sectionId: 'reading',
    taskType: 'Yes/No/Not Given',
    passageId: P3,
    questionType: 'true-false',
    prompt: 'People are more likely to feel bored at home than at work.',
    options: YNNG,
    correctAnswer: 'not-given',
    explanation:
      'Paragraph C uses a person bored at work as an example, but the writer never compares boredom at home and at work.',
    difficulty: 'advanced',
    skills: ['true false not given'],
  },
  {
    ...r,
    id: 'ielts-ft1-r30',
    sectionId: 'reading',
    taskType: 'Yes/No/Not Given',
    passageId: P3,
    questionType: 'true-false',
    prompt: 'The writer is confident that boredom can make anyone highly creative.',
    options: YNNG,
    correctAnswer: 'no',
    explanation:
      'Paragraph D: the studies were small, and "I would not claim that boredom will turn anyone into an artist".',
    difficulty: 'intermediate',
    skills: ['true false not given'],
  },
  {
    ...r,
    id: 'ielts-ft1-r31',
    sectionId: 'reading',
    taskType: 'Yes/No/Not Given',
    passageId: P3,
    questionType: 'true-false',
    prompt:
      'Parents should avoid organising any activities for their children during the holidays.',
    options: YNNG,
    correctAnswer: 'no',
    explanation:
      'Paragraph E: "There are good reasons to offer children rich experiences." The writer values unstructured time but does not reject organised activities.',
    difficulty: 'advanced',
    skills: ['true false not given'],
  },
  {
    ...r,
    id: 'ielts-ft1-r32',
    sectionId: 'reading',
    taskType: 'Yes/No/Not Given',
    passageId: P3,
    questionType: 'true-false',
    prompt: 'App features that limit screen time have been shown to reduce smartphone use.',
    options: YNNG,
    correctAnswer: 'not-given',
    explanation:
      'Paragraph G calls these features "welcome" and says they treat the problem as self-control, but gives no view on whether they actually reduce use.',
    difficulty: 'advanced',
    skills: ['true false not given'],
  },
  {
    ...r,
    id: 'ielts-ft1-r33',
    sectionId: 'reading',
    taskType: 'Multiple choice',
    passageId: P3,
    questionType: 'single-choice',
    prompt:
      'Questions 33–36. Choose the correct letter.\n\nIn paragraph B, boredom is compared to hunger or pain in order to show that it',
    options: choices(
      'is a kind of physical illness.',
      'can tell us something about our needs.',
      'is impossible to avoid.',
      'is more unpleasant than most feelings.',
    ),
    correctAnswer: 'b',
    explanation:
      'Paragraph B: like hunger or pain, boredom is a signal "which tells us that our current situation is not meeting our needs".',
    difficulty: 'intermediate',
    skills: ['detail', 'main idea'],
  },
  {
    ...r,
    id: 'ielts-ft1-r34',
    sectionId: 'reading',
    taskType: 'Multiple choice',
    passageId: P3,
    questionType: 'single-choice',
    prompt: "What is the writer's attitude to the experiments described in paragraph D?",
    options: choices(
      'The writer thinks they were badly designed and should be ignored.',
      'The writer finds them interesting but limited.',
      'The writer believes they show that boredom is harmful.',
      'The writer thinks they should be repeated with children.',
    ),
    correctAnswer: 'b',
    explanation:
      'Paragraph D: "These studies are interesting, but they involved small groups of participants and short tasks."',
    difficulty: 'intermediate',
    skills: ['speaker attitude'],
  },
  {
    ...r,
    id: 'ielts-ft1-r35',
    sectionId: 'reading',
    taskType: 'Multiple choice',
    passageId: P3,
    questionType: 'single-choice',
    prompt: 'In paragraph F, the writer',
    options: choices(
      'recommends that people give up their phones.',
      'accepts that some boredom has no benefit.',
      'claims that repetitive work is rarely boring.',
      'suggests that chronic boredom is harmless.',
    ),
    correctAnswer: 'b',
    explanation:
      'Paragraph F: "Some boredom is simply unpleasant and serves no purpose." He says we should not "throw our phones away", and links chronic boredom to problems.',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft1-r36',
    sectionId: 'reading',
    taskType: 'Multiple choice',
    passageId: P3,
    questionType: 'single-choice',
    prompt: 'What change does the writer think is most needed?',
    options: choices(
      'stricter controls by technology companies',
      'greater self-control by individuals',
      'a different attitude towards empty time',
      'more organised activities for adults',
    ),
    correctAnswer: 'c',
    explanation:
      'Paragraph G: "the deeper change needed is one of attitude: learning to see an empty moment not as time wasted but as time available".',
    difficulty: 'intermediate',
    skills: ['main idea', 'argument'],
  },
  ...(
    [
      [
        'r37',
        'Some psychologists describe boredom as a ______ that our situation is not meeting our needs.',
        ['signal'],
        'Paragraph B: "Psychologists have sometimes described it as a signal".',
        'intermediate',
      ],
      [
        'r38',
        'When people are bored, their minds begin to ______, which may allow unexpected connections to form.',
        ['daydream'],
        'Paragraph D: "a bored mind begins to daydream".',
        'intermediate',
      ],
      [
        'r39',
        'Children with unstructured time often invent games, build things and tell ______.',
        ['stories'],
        'Paragraph E: children "invent their own games, build things and tell stories".',
        'beginner',
      ],
      [
        'r40',
        'Chronic boredom has been linked to problems such as overeating and ______ behaviour.',
        ['risky'],
        'Paragraph F: "from overeating to risky behaviour".',
        'intermediate',
      ],
    ] as const
  ).map(([n, sentence, answers, explanation, difficulty], i) => ({
    ...r,
    id: `ielts-ft1-${n}`,
    sectionId: 'reading',
    taskType: 'Summary completion',
    passageId: P3,
    questionType: 'fill-blank' as const,
    prompt: `${i === 0 ? 'Questions 37–40. ' : ''}Complete the summary. Write ONE WORD ONLY from the passage for each answer.\n\n${sentence}`,
    acceptedAnswers: [...answers],
    explanation,
    difficulty,
    skills: ['summary completion'],
  })),

  // ------------------------------- Writing -------------------------------
  {
    ...r,
    id: 'ielts-ft1-w1',
    sectionId: 'writing',
    taskType: 'Task 1',
    questionType: 'writing',
    passage:
      'Percentage of household waste recycled in four regions (fictional data)\n\nRegion       | 2008 | 2014 | 2020\nNorthvale    |  18  |  31  |  45\nEastmoor     |  25  |  27  |  30\nSouthbridge  |  12  |  29  |  52\nWestfield    |  34  |  33  |  36',
    prompt:
      'You should spend about 20 minutes on this task.\n\nThe table shows the percentage of household waste that was recycled in four regions in 2008, 2014 and 2020.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
    rubric: RUBRICS.ieltsTask1,
    minWords: 150,
    suggestedSeconds: 1200,
    difficulty: 'intermediate',
    skills: ['data description'],
  },
  {
    ...r,
    id: 'ielts-ft1-w2',
    sectionId: 'writing',
    taskType: 'Task 2',
    questionType: 'writing',
    prompt:
      'You should spend about 40 minutes on this task.\n\nIn many countries, people now tend to replace household items such as phones, clothes and appliances rather than have them repaired.\n\nWhy is this happening? What can be done to encourage people to repair things instead?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
    rubric: RUBRICS.ieltsTask2,
    minWords: 250,
    suggestedSeconds: 2400,
    difficulty: 'advanced',
    skills: ['argument'],
  },

  // ------------------------------- Speaking -------------------------------
  {
    ...r,
    id: 'ielts-ft1-s1',
    sectionId: 'speaking',
    taskType: 'Part 1',
    questionType: 'speaking',
    audioScript:
      "Examiner: Now, let's talk about music. What kind of music do you enjoy listening to? When do you usually listen to music? Did you learn to play a musical instrument when you were a child? Would you like to go to more live concerts? Why, or why not?",
    prompt:
      "Part 1. Answer each of the examiner's questions aloud in two or three sentences, giving a reason or an example. Note your key points below.",
    rubric: RUBRICS.speaking,
    responseSeconds: 240,
    suggestedSeconds: 300,
    difficulty: 'beginner',
    skills: ['familiar topics'],
  },
  {
    ...r,
    id: 'ielts-ft1-s2',
    sectionId: 'speaking',
    taskType: 'Part 2',
    questionType: 'speaking',
    prompt:
      'Part 2. Describe a useful skill that you learned from an older person.\n\nYou should say:\n• what the skill is\n• who taught it to you\n• how you learned it\nand explain how you feel about this skill now.\n\nYou have one minute to prepare, then speak for one to two minutes.',
    rubric: RUBRICS.speaking,
    prepSeconds: 60,
    responseSeconds: 120,
    suggestedSeconds: 240,
    difficulty: 'intermediate',
    skills: ['long turn'],
  },
  {
    ...r,
    id: 'ielts-ft1-s3',
    sectionId: 'speaking',
    taskType: 'Part 3',
    questionType: 'speaking',
    audioScript:
      "Examiner: We've been talking about a skill you learned from an older person. I'd like to discuss with you some more general questions about learning between generations. Do you think older people have fewer chances to pass on their skills today than in the past? Why? Some people say that young people can teach older people as much as older people can teach them. What's your view? How could schools make better use of the knowledge of older people in the community?",
    prompt:
      "Part 3. Discuss each of the examiner's questions aloud. Give extended answers with reasons, examples and, where possible, more than one point of view. Note your key points below.",
    rubric: RUBRICS.speaking,
    responseSeconds: 240,
    suggestedSeconds: 300,
    difficulty: 'advanced',
    skills: ['discussion'],
  },
]);

const bySection = (sectionId: string, from = 0, to = Infinity) =>
  IELTS_FT1_QUESTIONS.filter((q) => q.sectionId === sectionId).slice(from, to);

export const IELTS_FT1_FORM = defineForm({
  id: FORM_ID,
  examId: 'ielts',
  blueprintId: 'ielts-academic',
  title: 'IELTS Academic Full-Length Mock Test 1',
  description:
    'A complete, original IELTS Academic practice test: four Listening parts (40 questions), three Reading passages (40 questions), Writing Tasks 1 and 2, and a three-part Speaking test.',
  kind: 'full-length',
  timingNote:
    'Official timings: Listening about 30 minutes, Reading 60, Writing 60, Speaking 11–14 (14 used here).',
  unverified: [
    'The exact Listening time varies slightly by recording; 30 minutes is used here without separate transfer time.',
  ],
  segments: [
    {
      id: 'listening',
      title: 'Listening (Parts 1–4)',
      sectionId: 'listening',
      minutes: 30,
      questions: bySection('listening'),
      note: 'Part 1: questions 1–10 · Part 2: 11–20 · Part 3: 21–30 · Part 4: 31–40. Each recording is played once.',
    },
    {
      id: 'reading',
      title: 'Reading (Passages 1–3)',
      sectionId: 'reading',
      minutes: 60,
      questions: bySection('reading'),
      note: 'Passage 1: questions 1–13 · Passage 2: 14–26 · Passage 3: 27–40.',
    },
    {
      id: 'writing',
      title: 'Writing (Tasks 1 and 2)',
      sectionId: 'writing',
      minutes: 60,
      questions: bySection('writing'),
      note: 'Spend about 20 minutes on Task 1 and 40 minutes on Task 2, which counts twice as much.',
    },
    {
      id: 'speaking',
      title: 'Speaking (Parts 1–3)',
      sectionId: 'speaking',
      minutes: 14,
      questions: bySection('speaking'),
    },
  ],
});
