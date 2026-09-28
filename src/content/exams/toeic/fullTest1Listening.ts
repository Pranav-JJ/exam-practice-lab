import type { Difficulty } from '../../../domain/types';
import { choices, defineQuestions } from '../../shared/define';

// Original TOEIC-style Listening section for Full Test 1 (100 items).
// All scripts, people and companies are fictional and written for this app.

type Authored = Parameters<typeof defineQuestions>[1][number];

const FORM = 'toeic-lr-ft1';
let counter = 0;
const nextId = () => `toeic-ft1-l-${String(++counter).padStart(3, '0')}`;

const base = {
  sectionId: 'listening',
  questionType: 'single-choice' as const,
  reservedForForm: FORM,
};

const P1_PROMPT =
  'Look at the picture and listen. Choose the statement that best describes the picture.';
const P2_PROMPT = 'Listen to the question or statement and choose the best response.';

function photo(
  n: number,
  imageAlt: string,
  statements: [string, string, string, string],
  answer: 'a' | 'b' | 'c' | 'd',
  explanation: string,
  difficulty: Difficulty,
): Authored {
  const [a, b, c, d] = statements;
  return {
    ...base,
    id: nextId(),
    taskType: 'Part 1: Photographs',
    prompt: P1_PROMPT,
    imageUrl: `images/toeic/ft1-p1-${n}.svg`,
    imageAlt,
    audioScript: `(A) ${a} (B) ${b} (C) ${c} (D) ${d}`,
    options: choices(`(A) ${a}`, `(B) ${b}`, `(C) ${c}`, `(D) ${d}`),
    correctAnswer: answer,
    explanation,
    difficulty,
    skills: ['photographs'],
  };
}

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

// ---------------------------------------------------------------- Part 1

const PART1: Authored[] = [
  photo(
    1,
    'A woman seated at an office desk with a laptop, a red mug and a small potted plant; a window is behind her.',
    [
      "She's hanging a picture on the wall.",
      "She's drinking from a cup.",
      "She's typing on a keyboard.",
      "She's closing a window.",
    ],
    'c',
    "The woman's hands are on the laptop keyboard. The mug is on the desk, not being used, and the window behind her is not being touched.",
    'beginner',
  ),
  photo(
    2,
    'A loading dock next to a parked delivery truck, with cardboard cartons and no people in the scene.',
    [
      'Some boxes have been stacked on a platform.',
      'A truck is being washed.',
      'Workers are unloading a van.',
      'Some boxes are being opened.',
    ],
    'a',
    'Cartons sit piled on the raised dock. No people appear, so statements describing actions in progress ("being washed", "unloading", "being opened") cannot be correct.',
    'intermediate',
  ),
  photo(
    3,
    'An empty meeting room with a large oval table, seats and a whiteboard on the wall.',
    [
      'A man is arranging some chairs.',
      'Some papers are scattered on the floor.',
      'The table is being cleared.',
      'Chairs have been placed around a table.',
    ],
    'd',
    'The room is empty and the chairs are set around the table. With no one present, nothing is "being" done, and the floor is clear.',
    'intermediate',
  ),
  photo(
    4,
    'A woman standing in a garden beside a row of flowerpots, holding a blue container.',
    [
      "She's planting a tree.",
      "She's watering some potted plants.",
      "She's picking up a basket.",
      "She's sweeping a path.",
    ],
    'b',
    'Water pours from the container she holds onto the potted flowers. There is no tree, basket or broom.',
    'beginner',
  ),
  photo(
    5,
    'A man in an orange shirt standing near the top of a stepladder in a room with a ceiling fixture.',
    [
      "He's folding up a ladder.",
      "He's reaching toward a ceiling light.",
      "He's painting a wall.",
      "He's climbing over a fence.",
    ],
    'b',
    'The man stands on the open ladder with one arm stretched up to the light. The ladder is open, not being folded, and he holds no paintbrush.',
    'intermediate',
  ),
  photo(
    6,
    'Three bicycles in front of a metal barrier beside a building, with no riders.',
    [
      'Some people are riding bicycles.',
      'A bicycle is being repaired.',
      'Bicycles are being loaded onto a truck.',
      'Several bicycles have been parked next to a railing.',
    ],
    'd',
    'The bicycles stand still beside the railing. There are no people, so no one is riding, repairing or loading them.',
    'beginner',
  ),
];

// ---------------------------------------------------------------- Part 2

