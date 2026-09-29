import type { Difficulty } from '../../../domain/types';
import { choices, defineQuestions } from '../../shared/define';

// Original TOEIC-style Listening section for Full Test 2 (100 items).
// All scripts, people and companies are fictional and written for this app.

type Authored = Parameters<typeof defineQuestions>[1][number];

const FORM = 'toeic-lr-ft2';
let counter = 0;
const nextId = () => `toeic-ft2-l-${String(++counter).padStart(3, '0')}`;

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
    imageUrl: `images/toeic/ft2-p1-${n}.svg`,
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
    'A cook in a white jacket and tall hat standing behind a kitchen counter, holding a spoon above a plate of food.',
    [
      "He's washing some dishes.",
      "He's putting food on a plate.",
      "He's opening an oven door.",
      "He's taking off his hat.",
    ],
    'b',
    'The cook holds a spoon over the plate and is adding food to it. There is no sink or open oven, and his hat is on his head.',
    'beginner',
  ),
  photo(
    2,
    'A woman standing beside a wall screen showing a bar chart, with three people seated at a table facing her.',
    [
      'The audience is standing in a line.',
      "She's turning off a projector.",
      "She's pointing at a screen.",
      'Some people are leaving the room.',
    ],
    'c',
    "The woman's arm is stretched toward the chart on the screen. The listeners are seated, not standing or leaving, and no projector is being touched.",
    'beginner',
  ),
  photo(
    3,
    'Three cars parked side by side under a low concrete ceiling, with pillars and painted lines on the floor and no people.',
    [
      'Some vehicles have been parked in a garage.',
      'A car is being towed away.',
      'Some people are getting into their cars.',
      'A garage door is being lowered.',
    ],
    'a',
    'The cars stand in marked spaces under a covered structure. No people are present, so nothing is being towed, entered or lowered.',
    'intermediate',
  ),
  photo(
    4,
    'A man in a yellow hard hat walking behind a green wheelbarrow loaded with bricks at a building site.',
    [
      "He's lifting a shovel.",
      "He's climbing a ladder.",
      "He's repairing a tire.",
      "He's pushing a wheelbarrow.",
    ],
    'd',
    'He grips the handles and walks behind the loaded wheelbarrow. No shovel or ladder appears, and the wheel is not being worked on.',
    'beginner',
  ),
  photo(
    5,
    'A woman sitting on a park bench near a large tree, holding an open book in front of her.',
    [
      "She's reading while seated outdoors.",
      "She's planting some flowers.",
      "She's painting a bench.",
      "She's walking along a path.",
    ],
    'a',
    'She is sitting on the bench holding an open book. The path is empty, and there are no flowers or paint.',
    'intermediate',
  ),
  photo(
    6,
    'Three small boats floating beside a wooden pier, each held by a rope to a post, with no people visible.',
    [
      'Some people are swimming near a pier.',
      'Fishermen are unloading nets from a boat.',
      'Several boats are tied up at a dock.',
      'A bridge is being built over the water.',
    ],
    'c',
    'Ropes connect each boat to a post on the pier. There are no people, so no one is swimming or unloading, and there is no bridge.',
    'intermediate',
  ),
];

// ---------------------------------------------------------------- Part 2

