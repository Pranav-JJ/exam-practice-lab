import type { Difficulty, Question } from '../../../domain/types';
import { choices, defineQuestions, originalPassage } from '../../shared/define';
import { RUBRICS } from '../../shared/rubrics';
import {
  INTERVIEW_PROMPT,
  REPEAT_PROMPT,
  RESPONSE_PROMPT,
  buildSentence,
  gapPrompt,
} from './helpers';

// TOEFL practice bank 3 (open for random practice). Entirely original content written for this app.

const CTW = 'toefl-b3-ctw-leaves';
const MUSIC = 'toefl-b3-daily-practiceroom';
const SWAP = 'toefl-b3-daily-bookswap';
const PLACEBO = 'toefl-b3-acad-placebo';

export const TOEFL_B3_PASSAGES = [
  originalPassage(
    CTW,
    'Why Leaves Change Color',
    `In autumn, the leaves of many trees turn red, orange or yellow before they fall. During spring and summer, leaves are green because they cont(1)___ a pigment called chlorophyll, which plants use to make food from sunl(2)___. Other pigments, such as yellow and orange ones, are also pres(3)___, but they are hidden by the large amount of green. As the days become shor(4)___ and cooler, trees stop produ(5)___ chlorophyll. The green color slowly disap(6)___, and the yellow and orange colors finally become visi(7)___. Red colors are diffe(8)___: many trees actually make them in autumn. Scientists are still deba(9)___ why a tree would spend energy on new pigments just before its leaves drop, but one popular expla(10)___ is that the red pigments protect the leaves from strong sunlight.`,
  ),
  originalPassage(
    MUSIC,
    'Email: Practice Room Booking',
    `Subject: Your practice room booking

Hi Aiden,

This email confirms your booking of Practice Room 4 in the Solberg Music Building on Saturday, 18 October, from 2:00 to 4:00 p.m.

Room 4 contains an upright piano and two music stands. If you need a drum kit or an amplifier, please book Room 9 instead, which is soundproofed.

To cancel, reply to this email at least 24 hours before your booking. Students who miss two bookings without cancelling will not be able to book rooms for the rest of the term.

Solberg Music Building Office`,
  ),
  originalPassage(
    SWAP,
    'Spring Textbook Swap',
    `Have used textbooks you no longer need? Bring them to the Student Union, Room 120, between 3 and 10 March. For every book you drop off, you will receive one ticket. On 12 March, the room opens for the swap: each ticket can be exchanged for any one book on the tables.

Books must be from courses taught at this university within the last three years. We cannot accept books with missing pages or heavy highlighting.

Books left over after the swap will be donated to the Brightwater Public Library.`,
  ),
  originalPassage(
    PLACEBO,
    'The Placebo Effect',
    `A placebo is a treatment that has no active ingredient, such as a sugar pill given in place of real medicine. Surprisingly, patients who receive placebos often report that they feel better. This improvement, known as the placebo effect, has been observed for many conditions, especially those such as pain, tiredness and nausea, whose severity depends partly on how patients perceive their symptoms.

Researchers believe that expectation plays a central role. When patients believe a treatment will help, their brains may release natural pain-relieving chemicals, reducing the discomfort they feel. Context matters as well. In some studies, patients responded more strongly to placebo injections than to placebo pills, and more strongly to pills presented as expensive than to pills described as cheap. The ritual of treatment, including a caring conversation with a doctor, also seems to strengthen the effect.

Because of the placebo effect, new drugs are usually tested in trials that compare them with a placebo. In a well-designed trial, neither the patients nor the doctors know who is receiving the real drug. If the drug is truly effective, patients who take it should improve significantly more than those who take the placebo. Without such a comparison, researchers could easily mistake a placebo response for a genuine benefit of the drug.

The placebo effect does have limits. A placebo may make a patient feel less pain, but it will not shrink a tumor or cure an infection. For this reason, doctors caution that feeling better is not always the same as getting better.`,
  ),
];