const PART2: Authored[] = [
  response(
    'Where should I put these boxes of brochures?',
    [
      'In the storage room next to the elevator.',
      'About two hundred copies.',
      "Yes, I've read the brochure.",
    ],
    'a',
    'A "where" question needs a place. B gives a quantity, and C answers yes/no and repeats "brochure".',
    'beginner',
  ),
  response(
    "Who's leading the training session tomorrow?",
    ["At nine o'clock in Room B.", 'Ms. Okafor from Human Resources.', 'The train leaves at noon.'],
    'b',
    'A "who" question needs a person. A gives a time and place; C uses the similar-sounding word "train".',
    'beginner',
  ),
  response(
    'Why was the shipment delayed?',
    ['By express mail.', "Yes, it's been shipped.", 'There was a storm near the warehouse.'],
    'c',
    'C gives a reason for the delay. A answers "how", and B answers a yes/no question that was not asked.',
    'beginner',
  ),
  response(
    'Have you finished the sales report yet?',
    ['Sales were up last month.', "I'm just checking the final figures.", 'At the front desk.'],
    'b',
    'B indirectly says "not yet, almost". A repeats "sales" without answering, and C gives a location.',
    'intermediate',
  ),
  response(
    'Would you like to join us for lunch at the new café?',
    ['Sure, let me grab my coat.', 'It opened on Main Street.', 'I had the soup.'],
    'a',
    'The speaker is making an invitation; A accepts it. B gives unrelated information, and C describes a past meal.',
    'beginner',
  ),
  response(
    'How long will the renovation take?',
    ['Very long hallways.', 'The lobby and the cafeteria.', 'About three weeks, if all goes well.'],
    'c',
    '"How long" asks about duration; C gives one. A repeats "long", and B says what is being renovated.',
    'beginner',
  ),
  response(
    'The printer on the third floor is out of toner again.',
    ['Print twenty copies, please.', 'On the third floor.', "I'll order some more this afternoon."],
    'c',
    'The statement reports a problem; C offers a solution. A and B repeat words from the statement.',
    'intermediate',
  ),
  response(
    "Isn't the client coming at two o'clock?",
    ['No, she moved it to three.', 'Two copies of the contract.', "He's a new client."],
    'a',
    'A negative question checks a fact; A corrects the time. B repeats "two", and C repeats "client".',
    'intermediate',
  ),
  response(
    'Should we hold the workshop in March or April?',
    ['Yes, we should.', 'April works better for most people.', 'It was a helpful workshop.'],
    'b',
    'A choice question needs one of the options, not "yes". B chooses April. C talks about a past workshop.',
    'beginner',
  ),
  response(
    'When does the new cafeteria menu start?',
    ['Starting next Monday.', 'The menu is on the table.', 'In the cafeteria downstairs.'],
    'a',
    '"When" asks for a time; A gives one. B and C repeat "menu" and "cafeteria" and describe places.',
    'beginner',
  ),
  response(
    'Can you send me the updated floor plan?',
    ['The floor was just cleaned.', 'I plan to leave early.', "Sure, I'll e-mail it right now."],
    'c',
    'C agrees to the request. A repeats "floor", and B repeats "plan" with a different meaning.',
    'beginner',
  ),
  response(
    'What time does the pharmacy close today?',
    ["It's close to the bank.", 'Let me check its website.', "Yes, it's open today."],
    'b',
    'B is a natural indirect reply: the speaker will find out. A uses "close" with a different meaning, and C gives a yes answer to a "what time" question.',
    'intermediate',
  ),
  response(
    'Which supplier did you choose for the office chairs?',
    ['Yes, those are comfortable.', 'The one that offered free delivery.', 'Please have a seat.'],
    'b',
    '"Which" asks you to identify one; B identifies the supplier. A answers yes/no, and C is related to chairs only.',
    'intermediate',
  ),
  response(
    "Why don't we take a taxi to the conference center?",
    [
      "Good idea — it's starting to rain.",
      'Because the conference was canceled.',
      'At the center of town.',
    ],
    'a',
    '"Why don\'t we…" is a suggestion, not a real "why" question. A accepts it; B wrongly gives a reason, and C repeats "center".',
    'intermediate',
  ),
  response(
    'Who approved the budget for the marketing campaign?',
    ['Around fifty thousand dollars.', 'The campaign starts in June.', 'The finance director did.'],
    'c',
    'C names a person, as a "who" question needs. A gives an amount and B gives a date.',
    'beginner',
  ),
  response(
    'Is the parking lot behind the building open to visitors?',
    ['Only on weekends.', 'A new park near the river.', "Yes, I'll open the window."],
    'a',
    'A answers with a condition (visitors may park there only on weekends). B uses "park" and C uses "open" with other meanings.',
    'intermediate',
  ),
  response(
    "You've worked with the design team before, haven't you?",
    ['The design is very modern.', "Yes, on last year's catalog.", "We'll team up tomorrow."],
    'b',
    'A tag question asks for confirmation; B confirms and adds a detail. A and C repeat "design" and "team".',
    'intermediate',
  ),
  response(
    'How many people have registered for the seminar?',
    ['At the registration desk.', "It's a two-day seminar.", 'Just over sixty so far.'],
    'c',
    '"How many" needs a number of people; C gives it. B gives a number of days, not people.',
    'beginner',
  ),
  response(
    "I can't find my security badge anywhere.",
    [
      'The security guard is at the gate.',
      "Yes, it's a nice badge.",
      "Did you check the front desk's lost and found?",
    ],
    'c',
    'C responds helpfully with a suggestion. A repeats "security", and B does not respond to the problem.',
    'intermediate',
  ),
  response(
    'Where is the company picnic being held this year?',
    ['Last August.', 'At Lakeside Park, I think.', "Yes, we're holding it."],
    'b',
    'B gives a place. A gives a time, and C answers yes to a "where" question.',
    'beginner',
  ),
  response(
    'Do you want the report printed, or should I send it electronically?',
    ['A digital copy is fine.', 'The printer is on the second floor.', "It's a long report."],
    'a',
    'This is a choice question. A chooses the electronic option ("a digital copy"). B plays on "printed" with a location, and C only comments on the report.',
    'advanced',
  ),
  response(
    'When will the new software be installed?',
    ["It's very easy to use.", 'The technicians are coming on Thursday.', 'In the IT department.'],
    'b',
    'B answers the "when" question indirectly: installation will happen Thursday when technicians arrive. C gives a place.',
    'intermediate',
  ),
  response(
    'Why is the elevator out of service?',
    [
      "It's undergoing its annual inspection.",
      'The service was excellent.',
      'Press the button for the lobby.',
    ],
    'a',
    'A gives the reason. B repeats "service" with a different meaning, and C is about using an elevator, not why it is closed.',
    'intermediate',
  ),
  response(
    'Could you cover my shift on Saturday?',
    [
      'The shift manager, Mr. Lin.',
      "It's covered with a cloth.",
      "Sorry, I'm out of town this weekend.",
    ],
    'c',
    'C politely declines the request with a reason. A repeats "shift" and B uses "covered" with another meaning.',
    'intermediate',
  ),
  response(
    'The quarterly figures look much better than we expected.',
    ['About four times a year.', 'Yes, the new product line really helped.', 'I expect him soon.'],
    'b',
    'B agrees and explains the improvement. A plays on "quarterly", and C repeats "expect".',
    'advanced',
  ),
];