const PART2: Authored[] = [
  response(
    'When is the new receptionist starting?',
    ['Next Monday, I believe.', 'At the reception desk.', 'She started the car.'],
    'a',
    '"When" asks for a time; A gives one. B gives a place using the related word "reception", and C repeats "started".',
    'beginner',
  ),
  response(
    'Which bus goes to the convention center?',
    ["It's very convenient.", 'Take the number fourteen.', 'About twenty minutes.'],
    'b',
    '"Which bus" needs a specific bus; B names one. A uses "convenient", which sounds like "convention", and C gives a length of time.',
    'beginner',
  ),
  response(
    'Did you remember to book the conference room for Thursday?',
    ['A book about marketing.', 'On the second floor.', 'Yes, from ten until noon.'],
    'c',
    'C confirms the booking and gives the time. A uses "book" as a noun, and B gives a location that was not asked for.',
    'beginner',
  ),
  response(
    'How often do you back up the customer database?',
    ['Every Friday evening.', 'Customers from overseas.', 'Please back the truck up.'],
    'a',
    '"How often" asks about frequency; A gives it. B repeats "customer", and C uses "back up" with a different meaning.',
    'intermediate',
  ),
  response(
    "Why don't we ask Ms. Patel to review the contract?",
    [
      'Because it was already signed.',
      "That's a good idea. She's an expert.",
      'I reviewed the film last week.',
    ],
    'b',
    '"Why don\'t we…" is a suggestion, not a request for a reason. B accepts it. A wrongly answers with "because", and C repeats "reviewed".',
    'intermediate',
  ),
  response(
    'Where can I find the updated price list?',
    ['Prices went up in May.', "I think it's on the shared drive.", 'A list of ten items.'],
    'b',
    'B gives a location for the list. A repeats the idea of prices, and C repeats "list" without saying where it is.',
    'beginner',
  ),
  response(
    'Is parking free for visitors?',
    ["He's free after lunch.", 'I visited them last year.', 'Yes, for the first two hours.'],
    'c',
    'C answers the yes/no question and adds a limit. A uses "free" to mean available, and B plays on "visitors".',
    'beginner',
  ),
  response(
    'Who approved the budget for the new advertising campaign?',
    ['The finance director did.', 'About fifty thousand dollars.', "It's a great campaign."],
    'a',
    '"Who" needs a person; A names one. B gives an amount, and C repeats "campaign".',
    'beginner',
  ),
  response(
    'Would you prefer a window seat or an aisle seat?',
    ["Yes, I'd like that.", 'In aisle five.', "I don't mind either way."],
    'c',
    'A choice question cannot be answered with "yes". C says either option is acceptable. B repeats "aisle" as a location.',
    'intermediate',
  ),
  response(
    'The client wants the designs by Wednesday instead of Friday.',
    ['Designs from last year.', "Then we'll have to work late this week.", 'On Friday afternoon.'],
    'b',
    'B reacts to the earlier deadline with a logical consequence. A repeats "designs", and C repeats "Friday".',
    'intermediate',
  ),
  response(
    'What time does the pharmacy close today?',
    ["It's close to the bank.", 'A prescription refill.', 'Not until nine tonight.'],
    'c',
    'C gives a closing time. A uses "close" meaning "near", and B is related to pharmacies but does not answer.',
    'beginner',
  ),
  response(
    "Haven't you met our new sales director?",
    ['We sold more this year.', 'Yes, at the orientation last week.', "Let's meet in the lobby."],
    'b',
    'B answers the negative question and says when they met. A plays on "sales", and C repeats "meet".',
    'intermediate',
  ),
  response(
    'Can you help me move these tables before the meeting?',
    ["Sure, I'll be right there.", 'The meeting went well.', 'A table of figures.'],
    'a',
    'A agrees to the request. B repeats "meeting", and C uses "table" with a different meaning.',
    'beginner',
  ),
  response(
    'How much does it cost to send this package overnight?',
    ['It arrived this morning.', 'Let me weigh it first.', 'Some packing tape.'],
    'b',
    'B is an indirect but logical answer: the price depends on the weight. A is about a past delivery, and C sounds like "package".',
    'advanced',
  ),
  response(
    'Should I send the invoice by e-mail or by regular mail?',
    ['Yes, please send it.', 'It was a large invoice.', 'E-mail would be faster.'],
    'c',
    'C picks one of the two choices. A says "yes" to a choice question, and B repeats "invoice".',
    'beginner',
  ),
  response(
    'Why is the café on the ground floor so crowded today?',
    ["They're giving away free coffee.", 'Two cups, please.', "It's on the ground floor."],
    'a',
    'A gives a reason for the crowd. B sounds like an order at a café, and C repeats the location.',
    'beginner',
  ),
  response(
    "Let's take a short break before the next presentation.",
    [
      'The copier broke yesterday.',
      'Good idea. I could use some coffee.',
      'She gave a great presentation.',
    ],
    'b',
    'B accepts the suggestion. A uses "broke", which sounds like "break", and C repeats "presentation".',
    'intermediate',
  ),
  response(
    "You're going to the trade show in Chicago, aren't you?",
    ['The show starts at eight.', 'No, Ms. Kim is going instead.', 'I trade stocks online.'],
    'b',
    'B answers the tag question and adds who is going. A repeats "show", and C uses "trade" with another meaning.',
    'intermediate',
  ),
  response(
    'Where did you put the spare keys to the storage room?',
    ["There's plenty of spare room.", "It's the key issue.", "They're in my top desk drawer."],
    'c',
    'C gives the location of the keys. A repeats "spare" and "room", and B uses "key" to mean "main".',
    'beginner',
  ),
  response(
    "Would you mind closing the door? It's a bit noisy.",
    ['Not at all.', "Yes, it's closed on Sundays.", "It's near the door."],
    'a',
    '"Not at all" means the speaker does not mind, so A agrees to the request. B uses "closed" about business hours, and C repeats "door".',
    'intermediate',
  ),
  response(
    'How did the product demonstration go?',
    ['Really well. The buyers were impressed.', 'Go straight ahead.', "It's on Tuesday morning."],
    'a',
    'A describes how the demonstration went. B repeats "go" as a direction, and C gives a time.',
    'beginner',
  ),
  response(
    'Whose turn is it to order office supplies?',
    [
      'Paper and pens, mostly.',
      "I did it last month, so it's Martin's.",
      'Turn left at the corner.',
    ],
    'b',
    '"Whose turn" needs a person; B names Martin. A lists supplies, and C repeats "turn".',
    'intermediate',
  ),
  response(
    'Do you know if the train to Easton is on time?',
    [
      'We train new staff every month.',
      "It's time for lunch.",
      "The screen says it's running ten minutes late.",
    ],
    'c',
    'C answers with information about the train. A uses "train" as a verb, and B repeats "time".',
    'intermediate',
  ),
  response(
    "I can't find the file for the Morrison account.",
    ['Leah was using it this morning.', "It's a fine account.", "I'll file a report."],
    'a',
    'A helps by suggesting who has the file. B repeats "account", and C uses "file" as a verb.',
    'advanced',
  ),
  response(
    "Isn't the quarterly meeting usually held in the main hall?",
    [
      'Every three months.',
      'Down the hall on your right.',
      "Normally, but it's being painted this week.",
    ],
    'c',
    'C confirms the usual location and explains the change. A plays on "quarterly", and B repeats "hall" as a direction.',
    'advanced',
  ),
];

// ---------------------------------------------------------------- Part 3

const C1 =
  "Woman: Raj, have you seen the notice about the charity fun run in Elmwood Park? Our company is sponsoring it this year. Man: I saw it. It's on the last Saturday of the month, right? Woman: That's right. The organizers need at least forty employees to sign up, but so far only about twenty have. Man: Maybe people don't know about it. The notice was only posted in the break room. Woman: Good point. I'll ask the communications team to include it in Friday's company newsletter. Man: And I could design some T-shirts for our runners. I did the logos for last year's holiday party.";

const C2 =
  "Woman: Thank you for calling Skyport Internet. How can I help you? Man: Hi, I run a small accounting office on Harbor Street, and our Internet connection has been extremely slow since Monday. We can barely send files to our clients. Woman: I'm sorry about that. Let me run a test on your line. OK, it looks like there's a problem with the equipment outside your building, so I'll need to send a technician. Man: How soon can someone come? Tax season starts next week. Woman: The earliest appointment is tomorrow between one and three P.M. Man: That's fine. Someone will be in the office all afternoon.";