const CONV1 = `Woman: Hi, I have an appointment at two with a writing tutor. I'm Leila.
Man: Hi, Leila, I'm Ravi. What are you working on?
Woman: An argumentative essay for my sociology class. My professor said my paragraphs are too long and my main points get lost.
Man: Let's take a look. Okay, I see what she means. This paragraph makes three separate arguments. What if you split it into three paragraphs, each starting with a clear topic sentence?
Woman: That makes sense. But won't the essay get too long then?
Man: Not necessarily. Once each paragraph focuses on one point, you'll probably find sentences that don't support it, and you can cut those.
Woman: Okay. I'll try that tonight.`;

const CONV2 = `Man: Hi, I live in room two-fourteen in Ashford Hall. The students in the room above mine play loud music late almost every night.
Woman: I'm sorry to hear that. Have you spoken with them yourself?
Man: Once. They turned it down for a few days, but then it started again. I'd rather not keep going up there.
Woman: I understand. Quiet hours begin at eleven on weeknights, so they are breaking the hall rules. Here's what I can do: I'll talk to them myself, and I won't mention your name.
Man: That would be great.
Woman: If it continues after that, come back and we can file a formal complaint.`;

const ANN1 = `Attention, students and staff. The campus blood drive will be held next Tuesday and Wednesday from nine to four in Morrow Gymnasium. Donors must be at least eighteen years old and should eat a full meal and drink plenty of water beforehand. The whole visit takes about an hour, although the donation itself takes only about ten minutes. Appointments are recommended, but walk-in donors will be accepted if space allows. Every donor will receive a free T-shirt.`;

const ANN2 = `Good evening. During final exam week, Kinsale Library will be open twenty-four hours a day, from Sunday the eighth through Friday the thirteenth. After midnight, you will need to show your student ID to enter, and only the first and second floors will be open. The third floor will remain a silent study area during regular hours. Free coffee will be served in the lobby from ten p.m. to two a.m., courtesy of the student government.`;

const TALK1 = `Professor: Sunlight looks white, but it's actually a mixture of all the colors of the rainbow. Each color corresponds to a different wavelength. Red light has the longest wavelength, and blue and violet have the shortest. When sunlight enters the atmosphere, it runs into tiny gas molecules, mainly nitrogen and oxygen. These molecules scatter short wavelengths much more strongly than long ones. So blue light gets bounced around in every direction across the sky, and wherever you look, some of that scattered blue light reaches your eyes.

Now, you might ask: if violet has an even shorter wavelength, why isn't the sky violet? Partly because sunlight contains less violet than blue to begin with, and partly because our eyes are much more sensitive to blue.

The same idea explains red sunsets. When the sun is low in the sky, its light has to travel through much more of the atmosphere to reach you. By the time it arrives, most of the blue has been scattered away, leaving mainly the reds and oranges.`;

const TALK2 = `Professor: Long before writing was common, many societies preserved their history and stories through oral tradition. Some performers could recite poems that were thousands of lines long. How was that possible?

Researchers who studied traditional storytellers in the twentieth century found that the performers were not memorizing a fixed text word for word. Instead, they had learned a large stock of ready-made phrases, descriptions of a hero, a ship, a sunrise, that fit the rhythm of the poem. During a performance, they combined these phrases to rebuild the story, so each performance was slightly different.

This finding changed how scholars read some ancient poems. Repeated phrases that once looked like careless repetition are now understood as tools that helped performers compose while they spoke. It also suggests that, in these societies, a faithful performance meant keeping the story and its key events the same, not repeating the exact words.`;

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
    id: `toefl-b3-${id}`,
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

function ctw(
  n: number,
  stem: string,
  answers: string[],
  explanation: string,
  difficulty: Difficulty = 'intermediate',
): Item {
  return {
    id: `toefl-b3-r-ctw-${n}`,
    sectionId: 'reading',
    taskType: 'Complete the Words',
    questionType: 'fill-blank',
    passageId: CTW,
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
  return mc(
    `l-resp-${n}`,
    'listening',
    'Listen and Choose a Response',
    { audioScript },
    RESPONSE_PROMPT,
    options,
    correctAnswer,
    explanation,
    difficulty,
    ['conversational response'],
  );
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
    id: `toefl-b3-w-build-${n}`,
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
    id: `toefl-b3-s-repeat-${n}`,
    sectionId: 'speaking',
    taskType: 'Listen and Repeat',
    questionType: 'speaking',
    audioScript: sentence,
    prompt: `You are checking in at a student housing office. ${REPEAT_PROMPT}`,
    rubric: RUBRICS.repeat,
    responseSeconds: seconds,
    suggestedSeconds: seconds + 15,
    difficulty,
    skills: ['pronunciation'],
  };
}