// ---------------------------------------------------------------- Part 3

const C1 =
  "Woman: Hi, Daniel. Have the movers confirmed when they're coming to pack up the accounting department? Man: They called this morning. They'll be here Thursday at eight, but they need all personal items boxed up by Wednesday evening. Woman: That's tight. Half of my team will be at the tax seminar all day Wednesday. Man: I can ask the facilities staff to help your team pack on Tuesday afternoon instead. Woman: That would be great. I'll send everyone on my team an e-mail right now.";

const C2 =
  "Man: Hello, this is Victor Ramos from Brightline Consulting. I'd like to order lunch for a client meeting next Friday. Woman: Certainly. How many people will be attending? Man: Around fifteen. And several of them don't eat meat, so we'll need some vegetarian dishes. Woman: No problem. Our vegetable lasagna is very popular. I should mention that for orders of more than twelve people, we require a deposit of twenty percent. Man: That's fine. Can I pay that by credit card over the phone?";

const C3 =
  "Woman: Kenji, Paul, thanks for coming. The packaging for our new line of water bottles is still at the printer. Man: Yes, I spoke to them yesterday. They found a color error on the labels, so they're reprinting them. Man 2: Will that affect the launch date? We've already told our retail partners it's June first. Woman: The printer says the corrected labels will ship by May twentieth, so we should still make it. Man 2: OK. Just in case, I'll let the store managers know there might be a short delay.";

const C4 =
  "Man: Good evening. I have a reservation under the name Hassan. Woman: Welcome, Mr. Hassan. I see you're staying with us for three nights in a standard room. Man: That's right. Would it be possible to get a room on a higher floor? I'd like something quieter. Woman: Let me check. Yes, there's one on the twelfth floor, but it's a deluxe room, so it's an extra twenty dollars per night. Man: Hmm, I'm here for work, and my company only covers the standard rate. I'll keep the original room. Woman: Of course. And breakfast is served on the second floor starting at six-thirty.";

const C5 =
  "Woman: Omar, have you started using the new expense-reporting software? Man: I tried yesterday, but I couldn't figure out how to attach my receipts. Woman: There's a training video on the company intranet. It's only about ten minutes long. Man: I've got a report due to my manager by noon. Woman: Well, I could show you how to do it now if you want. It only takes a couple of clicks. Man: Thanks, that would be a big help.";

const C6 =
  "Woman: Hi, I'm calling about the Regional Logistics Conference in October. I registered online last week, but I haven't received a confirmation e-mail. Man: I'm sorry about that. Could I have your name, please? Woman: It's Grace Whitfield, from Northpoint Freight. Man: I see your registration here, Ms. Whitfield. It looks like your e-mail address was entered with a typing error. Woman: Oh, that must have been my mistake. Man: No problem. I'll correct it and resend the confirmation, along with your parking pass.";

const C7 =
  "Man: Hi, I bought these wireless headphones here last week, but the left side stopped working. Woman: I'm sorry to hear that. Do you have your receipt? Man: Yes, here it is. Woman: Thanks. Since it's within thirty days, you can exchange them for a new pair or get a full refund. Man: Actually, I'd rather have a different model. Something with a longer battery life. Woman: Our newest model lasts about forty hours on a single charge. It's in aisle three, next to the speakers.";

const C8 =
  "Man: Linda, Marco, did you both get a chance to review the internship applications? Woman: I did. I think Ayesha Farouk is the strongest candidate. She's already completed a project on solar-panel efficiency. Man 2: I agree she's impressive, but she's only available three days a week. Man: That might actually work. Our budget only covers part-time hours this summer anyway. Woman: Great. Then I'll call her this afternoon to arrange a second interview.";

const C9 =
  "Woman: Excuse me, Thomas. The air conditioning in Conference Room A isn't working, and I'm giving a presentation to the board in an hour. Man: Oh no. The technician isn't scheduled to come until tomorrow morning. Woman: Is there another room I could use? Man: Conference Room C on the fourth floor is free, but it only seats ten people. Woman: Only eight board members are coming. Man: Great. I'll have the projector moved there for you right away.";

const C10 =
  "Man: Hi, I'm here to pick up the flyers for Greenleaf Garden Center. The order number is 4-5-7-2. Woman: Let me check. Yes, five hundred full-color flyers. Oh, I'm sorry, it says here the ink is still drying. They'll be ready in about forty-five minutes. Man: That's all right. I have a few errands to run nearby. Woman: If you'd prefer, we can deliver them to your store this afternoon at no charge, since they weren't ready on time. Man: That would be even better. We're at 18 Cedar Road.";

const C11 =
  "Woman: Jonah, how's the redesign of our company website going? Man: The layout's finished, but we're still waiting for product photos from the marketing team. Woman: I thought they sent those last week. Man: They sent some, but about half are missing, mostly for the kitchen appliance line. Woman: I'm meeting with the marketing director at two. I'll bring it up and ask her to make it a priority. Man: Thanks. If we get them by Wednesday, we can launch the site on schedule.";