const C3 =
  "Woman: Before tonight's dinner service, I have some news. Our seafood supplier just called. Because of the storm along the coast, they can't deliver any fresh fish until Thursday. Man: That's a problem. The grilled salmon is our most popular dish. Man 2: We still have some salmon in the freezer, but only enough for about fifteen plates. Woman: OK. Let's serve it until it runs out, and then the servers can recommend the roasted chicken special. Man: I'll update the chalkboard by the entrance so customers know ahead of time. Man 2: And I'll call the farmers market to see if they can send extra vegetables for the chicken dish.";

const C4 =
  "Man: Excuse me, I'm looking for a book called The Patient Investor. I checked the business section, but I couldn't find it. Woman: Let me look it up. Hmm, we sold our last copy yesterday, I'm afraid. I can order one for you, and it should arrive by Thursday. Man: I'm leaving on a business trip Wednesday morning. Woman: In that case, our Lakeview branch has two copies. It's about ten minutes from here. I can call them and ask them to hold one for you. Man: Please do. I'll go over there after lunch.";

const C5 =
  "Woman: Hi, Ahmed. Did you get a price quote for the new projectors for the training rooms? Man: Yes. Buying four of them would cost about eight thousand dollars. That's more than we have left in this year's equipment budget. Woman: Hmm. Have you looked into leasing them instead? When we leased our copiers, the monthly payments were quite low, and maintenance was included. Man: I hadn't thought of that. I'll contact the supplier this afternoon and ask about lease options. Woman: Good. If you can send me the figures by Friday, I'll include them in my proposal to the director.";

const C6 =
  "Man: Hi, I have a reservation for a compact car. The name is Lucas Brenner. Woman: Welcome, Mr. Brenner. Unfortunately, we don't have any compact cars available right now. Several customers returned their vehicles late. But we can give you a midsize car at no extra charge. Man: That's fine. Does it have a navigation system? I've never driven in this city before. Woman: All our midsize cars have built-in navigation. Here are your keys. Your car is in space twenty-two, in the lot across from Terminal B. Man: Thanks. I'll be returning it Sunday evening. Should I bring it back here? Woman: Yes. If the counter is closed, just leave the keys in the drop box.";

const C7 =
  "Woman: Thanks for showing me this space, Mr. Ito. Our design firm is growing, and we need room for about twenty people. Man: This floor is just over three thousand square feet, and the large windows provide a lot of natural light. Woman: It's lovely. My main concern is parking. Many of our staff members drive to work. Man: The building has an underground garage, and tenants receive fifteen spaces as part of the lease. There's also a train station two blocks away. Woman: That should be enough. Could you e-mail me a copy of the lease terms? I'd like to review them with my business partner.";

const C8 =
  "Man: Sofia, Greg, how are the new handheld scanners working out? Woman: Mostly well. They read bar codes much faster than the old ones. Man 2: The only problem is the batteries. They don't last a full shift, so we've had to stop and recharge them in the middle of the afternoon. Man: I see. I'll ask the manufacturer whether they sell longer-lasting batteries. In the meantime, let's buy a few spares so you can swap them out. Woman: That would help. Could we also get a charging station near the loading area? Right now we have to walk all the way back to the office. Man: I'll look into it.";

const C9 =
  "Woman: Hello, Mr. Adeyemi? This is Hannah Cole from Westbrook Engineering. We received your application for the project coordinator position, and we'd like to invite you for an interview. Man: That's great news. Thank you. Woman: Would next Tuesday at ten A.M. work for you? Man: I'm on a job site out of town until Wednesday. Woman: I see. Then how about Thursday afternoon? Our hiring manager is free at two. Man: Thursday at two is perfect. Should I bring anything? Woman: Please bring two examples of project schedules you've created. I'll e-mail you directions to our office.";

const C10 =
  "Man: Hi, I'd like some information about memberships. I just moved to the neighborhood. Woman: Welcome! We have two options: a basic membership, which is forty dollars a month, and a premium membership for sixty, which includes group fitness classes and use of the pool. Man: I mostly want to swim, so I guess I'd need the premium one. Woman: Actually, there's a promotion this month. If you sign up for a year, the first two months of premium are half price. Man: That sounds good. Can I try the pool before I decide? Woman: Of course. Here's a free day pass. Just show it at the locker room entrance.";

const C11 =
  "Woman: Peter, our colleagues from the Seoul office arrive on Monday. Have we finalized their schedule? Man: Almost. They'll tour the factory on Monday afternoon, and the product review meetings are on Tuesday and Wednesday. Woman: What about Wednesday evening? I'd like to take them somewhere special before they fly home. Man: How about the Riverside Maritime Museum? It's open late on Wednesdays, and it has a restaurant with a great view of the harbor. Woman: Perfect. Can you reserve a table for eight? Man: Sure. I'll also arrange for a car to pick them up from their hotel.";

const C12 =
  "Man: Hi, Carla, it's Nate. I'm calling about the photo shoot for the magazine's travel feature. The forecast for Saturday is heavy rain all day. Woman: Oh no. We were planning to take all the pictures on the beach. Man: Right. I checked with the models, and they can all come on Sunday instead. Woman: Sunday? I'm supposed to be at my sister's graduation. Man: Well, my assistant has worked on several of these shoots. She could direct it if you send her your notes. Woman: I guess that would work. I'll e-mail her the shot list tonight.";

const C13 =
  "Woman: Hi, I'd like to have the sleeves on this jacket shortened. I'm wearing it to a conference in Denver next week. Man: Sure. Let me take some measurements. OK, about two centimeters on each sleeve. Normally that takes five business days. Woman: My flight leaves on Monday. Is there any way to have it done sooner? Man: We offer a rush service for an extra fifteen dollars. It would be ready Friday afternoon. Woman: That works. Can I pay when I pick it up? Man: I'm afraid we ask for payment in advance for rush orders.";