function interview(n: number, question: string, difficulty: Difficulty): Item {
  return {
    id: `toefl-b3-s-interview-${n}`,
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

const DL = 'Read in Daily Life';
const AP = 'Read an Academic Passage';
const CONV = 'Listen to a Conversation';
const ANN = 'Listen to an Announcement';
const TALK = 'Listen to an Academic Talk';

const d = { examId: 'toefl', blueprintId: 'toefl-ibt-2026' };

export const TOEFL_B3_QUESTIONS: Question[] = defineQuestions(d, [
  // Reading: Complete the Words
  ctw(
    1,
    'cont',
    ['contain'],
    'Leaves are green because they "contain" (have inside them) chlorophyll; the plural subject "they" takes the base form.',
    'beginner',
  ),
  ctw(
    2,
    'sunl',
    ['sunlight'],
    'Plants make food from "sunlight"; the passage later mentions "strong sunlight".',
    'beginner',
  ),
  ctw(
    3,
    'pres',
    ['present'],
    '"Are also ___" needs an adjective meaning "there": the other pigments are "present" but hidden.',
  ),
  ctw(
    4,
    'shor',
    ['shorter'],
    'Parallel with the comparative "cooler", the days become "shorter" in autumn.',
  ),
  ctw(
    5,
    'produ',
    ['producing'],
    '"Stop ___ chlorophyll" needs a gerund, because "stop + -ing" means to cease an activity: "producing".',
  ),
  ctw(
    6,
    'disap',
    ['disappears'],
    'The singular subject "The green color" needs a present verb; as chlorophyll breaks down, the green "disappears".',
  ),
  ctw(
    7,
    'visi',
    ['visible'],
    '"Become ___" needs an adjective; once the green is gone, the yellow and orange can be seen: "visible".',
  ),
  ctw(
    8,
    'diffe',
    ['different'],
    'Red pigments are made in autumn rather than already present, so red colors "are different".',
  ),
  ctw(
    9,
    'deba',
    ['debating'],
    '"Are still ___ why" is the present continuous; scientists are still "debating" (discussing and disagreeing about) the reason.',
    'advanced',
  ),
  ctw(
    10,
    'expla',
    ['explanation'],
    '"One popular ___ is that" needs a noun for a proposed reason: "explanation".',
  ),

  // Reading: Read in Daily Life
  mc(
    'r-daily1-1',
    'reading',
    DL,
    { passageId: MUSIC },
    'What is available in Practice Room 4?',
    ['A drum kit', 'A piano', 'An amplifier', 'Soundproof walls'],
    'b',
    'The email says, "Room 4 contains an upright piano and two music stands." The drum kit, amplifier and soundproofing are in Room 9.',
    'beginner',
    ['detail'],
  ),
  mc(
    'r-daily1-2',
    'reading',
    DL,
    { passageId: MUSIC },
    'What will happen to a student who misses two bookings without cancelling?',
    [
      'The student will have to pay a fine.',
      'The student will be moved to Room 9.',
      'The student must reply to the office within 24 hours.',
      'The student will lose the ability to book rooms for the rest of the term.',
    ],
    'd',
    '"Students who miss two bookings without cancelling will not be able to book rooms for the rest of the term." The 24-hour rule is the cancellation deadline.',
    'intermediate',
    ['detail'],
  ),
  mc(
    'r-daily2-1',
    'reading',
    DL,
    { passageId: SWAP },
    'What can a student do with a ticket?',
    [
      'Exchange it for one book on 12 March',
      'Use it to borrow books from the public library',
      'Trade it for cash at the Student Union',
      'Drop off one more book after 10 March',
    ],
    'a',
    '"On 12 March, the room opens for the swap: each ticket can be exchanged for any one book on the tables."',
    'beginner',
    ['detail'],
  ),
  mc(
    'r-daily2-2',
    'reading',
    DL,
    { passageId: SWAP },
    'Which of these books would most likely NOT be accepted?',
    [
      'A novel assigned in a literature course last year',
      'A chemistry textbook used in a course two years ago',
      'A history textbook with highlighting on most pages',
      'A math textbook in good condition from a current course',
    ],
    'c',
    'The notice says, "We cannot accept books with missing pages or heavy highlighting." The other books are from recent courses and in acceptable condition.',
    'intermediate',
    ['inference'],
  ),

  // Reading: Read an Academic Passage
  mc(
    'r-acad-1',
    'reading',
    AP,
    { passageId: PLACEBO },
    'What is the passage mainly about?',
    [
      'Why sugar pills are dangerous for patients',
      'How doctors should talk with their patients',
      'What the placebo effect is, why it may occur and how it affects drug testing',
      'Why placebos can cure infections as well as real medicine',
    ],
    'c',
    'The passage defines the placebo effect (paragraph 1), explains possible causes (paragraph 2), describes its role in drug trials (paragraph 3) and states its limits (paragraph 4). Choice d contradicts paragraph 4.',
    'intermediate',
    ['main idea'],
  ),
  mc(
    'r-acad-2',
    'reading',
    AP,
    { passageId: PLACEBO },
    'According to paragraph 1, the placebo effect is especially common for conditions that',
    [
      'depend partly on how patients perceive their symptoms',
      'are caused by infections',
      'require injections rather than pills',
      'have no known treatment',
    ],
    'a',
    'Paragraph 1 names "pain, tiredness and nausea, whose severity depends partly on how patients perceive their symptoms."',
    'intermediate',
    ['detail'],
  ),
  mc(
    'r-acad-3',
    'reading',
    AP,
    { passageId: PLACEBO },
    'Based on paragraph 2, which placebo would probably produce the strongest response?',
    [
      'A pill that is described to the patient as cheap',
      'A pill taken without any conversation with a doctor',
      'A pill that the patient expects will not help',
      'An injection given by a doctor who talks with the patient kindly',
    ],
    'd',
    'Paragraph 2 says injections produced stronger responses than pills and that "a caring conversation with a doctor" strengthens the effect. Each other choice has a feature the paragraph links to a weaker effect.',
    'advanced',
    ['inference'],
  ),
  mc(
    'r-acad-4',
    'reading',
    AP,
    { passageId: PLACEBO },
    'The word "genuine" in paragraph 3 is closest in meaning to',
    ['expected', 'real', 'small', 'immediate'],
    'b',
    'A "genuine benefit of the drug" is contrasted with a placebo response, so it means a real benefit caused by the drug itself.',
    'intermediate',
    ['vocabulary'],
  ),
  mc(
    'r-acad-5',
    'reading',
    AP,
    { passageId: PLACEBO },
    'According to paragraph 3, why are new drugs compared with a placebo?',
    [
      'To show whether improvements are caused by the drug and not by the placebo effect',
      'To reduce the cost of testing new drugs',
      'To make sure that doctors know which patients receive the real drug',
      'To give every patient in the trial the same treatment',
    ],
    'a',
    'Without such a comparison, "researchers could easily mistake a placebo response for a genuine benefit of the drug." Doctors are not told who gets the drug, so choice c is the opposite.',
    'intermediate',
    ['detail'],
  ),
  mc(
    'r-acad-6',
    'reading',
    AP,
    { passageId: PLACEBO },
    'What does the author mean by the statement "feeling better is not always the same as getting better" in paragraph 4?',
    [
      'Patients often pretend to feel better than they do.',
      'Real medicine works more slowly than a placebo.',
      'Doctors cannot measure how patients feel.',
      'Relief from symptoms does not necessarily mean the illness has been cured.',
    ],
    'd',
    'The previous sentence explains that a placebo may reduce pain "but it will not shrink a tumor or cure an infection", so symptom relief is different from recovery.',
    'advanced',
    ['inference'],
  ),

  // Listening: Choose a Response
  response(
    1,
    'Is the printer on this floor working again?',
    [
      'I printed my essay yesterday.',
      'This floor is for graduate students.',
      'Yes, someone fixed it this morning.',
      "It's working on a new project.",
    ],
    'c',
    'A yes/no question about the printer; choice c answers it. The others repeat "printer", "floor" or "working".',
  ),
  response(
    2,
    "Why don't you join us for the study session tonight?",
    [
      "Thanks, I'd like that. What time does it start?",
      "Because I don't have a car.",
      'The session was very useful last week.',
      'I joined the chess club last year.',
    ],
    'a',
    '"Why don\'t you...?" is an invitation, not a request for a reason; accepting and asking the time is the natural reply.',
    'intermediate',
  ),
  response(
    3,
    'How much did you pay for your bike?',
    [
      'I ride it to class every day.',
      'It has twelve gears.',
      'At a shop on Fulton Street.',
      'About two hundred dollars, secondhand.',
    ],
    'd',
    '"How much" asks for a price; only choice d gives one.',
  ),
  response(
    4,
    "Didn't the seminar start at three?",
    [
      'It was a very interesting seminar.',
      'It was moved to three-thirty this week.',
      'I start work at three.',
      'There are three people in my seminar.',
    ],
    'b',
    'The negative question checks a belief about the time; choice b corrects it with the new time.',
    'intermediate',
  ),
  response(
    5,
    "Who's in charge of booking a room for the club meeting?",
    [
      'Ask Farah. She usually does it.',
      "I've already read that book.",
      'The meeting is every Tuesday.',
      'It costs nothing to join the club.',
    ],
    'a',
    '"Who" asks about a person; naming Farah answers it. Choice b plays on "booking".',
  ),
  response(
    6,
    "I'm really nervous about my presentation tomorrow.",
    [
      'The presentation room has a projector.',
      'I gave a presentation last month.',
      "You've practiced a lot. I'm sure you'll do fine.",
      'Tomorrow is Thursday.',
    ],
    'c',
    'The speaker expresses worry; reassurance is the appropriate response.',
    'intermediate',
  ),

  // Listening: Conversations
  mc(
    'l-conv1-1',
    'listening',
    CONV,
    { audioScript: CONV1 },
    "What problem did the woman's professor point out?",
    [
      'Her essay was shorter than required.',
      'She did not use enough sources.',
      'Her arguments were not persuasive.',
      'Her paragraphs were too long, so her main points were unclear.',
    ],
    'd',
    'The woman says, "My professor said my paragraphs are too long and my main points get lost."',
    'beginner',
    ['detail'],
  ),
  mc(
    'l-conv1-2',
    'listening',
    CONV,
    { audioScript: CONV1 },
    'Why does the tutor think the essay will not become too long?',
    [
      'The professor has no word limit for the essay.',
      'Focused paragraphs will make it easier to cut unnecessary sentences.',
      'The woman can remove one of her three arguments.',
      'Topic sentences are usually very short.',
    ],
    'b',
    'The tutor says that once each paragraph focuses on one point, "you\'ll probably find sentences that don\'t support it, and you can cut those."',
    'intermediate',
    ['detail'],
  ),
  mc(
    'l-conv2-1',
    'listening',
    CONV,
    { audioScript: CONV2 },
    'Why does the man go to the housing office?',
    [
      'To complain about noise from the room above his',
      'To ask to move to a different residence hall',
      'To report that his music equipment was damaged',
      'To find out when quiet hours begin',
    ],
    'a',
    'He explains that "The students in the room above mine play loud music late almost every night."',
    'beginner',
    ['purpose'],
  ),
  mc(
    'l-conv2-2',
    'listening',
    CONV,
    { audioScript: CONV2 },
    'What does the woman offer to do?',
    [
      'File a formal complaint immediately',
      'Move the man to a quieter floor',
      'Speak to the other students without revealing his name',
      'Change the quiet hours for his hall',
    ],
    'c',
    'She says, "I\'ll talk to them myself, and I won\'t mention your name." A formal complaint comes only if the noise continues.',
    'intermediate',
    ['detail'],
  ),

  // Listening: Announcements
  mc(
    'l-ann1-1',
    'listening',
    ANN,
    { audioScript: ANN1 },
    'What are donors advised to do before giving blood?',
    [
      'Make an appointment at the gymnasium',
      'Eat a full meal and drink plenty of water',
      'Avoid eating for several hours',
      'Pick up a T-shirt at the front desk',
    ],
    'b',
    'Donors "should eat a full meal and drink plenty of water beforehand." Appointments are recommended but not required.',
    'beginner',
    ['detail'],
  ),
  mc(
    'l-ann1-2',
    'listening',
    ANN,
    { audioScript: ANN1 },
    'What is said about walk-in donors?',
    [
      'They must be at least twenty-one years old.',
      'They can donate only on Wednesday.',
      'They will not receive a T-shirt.',
      'They will be accepted if there is space.',
    ],
    'd',
    '"Appointments are recommended, but walk-in donors will be accepted if space allows." Every donor receives a T-shirt.',
    'intermediate',
    ['detail'],
  ),
  mc(
    'l-ann2-1',
    'listening',
    ANN,
    { audioScript: ANN2 },
    'What must students do to enter the library after midnight?',
    [
      'Reserve a study room in advance',
      'Enter through the third floor',
      'Show their student ID',
      'Sign up with the student government',
    ],
    'c',
    '"After midnight, you will need to show your student ID to enter."',
    'beginner',
    ['detail'],
  ),
  mc(
    'l-ann2-2',
    'listening',
    ANN,
    { audioScript: ANN2 },
    'Who is providing the free coffee?',
    ['The student government', 'The library staff', 'A local café', 'The campus dining service'],
    'a',
    'Coffee will be served in the lobby "courtesy of the student government."',
    'beginner',
    ['detail'],
  ),

  // Listening: Academic Talks
  mc(
    'l-talk1-1',
    'listening',
    TALK,
    { audioScript: TALK1 },
    'What is the talk mainly about?',
    [
      'How rainbows form after a storm',
      'How the scattering of sunlight produces the colors of the sky',
      'Why nitrogen is the most common gas in the atmosphere',
      'How human eyes detect different colors',
    ],
    'b',
    'The professor explains that gas molecules scatter short wavelengths, making the sky blue, and uses the same idea to explain red sunsets.',
    'intermediate',
    ['main idea'],
  ),
  mc(
    'l-talk1-2',
    'listening',
    TALK,
    { audioScript: TALK1 },
    'According to the professor, why is the sky not violet?',
    [
      'Violet light has the longest wavelength.',
      'Gas molecules absorb all violet light.',
      'Violet light is only visible at sunset.',
      'Sunlight contains less violet, and our eyes are more sensitive to blue.',
    ],
    'd',
    'The professor gives two reasons: "sunlight contains less violet than blue to begin with" and "our eyes are much more sensitive to blue."',
    'intermediate',
    ['detail'],
  ),
  mc(
    'l-talk1-3',
    'listening',
    TALK,
    { audioScript: TALK1 },
    'Why are sunsets red, according to the professor?',
    [
      'Sunlight passes through more atmosphere, so most of the blue is scattered away.',
      'The sun gives off more red light in the evening.',
      'Air molecules become larger as the air cools.',
      'Red light is scattered more strongly than blue light near the ground.',
    ],
    'a',
    'When the sun is low, "its light has to travel through much more of the atmosphere," and "most of the blue has been scattered away, leaving mainly the reds and oranges."',
    'advanced',
    ['detail', 'cause and effect'],
  ),
  mc(
    'l-talk2-1',
    'listening',
    TALK,
    { audioScript: TALK2 },
    'What is the talk mainly about?',
    [
      'Why ancient societies did not develop writing',
      'How modern poets use rhythm',
      'How performers in oral traditions were able to recite very long poems',
      'Why ancient poems contain so many errors',
    ],
    'c',
    'The professor asks how performers could recite poems thousands of lines long and explains the use of ready-made phrases.',
    'intermediate',
    ['main idea'],
  ),
  mc(
    'l-talk2-2',
    'listening',
    TALK,
    { audioScript: TALK2 },
    'What did researchers discover about traditional storytellers?',
    [
      'They memorized every poem word for word.',
      'They combined ready-made phrases to rebuild the story each time.',
      'They read from written notes during performances.',
      'They performed each poem in exactly the same way.',
    ],
    'b',
    'The performers "were not memorizing a fixed text word for word"; they "combined these phrases to rebuild the story, so each performance was slightly different."',
    'intermediate',
    ['detail'],
  ),
  mc(
    'l-talk2-3',
    'listening',
    TALK,
    { audioScript: TALK2 },
    'What does the professor imply about repeated phrases in some ancient poems?',
    [
      'They were added later by people who wrote the poems down.',
      'They show that the performers were poorly trained.',
      'They make the poems difficult to translate.',
      'They were useful tools rather than careless mistakes.',
    ],
    'd',
    'Phrases "that once looked like careless repetition are now understood as tools that helped performers compose while they spoke."',
    'advanced',
    ['inference'],
  ),

  // Writing: Build a Sentence
  build(
    1,
    'A classmate asks: "Where did you buy that backpack?"',
    ['I', 'bought it', 'at a shop', 'near', 'the train', 'station.'],
    [3, 5, 1, 4, 0, 2],
    'Subject + verb + object ("I bought it"), then the place "at a shop", which is described by "near the train station".',
    'beginner',
  ),
  build(
    2,
    'Your roommate asks: "Why are you up so early?"',
    ['I', 'want to', 'finish', 'my essay', 'before', 'class starts.'],
    [4, 2, 5, 0, 3, 1],
    '"Want to" + base verb + object, then the time clause "before class starts".',
    'beginner',
  ),
  build(
    3,
    'Your professor asks: "Is everything clear about the assignment?"',
    ['Could', 'you', 'explain', 'the second', 'part', 'again?'],
    [2, 5, 0, 3, 1, 4],
    'A polite question: modal "Could" + subject "you" + base verb "explain" + object "the second part" + "again".',
    'beginner',
  ),
  build(
    4,
    'You are visiting a new city and stop someone on the street to ask for directions.',
    ['Can', 'you', 'tell me', 'how', 'I can get', 'to the museum?'],
    [3, 5, 1, 4, 0, 2],
    'In an embedded question, the subject comes before the verb: "how I can get", not "how can I get".',
    'intermediate',
  ),
  build(
    5,
    'A friend asks: "Why did you move to a new apartment?"',
    ['My old one', 'was', 'too far', 'from', 'the office', 'where I work.'],
    [2, 5, 0, 3, 1, 4],
    '"Too far from" + place; the relative clause "where I work" describes "the office".',
  ),
  build(
    6,
    'A coworker asks: "Is the report ready?"',
    ['It', 'will be', 'finished', 'by the time', 'you', 'get back.'],
    [4, 2, 5, 0, 3, 1],
    'Future passive "will be finished", then the time clause "by the time you get back" (present tense after a time conjunction).',
    'advanced',
  ),
  build(
    7,
    'A classmate asks: "What did the professor say about the exam?"',
    ['She', 'said', 'that', 'it', 'had been', 'postponed.'],
    [3, 5, 1, 4, 0, 2],
    'Reported speech: "She said that" + clause with the past perfect passive "had been postponed".',
  ),
  build(
    8,
    'A friend asks: "Have you ever tried rock climbing?"',
    ['No,', 'but', 'I have', 'always', 'wanted to', 'try it.'],
    [2, 5, 0, 3, 1, 4],
    '"Always" sits between the auxiliary and the participle: "I have always wanted to try it."',
  ),
  build(
    9,
    'A new student asks: "Which dormitory do you live in?"',
    ['I', 'live in', 'the building', 'that was', 'renovated', 'last year.'],
    [4, 2, 5, 0, 3, 1],
    'The relative clause "that was renovated last year" directly follows "the building".',
  ),
  build(
    10,
    'A friend asks: "Why didn\'t you buy that jacket?"',
    ['It', 'was', 'not', 'as warm', 'as', 'I had hoped.'],
    [3, 5, 1, 4, 0, 2],
    'The comparison "not as + adjective + as" is completed by a clause: "not as warm as I had hoped".',
    'intermediate',
  ),

  // Writing: Email
  {
    id: 'toefl-b3-w-email-1',
    sectionId: 'writing',
    taskType: 'Write an Email',
    questionType: 'writing',
    prompt:
      'The only washing machine in your apartment building has been broken for more than a week, and nobody has come to repair it. Write an email to the building manager, Ms. Petrakis. In your email: describe the problem, explain how it is affecting you, and suggest what could be done until the machine is repaired.',
    rubric: RUBRICS.email,
    minWords: 100,
    suggestedSeconds: 420,
    difficulty: 'intermediate',
    skills: ['email writing'],
  },
  {
    id: 'toefl-b3-w-email-2',
    sectionId: 'writing',
    taskType: 'Write an Email',
    questionType: 'writing',
    prompt:
      'You read on the department website that Professor Adair is looking for student volunteers to help with a research project on local bird populations. Write an email to Professor Adair. In your email: introduce yourself, explain why you are interested in the project, and ask what skills and time commitment the position requires.',
    rubric: RUBRICS.email,
    minWords: 100,
    suggestedSeconds: 420,
    difficulty: 'intermediate',
    skills: ['email writing'],
  },

  // Writing: Academic Discussion
  {
    id: 'toefl-b3-w-discussion-1',
    sectionId: 'writing',
    taskType: 'Write for an Academic Discussion',
    questionType: 'writing',
    passage:
      'Professor Moreau: Some governments have introduced special taxes on sugary drinks, such as soda. Supporters argue that the taxes discourage people from consuming too much sugar and raise money for health programs. Critics say the taxes unfairly affect people with low incomes and that people should be free to make their own choices. Do you think governments should tax sugary drinks? Why or why not?\n\nKenji: Yes. Sugary drinks are cheap, and many people drink them every day without thinking about their health. A tax would make people stop and consider whether they really want them, and the money could pay for school sports programs.\n\nAmelia: I disagree. People with low incomes already spend a large part of their money on food. A tax would make their shopping more expensive without teaching anyone about healthy eating.',
    prompt:
      "Your professor is teaching a class on public health. Write a post that responds to the professor's question and contributes to the discussion. Express and support your own opinion, and go beyond what the other students have said.",
    rubric: RUBRICS.academicDiscussion,
    minWords: 100,
    suggestedSeconds: 600,
    difficulty: 'advanced',
    skills: ['argument'],
  },
  {
    id: 'toefl-b3-w-discussion-2',
    sectionId: 'writing',
    taskType: 'Write for an Academic Discussion',
    questionType: 'writing',
    passage:
      'Dr. Okafor-Lind: Since many office jobs can now be done from anywhere, some companies allow employees to work from home permanently, while others require staff to return to the office several days a week. Which approach do you think is better for a company and its employees, and why?\n\nPaulo: Working from home is better. Employees save hours of commuting each week, and in my experience people are more productive when they can work in a quiet place without constant interruptions.\n\nSofia: I think companies need people in the office at least part of the time. New employees especially learn a lot by watching experienced colleagues, and that is hard to do over video calls.',
    prompt:
      "Your professor is teaching a class on business management. Write a post that responds to the professor's question and contributes to the discussion. Express and support your own opinion, and go beyond what the other students have said.",
    rubric: RUBRICS.academicDiscussion,
    minWords: 100,
    suggestedSeconds: 600,
    difficulty: 'advanced',
    skills: ['argument'],
  },

  // Speaking: Listen and Repeat
  repeat(1, 'Your room key is inside this envelope.', 'beginner', 10),
  repeat(2, 'The laundry machines are in the basement.', 'beginner', 10),
  repeat(3, 'Quiet hours begin at eleven o’clock on weeknights.', 'intermediate', 12),
  repeat(
    4,
    'If anything in your room is broken, please report it within three days of moving in.',
    'advanced',
    15,
  ),

  // Speaking: Take an Interview
  interview(
    1,
    'What kind of music or entertainment do you enjoy most, and when do you usually enjoy it?',
    'beginner',
  ),
  interview(
    2,
    'Some people say that learning a second language is easier for children than for adults. Based on your own experience, do you agree? Why or why not?',
    'advanced',
  ),
]);