const C12 =
  "Man: Priya, I just saw that the eight o'clock train to Westbury has been canceled because of a signal problem. Woman: Oh no, our meeting with Harlow Industries starts at eleven. Man: There's a bus at eight-fifteen, but it takes almost three hours. Woman: That would make us late. What if we drove? I can reserve a company car. Man: Good idea. It should take about two hours on the highway. Woman: OK, I'll book the car now and pick you up at your apartment at seven-thirty.";

const C13 =
  "Woman: Hello, I'm calling from Fairmont Dental Clinic. We ordered six chairs for our waiting room, and they were delivered this morning, but two of them are the wrong color. Man: I apologize. Could you tell me your order number? Woman: It's F-D-3-1-9. We ordered gray, but two of them are dark blue. Man: I see. We'll send the correct ones on Monday, and our driver will pick up the blue chairs at the same time. Woman: Monday is fine, but please ask the driver to come before nine. We start seeing patients at nine-thirty.";

const PART3: Authored[] = [
  ...conv(C1, [
    {
      prompt: 'What are the speakers mainly discussing?',
      options: ['A seminar schedule', 'An office move', 'A tax deadline', 'A hiring decision'],
      answer: 'b',
      explanation:
        'They talk about when the movers will pack up the accounting department and when items must be boxed up.',
      difficulty: 'beginner',
      skills: ['gist'],
    },
    {
      prompt: 'Why is the woman concerned?',
      options: [
        'The movers have canceled.',
        'The boxes are too small.',
        'Many of her staff members will be away.',
        'The cost of the move has increased.',
      ],
      answer: 'c',
      explanation:
        'She says "Half of my team will be at the tax seminar all day Wednesday," the day packing must be finished.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What will the woman most likely do next?',
      options: [
        'Call the movers',
        'Register for a seminar',
        'Pack her own belongings',
        'Contact her team members',
      ],
      answer: 'd',
      explanation: 'She ends with "I\'ll send everyone on my team an e-mail right now."',
      difficulty: 'intermediate',
      skills: ['next action'],
    },
  ]),
  ...conv(C2, [
    {
      prompt: 'Who most likely is the woman?',
      options: ['A caterer', 'A hotel manager', 'A consultant', 'A travel agent'],
      answer: 'a',
      explanation:
        'She takes a lunch order, recommends a dish ("Our vegetable lasagna") and explains deposit rules for food orders.',
      difficulty: 'intermediate',
      skills: ['inference'],
    },
    {
      prompt: 'What does the man say about some of the attendees?',
      options: [
        'They will arrive late.',
        'They do not eat meat.',
        'They are new clients.',
        'They need parking spaces.',
      ],
      answer: 'b',
      explanation:
        'He says "several of them don\'t eat meat, so we\'ll need some vegetarian dishes."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt: 'According to the woman, what is required for large orders?',
      options: [
        'A signed contract',
        'A menu choice by Monday',
        'A partial payment in advance',
        'A minimum of twenty guests',
      ],
      answer: 'c',
      explanation:
        'For orders of more than twelve people "we require a deposit of twenty percent" — a partial payment in advance.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...conv(C3, [
    {
      prompt: 'What product are the speakers discussing?',
      options: ['Office printers', 'Store displays', 'Paint colors', 'Water bottles'],
      answer: 'd',
      explanation:
        'The woman mentions "the packaging for our new line of water bottles." Printers and color are mentioned only in other contexts.',
      difficulty: 'beginner',
      skills: ['gist'],
    },
    {
      prompt: 'According to the first man, what caused a problem?',
      options: [
        'A shipment was lost.',
        'A mistake was found on some labels.',
        'A retail partner canceled an order.',
        'A printing machine broke down.',
      ],
      answer: 'b',
      explanation:
        'He says the printer "found a color error on the labels, so they\'re reprinting them."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What does one of the men say he will do?',
      options: [
        'Visit the printer',
        'Change the launch date',
        'Notify some store managers',
        'Design new labels',
      ],
      answer: 'c',
      explanation:
        'The man who asked about the launch date says, "I\'ll let the store managers know there might be a short delay." The launch date itself is not changed.',
      difficulty: 'advanced',
      skills: ['next action'],
    },
  ]),
  ...conv(C4, [
    {
      prompt: 'Where does the conversation most likely take place?',
      options: ['At a hotel', 'At an airport', 'At a conference center', 'At a real estate office'],
      answer: 'a',
      explanation:
        'The man checks in with a reservation for three nights, asks about room floors, and is told where breakfast is served.',
      difficulty: 'beginner',
      skills: ['inference'],
    },
    {
      prompt: 'Why does the man decide to keep his original room?',
      options: [
        'The other room is too small.',
        'His company will not pay the additional cost.',
        'He is leaving a day early.',
        'The twelfth floor is noisy.',
      ],
      answer: 'b',
      explanation:
        'He says "my company only covers the standard rate," and the deluxe room costs an extra twenty dollars per night.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What does the woman tell the man about?',
      options: ['Parking fees', 'Fitness center hours', 'An airport shuttle', 'A meal service'],
      answer: 'd',
      explanation:
        'She finishes by saying "breakfast is served on the second floor starting at six-thirty."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...conv(C5, [
    {
      prompt: 'What problem does the man mention?',
      options: [
        'He cannot attach some documents.',
        'He lost some receipts.',
        'His computer is broken.',
        'His manager is out of the office.',
      ],
      answer: 'a',
      explanation: 'He "couldn\'t figure out how to attach my receipts" in the new software.',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt: 'Why does the man say, "I\'ve got a report due to my manager by noon"?',
      options: [
        'To ask for a deadline extension',
        'To explain that he is short on time',
        'To complain about his manager',
        'To ask for help writing a report',
      ],
      answer: 'b',
      explanation:
        'He says it in response to the suggestion of a training video, implying he does not have time to watch it before his deadline. The woman then offers a quicker option.',
      difficulty: 'advanced',
      skills: ['speaker intent'],
    },
    {
      prompt: 'What does the woman offer to do?',
      options: [
        "Contact the man's manager",
        'Send the man a link',
        'Demonstrate a procedure',
        'Submit a report for the man',
      ],
      answer: 'c',
      explanation:
        'She says "I could show you how to do it now," meaning she will demonstrate the steps.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...conv(C6, [
    {
      prompt: 'Why is the woman calling?',
      options: [
        'To request a refund',
        'To change a session',
        'To ask about a missing confirmation',
        'To book a hotel room',
      ],
      answer: 'c',
      explanation: 'She says "I haven\'t received a confirmation e-mail" after registering.',
      difficulty: 'beginner',
      skills: ['purpose'],
    },
    {
      prompt: 'According to the man, what caused the problem?',
      options: [
        'A payment was declined.',
        'The event is fully booked.',
        'The website was not working.',
        'Contact details were entered incorrectly.',
      ],
      answer: 'd',
      explanation: 'He says "your e-mail address was entered with a typing error."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What will the man send the woman?',
      options: ['A parking pass', 'A refund', 'A program schedule', 'A name badge'],
      answer: 'a',
      explanation: 'He will "resend the confirmation, along with your parking pass."',
      difficulty: 'beginner',
      skills: ['next action'],
    },
  ]),
  ...conv(C7, [
    {
      prompt: 'Where does the conversation most likely take place?',
      options: [
        'At a repair workshop',
        'At a concert hall',
        'In an electronics store',
        'In a warehouse',
      ],
      answer: 'c',
      explanation:
        'The man is returning headphones he "bought here," and the woman points to another model "in aisle three, next to the speakers."',
      difficulty: 'beginner',
      skills: ['inference'],
    },
    {
      prompt: 'What does the woman ask the man for?',
      options: [
        'Proof of purchase',
        'A phone number',
        'A membership card',
        'The original packaging',
      ],
      answer: 'a',
      explanation: 'She asks "Do you have your receipt?" — a receipt is proof of purchase.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What does the man want?',
      options: [
        'A full refund',
        'A model with better battery performance',
        'A free repair',
        'A store discount',
      ],
      answer: 'b',
      explanation:
        'He declines the refund and says he would "rather have a different model… with a longer battery life."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...conv(C8, [
    {
      prompt: 'What are the speakers mainly discussing?',
      options: [
        'A budget report',
        'A solar-panel installation',
        'A summer vacation schedule',
        'Choosing a job candidate',
      ],
      answer: 'd',
      explanation:
        'They review internship applications and agree on the strongest candidate. Solar panels are only the topic of her past project.',
      difficulty: 'beginner',
      skills: ['gist'],
    },
    {
      prompt: 'What concern does one of the men raise?',
      options: [
        'The applicant is not available full-time.',
        'The applicant lacks experience.',
        'The applicant asked for a high salary.',
        'The applicant lives far away.',
      ],
      answer: 'a',
      explanation:
        'One of the men replies that "she\'s only available three days a week." The other man thinks part-time hours will work.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What will the woman do this afternoon?',
      options: [
        'Review a budget',
        'Contact an applicant',
        'Post a job listing',
        'Visit a solar facility',
      ],
      answer: 'b',
      explanation: 'She says "I\'ll call her this afternoon to arrange a second interview."',
      difficulty: 'beginner',
      skills: ['next action'],
    },
  ]),
  ...conv(C9, [
    {
      prompt: 'What problem does the woman report?',
      options: [
        'A projector is missing.',
        'A cooling system is not working.',
        'A room has been double-booked.',
        'A board meeting was canceled.',
      ],
      answer: 'b',
      explanation: 'She says "The air conditioning in Conference Room A isn\'t working."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt: 'Why does the woman say, "Only eight board members are coming"?',
      options: [
        'To indicate that a smaller room is acceptable',
        'To complain about low attendance',
        'To request additional chairs',
        'To suggest postponing the presentation',
      ],
      answer: 'a',
      explanation:
        'The man has just said Room C "only seats ten people." Her reply shows that ten seats are enough for her group.',
      difficulty: 'advanced',
      skills: ['speaker intent'],
    },
    {
      prompt: 'What does the man say he will do?',
      options: [
        'Call a technician',
        'Reserve Conference Room A',
        'Order refreshments',
        'Have some equipment relocated',
      ],
      answer: 'd',
      explanation: 'He says "I\'ll have the projector moved there for you right away."',
      difficulty: 'intermediate',
      skills: ['next action'],
    },
  ]),
  ...conv(C10, [
    {
      prompt: 'What has the man come to pick up?',
      options: ['Some garden plants', 'Some business cards', 'Some flyers', 'Some posters'],
      answer: 'c',
      explanation: 'He says "I\'m here to pick up the flyers for Greenleaf Garden Center."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt: 'Why is the order not ready?',
      options: [
        'The items need more time to dry.',
        'A machine is broken.',
        'The design was changed.',
        'The order was lost.',
      ],
      answer: 'a',
      explanation: 'The woman says "the ink is still drying."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What does the woman offer?',
      options: [
        'A discount on a future order',
        'Free delivery',
        'Additional flyers',
        'A full refund',
      ],
      answer: 'b',
      explanation: 'She offers to "deliver them to your store this afternoon at no charge."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
  ]),
  ...conv(C11, [
    {
      prompt: 'What project is the man working on?',
      options: [
        'An advertising campaign',
        'A product catalog',
        'A kitchen renovation',
        'A website redesign',
      ],
      answer: 'd',
      explanation: 'The woman asks "how\'s the redesign of our company website going?"',
      difficulty: 'beginner',
      skills: ['gist'],
    },
    {
      prompt: 'What is the man waiting for?',
      options: [
        'Approval from a director',
        'Some images',
        'A new layout',
        'Some kitchen appliances',
      ],
      answer: 'b',
      explanation:
        'He is "still waiting for product photos from the marketing team." The layout is already finished.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What does the woman say she will do?',
      options: [
        'Take some photos herself',
        'Postpone a launch',
        'Raise the issue at a meeting',
        'Hire a photographer',
      ],
      answer: 'c',
      explanation:
        'She is meeting the marketing director at two and says "I\'ll bring it up and ask her to make it a priority."',
      difficulty: 'intermediate',
      skills: ['next action'],
    },
  ]),
  ...conv(C12, [
    {
      prompt: 'What problem does the man mention?',
      options: [
        'A train will not run.',
        'A meeting has been moved.',
        'A car is unavailable.',
        'A bus is full.',
      ],
      answer: 'a',
      explanation:
        'He says the eight o\'clock train "has been canceled because of a signal problem."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt: 'Why do the speakers decide not to take the bus?',
      options: [
        'It is too expensive.',
        'It leaves too early.',
        'It would make them late.',
        'It is fully booked.',
      ],
      answer: 'c',
      explanation:
        'The bus "takes almost three hours," and the woman says "That would make us late" for their eleven o\'clock meeting.',
      difficulty: 'intermediate',
      skills: ['inference'],
    },
    {
      prompt: 'What will the woman do next?',
      options: [
        'Call Harlow Industries',
        'Buy new train tickets',
        'Check a map',
        'Reserve a vehicle',
      ],
      answer: 'd',
      explanation: 'She says "I\'ll book the car now."',
      difficulty: 'beginner',
      skills: ['next action'],
    },
  ]),
  ...conv(C13, [
    {
      prompt: 'Where does the woman work?',
      options: [
        'At a furniture store',
        'At a dental clinic',
        'At a delivery company',
        'At a paint store',
      ],
      answer: 'b',
      explanation: 'She says "I\'m calling from Fairmont Dental Clinic."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt: 'What problem does the woman mention?',
      options: [
        'Some chairs were damaged.',
        'An order arrived late.',
        'Some items do not match her order.',
        'She was charged twice.',
      ],
      answer: 'c',
      explanation: 'She ordered gray chairs, but "two of them are dark blue."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What does the woman request?',
      options: [
        'A discount',
        'A new catalog',
        'A different driver',
        'A delivery before a certain time',
      ],
      answer: 'd',
      explanation:
        'She asks the driver "to come before nine," before the clinic starts seeing patients.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
];

// ---------------------------------------------------------------- Part 4

const T1 =
  "Attention, shoppers. Thank you for choosing Maple Valley Market. Today only, all fresh bakery items are thirty percent off, including our popular sourdough bread. Also, please remember that the store will be closing early this evening, at six P.M., so our staff can get ready for tomorrow's grand reopening of our renovated deli counter. Stop by the deli tomorrow to try free samples of our new sandwiches.";

const T2 =
  "Hi, Ms. Delgado, this is Kevin from Summit Auto Repair, calling about your car. We've finished replacing the brakes, but while we were working, we noticed that your front tires are quite worn. We'd recommend replacing them soon for safety. We can do it today if you'd like, but we'd need your approval by three o'clock to finish before we close. Either way, your car will be ready for pickup after four. Please call me back at 555-0182.";

const T3 =
  "Welcome to the Harbor City Chocolate Factory. I'm Elena, and I'll be showing you around today. The tour lasts about an hour. First, we'll visit the room where the cocoa beans are roasted, and then you'll watch our machines shape and wrap the chocolates. For safety reasons, please don't touch any of the equipment, and keep your hair net on at all times. At the end of the tour, we'll stop at the gift shop, where every visitor will receive a free box of our chocolates.";

const T4 =
  "Before we finish today's staff meeting, I have an update about the new time-tracking system. Starting next month, all employees will record their hours using a mobile app instead of paper timesheets. I know some of you are concerned about learning a new system, so the IT department will hold short training sessions every Tuesday and Thursday this month. Please sign up for one on the sheet outside my office by Friday. And if you don't have a company phone, just let me know. We'll provide a tablet for you to use.";

const T5 =
  "And in local news, the Riverton City Council has approved plans for a new public library downtown. The three-story building will be built on the site of the old bus station on Fifth Avenue, and it will include a children's reading room, a technology lab and a rooftop garden. Construction is expected to begin in March and take about eighteen months. Council member Janet Brooks said the project will be paid for partly by a donation from the Riverton Historical Society. Stay tuned. The weather report is coming up right after this short break.";

const T6 =
  'Is your office running out of space? Let Clearview Storage Solutions help. We offer secure, climate-controlled storage units in five convenient locations across the county. Units come in sizes from a small closet to a full garage, and you can access yours twenty-four hours a day. Plus, for a limited time, new customers who sign a six-month contract will get their first month free. Visit our website to find the location nearest you.';

const T7 =
  'Good afternoon, passengers on Northwind Air flight 318. We regret to inform you that this flight has been delayed because of a mechanical inspection. The new departure time is five-forty P.M. Passengers with connecting flights should speak with an agent at the service desk near gate twelve. To thank you for your patience, our staff will be handing out meal vouchers here at the gate in about ten minutes.';

const T8 =
  "Good morning, everyone, and welcome to this workshop on writing successful grant proposals. My name is Samuel Ortiz, and I've been reviewing funding applications for the Lakeshore Arts Foundation for over ten years. This morning, we'll go over the most common mistakes applicants make. After lunch, you'll work in small groups to revise sample proposals. Before we begin, please make sure you've picked up a workbook from the table by the door. You'll need it for today's exercises.";

const T9 =
  'Thank you for calling Brookside Medical Clinic. Please note that the clinic will be closed on Monday, September eighth, for the national holiday. To schedule or change an appointment, press one. To request a prescription refill, press two. If you are experiencing a medical emergency, please hang up and call your local emergency number. Our regular hours are Monday through Friday, eight A.M. to six P.M., and Saturday from nine A.M. to noon.';

const T10 =
  "Thanks for joining this call, everyone. As you know, sales of our Aerolite running shoe have been lower than expected this quarter. Customer surveys show that people like the design but think the price is too high. So, starting in July, we'll reduce the price by fifteen percent and launch an online campaign with several well-known fitness coaches. Now, I realize fifteen percent is a big cut. But our production costs have dropped since we switched suppliers in the spring. I'd like each regional manager to send me a sales forecast by the end of next week.";

const PART4: Authored[] = [
  ...talk(T1, [
    {
      prompt: 'Where is the announcement being made?',
      options: [
        'At a bakery supplier',
        'At a restaurant',
        'At a supermarket',
        'At a cooking school',
      ],
      answer: 'c',
      explanation:
        'The speaker addresses "shoppers" at "Maple Valley Market," which has bakery items and a deli counter.',
      difficulty: 'beginner',
      skills: ['inference'],
    },
    {
      prompt: 'Why will the store close early today?',
      options: [
        'For staff training',
        'For a holiday',
        'For a large delivery',
        'To prepare for a reopening',
      ],
      answer: 'd',
      explanation:
        'It closes at six "so our staff can get ready for tomorrow\'s grand reopening of our renovated deli counter."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What can listeners do tomorrow?',
      options: ['Sample some food', 'Get a membership card', 'Meet a chef', 'Enter a contest'],
      answer: 'a',
      explanation:
        'Listeners are invited to "try free samples of our new sandwiches" at the deli tomorrow.',
      difficulty: 'beginner',
      skills: ['detail'],
    },
  ]),
  ...talk(T2, [
    {
      prompt: 'Who most likely is the speaker?',
      options: [
        'A car salesperson',
        'An auto mechanic',
        'A tire manufacturer',
        'A driving instructor',
      ],
      answer: 'b',
      explanation:
        'Kevin works at "Summit Auto Repair" and has "finished replacing the brakes" on the listener\'s car.',
      difficulty: 'beginner',
      skills: ['inference'],
    },
    {
      prompt: 'What does the speaker recommend?',
      options: [
        'Buying a new car',
        'Checking the brakes again',
        'Replacing some tires',
        'Scheduling regular maintenance',
      ],
      answer: 'c',
      explanation: 'He says the front tires are worn and "We\'d recommend replacing them soon."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: "What does the speaker say about three o'clock?",
      options: [
        'The shop closes then.',
        'The car will be ready then.',
        'A part will arrive then.',
        'He needs a decision by then.',
      ],
      answer: 'd',
      explanation:
        'He needs "your approval by three o\'clock." The car will be ready after four, and the shop closing time is not stated.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...talk(T3, [
    {
      prompt: 'Who most likely is the speaker?',
      options: ['A tour guide', 'A machine operator', 'A gift shop clerk', 'A safety inspector'],
      answer: 'a',
      explanation:
        'Elena welcomes visitors, says she will be "showing you around," and describes the order of the tour.',
      difficulty: 'beginner',
      skills: ['inference'],
    },
    {
      prompt: 'What are listeners asked to do?',
      options: [
        'Stay close to the group',
        'Keep their head covering on',
        'Turn off their phones',
        'Wash their hands',
      ],
      answer: 'b',
      explanation: 'She asks listeners to "keep your hair net on at all times."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What will listeners receive at the end of the tour?',
      options: ['A discount coupon', 'A recipe book', 'A box of chocolates', 'A photograph'],
      answer: 'c',
      explanation: 'At the gift shop "every visitor will receive a free box of our chocolates."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
  ]),
  ...talk(T4, [
    {
      prompt: 'What is the speaker mainly discussing?',
      options: [
        'A change in office hours',
        'A new way of recording work time',
        'An upgrade to company phones',
        'A job opening in the IT department',
      ],
      answer: 'b',
      explanation:
        'The update is about "the new time-tracking system," where employees will record hours in a mobile app.',
      difficulty: 'beginner',
      skills: ['gist'],
    },
    {
      prompt: 'What are listeners asked to do by Friday?',
      options: [
        'Download an app',
        'Return their timesheets',
        'Sign up for a training session',
        'Meet with the IT department',
      ],
      answer: 'c',
      explanation:
        '"Please sign up for one on the sheet outside my office by Friday" — "one" refers to a training session.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What will be provided to employees without a company phone?',
      options: ['A tablet', 'A new phone', 'Paper timesheets', 'Extra training'],
      answer: 'a',
      explanation: 'The speaker says "We\'ll provide a tablet for you to use."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
  ]),
  ...talk(T5, [
    {
      prompt: 'What will be built?',
      options: ['A bus station', 'A history museum', 'A community garden', 'A public library'],
      answer: 'd',
      explanation:
        'The council approved "a new public library downtown." It will be built where the old bus station was.',
      difficulty: 'beginner',
      skills: ['gist'],
    },
    {
      prompt: 'According to the report, how long will construction take?',
      options: ['Three months', 'About eighteen months', 'Three years', 'Five months'],
      answer: 'b',
      explanation:
        'Construction is expected to "take about eighteen months." "Three" refers to the number of stories.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What will listeners hear after the break?',
      options: ['A weather report', 'An interview', 'A traffic update', 'Sports news'],
      answer: 'a',
      explanation: '"The weather report is coming up right after this short break."',
      difficulty: 'beginner',
      skills: ['next action'],
    },
  ]),
  ...talk(T6, [
    {
      prompt: 'What is being advertised?',
      options: [
        'An office furniture store',
        'A moving company',
        'A storage service',
        'A real estate agency',
      ],
      answer: 'c',
      explanation:
        'Clearview Storage Solutions offers "storage units in five convenient locations."',
      difficulty: 'beginner',
      skills: ['gist'],
    },
    {
      prompt: 'What is mentioned about the units?',
      options: [
        'They are delivered to customers.',
        'They can be accessed at any hour.',
        'They include free insurance.',
        'They are only available downtown.',
      ],
      answer: 'b',
      explanation: 'Customers "can access yours twenty-four hours a day."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'How can new customers get a free month?',
      options: [
        'By visiting a location in person',
        'By referring a friend',
        'By paying for a year in advance',
        'By agreeing to a six-month contract',
      ],
      answer: 'd',
      explanation: '"New customers who sign a six-month contract will get their first month free."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...talk(T7, [
    {
      prompt: 'Why has the flight been delayed?',
      options: ['Bad weather', 'A crew shortage', 'A mechanical check', 'A busy runway'],
      answer: 'c',
      explanation: 'The flight "has been delayed because of a mechanical inspection."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt: 'What should passengers with connecting flights do?',
      options: [
        'Speak with an airline agent',
        'Go to a different gate',
        'Call a customer service line',
        "Check the airline's website",
      ],
      answer: 'a',
      explanation:
        'They "should speak with an agent at the service desk near gate twelve." They are not told to change gates.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What will passengers receive?',
      options: ['Seat upgrades', 'Meal vouchers', 'Hotel rooms', 'Travel points'],
      answer: 'b',
      explanation:
        'Staff "will be handing out meal vouchers here at the gate in about ten minutes."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
  ]),
  ...talk(T8, [
    {
      prompt: 'What is the topic of the workshop?',
      options: [
        'Writing requests for funding',
        'The history of art',
        'Hiring new staff',
        'Planning public events',
      ],
      answer: 'a',
      explanation:
        'It is "a workshop on writing successful grant proposals" — requests for funding.',
      difficulty: 'intermediate',
      skills: ['gist'],
    },
    {
      prompt: 'What does the speaker say about himself?',
      options: [
        'He founded an arts foundation.',
        'He has published several books.',
        'He has years of experience reviewing applications.',
        'He works as a professional artist.',
      ],
      answer: 'c',
      explanation:
        'He says he has "been reviewing funding applications for the Lakeshore Arts Foundation for over ten years."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What are listeners asked to do before the workshop begins?',
      options: [
        'Form small groups',
        'Turn off their phones',
        'Order lunch',
        'Collect some printed materials',
      ],
      answer: 'd',
      explanation:
        'He asks them to make sure they have "picked up a workbook from the table by the door." Group work happens after lunch.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...talk(T9, [
    {
      prompt: 'What kind of business recorded the message?',
      options: ['A pharmacy', 'A medical clinic', 'A fitness center', 'An insurance company'],
      answer: 'b',
      explanation:
        'The caller hears "Thank you for calling Brookside Medical Clinic." Prescriptions are mentioned, but the business is a clinic.',
      difficulty: 'beginner',
      skills: ['gist'],
    },
    {
      prompt: 'Why will the business be closed on September eighth?',
      options: [
        'Because of a holiday',
        'Because of renovations',
        'Because of staff training',
        'Because of a power outage',
      ],
      answer: 'a',
      explanation: 'It will be closed "for the national holiday."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt: 'Why would a caller press two?',
      options: [
        'To speak to a nurse',
        'To change an appointment',
        'To get directions',
        'To request more medication',
      ],
      answer: 'd',
      explanation:
        '"To request a prescription refill, press two." Changing an appointment is option one.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...talk(T10, [
    {
      prompt: 'What product is being discussed?',
      options: ['Fitness trackers', 'Sports clothing', 'Exercise equipment', 'Athletic footwear'],
      answer: 'd',
      explanation: 'The speaker discusses sales of "our Aerolite running shoe."',
      difficulty: 'beginner',
      skills: ['gist'],
    },
    {
      prompt:
        'Why does the speaker say, "our production costs have dropped since we switched suppliers in the spring"?',
      options: [
        'To praise a particular supplier',
        'To announce a change of suppliers',
        'To explain why the company can afford a price cut',
        'To request an updated budget report',
      ],
      answer: 'c',
      explanation:
        'Right after admitting "fifteen percent is a big cut," the speaker says "But…" to show that lower costs make the reduction affordable. The supplier switch happened in the past, so it is not being announced.',
      difficulty: 'advanced',
      skills: ['speaker intent'],
    },
    {
      prompt: 'What are regional managers asked to do?',
      options: [
        'Submit sales predictions',
        'Contact fitness coaches',
        'Conduct customer surveys',
        'Visit new suppliers',
      ],
      answer: 'a',
      explanation:
        'Each regional manager should "send me a sales forecast by the end of next week."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
];

export const TOEIC_FT1_LISTENING = defineQuestions({ examId: 'toeic', blueprintId: 'toeic-lr' }, [
  ...PART1,
  ...PART2,
  ...PART3,
  ...PART4,
]);