const PART3: Authored[] = [
  ...conv(C1, [
    {
      prompt: 'What event are the speakers discussing?',
      options: ['A product launch', 'A holiday party', 'A charity race', 'A park cleanup'],
      answer: 'c',
      explanation:
        'The woman mentions "the charity fun run in Elmwood Park" that the company is sponsoring. The holiday party is mentioned only as a past event.',
      difficulty: 'beginner',
      skills: ['gist'],
    },
    {
      prompt: 'What problem does the woman mention?',
      options: [
        'The date of the event has changed.',
        'Not enough employees have registered.',
        'The park will be closed.',
        'A sponsor has withdrawn.',
      ],
      answer: 'b',
      explanation:
        'She says the organizers "need at least forty employees to sign up, but so far only about twenty have."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What does the man offer to do?',
      options: [
        'Create some clothing designs',
        'Post a notice in the break room',
        'Write a newsletter article',
        'Contact the event organizers',
      ],
      answer: 'a',
      explanation:
        'He says, "I could design some T-shirts for our runners." The woman, not the man, will contact the communications team about the newsletter.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...conv(C2, [
    {
      prompt: 'Who most likely is the woman?',
      options: [
        'A customer service representative',
        'An accountant',
        'A building manager',
        'A delivery driver',
      ],
      answer: 'a',
      explanation:
        'She answers "Thank you for calling Skyport Internet," tests the line and schedules a technician. The man is the one who runs an accounting office.',
      difficulty: 'beginner',
      skills: ['inference'],
    },
    {
      prompt: 'Why does the man say, "Tax season starts next week"?',
      options: [
        'To request a discount on his bill',
        'To explain why he is moving offices',
        'To ask for advice about taxes',
        'To stress that the problem must be fixed quickly',
      ],
      answer: 'd',
      explanation:
        'He says it right after asking "How soon can someone come?" As an accountant, he will soon be very busy sending files, so he needs a fast repair.',
      difficulty: 'advanced',
      skills: ['speaker intent'],
    },
    {
      prompt: 'When will a technician visit?',
      options: ['This afternoon', 'Tomorrow morning', 'Tomorrow afternoon', 'Next week'],
      answer: 'c',
      explanation:
        'The earliest appointment is "tomorrow between one and three P.M." Next week is when tax season starts.',
      difficulty: 'beginner',
      skills: ['detail'],
    },
  ]),
  ...conv(C3, [
    {
      prompt: 'Where do the speakers most likely work?',
      options: ['At a fish market', 'At a farm', 'At a restaurant', 'At a grocery store'],
      answer: 'c',
      explanation:
        'They discuss "tonight\'s dinner service", their most popular dish, servers and customers. A fish supplier and a farmers market are mentioned only as outside businesses.',
      difficulty: 'beginner',
      skills: ['inference'],
    },
    {
      prompt: 'What problem does the woman mention?',
      options: [
        'A delivery will be delayed.',
        'A freezer is not working.',
        'A cook is out sick.',
        'Some menus were printed incorrectly.',
      ],
      answer: 'a',
      explanation:
        'Because of a storm, the supplier "can\'t deliver any fresh fish until Thursday." The freezer is working — it still holds some salmon.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What does the first man say he will do?',
      options: [
        'Order more salmon',
        'Update a sign',
        'Call a farmers market',
        'Train some servers',
      ],
      answer: 'b',
      explanation:
        'The first man says, "I\'ll update the chalkboard by the entrance." It is the second man who will call the farmers market.',
      difficulty: 'advanced',
      skills: ['next action'],
    },
  ]),
  ...conv(C4, [
    {
      prompt: 'What is the man looking for?',
      options: ['A travel guide', 'A specific book', 'A store directory', 'A gift card'],
      answer: 'b',
      explanation: 'He asks for "a book called The Patient Investor."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt: 'Why does the man say, "I\'m leaving on a business trip Wednesday morning"?',
      options: [
        'To indicate that an order would arrive too late',
        'To ask for recommendations on travel books',
        'To explain why he is in a hurry right now',
        'To request express shipping to his hotel',
      ],
      answer: 'a',
      explanation:
        'The woman says an ordered copy would arrive by Thursday. He replies that he leaves Wednesday, meaning Thursday is too late. She then suggests another branch.',
      difficulty: 'advanced',
      skills: ['speaker intent'],
    },
    {
      prompt: 'What will the woman most likely do next?',
      options: [
        'Place an order',
        'Give directions to the business section',
        'Process a refund',
        'Call another branch',
      ],
      answer: 'd',
      explanation:
        'She offers to "call them and ask them to hold one for you," and the man says, "Please do."',
      difficulty: 'intermediate',
      skills: ['next action'],
    },
  ]),
  ...conv(C5, [
    {
      prompt: 'What are the speakers mainly discussing?',
      options: [
        'Replacing office furniture',
        'Getting new projectors',
        'Repairing a copier',
        'Scheduling a training session',
      ],
      answer: 'b',
      explanation:
        'The woman asks about "a price quote for the new projectors for the training rooms," and the rest of the talk is about how to pay for them.',
      difficulty: 'beginner',
      skills: ['gist'],
    },
    {
      prompt: 'What does the woman suggest?',
      options: [
        'Delaying a purchase',
        'Buying fewer items',
        'Leasing some equipment',
        'Requesting a larger budget',
      ],
      answer: 'c',
      explanation: 'She asks, "Have you looked into leasing them instead?"',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What does the woman ask the man to send her by Friday?',
      options: [
        'Some cost information',
        'A signed contract',
        'A list of trainees',
        'A maintenance report',
      ],
      answer: 'a',
      explanation:
        'She says, "If you can send me the figures by Friday," referring to the lease prices he will get from the supplier.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...conv(C6, [
    {
      prompt: 'Where does the conversation most likely take place?',
      options: [
        'At a car dealership',
        'At a repair shop',
        'At a parking garage',
        'At an airport rental counter',
      ],
      answer: 'd',
      explanation:
        'The man has a car reservation and will return the car on Sunday, and the car is parked "across from Terminal B."',
      difficulty: 'intermediate',
      skills: ['inference'],
    },
    {
      prompt: 'Why is the man given a different car?',
      options: [
        'He asked for a larger vehicle.',
        'His reservation was lost.',
        'No compact cars are available.',
        'His original car needs repairs.',
      ],
      answer: 'c',
      explanation:
        'The woman says "we don\'t have any compact cars available right now" because other customers returned vehicles late.',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt: 'What does the woman tell the man to do if the counter is closed?',
      options: [
        'Call a phone number',
        'Park in space twenty-two',
        'Return the car on Monday',
        'Leave the keys in a box',
      ],
      answer: 'd',
      explanation:
        '"If the counter is closed, just leave the keys in the drop box." Space twenty-two is where he picks up the car.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...conv(C7, [
    {
      prompt: 'Who most likely is the man?',
      options: [
        'An interior designer',
        'A train conductor',
        'A parking attendant',
        'A real estate agent',
      ],
      answer: 'd',
      explanation:
        'He shows the woman an office floor, describes its size and explains the lease terms. It is the woman who works for a design firm.',
      difficulty: 'intermediate',
      skills: ['inference'],
    },
    {
      prompt: 'What is the woman concerned about?',
      options: [
        'The amount of natural light',
        'The size of the kitchen',
        'The availability of parking',
        'The length of the lease',
      ],
      answer: 'c',
      explanation:
        'She says, "My main concern is parking. Many of our staff members drive to work." She praises the light.',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt: 'What does the woman ask the man to do?',
      options: [
        'Lower the rent',
        'Send her a document',
        'Show her another floor',
        'Meet her business partner',
      ],
      answer: 'b',
      explanation:
        'She asks, "Could you e-mail me a copy of the lease terms?" She will review them with her partner herself.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...conv(C8, [
    {
      prompt: 'What are the speakers mainly discussing?',
      options: [
        'A shipping schedule',
        'A training program',
        'Office renovations',
        'Some new devices',
      ],
      answer: 'd',
      explanation:
        'The first man asks "how are the new handheld scanners working out?" and the others describe their performance.',
      difficulty: 'beginner',
      skills: ['gist'],
    },
    {
      prompt: 'According to the second man, what is the problem?',
      options: [
        'The scanners are too slow.',
        'The batteries run out too quickly.',
        'Some bar codes are hard to read.',
        'The office is too far from the loading area.',
      ],
      answer: 'b',
      explanation:
        'He says the batteries "don\'t last a full shift." The woman says the scanners are faster, and it is she who mentions the distance to the office.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What does the woman request?',
      options: [
        'Longer work shifts',
        'A different manufacturer',
        'A conveniently located charging station',
        'Additional staff members',
      ],
      answer: 'c',
      explanation:
        'She asks, "Could we also get a charging station near the loading area?" because walking to the office takes time.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...conv(C9, [
    {
      prompt: 'Why is the woman calling?',
      options: [
        'To offer the man a job',
        'To arrange an interview',
        'To confirm a project deadline',
        'To request a reference',
      ],
      answer: 'b',
      explanation:
        'She says, "we\'d like to invite you for an interview," and they agree on a time. No job has been offered yet.',
      difficulty: 'beginner',
      skills: ['purpose'],
    },
    {
      prompt: 'Why does the man say, "I\'m on a job site out of town until Wednesday"?',
      options: [
        'To explain that he cannot come at the suggested time',
        'To describe the duties of his current job',
        'To ask to be paid for travel costs',
        'To suggest meeting at a job site',
      ],
      answer: 'a',
      explanation:
        'It is his reply to "Would next Tuesday at ten A.M. work for you?" The woman then offers Thursday, showing she understood he is unavailable Tuesday.',
      difficulty: 'intermediate',
      skills: ['speaker intent'],
    },
    {
      prompt: 'What does the woman ask the man to bring?',
      options: [
        'A list of references',
        'An identification card',
        'A copy of his résumé',
        'Examples of schedules he has prepared',
      ],
      answer: 'd',
      explanation: 'She says, "Please bring two examples of project schedules you\'ve created."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...conv(C10, [
    {
      prompt: 'What does the man say he recently did?',
      options: [
        'Started a new job',
        'Joined a swim team',
        'Moved to the area',
        'Canceled a membership',
      ],
      answer: 'c',
      explanation: 'He says, "I just moved to the neighborhood."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt: 'What does the woman say about a promotion?',
      options: [
        'It is only for basic members.',
        'It ends today.',
        'It includes a free fitness class.',
        'It reduces the price of the first two months.',
      ],
      answer: 'd',
      explanation:
        'With a one-year sign-up, "the first two months of premium are half price." It runs "this month", not just today.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What does the woman give the man?',
      options: ['A class schedule', 'A one-day pass', 'A locker key', 'A membership card'],
      answer: 'b',
      explanation:
        '"Here\'s a free day pass." He shows it at the locker room, but no key is given, and he has not joined yet.',
      difficulty: 'beginner',
      skills: ['detail'],
    },
  ]),
  ...conv(C11, [
    {
      prompt: 'Who will be visiting the company?',
      options: [
        'Some job applicants',
        'Some coworkers from another office',
        'A group of investors',
        'A museum director',
      ],
      answer: 'b',
      explanation: 'The woman says "our colleagues from the Seoul office arrive on Monday."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt: 'What will happen on Monday afternoon?',
      options: [
        'A factory tour',
        'A product review meeting',
        'A dinner at a museum',
        'A flight home',
      ],
      answer: 'a',
      explanation:
        '"They\'ll tour the factory on Monday afternoon." The reviews are Tuesday and Wednesday, and the dinner is Wednesday evening.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What does the woman ask the man to do?',
      options: [
        'Book some flights',
        'Call a hotel',
        'Prepare a presentation',
        'Make a restaurant reservation',
      ],
      answer: 'd',
      explanation:
        'She asks, "Can you reserve a table for eight?" at the museum restaurant. The car from the hotel is the man\'s own idea.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...conv(C12, [
    {
      prompt: "What is the purpose of the man's call?",
      options: [
        'To cancel a magazine subscription',
        'To discuss a problem caused by the weather',
        'To schedule a graduation photo',
        'To recommend a beach for a vacation',
      ],
      answer: 'b',
      explanation:
        'He calls because "The forecast for Saturday is heavy rain all day," which affects the planned beach photo shoot.',
      difficulty: 'intermediate',
      skills: ['purpose'],
    },
    {
      prompt: 'What does the woman say she will do on Sunday?',
      options: [
        'Attend a family event',
        'Go to the beach',
        'Visit a printing company',
        'Meet with some models',
      ],
      answer: 'a',
      explanation:
        'She says, "I\'m supposed to be at my sister\'s graduation," so she cannot attend the rescheduled shoot.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What will the woman send tonight?',
      options: ['A contract', 'A weather report', 'A travel itinerary', 'A list of planned photos'],
      answer: 'd',
      explanation:
        '"I\'ll e-mail her the shot list tonight." A shot list is a list of the photos to be taken.',
      difficulty: 'advanced',
      skills: ['next action'],
    },
  ]),
  ...conv(C13, [
    {
      prompt: 'Where does the conversation most likely take place?',
      options: [
        'At a travel agency',
        'At a conference hall',
        "At a tailor's shop",
        'At a shoe store',
      ],
      answer: 'c',
      explanation:
        'The woman wants the jacket sleeves shortened, and the man takes measurements and quotes an alteration time.',
      difficulty: 'beginner',
      skills: ['inference'],
    },
    {
      prompt: 'What does the man offer?',
      options: [
        'A discount on the jacket',
        'Faster service for an extra fee',
        'Free delivery to the airport',
        'A replacement jacket',
      ],
      answer: 'b',
      explanation:
        '"We offer a rush service for an extra fifteen dollars. It would be ready Friday afternoon."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What does the man say about rush orders?',
      options: [
        'They must be paid for in advance.',
        'They are available only on weekdays.',
        'They take five business days.',
        'They can be picked up on Monday.',
      ],
      answer: 'a',
      explanation:
        '"We ask for payment in advance for rush orders." Five business days is the normal time, not the rush time.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
];

// ---------------------------------------------------------------- Part 4

const T1 =
  "Good morning, visitors, and welcome to the Glenford Museum of Natural History. Please note that the dinosaur hall on the second floor is closed today while we install lighting for our new exhibit, Giants of the Ice Age, which opens this Saturday. We apologize for any inconvenience. In the meantime, we invite you to visit our ocean life gallery on the first floor, where a guide will give a free talk about whales at eleven o'clock. Also, museum members can preview the new exhibit on Friday evening. If you'd like to become a member, please stop by the information desk near the main entrance.";

const T2 =
  "Hello, this message is for Ms. Amelia Novak. This is Derek calling from Fernwood Home Furnishings about the dining table you ordered. I'm sorry to say that the delivery we scheduled for this Thursday won't be possible. The table was slightly damaged in our warehouse, and we'd like to send you a new one from the factory instead. It should reach our warehouse on the fifteenth, and we can deliver it to you the following day. As an apology, we'll also include the matching bench at no charge. Please call me back at 555-0148 to confirm that the new delivery date works for you.";

const T3 =
  "This is Maria Lopez with your Kingsport morning traffic update. If you're heading downtown on Highway 9, expect delays of up to thirty minutes. Road crews are repairing the surface near the Oak Street exit, and only one lane is open. The work is scheduled to continue until Friday, so drivers may want to use Riverside Drive instead. Meanwhile, the city's new express bus line begins service today, with buses to the business district every ten minutes during rush hour. Stay tuned for the weekend weather forecast, coming up next.";

const T4 =
  "Good evening, and thank you all for coming to Hartwell Pharmaceuticals' annual awards dinner. Our first award tonight, for Outstanding Leadership, goes to Dr. Naomi Sato. Dr. Sato joined our research department twelve years ago, and since then she's led the team that developed two of our best-selling allergy medications. Last year, she also started a mentoring program that has already helped more than thirty junior scientists. And I'll let you in on a secret: she asked me to keep this speech short. So please join me in welcoming Dr. Sato to the stage to accept her award.";

const T5 =
  'Are you a small business owner who spends too much time on paperwork? Try LedgerLeaf, the easy-to-use accounting software designed for businesses with fewer than fifty employees. LedgerLeaf automatically tracks your income and expenses, sends invoices to your customers and even reminds you when tax payments are due. And because it works on your phone, you can manage your accounts from anywhere. Right now, you can try LedgerLeaf free for sixty days, with no credit card required. Just go to our website and click Start Trial.';

const T6 =
  'Attention, all staff. This is Brian from Facilities. As many of you know, the east parking lot will be resurfaced next week, from Monday through Wednesday. During that time, the lot will be completely closed. Employees who normally park there can use the Grandview Street garage, and the company will pay the parking fees. Just keep your receipts and submit them with your monthly expenses. Also, a shuttle van will run between the garage and our main entrance every fifteen minutes from seven to ten in the morning. If you have any questions, please contact me at extension 214.';

const T7 =
  'Attention, passengers traveling on the four-fifteen express train to Millbrook. Your train will now depart from platform seven instead of platform three because of track maintenance. Please note that the departure time has not changed. Passengers who need help with heavy luggage can ask any staff member wearing a green vest. Also, the café on platform three is closed this afternoon, but a coffee cart is available near the main ticket office. Thank you for your patience.';

const T8 =
  "Welcome back to Business Voices on Radio 88.3. My guest today is Tomás Rivera, the founder of Pedal Fresh, a company that delivers groceries by bicycle in the downtown area. Tomás started the business five years ago with just two bikes, and today Pedal Fresh has more than sixty riders and serves over three thousand customers a week. He's here to talk about how his company has shortened delivery times while keeping costs low. Later in the show, we'll be taking calls from listeners, so if you have a question for Tomás, call us at 555-0199.";

const T9 =
  "OK, everyone, let's get started. Beginning Monday, guests will be able to rate their stay on tablets at the front desk when they check out. Management will review the ratings every week, and staff members who receive positive comments will be recognized at our monthly meeting. Now, I know some of you are worried that guests will only use the tablets to complain. Well, at our sister hotel in Brighton, eighty percent of the comments in the first month were positive. So please encourage guests to use the tablets. After this meeting, Carmen will explain how they work.";

const T10 =
  "Hi, Mr. Okonkwo, this is Lena Fischer from the Green Building Summit. I'm calling about your presentation on energy-efficient roofing. We originally scheduled you for Room 101 on Thursday morning, but more than three hundred people have signed up for your session. Room 101 holds sixty. So we've moved you to the main auditorium, at the same time. The auditorium has a much larger screen, so you may want to make sure your slides display correctly. Our technician will be there from eight o'clock on Thursday if you'd like to test them before your talk. Please let me know if you have any questions.";

const PART4: Authored[] = [
  ...talk(T1, [
    {
      prompt: 'Why is the dinosaur hall closed?',
      options: [
        'It is being cleaned.',
        'Lighting is being installed.',
        'A private event is taking place.',
        'Some fossils are being moved.',
      ],
      answer: 'b',
      explanation: 'It is closed "while we install lighting for our new exhibit."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt: "What will happen at eleven o'clock?",
      options: [
        'A membership drive will begin.',
        'The museum will close early.',
        'A presentation about whales will start.',
        'A new exhibit will open.',
      ],
      answer: 'c',
      explanation:
        '"A guide will give a free talk about whales at eleven o\'clock." The new exhibit opens on Saturday.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'According to the speaker, what can museum members do on Friday evening?',
      options: [
        'See an exhibit before it opens',
        'Meet a scientist',
        'Receive a free gift',
        'Attend a dinner',
      ],
      answer: 'a',
      explanation:
        '"Museum members can preview the new exhibit on Friday evening," the day before it opens on Saturday.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...talk(T2, [
    {
      prompt: 'What is the purpose of the message?',
      options: [
        'To advertise a new product',
        'To request a payment',
        'To confirm an address',
        'To reschedule a delivery',
      ],
      answer: 'd',
      explanation:
        'Derek explains that Thursday\'s delivery "won\'t be possible" and proposes a new date, asking her to confirm it.',
      difficulty: 'intermediate',
      skills: ['purpose'],
    },
    {
      prompt: 'According to the speaker, what happened to the table?',
      options: [
        'It sold out.',
        'It was damaged.',
        'It was sent to the wrong address.',
        'It was the wrong size.',
      ],
      answer: 'b',
      explanation: '"The table was slightly damaged in our warehouse."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt: 'What does the speaker offer the listener?',
      options: ['A full refund', 'A discount on her next order', 'A free item', 'Express shipping'],
      answer: 'c',
      explanation: '"We\'ll also include the matching bench at no charge."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...talk(T3, [
    {
      prompt: 'What is causing delays on Highway 9?',
      options: ['An accident', 'Bad weather', 'Road repairs', 'A parade'],
      answer: 'c',
      explanation: '"Road crews are repairing the surface near the Oak Street exit."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt: 'What does the speaker suggest drivers do?',
      options: [
        'Take a different road',
        'Leave home earlier',
        'Take the train',
        'Avoid downtown on Friday',
      ],
      answer: 'a',
      explanation: 'She says "drivers may want to use Riverside Drive instead."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What will listeners most likely hear next?',
      options: [
        'A sports update',
        'A weather forecast',
        'An interview with the mayor',
        'Local business news',
      ],
      answer: 'b',
      explanation: '"Stay tuned for the weekend weather forecast, coming up next."',
      difficulty: 'beginner',
      skills: ['next action'],
    },
  ]),
  ...talk(T4, [
    {
      prompt: 'Where is the talk most likely taking place?',
      options: [
        'At a medical conference',
        'At a product launch',
        'At a retirement party',
        'At an awards ceremony',
      ],
      answer: 'd',
      explanation:
        'The speaker welcomes guests to "Hartwell Pharmaceuticals\' annual awards dinner" and presents an award. Dr. Sato is being honored, not retiring.',
      difficulty: 'beginner',
      skills: ['inference'],
    },
    {
      prompt: 'Why does the speaker say, "she asked me to keep this speech short"?',
      options: [
        'To indicate that the dinner is running late',
        "To make a light-hearted comment about Dr. Sato's modesty",
        'To criticize the event organizers',
        'To explain why some information was left out of the program',
      ],
      answer: 'b',
      explanation:
        'He shares the "secret" playfully after listing her achievements, suggesting she does not like a lot of praise, and then invites her to the stage.',
      difficulty: 'advanced',
      skills: ['speaker intent'],
    },
    {
      prompt: 'According to the speaker, what did Dr. Sato start last year?',
      options: [
        'A mentoring program',
        'A research laboratory',
        'A new company',
        'An allergy clinic',
      ],
      answer: 'a',
      explanation:
        '"Last year, she also started a mentoring program." Allergy medications are what her team developed.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...talk(T5, [
    {
      prompt: 'What is being advertised?',
      options: [
        'A software program',
        'A bank account',
        'A mobile phone',
        'A tax consulting service',
      ],
      answer: 'a',
      explanation: 'The ad promotes "LedgerLeaf, the easy-to-use accounting software."',
      difficulty: 'beginner',
      skills: ['gist'],
    },
    {
      prompt: 'What feature of the product does the speaker mention?',
      options: [
        'It offers legal advice.',
        'It prints paychecks.',
        'It works on mobile phones.',
        'It translates documents.',
      ],
      answer: 'c',
      explanation: '"Because it works on your phone, you can manage your accounts from anywhere."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'How can listeners start a free trial?',
      options: [
        'By calling a toll-free number',
        'By providing credit card details',
        'By visiting a local store',
        'By going to a website',
      ],
      answer: 'd',
      explanation:
        '"Just go to our website and click Start Trial." The ad says no credit card is required.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...talk(T6, [
    {
      prompt: 'What will happen next week?',
      options: [
        'A parking lot will be resurfaced.',
        'A new garage will be built.',
        'Shuttle drivers will be hired.',
        'An entrance will be repainted.',
      ],
      answer: 'a',
      explanation:
        '"The east parking lot will be resurfaced next week, from Monday through Wednesday."',
      difficulty: 'beginner',
      skills: ['gist'],
    },
    {
      prompt: 'What are employees asked to do?',
      options: [
        'Arrive at work early',
        'Work from home',
        'Save their parking receipts',
        'Share rides with coworkers',
      ],
      answer: 'c',
      explanation:
        'The company will pay garage fees, so employees should "keep your receipts and submit them with your monthly expenses."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'According to the speaker, what will be available in the mornings?',
      options: ['Free breakfast', 'A shuttle service', 'Extra security guards', 'Reserved spaces'],
      answer: 'b',
      explanation:
        '"A shuttle van will run between the garage and our main entrance every fifteen minutes from seven to ten in the morning."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...talk(T7, [
    {
      prompt: 'What has changed about the train?',
      options: ['The departure time', 'The destination', 'The platform', 'The ticket price'],
      answer: 'c',
      explanation:
        'It "will now depart from platform seven instead of platform three." The speaker says the departure time has not changed.',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt: 'How can passengers get help with their luggage?',
      options: [
        'By speaking to a staff member in a green vest',
        'By going to the ticket office',
        'By calling a help line',
        'By using a luggage cart',
      ],
      answer: 'a',
      explanation:
        'Passengers "can ask any staff member wearing a green vest." The ticket office is where the coffee cart is.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What does the speaker say about the café?',
      options: [
        'It has moved to platform seven.',
        'It is offering discounts.',
        'It will reopen at four-fifteen.',
        'It is not open this afternoon.',
      ],
      answer: 'd',
      explanation: '"The café on platform three is closed this afternoon."',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
  ...talk(T8, [
    {
      prompt: 'What kind of business does Tomás Rivera own?',
      options: [
        'A grocery delivery company',
        'A bicycle manufacturer',
        'A radio station',
        'A farm',
      ],
      answer: 'a',
      explanation:
        'He founded Pedal Fresh, "a company that delivers groceries by bicycle." The bicycles are how it delivers, not what it makes.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
    {
      prompt: 'What does the speaker say about the business?',
      options: [
        'It recently moved downtown.',
        'It started last year.',
        'It has expanded significantly.',
        'It is hiring managers.',
      ],
      answer: 'c',
      explanation:
        'It began "with just two bikes" five years ago and now has "more than sixty riders."',
      difficulty: 'intermediate',
      skills: ['inference'],
    },
    {
      prompt: 'What are listeners invited to do?',
      options: [
        'Visit a website',
        'Enter a contest',
        'Order groceries online',
        'Call in with questions',
      ],
      answer: 'd',
      explanation: '"If you have a question for Tomás, call us at 555-0199."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
  ]),
  ...talk(T9, [
    {
      prompt: 'What will guests be able to do starting Monday?',
      options: [
        'Check in online',
        'Rate their stay on a tablet',
        'Order room service by phone',
        'Receive a discount',
      ],
      answer: 'b',
      explanation:
        '"Guests will be able to rate their stay on tablets at the front desk when they check out."',
      difficulty: 'beginner',
      skills: ['detail'],
    },
    {
      prompt:
        'Why does the speaker say, "at our sister hotel in Brighton, eighty percent of the comments in the first month were positive"?',
      options: [
        'To respond to a concern some staff members have',
        'To announce that some employees will be transferred',
        'To compare the prices of two hotels',
        'To praise the manager of another hotel',
      ],
      answer: 'a',
      explanation:
        'Right before this, the speaker says some staff "are worried that guests will only use the tablets to complain." The Brighton result shows that fear is unlikely to come true.',
      difficulty: 'advanced',
      skills: ['speaker intent'],
    },
    {
      prompt: 'What will Carmen do after the meeting?',
      options: [
        'Hand out some awards',
        'Contact the Brighton hotel',
        'Review the weekly ratings',
        'Explain how to use some devices',
      ],
      answer: 'd',
      explanation:
        '"After this meeting, Carmen will explain how they work," referring to the tablets. Management reviews the ratings.',
      difficulty: 'intermediate',
      skills: ['next action'],
    },
  ]),
  ...talk(T10, [
    {
      prompt: 'Who most likely is the listener?',
      options: ['A technician', 'A conference speaker', 'A building manager', 'A roofing customer'],
      answer: 'b',
      explanation:
        'The caller is phoning "about your presentation on energy-efficient roofing" at the summit.',
      difficulty: 'intermediate',
      skills: ['inference'],
    },
    {
      prompt: 'Why does the speaker say, "Room 101 holds sixty"?',
      options: [
        'To ask the listener to limit attendance',
        'To correct an error in the program',
        'To explain why a session has been moved',
        'To suggest dividing the session into two groups',
      ],
      answer: 'c',
      explanation:
        'More than three hundred people signed up, far more than sixty, "So we\'ve moved you to the main auditorium."',
      difficulty: 'advanced',
      skills: ['speaker intent'],
    },
    {
      prompt: 'What does the speaker suggest the listener do?',
      options: [
        'Shorten his talk',
        'Print extra handouts',
        'Register more attendees',
        'Check his slides in advance',
      ],
      answer: 'd',
      explanation:
        'She suggests he "make sure your slides display correctly" and says a technician will be there from eight if he wants to test them.',
      difficulty: 'intermediate',
      skills: ['detail'],
    },
  ]),
];

export const TOEIC_FT2_LISTENING = defineQuestions({ examId: 'toeic', blueprintId: 'toeic-lr' }, [
  ...PART1,
  ...PART2,
  ...PART3,
  ...PART4,
]);
