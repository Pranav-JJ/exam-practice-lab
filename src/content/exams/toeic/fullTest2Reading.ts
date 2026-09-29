import type { Difficulty } from '../../../domain/types';
import { choices, defineQuestions, originalPassage } from '../../shared/define';

// TOEIC Listening & Reading, Full Test 2 — Reading section (items 101–200).
// All texts, companies and people are fictional and were written for this app.

const FORM = 'toeic-lr-ft2';
const P5 = 'Part 5: Incomplete Sentences';
const P6 = 'Part 6: Text Completion';
const P7 = 'Part 7: Reading Comprehension';

type Item = Parameters<typeof defineQuestions>[1][number];
type Key = 'a' | 'b' | 'c' | 'd';

interface Spec {
  n: number;
  prompt: string;
  opts: [string, string, string, string];
  ans: Key;
  why: string;
  level: Difficulty;
  skills: string[];
}

function build(taskType: string, s: Spec, passageId?: string): Item {
  return {
    id: `toeic-ft2-r-${s.n}`,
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
    reservedForForm: FORM,
  };
}

const p5 = (s: Spec) => build(P5, s);
const on = (taskType: string, passageId: string) => (s: Spec) => build(taskType, s, passageId);
const blank = (n: number) => `Choose the best word or phrase for blank (${n}).`;
const insert = (n: number) => `Choose the sentence that best completes blank (${n}).`;

const ID = {
  p6a: 'toeic-ft2-p-riverside-rewards',
  p6b: 'toeic-ft2-p-denholm-parking',
  p6c: 'toeic-ft2-p-calloway-merger',
  p6d: 'toeic-ft2-p-aldercrest-letter',
  t1: 'toeic-ft2-p-shelves-texts',
  t2: 'toeic-ft2-p-cafeteria-notice',
  t3: 'toeic-ft2-p-beacon-ad',
  t4: 'toeic-ft2-p-fieldstone-email',
  t5: 'toeic-ft2-p-harbor-av-invoice',
  t6: 'toeic-ft2-p-website-chat',
  t7: 'toeic-ft2-p-tool-library-article',
  t8: 'toeic-ft2-p-sidewalk-permit',
  t9: 'toeic-ft2-p-pedal-post-article',
  t10: 'toeic-ft2-p-recycling-email',
  d1: 'toeic-ft2-p-marbury-rooms',
  d2: 'toeic-ft2-p-kinsley-job',
  m1: 'toeic-ft2-p-holbrook-order',
  m2: 'toeic-ft2-p-food-summit',
  m3: 'toeic-ft2-p-trevane-move',
};

export const TOEIC_FT2_READING_PASSAGES = [
  // ---------- Part 6 ----------
  originalPassage(
    ID.p6a,
    'Email: Riverside Books Reader Rewards',
    `To: Reader Rewards Members
From: Riverside Books
Subject: More points for every purchase

Dear Reader Rewards Member,

Starting March 1, Riverside Books ___(131)___ its Reader Rewards program. Members will earn two points for every dollar spent, ___(132)___ of the one point they earn now. ___(133)___ Points can be redeemed for store credit, event tickets or free shipping on online orders.

Please note that points earned before March 1 will remain valid ___(134)___ December 31. After that date, any unused points will expire.

Thank you for being a loyal customer.

The Riverside Books Team`,
  ),
  originalPassage(
    ID.p6b,
    'Memo: Parking Garage Resurfacing',
    `To: All Staff, Denholm Engineering
From: Facilities Office
Date: April 22
Subject: Parking garage resurfacing

The parking garage on Wexley Street will be resurfaced from May 6 to May 17. During this time, the garage will be ___(135)___ closed. Employees who normally park there may use the Carver Street lot, which has been reserved for our staff.

___(136)___, a shuttle bus will run between the Carver Street lot and our main entrance every 15 minutes from 7:00 to 9:30 A.M. ___(137)___

We understand that this change may cause some inconvenience. We ___(138)___ your patience while the work is completed.`,
  ),
  originalPassage(
    ID.p6c,
    'Article: Two Textile Makers to Merge',
    `Portvale Business Monthly — Industry News

PORTVALE (August 8) — Calloway Textiles and Brynmoor Fabrics announced on Tuesday that the two companies will merge by the end of the year. The ___(139)___ company will operate under the Calloway name and will employ roughly 1,200 people.

Calloway, which produces upholstery fabric for furniture makers, has been searching for a partner ___(140)___ several years. Brynmoor is known for its outdoor fabrics, which resist fading and moisture. ___(141)___

"Together, we can offer our customers a much wider range of products," said Calloway CEO Rowena Pike. Ms. Pike will lead the new company, and Brynmoor's president, Anton Lisle, will ___(142)___ as chief operating officer.`,
  ),
  originalPassage(
    ID.p6d,
    'Letter: Aldercrest Appliances Customer Care',
    `Dear Ms. Ferreira,

Thank you for contacting Aldercrest Appliances about your KX-40 coffee maker. We are sorry to hear that the machine stopped working ___(143)___ two months of purchase.

Because your coffee maker is still under warranty, we will replace it free of charge. ___(144)___ Once we receive it, a new machine will be shipped to you within three business days. To help us process your request ___(145)___, please include a copy of your receipt in the box.

If you have any further questions, our customer care team is available by phone seven days a week. We value your business and hope you continue to enjoy ___(146)___ products.

Sincerely,
Nathaniel Brooke
Customer Care Department`,
  ),

  // ---------- Part 7: single passages ----------
  originalPassage(
    ID.t1,
    'Text-Message Chain: Display Shelves',
    `Marcus Delaney (10:41 A.M.)
Hi Yuki. I'm at the Pinecrest warehouse picking up our order of display shelves. They only have 18 boxes ready, not 24.

Yuki Tanaka (10:43 A.M.)
Hmm. Did they say when the rest will be in?

Marcus Delaney (10:44 A.M.)
Tomorrow afternoon. Should I take what they have now?

Yuki Tanaka (10:46 A.M.)
Go ahead. The store opening isn't until Monday, and we only need 18 for the front section anyway.

Marcus Delaney (10:47 A.M.)
Got it. I'll ask them to deliver the remaining boxes to the store.`,
  ),
  originalPassage(
    ID.t2,
    'Notice: Cafeteria Kitchen Upgrade',
    `NOTICE — Halvorsen Tower Employees

The second-floor cafeteria kitchen will be upgraded from Monday, November 4, through Friday, November 15. During this period, hot meals will not be served. The cafeteria seating area will remain open, and a selection of sandwiches, salads and fruit will be sold from a temporary counter between 11:00 A.M. and 2:00 P.M.

Employees are also welcome to use the coffee bar in the ground-floor lobby, which will extend its closing time from 4:00 P.M. to 6:00 P.M. during the upgrade.

We thank you for your understanding.
Halvorsen Tower Management`,
  ),
  originalPassage(
    ID.t3,
    'Advertisement: Beacon Works Shared Offices',
    `Beacon Works Shared Offices — Now open in downtown Marlow

Need a professional place to work without the cost of a full office? Beacon Works offers:

• Shared desks from $180 per month
• Private offices for teams of two to six, from $650 per month
• Meeting rooms that can be booked by the hour
• High-speed Internet, printing and free coffee

All members have 24-hour access with a key card. Sign up before June 30, and your first month's fee will be cut in half.

Book a free tour at www.beaconworks.example.`,
  ),
  originalPassage(
    ID.t4,
    'Email: Changes to Delivery Schedule',
    `To: Gemma Liddell, Owner, The Copper Pot
From: Ravi Menon, Account Manager, Fieldstone Produce
Date: April 3
Subject: Changes to your delivery schedule

Dear Ms. Liddell,

Thank you for your continued business. I am writing to let you know about two changes to our service beginning May 1.

First, because we have added a new route in the Harrow district, deliveries to your restaurant will arrive on Tuesdays and Fridays instead of Mondays and Thursdays. Our drivers will still arrive before 8:00 A.M.

Second, orders must now be placed by 3:00 P.M. on the day before delivery, rather than 6:00 P.M. This will give our warehouse team more time to pack orders accurately.

If the new days do not suit your kitchen's needs, please call me at 555-0139, and I will do my best to find a solution.

Sincerely,
Ravi Menon`,
  ),
  originalPassage(
    ID.t5,
    'Invoice: Harbor AV Rentals',
    `Harbor AV Rentals — INVOICE #7732

Customer: Norwell Architects, 50 Quay Street
Event: Client presentation, Selby Hall
Rental period: October 9–10 (2 days)

Item | Quantity | Daily rate | Total
Projector | 2 | $60.00 | $240.00
Projection screen | 2 | $25.00 | $100.00
Wireless microphone | 3 | $15.00 | $90.00
On-site technician (October 9 only) | 1 | $200.00 | $200.00

Subtotal: $630.00
Security deposit (refundable): $150.00
Total charged: $780.00

The deposit will be returned within 7 days after all equipment has been returned undamaged. Equipment returned late will be charged at the full daily rate for each additional day.`,
  ),
  originalPassage(
    ID.t6,
    'Online Chat: Web Site Launch Date',
    `Farah Qureshi [11:02 A.M.]
Brookline Dental just asked if we can launch their new Web site on the 12th instead of the 19th.

Oliver Grant [11:04 A.M.]
That's a week earlier. The photo shoot at their clinic isn't until the 10th.

Farah Qureshi [11:05 A.M.]
Right. They want the site ready for a local health fair on the 13th.

Hye-jin Park [11:07 A.M.]
We could launch on the 12th with stock images and swap in the clinic photos a few days later.

Oliver Grant [11:08 A.M.]
That could work. I'd need the final text from them by Friday, though.

Farah Qureshi [11:09 A.M.]
I'll call them now and explain the plan.

Hye-jin Park [11:10 A.M.]
Let me know what they say. I'll start selecting images this afternoon.`,
  ),
  originalPassage(
    ID.t7,
    'Article: Library Launches Tool-Lending Program',
    `Westfield Library Launches Tool-Lending Program

CORBIN (September 9) — Residents of Corbin can now borrow more than books from the Westfield Branch Library. — [1] — The library began lending household tools, including drills, ladders and garden equipment, on September 1.

The program was funded by a $12,000 grant from the Corbin Community Foundation. — [2] — Library cardholders may borrow up to two tools at a time for one week. There is no charge, but a late fee of $2 per day applies to overdue items.

"We have already had more than 300 requests, and some tools are reserved through October," said branch manager Delia Frost. — [3] — Ms. Frost added that the library plans to offer free workshops on basic home repair beginning in November. — [4] —`,
  ),
  originalPassage(
    ID.t8,
    'Letter: Sidewalk Seating Permit',
    `City of Ashbury — Office of Licensing
210 Main Street, Ashbury

June 2

Mr. Nikolai Varga
Varga's Bistro
18 Linden Row, Ashbury

Dear Mr. Varga,

We have reviewed your application for a sidewalk seating permit, and I am pleased to inform you that it has been approved. The permit allows you to place up to six tables in front of your restaurant between April 1 and October 31 each year.

Please note that a clear path of at least 1.5 meters must be left for pedestrians at all times. Tables and chairs must be brought indoors whenever the restaurant is closed.

Your permit is valid for two years. The enclosed sticker must be displayed in your front window, where it can easily be seen by inspectors. To renew the permit, please submit a renewal form at least 30 days before it expires.

Sincerely,
Imelda Crowe
Licensing Officer`,
  ),
  originalPassage(
    ID.t9,
    'Article: Bicycle Courier Keeps Growing',
    `Pedal Post Delivers Growth
By Samuel Achebe

DENHOLT (March 15) — When Lucia Moreno started Pedal Post in 2019, she had two bicycles and a single customer: a bakery that needed its bread delivered to cafés each morning. Today, the bicycle courier service has 35 riders and makes about 1,400 deliveries a week across central Denholt.

Ms. Moreno says the company's success comes from its speed in the city's crowded center. "In heavy traffic, a bicycle can often cross downtown faster than a van," she explained. Pedal Post guarantees delivery within 90 minutes to any address inside the Ring Road.

Last year, the company added electric cargo bikes, which can carry loads of up to 100 kilograms. These bikes have allowed Pedal Post to win contracts with two law firms and a medical laboratory that regularly send heavy packages.

Ms. Moreno now plans to open a second base in the nearby city of Farrow this summer. She is currently recruiting riders there and expects to hire 12 people by August.`,
  ),
  originalPassage(
    ID.t10,
    'Email: Office Recycling Program',
    `To: All staff, Lorimer & Pratt Accounting
From: Beatrice Olsen, Office Manager
Date: February 12
Subject: Office recycling program

Hello everyone,

Beginning March 1, our office will take part in the Greenhill Business Recycling Program. — [1] — Separate bins for paper, plastic and cans will be placed in the kitchen and next to each printer.

Confidential documents should not be put in the paper bins. — [2] — Instead, please place them in the locked gray boxes in the copy room; their contents will be shredded every Friday by an outside company, Securashred.

To mark the start of the program, we will hold a short information session in the main conference room on February 26 at 12:30 P.M. — [3] — A representative from Greenhill will explain which items can and cannot be recycled. Lunch will be provided for those who attend. — [4] —

Thank you for helping us reduce our waste.

Beatrice`,
  ),

  // ---------- Part 7: multiple passages ----------
  originalPassage(
    ID.d1,
    'Web Page and Email: Marbury Inn Meeting Rooms',
    `Text 1: Web page

Marbury Inn — Meeting Rooms

Room | Capacity | Half day (4 hours) | Full day (8 hours)
Elm Room | 12 people | $150 | $250
Birch Room | 30 people | $300 | $500
Willow Hall | 80 people | $600 | $1,000

All bookings include Wi-Fi, a projector and bottled water. Lunch can be provided by our restaurant for $18 per person. Bookings on Saturdays and Sundays receive a 20% discount on room rates. Cancellations made less than seven days before an event are charged 50% of the room rate.

Text 2: Email

To: events@marburyinn.example
From: Tessa Brandt, Holloway Pharmaceuticals
Date: August 5
Subject: Training day

Hello,

I am organizing a full-day training session for 25 sales representatives on Saturday, August 23, and I would like to reserve a suitable room. Our budget is limited, so please book the least expensive room that can hold our whole group. We would also like lunch for everyone. One of our trainers uses a wheelchair, so please confirm that the room can be reached without stairs.

Finally, would it be possible for two of my colleagues to enter the room an hour before the session begins so that they can set up their materials?

Thank you,
Tessa Brandt`,
  ),
  originalPassage(
    ID.d2,
    'Advertisement and Email: Kinsley Garden Centers',
    `Text 1: Job advertisement

Kinsley Garden Centers — Assistant Store Manager

Kinsley Garden Centers is seeking an assistant store manager for its new Riverside location, opening in October.

Responsibilities: supervise a team of ten staff members; manage the inventory of plants and gardening supplies; help plan seasonal promotions.

Requirements: at least three years of retail experience, including one year in a supervisory role; the ability to work weekends. Knowledge of plants is preferred but not required.

Salary: $42,000–$48,000, depending on experience. To apply, send a résumé and a cover letter to Priya Soto at hiring@kinsley.example by August 31. Interviews will be held during the first two weeks of September.

Text 2: Email

To: Priya Soto
From: Declan Murray
Date: August 28
Subject: Assistant Store Manager position

Dear Ms. Soto,

I am writing to apply for the position of assistant store manager at your new Riverside store, which I learned about from a friend who works at your Elmwood location. For the past four years, I have worked at Hartley Home Supplies, where I have been a shift supervisor for the last two. In that role, I lead a team of eight employees and am responsible for weekly stock orders.

Although I have no professional training in horticulture, I have grown vegetables and flowers at home for many years, and I recently completed a short course in plant care at Riverside Community College.

I am available for an interview on any weekday except September 5. My résumé is attached.

Sincerely,
Declan Murray`,
  ),
  originalPassage(
    ID.m1,
    'Advertisement, Order Form and Email: Holbrook Furniture',
    `Text 1: Advertisement

Holbrook Furniture — Summer Sale, July 1–15

All sofas 25% off • Dining tables 15% off • Outdoor furniture 30% off

Free delivery on orders over $800 within 30 kilometers of our Carlow Road showroom; other deliveries cost $60. Assembly service is available for $45 per item. Sale prices apply to in-stock items only.

Text 2: Order form

Holbrook Furniture — Order Form
Customer: Lillian Achterberg
Order date: July 9
Delivery address: 42 Sparrow Lane, Dunmere (18 km from showroom)

Item | Regular price | Price charged
Linford three-seat sofa (gray) | $1,200 | $900
Oak coffee table | $300 | $300
Assembly (coffee table) | — | $45
Delivery | — | $0
Total | | $1,245

Preferred delivery date: July 16

Text 3: Email

To: Lillian Achterberg
From: Marco Delgado, Holbrook Furniture Customer Service
Date: July 11
Subject: Your order

Dear Ms. Achterberg,

Thank you for your order. Unfortunately, the gray Linford sofa is currently out of stock, and our supplier does not expect a new shipment until August 4. We can offer you the same sofa in dark blue, which is in stock and can be delivered on your preferred date. Alternatively, we can hold your order and deliver both items together in August. Because the gray sofa is not in stock, the sale price would not normally apply; however, we are happy to honor it in either case.

Please reply by July 13 to let us know your choice.

Sincerely,
Marco Delgado`,
  ),
  originalPassage(
    ID.m2,
    'Web Page, Email and Program: Northern Food Innovation Summit',
    `Text 1: Web page

Northern Food Innovation Summit — Call for Speakers

The fifth Northern Food Innovation Summit will take place November 6–7 at the Kellerman Conference Center in Brightlake. We invite proposals for 30-minute talks in three areas: sustainable packaging, food safety technology and new product development.

Proposals must be submitted through our Web site by July 31. Selected speakers will be notified by September 1 and will receive free registration for both days (a $450 value). Speakers traveling more than 200 kilometers will also receive one night of hotel accommodation.

Text 2: Email

To: Ingrid Solberg
From: Summit Program Committee
Date: August 27
Subject: Your proposal

Dear Ms. Solberg,

We are delighted to inform you that your proposal, "Plant-Based Films: Replacing Plastic Wrap," has been accepted for the Northern Food Innovation Summit. Your talk has been scheduled for the morning of the second day. Because you will be traveling from Oslund, some 350 kilometers away, a room has been reserved for you at the Lakeview Hotel for the night of November 6.

Please send us a short biography and a photograph by September 20 so that we can include them in the printed program.

Best regards,
Summit Program Committee

Text 3: Program

Northern Food Innovation Summit — Day 2 (November 7)

9:00 A.M. | Opening remarks | Hall 1
9:30 A.M. | Plant-Based Films: Replacing Plastic Wrap — Ingrid Solberg, Verdant Materials | Hall 1
9:30 A.M. | Sensors That Detect Spoilage — Tomasz Wirth, FreshTrack Labs | Hall 2
10:15 A.M. | Coffee break | Lobby
10:45 A.M. | Launching a Snack Brand on a Small Budget — Amara Obi, Crunchwell Foods | Hall 1
10:45 A.M. | Cold-Chain Monitoring for Small Distributors — Lena Ruiz, ChillPoint | Hall 2
12:00 P.M. | Lunch | Terrace Room`,
  ),
  originalPassage(
    ID.m3,
    'Memo, Survey Results and Email: Trevane Marketing Office Move',
    `Text 1: Memo

To: All employees, Trevane Marketing
From: Adrian Cole, Operations Director
Date: January 10
Subject: Office move

As you know, our lease at the Fulton Building expires on April 30. The leadership team has narrowed the choice for our new office to three buildings. Before we make a final decision, we would like to know how each would affect your commute. Please complete the short survey that you will receive by e-mail today. Responses are due by January 17. The final decision will be announced at the staff meeting on January 24.

Text 2: Survey results

Office Location Survey — Results (112 responses)

Location | Nearest train station | Monthly parking fee | Employees whose commute would be shorter
Lantern Quay Tower | 2-minute walk | $120 | 64
Quarry Road Business Park | 25-minute walk | Free | 31
Mercer Square | 10-minute walk | $85 | 47

Most requested building feature: bicycle storage (58 responses)

Text 3: Email

To: All employees
From: Adrian Cole
Date: January 24
Subject: Our new office

Dear colleagues,

Thank you to everyone who responded to the survey. As announced at today's meeting, we have signed a lease for the building that the largest number of you said would shorten your commute. Although parking there is not free, the company will cover half of the monthly fee for employees who drive. We have also arranged for a secure bicycle room on the ground floor, since this was the feature you requested most often.

Moving day is scheduled for April 26. More details will follow.

Adrian`,
  ),
];

const q6a = on(P6, ID.p6a);
const q6b = on(P6, ID.p6b);
const q6c = on(P6, ID.p6c);
const q6d = on(P6, ID.p6d);
const t1 = on(P7, ID.t1);
const t2 = on(P7, ID.t2);
const t3 = on(P7, ID.t3);
const t4 = on(P7, ID.t4);
const t5 = on(P7, ID.t5);
const t6 = on(P7, ID.t6);
const t7 = on(P7, ID.t7);
const t8 = on(P7, ID.t8);
const t9 = on(P7, ID.t9);
const t10 = on(P7, ID.t10);
const d1 = on(P7, ID.d1);
const d2 = on(P7, ID.d2);
const m1 = on(P7, ID.m1);
const m2 = on(P7, ID.m2);
const m3 = on(P7, ID.m3);

export const TOEIC_FT2_READING = defineQuestions({ examId: 'toeic', blueprintId: 'toeic-lr' }, [
  // ================= Part 5: Incomplete Sentences (101–130) =================
  p5({
    n: 101,
    prompt:
      'Ms. Alvarado asked ______ assistant to forward the revised budget to the regional office.',
    opts: ['she', 'her', 'hers', 'herself'],
    ans: 'b',
    why: 'A possessive adjective is needed before the noun "assistant": "her assistant". "Hers" is a possessive pronoun and cannot come before a noun.',
    level: 'beginner',
    skills: ['grammar'],
  }),
  p5({
    n: 102,
    prompt: "The Lindell Hotel's renovated lobby has received ______ reviews from guests.",
    opts: ['favor', 'favorably', 'favorable', 'favoring'],
    ans: 'c',
    why: 'An adjective is needed before the noun "reviews": "favorable reviews". "Favorably" is an adverb, and "favor" and "favoring" do not describe reviews.',
    level: 'beginner',
    skills: ['word forms'],
  }),
  p5({
    n: 103,
    prompt: 'The quarterly sales meeting has been moved ______ the third-floor conference room.',
    opts: ['at', 'to', 'of', 'by'],
    ans: 'b',
    why: '"Move to" shows the new destination of the meeting. "At", "of" and "by" do not express a change of place.',
    level: 'beginner',
    skills: ['prepositions'],
  }),
  p5({
    n: 104,
    prompt:
      'Ferris Electronics will not ship replacement parts ______ the customer provides a valid receipt.',
    opts: ['unless', 'because', 'so', 'although'],
    ans: 'a',
    why: '"Unless" (= "if ... not") gives the condition: parts are shipped only when a receipt is provided. The other conjunctions make the sentence illogical.',
    level: 'intermediate',
    skills: ['conjunctions'],
  }),
  p5({
    n: 105,
    prompt:
      'Mr. Hughes ______ the Tokyo branch for six years before he transferred to the head office.',
    opts: ['manages', 'has managed', 'had managed', 'will manage'],
    ans: 'c',
    why: 'The managing happened over a period before another past event ("before he transferred"), so the past perfect "had managed" is required.',
    level: 'intermediate',
    skills: ['grammar'],
  }),
  p5({
    n: 106,
    prompt: 'Please fill out the attached form ______ and return it to Human Resources by Friday.',
    opts: ['complete', 'completion', 'completed', 'completely'],
    ans: 'd',
    why: 'An adverb is needed to describe how the form should be filled out: "fill out ... completely".',
    level: 'beginner',
    skills: ['word forms'],
  }),
  p5({
    n: 107,
    prompt:
      'The new software allows staff to ______ customer orders from the warehouse to the door.',
    opts: ['follow up', 'pursue', 'track', 'accompany'],
    ans: 'c',
    why: 'To "track" orders means to monitor their progress, which fits "from the warehouse to the door". "Pursue" means to chase or strive for something, software cannot "accompany" an order, and "follow up" would need "on".',
    level: 'intermediate',
    skills: ['vocabulary'],
  }),
  p5({
    n: 108,
    prompt: 'Any questions ______ the new vacation policy should be directed to Ms. Obi.',
    opts: ['regarding', 'regarded', 'regards', 'regard'],
    ans: 'a',
    why: '"Regarding" works as a preposition meaning "about": "questions regarding the policy". The sentence already has a main verb ("should be directed").',
    level: 'intermediate',
    skills: ['prepositions', 'word forms'],
  }),
  p5({
    n: 109,
    prompt: 'The warehouse staff worked ______ to prepare all orders before the holiday deadline.',
    opts: ['diligent', 'diligence', 'more diligent', 'diligently'],
    ans: 'd',
    why: 'An adverb is needed to modify the verb "worked": "worked diligently".',
    level: 'beginner',
    skills: ['word forms'],
  }),
  p5({
    n: 110,
    prompt: 'The annual report ______ to shareholders at the end of next month.',
    opts: ['will send', 'will be sent', 'is sending', 'sent'],
    ans: 'b',
    why: 'The report receives the action, and "next month" requires the future, so the future passive "will be sent" is correct.',
    level: 'beginner',
    skills: ['grammar'],
  }),
  p5({
    n: 111,
    prompt:
      'The café on Pearl Street is popular with office workers ______ it offers fast service and low prices.',
    opts: ['because', 'despite', 'unless', 'whether'],
    ans: 'a',
    why: 'The second clause gives the reason for the café\'s popularity, so "because" fits. "Despite" is a preposition, and "unless" and "whether" do not express cause.',
    level: 'beginner',
    skills: ['conjunctions'],
  }),
  p5({
    n: 112,
    prompt: "Dr. Mensah will ______ the keynote address at this year's Harlow Medical Conference.",
    opts: ['speak', 'say', 'tell', 'deliver'],
    ans: 'd',
    why: 'The standard collocation is "deliver an address/speech". "Speak" is intransitive here, and "say" and "tell" do not take "address" as an object.',
    level: 'intermediate',
    skills: ['vocabulary', 'collocations'],
  }),
  p5({
    n: 113,
    prompt: 'Staff members should lock ______ desks before leaving the office for the weekend.',
    opts: ['they', 'them', 'their', 'theirs'],
    ans: 'c',
    why: 'A possessive adjective is needed before the noun "desks": "their desks".',
    level: 'beginner',
    skills: ['grammar'],
  }),
  p5({
    n: 114,
    prompt: 'The Greystone Museum is open to the public ______ 10:00 A.M. and 5:00 P.M. daily.',
    opts: ['from', 'between', 'during', 'within'],
    ans: 'b',
    why: '"Between ... and" is the correct pair. "From" must be paired with "to" or "until", not "and".',
    level: 'beginner',
    skills: ['prepositions'],
  }),
  p5({
    n: 115,
    prompt:
      'Membership in the Crestview Business Association offers many ______, including discounted training courses.',
    opts: ['benefits', 'beneficial', 'beneficially', 'benefited'],
    ans: 'a',
    why: 'After "many", a plural noun is needed as the object of "offers": "many benefits".',
    level: 'beginner',
    skills: ['word forms'],
  }),
  p5({
    n: 116,
    prompt:
      'The shipment was ______ for two days because of a severe storm along the delivery route.',
    opts: ['avoided', 'prevented', 'resisted', 'delayed'],
    ans: 'd',
    why: 'A storm causing a two-day wait means the shipment was "delayed". The other verbs do not describe a late arrival.',
    level: 'beginner',
    skills: ['vocabulary'],
  }),
  p5({
    n: 117,
    prompt: "This year's trade fair attracted ______ exhibitors than last year's event.",
    opts: ['many', 'most', 'more', 'much'],
    ans: 'c',
    why: '"Than" signals a comparative, and "exhibitors" is countable, so "more" is correct.',
    level: 'beginner',
    skills: ['grammar'],
  }),
  p5({
    n: 118,
    prompt: 'Applicants may submit their portfolios ______ by mail or through the online portal.',
    opts: ['either', 'neither', 'both', 'so'],
    ans: 'a',
    why: '"Or" in the sentence signals the correlative pair "either ... or". "Neither" pairs with "nor", and "both" with "and".',
    level: 'beginner',
    skills: ['conjunctions'],
  }),
  p5({
    n: 119,
    prompt: 'The new assembly line is ______ efficient, producing 40 percent more units per hour.',
    opts: ['remark', 'remarkably', 'remarkable', 'remarked'],
    ans: 'b',
    why: 'An adverb is needed to modify the adjective "efficient": "remarkably efficient".',
    level: 'intermediate',
    skills: ['word forms'],
  }),
  p5({
    n: 120,
    prompt: 'By the end of this week, the design team ______ the layout of the new catalog.',
    opts: ['finished', 'finishes', 'has finished', 'will have finished'],
    ans: 'd',
    why: '"By the end of this week" points to an action completed before a future time, which calls for the future perfect "will have finished".',
    level: 'advanced',
    skills: ['grammar'],
  }),
  p5({
    n: 121,
    prompt:
      'The awards dinner will be held at the Bayview Center, ______ the company hosted its product launch last year.',
    opts: ['which', 'whose', 'where', 'what'],
    ans: 'c',
    why: 'The clause after the blank is complete ("the company hosted its product launch"), so a relative adverb of place is needed: "where". "Which" would need a gap in the clause.',
    level: 'intermediate',
    skills: ['grammar'],
  }),
  p5({
    n: 122,
    prompt: 'Customers can ______ their reward points for gift cards or store credit.',
    opts: ['redeem', 'reclaim', 'recover', 'retrieve'],
    ans: 'a',
    why: 'Points, coupons and vouchers are "redeemed for" goods. The other verbs mean getting back something that was lost or given away.',
    level: 'intermediate',
    skills: ['vocabulary', 'collocations'],
  }),
  p5({
    n: 123,
    prompt: 'All employees are required to wear safety glasses ______ the factory floor.',
    opts: ['among', 'on', 'onto', 'between'],
    ans: 'b',
    why: '"On the factory floor" gives the location. "Onto" shows movement, and "among" and "between" need plural objects.',
    level: 'intermediate',
    skills: ['prepositions'],
  }),
  p5({
    n: 124,
    prompt: 'The ______ of the new branch office has been postponed until October.',
    opts: ['open', 'opened', 'openly', 'opening'],
    ans: 'd',
    why: 'After "The" and before "of", a noun is needed: "the opening of the new branch".',
    level: 'beginner',
    skills: ['word forms'],
  }),
  p5({
    n: 125,
    prompt: '______ the budget has been approved, the renovation can begin next month.',
    opts: ['Now that', 'So that', 'Even', 'In order'],
    ans: 'a',
    why: '"Now that" (= "because now") introduces the reason the work can begin. "So that" expresses purpose, and "even" and "in order" cannot introduce this clause.',
    level: 'intermediate',
    skills: ['conjunctions'],
  }),
  p5({
    n: 126,
    prompt:
      'The documents ______ in the locked cabinet are confidential and must not leave the building.',
    opts: ['store', 'storing', 'stored', 'stores'],
    ans: 'c',
    why: 'A past participle forms a reduced passive relative clause: "the documents (which are) stored in the cabinet". The main verb is "are".',
    level: 'intermediate',
    skills: ['grammar', 'word forms'],
  }),
  p5({
    n: 127,
    prompt:
      'The software update will be installed ______ on all office computers when they restart tonight.',
    opts: ['mutually', 'automatically', 'exclusively', 'densely'],
    ans: 'b',
    why: 'An update that happens on its own when computers restart is installed "automatically". The other adverbs do not fit the meaning.',
    level: 'intermediate',
    skills: ['vocabulary'],
  }),
  p5({
    n: 128,
    prompt:
      'Mr. Kwan and Ms. Otis presented the proposal ______ after the consultant was unable to attend.',
    opts: ['them', 'their', 'theirs', 'themselves'],
    ans: 'd',
    why: 'The reflexive "themselves" emphasizes that they did it personally, without the consultant. The other forms cannot follow the complete clause "presented the proposal".',
    level: 'intermediate',
    skills: ['grammar'],
  }),
  p5({
    n: 129,
    prompt: 'The committee recommended that the membership fee ______ by five percent next year.',
    opts: ['be raised', 'is raising', 'was raised', 'raises'],
    ans: 'a',
    why: 'After "recommend that", the subjunctive (base form) is used, and the fee receives the action: "that the fee be raised".',
    level: 'advanced',
    skills: ['grammar'],
  }),
  p5({
    n: 130,
    prompt: "Ms. Petrakis was praised for her ______ handling of a client's complaint.",
    opts: ['tactless', 'tactful', 'tactic', 'tactically'],
    ans: 'b',
    why: 'An adjective is needed before "handling", and praise implies a positive quality: "tactful" (sensitive and diplomatic). "Tactless" is negative.',
    level: 'advanced',
    skills: ['word forms', 'vocabulary'],
  }),

  // ================= Part 6: Text Completion (131–146) =================
  q6a({
    n: 131,
    prompt: blank(131),
    opts: ['expanded', 'was expanding', 'will expand', 'has been expanded'],
    ans: 'c',
    why: '"Starting March 1" refers to a future change, and the email describes what members "will earn", so the future "will expand" is needed. "Has been expanded" is passive and cannot take the object "its program".',
    level: 'intermediate',
    skills: ['grammar', 'cohesion'],
  }),
  q6a({
    n: 132,
    prompt: blank(132),
    opts: ['instead', 'because', 'regardless', 'ahead'],
    ans: 'a',
    why: '"Instead of" shows replacement: two points replace the current one point. "Because of" and "regardless of" give the wrong meaning, and "ahead of" refers to time or position.',
    level: 'intermediate',
    skills: ['prepositions', 'cohesion'],
  }),
  q6a({
    n: 133,
    prompt: insert(133),
    opts: [
      'The store will close for renovations throughout March.',
      'Unfortunately, online orders are no longer being accepted.',
      'Reader Rewards members will no longer earn points on purchases.',
      'In addition, members will receive a free gift during their birthday month.',
    ],
    ans: 'd',
    why: 'The paragraph lists improvements to the program, and "In addition" adds another benefit. The next sentence mentions online orders, so they have not stopped, and members clearly still earn points.',
    level: 'intermediate',
    skills: ['sentence insertion', 'cohesion'],
  }),
  q6a({
    n: 134,
    prompt: blank(134),
    opts: ['by', 'until', 'since', 'within'],
    ans: 'b',
    why: '"Remain valid until December 31" describes a state continuing up to a date, after which the points expire. "By" marks a deadline for an action, not a continuing state.',
    level: 'intermediate',
    skills: ['prepositions'],
  }),
  q6b({
    n: 135,
    prompt: blank(135),
    opts: ['temporary', 'temporarily', 'temporariness', 'temporaries'],
    ans: 'b',
    why: 'An adverb is needed to modify the participle "closed": "temporarily closed".',
    level: 'beginner',
    skills: ['word forms'],
  }),
  q6b({
    n: 136,
    prompt: blank(136),
    opts: ['However', 'Otherwise', 'Similarly', 'In addition'],
    ans: 'd',
    why: 'The shuttle is a second arrangement added to the reserved parking lot, so "In addition" fits. Nothing is being contrasted or compared.',
    level: 'intermediate',
    skills: ['cohesion'],
  }),
  q6b({
    n: 137,
    prompt: insert(137),
    opts: [
      'Riders will be asked to show their employee badge when boarding.',
      'The garage will reopen to employees on May 1.',
      'Parking fees at the garage will be refunded next year.',
      'The Carver Street lot will also be closed during this period.',
    ],
    ans: 'a',
    why: 'The sentence adds a detail about the shuttle just described. The garage is closed until May 17, and the Carver Street lot is the replacement, so the other choices contradict the memo.',
    level: 'intermediate',
    skills: ['sentence insertion', 'cohesion'],
  }),
  q6b({
    n: 138,
    prompt: blank(138),
    opts: ['thank', 'apologize', 'appreciate', 'regret'],
    ans: 'c',
    why: '"We appreciate your patience" is the standard expression. "Thank" needs "you for", "apologize" needs "for", and "regret your patience" is illogical.',
    level: 'intermediate',
    skills: ['vocabulary'],
  }),
  q6c({
    n: 139,
    prompt: blank(139),
    opts: ['combined', 'combining', 'combination', 'combines'],
    ans: 'a',
    why: 'An adjective is needed before "company". The company formed by the merger is the "combined company" (it has been combined), so the past participle fits.',
    level: 'intermediate',
    skills: ['word forms'],
  }),
  q6c({
    n: 140,
    prompt: blank(140),
    opts: ['since', 'during', 'for', 'until'],
    ans: 'c',
    why: 'With the present perfect continuous and a length of time ("several years"), "for" is used. "Since" needs a starting point.',
    level: 'beginner',
    skills: ['prepositions'],
  }),
  q6c({
    n: 141,
    prompt: insert(141),
    opts: [
      'Ms. Pike founded Brynmoor in 1998.',
      'Its products are sold mainly to hotels and restaurants with outdoor seating.',
      'The merger was canceled last month.',
      'Calloway plans to close all of its factories.',
    ],
    ans: 'b',
    why: "The sentence continues the description of Brynmoor's outdoor fabrics. Ms. Pike is Calloway's CEO, the merger is going ahead, and closing all factories contradicts plans to employ 1,200 people.",
    level: 'intermediate',
    skills: ['sentence insertion', 'cohesion'],
  }),
  q6c({
    n: 142,
    prompt: blank(142),
    opts: ['serving', 'served', 'service', 'serve'],
    ans: 'd',
    why: 'The base form of the verb follows the modal "will": "will serve as chief operating officer".',
    level: 'beginner',
    skills: ['word forms'],
  }),
  q6d({
    n: 143,
    prompt: blank(143),
    opts: ['in', 'between', 'along', 'within'],
    ans: 'd',
    why: '"Within two months of purchase" means before two months had passed since the purchase. "In ... of purchase" is not idiomatic, and "between" and "along" do not express a time limit.',
    level: 'intermediate',
    skills: ['prepositions'],
  }),
  q6d({
    n: 144,
    prompt: insert(144),
    opts: [
      'Unfortunately, your warranty expired last month.',
      'Please send the faulty unit to us in its original box.',
      'We have already refunded the full purchase price.',
      'Our stores are no longer selling coffee makers.',
    ],
    ans: 'b',
    why: 'The next sentence, "Once we receive it", needs something to be sent first, and the later mention of "the box" fits. The warranty is still valid, and a refund conflicts with the replacement.',
    level: 'intermediate',
    skills: ['sentence insertion', 'cohesion'],
  }),
  q6d({
    n: 145,
    prompt: blank(145),
    opts: ['quick', 'quicker', 'quickly', 'quickness'],
    ans: 'c',
    why: 'An adverb is needed to modify the verb "process": "process your request quickly".',
    level: 'beginner',
    skills: ['word forms'],
  }),
  q6d({
    n: 146,
    prompt: blank(146),
    opts: ['our', 'we', 'ours', 'us'],
    ans: 'a',
    why: 'A possessive adjective is needed before the noun "products": "our products".',
    level: 'beginner',
    skills: ['grammar'],
  }),

  // ================= Part 7: single passages (147–175) =================
  t1({
    n: 147,
    prompt: 'Why did Mr. Delaney write to Ms. Tanaka?',
    opts: [
      'To ask for directions to a warehouse',
      'To report that an order is incomplete',
      'To suggest postponing a store opening',
      'To complain about damaged merchandise',
    ],
    ans: 'b',
    why: 'He says the warehouse has "only 18 boxes ready, not 24", so part of the order is missing.',
    level: 'beginner',
    skills: ['main idea'],
  }),
  t1({
    n: 148,
    prompt: 'At 10:46 A.M., what does Ms. Tanaka mean when she writes, "Go ahead"?',
    opts: [
      'Mr. Delaney should wait until the full order is ready.',
      'Mr. Delaney should go to a different warehouse.',
      'Mr. Delaney should collect the available boxes.',
      'Mr. Delaney should cancel the rest of the order.',
    ],
    ans: 'c',
    why: 'She is answering his question "Should I take what they have now?" and explains that 18 boxes are enough for now. He then arranges delivery of the rest, so the order is not canceled.',
    level: 'intermediate',
    skills: ['inference'],
  }),
  t2({
    n: 149,
    prompt: 'What is the notice mainly about?',
    opts: [
      'Temporary changes to food service in a building',
      'The opening of a new restaurant in a lobby',
      'A change in the price of cafeteria meals',
      'A request for employee feedback about a menu',
    ],
    ans: 'a',
    why: 'While the kitchen is upgraded for two weeks, hot meals are unavailable, a temporary counter sells cold food and the coffee bar stays open later.',
    level: 'beginner',
    skills: ['main idea'],
  }),
  t2({
    n: 150,
    prompt: 'What is indicated about the coffee bar?',
    opts: [
      'It is located on the second floor.',
      'It will be closed during the upgrade.',
      'It will begin serving hot meals.',
      'It will stay open later than usual.',
    ],
    ans: 'd',
    why: 'It "will extend its closing time from 4:00 P.M. to 6:00 P.M." It is in the ground-floor lobby.',
    level: 'beginner',
    skills: ['detail'],
  }),
  t3({
    n: 151,
    prompt: 'For whom is the advertisement most likely intended?',
    opts: [
      'People looking to buy office furniture',
      'Owners of large manufacturing companies',
      'Independent workers and small teams',
      'Tourists visiting downtown Marlow',
    ],
    ans: 'c',
    why: 'It offers shared desks and private offices "for teams of two to six" to people who want a workplace "without the cost of a full office".',
    level: 'intermediate',
    skills: ['inference'],
  }),
  t3({
    n: 152,
    prompt: 'How can new members save money?',
    opts: [
      'By signing up before a certain date',
      'By booking a free tour',
      'By bringing their own printer',
      'By choosing a shared desk for a full year',
    ],
    ans: 'a',
    why: '"Sign up before June 30, and your first month\'s fee will be cut in half."',
    level: 'beginner',
    skills: ['detail'],
  }),
  t4({
    n: 153,
    prompt: 'Why did Mr. Menon send the email?',
    opts: [
      'To confirm an order for a new menu',
      'To announce an increase in produce prices',
      'To apologize for a late delivery',
      'To explain upcoming changes to a service',
    ],
    ans: 'd',
    why: 'He writes "about two changes to our service beginning May 1": new delivery days and an earlier order deadline.',
    level: 'beginner',
    skills: ['main idea'],
  }),
  t4({
    n: 154,
    prompt: 'According to the email, why is the order deadline changing?',
    opts: [
      'Drivers will start their routes earlier.',
      'Staff will have more time to prepare orders.',
      'The restaurant has requested larger deliveries.',
      'The warehouse will close earlier each day.',
    ],
    ans: 'b',
    why: 'The earlier deadline "will give our warehouse team more time to pack orders accurately." Drivers will still arrive before 8:00 A.M., as before.',
    level: 'intermediate',
    skills: ['detail'],
  }),
  t4({
    n: 155,
    prompt: 'The word "suit" in paragraph 4, line 1, is closest in meaning to',
    opts: ['meet', 'dress', 'follow', 'request'],
    ans: 'a',
    why: 'If the new days do not "suit" the kitchen\'s needs, they do not meet or satisfy those needs.',
    level: 'intermediate',
    skills: ['vocabulary in context'],
  }),
  t5({
    n: 156,
    prompt: 'What is indicated about the technician?',
    opts: [
      'He or she was hired by Norwell Architects.',
      'He or she will set up the equipment at Quay Street.',
      'He or she will work on only one day of the rental.',
      'He or she is charged at the same rate as the projectors.',
    ],
    ans: 'c',
    why: 'The invoice lists the on-site technician for "October 9 only", with one day charged at $200, while the rental covers October 9–10.',
    level: 'intermediate',
    skills: ['detail'],
  }),
  t5({
    n: 157,
    prompt:
      'How much money will Norwell Architects get back if all equipment is returned on time and undamaged?',
    opts: ['$90.00', '$630.00', '$780.00', '$150.00'],
    ans: 'd',
    why: 'Only the refundable security deposit of $150.00 is returned; the $630.00 subtotal pays for the rental itself.',
    level: 'intermediate',
    skills: ['detail'],
  }),
  t5({
    n: 158,
    prompt: 'What is stated about late returns?',
    opts: [
      'They result in the loss of the entire deposit.',
      'They are charged for each extra day at the normal daily rate.',
      'They are not permitted for projection screens.',
      'They must be approved by a technician.',
    ],
    ans: 'b',
    why: 'Late equipment "will be charged at the full daily rate for each additional day." Nothing says the whole deposit is kept.',
    level: 'beginner',
    skills: ['detail'],
  }),
  t6({
    n: 159,
    prompt: 'What does Brookline Dental want?',
    opts: [
      'To launch its Web site earlier than planned',
      'To reschedule a photo shoot at its clinic',
      'To take part in a health fair organized by the writers',
      'To change the design of its Web site',
    ],
    ans: 'a',
    why: 'The client asked to launch "on the 12th instead of the 19th", which Mr. Grant notes is "a week earlier".',
    level: 'beginner',
    skills: ['detail'],
  }),
  t6({
    n: 160,
    prompt:
      'At 11:08 A.M., what does Mr. Grant most likely mean when he writes, "That could work"?',
    opts: [
      'He believes the photo shoot can be moved to the 12th.',
      'He is willing to attend the health fair.',
      "He thinks Ms. Park's suggestion is possible.",
      'He wants to hire a new photographer.',
    ],
    ans: 'c',
    why: "He is responding to Ms. Park's idea of launching with stock images and adding the clinic photos later, and adds a condition about receiving the final text.",
    level: 'intermediate',
    skills: ['inference'],
  }),
  t6({
    n: 161,
    prompt: 'What will Ms. Qureshi most likely do next?',
    opts: [
      'Select stock images',
      'Write the text for the Web site',
      'Visit the dental clinic',
      'Telephone the client',
    ],
    ans: 'd',
    why: 'She writes, "I\'ll call them now and explain the plan." Ms. Park is the one who will select images.',
    level: 'beginner',
    skills: ['inference'],
  }),
  t7({
    n: 162,
    prompt: 'What is the article mainly about?',
    opts: [
      'The opening of a hardware store',
      'A new service offered by a library',
      'A grant program for home repairs',
      'The renovation of a library building',
    ],
    ans: 'b',
    why: 'The Westfield Branch Library has begun lending household tools to cardholders.',
    level: 'beginner',
    skills: ['main idea'],
  }),
  t7({
    n: 163,
    prompt: 'What is indicated about borrowing tools?',
    opts: [
      'Users may borrow two tools at most at one time.',
      'A small rental fee is charged for each tool.',
      'Tools may be kept for up to one month.',
      'Only residents who attend a workshop may borrow tools.',
    ],
    ans: 'a',
    why: 'Cardholders "may borrow up to two tools at a time for one week." There is no charge except late fees.',
    level: 'beginner',
    skills: ['detail'],
  }),
  t7({
    n: 164,
    prompt:
      'In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong?\n"Because of this demand, the library has already ordered 40 additional tools."',
    opts: ['[1]', '[2]', '[3]', '[4]'],
    ans: 'c',
    why: '"This demand" refers to the "more than 300 requests" and tools "reserved through October" mentioned in the quotation immediately before [3].',
    level: 'advanced',
    skills: ['sentence insertion'],
  }),
  t8({
    n: 165,
    prompt: 'Why was the letter sent?',
    opts: [
      'To request additional documents',
      'To announce a new city regulation',
      'To report a complaint from pedestrians',
      'To inform a business owner that a request was approved',
    ],
    ans: 'd',
    why: 'Ms. Crowe writes that Mr. Varga\'s application for a sidewalk seating permit "has been approved".',
    level: 'beginner',
    skills: ['main idea'],
  }),
  t8({
    n: 166,
    prompt: 'What is Mr. Varga required to do?',
    opts: [
      'Place a sticker where it is visible',
      'Keep his tables outside overnight',
      'Renew the permit every year',
      'Limit his restaurant to six tables in total',
    ],
    ans: 'a',
    why: 'The enclosed sticker "must be displayed in your front window". Furniture must come indoors when the restaurant is closed, the permit lasts two years, and the six-table limit applies only to the sidewalk.',
    level: 'intermediate',
    skills: ['detail'],
  }),
  t8({
    n: 167,
    prompt: 'The word "clear" in paragraph 2, line 1, is closest in meaning to',
    opts: ['transparent', 'open', 'obvious', 'bright'],
    ans: 'b',
    why: 'A "clear path" for pedestrians is one that is open and free of obstacles such as tables and chairs.',
    level: 'intermediate',
    skills: ['vocabulary in context'],
  }),
  t9({
    n: 168,
    prompt: 'What is the article mainly about?',
    opts: [
      'The expansion of a delivery business',
      'Traffic problems in central Denholt',
      'A new bakery in the city of Farrow',
      'The rising cost of electric bicycles',
    ],
    ans: 'a',
    why: 'It describes how Pedal Post grew from two bicycles to 35 riders and plans a second base in Farrow.',
    level: 'beginner',
    skills: ['main idea'],
  }),
  t9({
    n: 169,
    prompt: "Who was Pedal Post's first customer?",
    opts: ['A law firm', 'A medical laboratory', 'A café', 'A bakery'],
    ans: 'd',
    why: 'Ms. Moreno began with "a single customer: a bakery that needed its bread delivered to cafés". The cafés received deliveries but were not the customer.',
    level: 'intermediate',
    skills: ['detail'],
  }),
  t9({
    n: 170,
    prompt: 'According to Ms. Moreno, what gives Pedal Post an advantage?',
    opts: [
      'Its low prices compared with van services',
      'Its ability to move quickly through heavy traffic',
      'Its location next to the Ring Road',
      'Its large number of delivery vehicles',
    ],
    ans: 'b',
    why: 'She says success "comes from its speed in the city\'s crowded center", because a bicycle "can often cross downtown faster than a van".',
    level: 'intermediate',
    skills: ['detail'],
  }),
  t9({
    n: 171,
    prompt: 'What is suggested about the electric cargo bikes?',
    opts: [
      'They will be used only in Farrow.',
      "They replaced all of the company's ordinary bicycles.",
      'They helped the company gain new clients.',
      'They were purchased in 2019.',
    ],
    ans: 'c',
    why: 'The bikes carry heavy loads and "have allowed Pedal Post to win contracts with two law firms and a medical laboratory". They were added "last year", not in 2019.',
    level: 'intermediate',
    skills: ['inference'],
  }),
  t10({
    n: 172,
    prompt: 'What is the purpose of the email?',
    opts: [
      'To introduce a new office program',
      'To announce a move to a new office',
      'To request volunteers for a cleanup event',
      'To report a problem with the copy room',
    ],
    ans: 'a',
    why: 'Ms. Olsen explains that the office will join a recycling program on March 1 and describes how it will work.',
    level: 'beginner',
    skills: ['main idea'],
  }),
  t10({
    n: 173,
    prompt: 'According to the email, where should confidential documents be placed?',
    opts: [
      'In the paper bins next to each printer',
      'In the kitchen recycling area',
      'In locked containers in the copy room',
      "On the office manager's desk",
    ],
    ans: 'c',
    why: '"Please place them in the locked gray boxes in the copy room." They should not go in the paper bins.',
    level: 'beginner',
    skills: ['detail'],
  }),
  t10({
    n: 174,
    prompt: 'What is indicated about Securashred?',
    opts: [
      'It will lead the information session.',
      'It shreds documents once a week.',
      'It supplies the new recycling bins.',
      'It is owned by Greenhill.',
    ],
    ans: 'b',
    why: 'The contents of the locked boxes "will be shredded every Friday by an outside company, Securashred". A Greenhill representative leads the session.',
    level: 'intermediate',
    skills: ['detail', 'inference'],
  }),
  t10({
    n: 175,
    prompt:
      'In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong?\n"Please let me know by February 20 if you plan to attend so that I can order enough food."',
    opts: ['[1]', '[2]', '[3]', '[4]'],
    ans: 'd',
    why: 'The sentence follows naturally after "Lunch will be provided for those who attend", explaining why attendees must reply in advance.',
    level: 'advanced',
    skills: ['sentence insertion'],
  }),

  // ================= Part 7: multiple passages (176–200) =================
  d1({
    n: 176,
    prompt: 'According to the Web page, what is included with every meeting room booking?',
    opts: ['Lunch for all guests', 'A projector', 'Free parking', 'A technician'],
    ans: 'b',
    why: '"All bookings include Wi-Fi, a projector and bottled water." Lunch costs $18 per person.',
    level: 'beginner',
    skills: ['detail'],
  }),
  d1({
    n: 177,
    prompt: 'Which room will Ms. Brandt most likely reserve?',
    opts: ['The Elm Room', 'Willow Hall', 'The Birch Room', 'The restaurant'],
    ans: 'c',
    why: 'She needs space for 25 people and asks for "the least expensive room that can hold our whole group". The Elm Room holds only 12, and Willow Hall (80 people) also fits but costs twice as much, so the Birch Room (30 people, $500 a full day) is the one she will book.',
    level: 'intermediate',
    skills: ['cross-reference'],
  }),
  d1({
    n: 178,
    prompt: 'How much will Ms. Brandt most likely pay for the room itself?',
    opts: ['$250', '$500', '$800', '$400'],
    ans: 'd',
    why: 'A full day in the Birch Room costs $500. Because August 23 is a Saturday, the 20% weekend discount applies: $500 × 0.8 = $400.',
    level: 'advanced',
    skills: ['cross-reference'],
  }),
  d1({
    n: 179,
    prompt: 'What does Ms. Brandt ask about?',
    opts: [
      'Whether some staff can have early access to the room',
      'Whether vegetarian meals are available',
      'Whether the hotel has an elevator for guests with luggage',
      'Whether the room rate includes lunch',
    ],
    ans: 'a',
    why: 'She asks if two colleagues can "enter the room an hour before the session begins" to set up. Her accessibility question concerns a trainer who uses a wheelchair, not luggage.',
    level: 'intermediate',
    skills: ['detail'],
  }),
  d1({
    n: 180,
    prompt: 'If Ms. Brandt cancels her booking on August 20, what will most likely happen?',
    opts: [
      'She will receive a full refund.',
      'She will be charged half of the room rate.',
      'She will be charged for lunch only.',
      'She will be required to rebook within a week.',
    ],
    ans: 'b',
    why: 'August 20 is three days before the August 23 event, which is less than seven days, so 50% of the room rate is charged.',
    level: 'advanced',
    skills: ['cross-reference', 'inference'],
  }),
  d2({
    n: 181,
    prompt: 'What is indicated about Kinsley Garden Centers?',
    opts: [
      'It sells only indoor plants.',
      'It is opening a new store.',
      'It is closing its Elmwood location.',
      'It offers training courses in plant care.',
    ],
    ans: 'b',
    why: 'The job is at "its new Riverside location, opening in October." The Elmwood store is still operating, since Mr. Murray\'s friend works there.',
    level: 'beginner',
    skills: ['detail'],
  }),
  d2({
    n: 182,
    prompt: 'In the advertisement, the word "preferred" in paragraph 3 is closest in meaning to',
    opts: ['necessary', 'earlier', 'desirable', 'selected'],
    ans: 'c',
    why: 'Knowledge of plants is "preferred but not required", meaning it is desirable though not necessary.',
    level: 'intermediate',
    skills: ['vocabulary in context'],
  }),
  d2({
    n: 183,
    prompt: 'How did Mr. Murray learn about the job?',
    opts: [
      'From a college instructor',
      'From a newspaper advertisement',
      'From a coworker at Hartley Home Supplies',
      'From an employee of Kinsley Garden Centers',
    ],
    ans: 'd',
    why: 'He heard about it "from a friend who works at your Elmwood location", which is a Kinsley store.',
    level: 'intermediate',
    skills: ['detail'],
  }),
  d2({
    n: 184,
    prompt: 'What is suggested about Mr. Murray?',
    opts: [
      'He meets the experience requirements for the position.',
      'He missed the deadline for applications.',
      'He holds a degree in horticulture.',
      'He currently supervises ten employees.',
    ],
    ans: 'a',
    why: 'The job requires three years of retail work including one supervisory year; he has four years at Hartley, two as a supervisor. He applied on August 28, before the August 31 deadline, and leads eight employees.',
    level: 'advanced',
    skills: ['cross-reference'],
  }),
  d2({
    n: 185,
    prompt: 'When will Mr. Murray be unable to attend an interview?',
    opts: ['August 28', 'August 31', 'September 5', 'October 1'],
    ans: 'c',
    why: 'He is available "on any weekday except September 5", which falls within the interview period in early September.',
    level: 'beginner',
    skills: ['detail'],
  }),
  m1({
    n: 186,
    prompt: 'What is indicated about the summer sale?',
    opts: [
      'It applies to every item in the showroom.',
      'It includes free assembly for all furniture.',
      'It lasts for about two weeks.',
      'It is available only to online customers.',
    ],
    ans: 'c',
    why: 'The sale runs from July 1 to July 15. Only certain categories are discounted, and assembly costs $45 per item.',
    level: 'beginner',
    skills: ['detail'],
  }),
  m1({
    n: 187,
    prompt: 'Why was Ms. Achterberg not charged for delivery?',
    opts: [
      'She lives within 30 kilometers and spent more than $800.',
      'She paid for assembly service.',
      'She placed her order during the first week of the sale.',
      'She agreed to pick up the coffee table herself.',
    ],
    ans: 'a',
    why: 'Free delivery requires an order over $800 within 30 km of the showroom. Her order totals $1,245 and her address is 18 km away.',
    level: 'intermediate',
    skills: ['cross-reference'],
  }),
  m1({
    n: 188,
    prompt: 'What is suggested about the oak coffee table?',
    opts: [
      'It is out of stock.',
      'It will be delivered in dark blue.',
      'It was ordered without assembly.',
      'It does not belong to a discounted category.',
    ],
    ans: 'd',
    why: 'The sale covers only sofas, dining tables and outdoor furniture, and the order form shows the coffee table at its full $300. Assembly was ordered for it.',
    level: 'intermediate',
    skills: ['cross-reference', 'inference'],
  }),
  m1({
    n: 189,
    prompt: 'What problem does Mr. Delgado mention?',
    opts: [
      'The delivery address is too far from the showroom.',
      'An item is not available in the color ordered.',
      'The payment could not be processed.',
      'The sale ended before the order was placed.',
    ],
    ans: 'b',
    why: 'He writes that "the gray Linford sofa is currently out of stock", though it is available in dark blue.',
    level: 'beginner',
    skills: ['detail'],
  }),
  m1({
    n: 190,
    prompt: 'In the email, the word "honor" in paragraph 1 is closest in meaning to',
    opts: ['praise', 'remember', 'keep', 'reward'],
    ans: 'c',
    why: 'To "honor" a price means to keep to it: the store will still charge the $900 sale price.',
    level: 'intermediate',
    skills: ['vocabulary in context'],
  }),
  m2({
    n: 191,
    prompt: 'What is the purpose of the Web page?',
    opts: [
      'To advertise hotel rooms in Brightlake',
      'To invite people to propose presentations',
      'To announce the winners of an award',
      'To sell tickets for a product launch',
    ],
    ans: 'b',
    why: 'It is a "Call for Speakers" inviting "proposals for 30-minute talks".',
    level: 'beginner',
    skills: ['main idea'],
  }),
  m2({
    n: 192,
    prompt: "Which of the summit's topic areas does Ms. Solberg's talk most likely belong to?",
    opts: [
      'Food safety technology',
      'New product development',
      'Restaurant management',
      'Sustainable packaging',
    ],
    ans: 'd',
    why: 'Her talk, "Plant-Based Films: Replacing Plastic Wrap", concerns an alternative wrapping material, which falls under sustainable packaging.',
    level: 'intermediate',
    skills: ['cross-reference', 'inference'],
  }),
  m2({
    n: 193,
    prompt: 'Why will Ms. Solberg receive hotel accommodation?',
    opts: [
      'She is giving the opening remarks.',
      'She submitted her proposal early.',
      'She is traveling more than 200 kilometers.',
      'She is presenting on both days of the summit.',
    ],
    ans: 'c',
    why: 'The Web page offers a hotel night to speakers traveling more than 200 km, and the email notes she is coming from Oslund, "some 350 kilometers away".',
    level: 'intermediate',
    skills: ['cross-reference'],
  }),
  m2({
    n: 194,
    prompt: 'What is Ms. Solberg asked to do by September 20?',
    opts: [
      'Send information to be printed in the program',
      'Pay her registration fee',
      'Choose a time for her presentation',
      'Book a room at the Lakeview Hotel',
    ],
    ans: 'a',
    why: 'She must send "a short biography and a photograph" to be included "in the printed program". Registration is free, and her room has already been reserved.',
    level: 'beginner',
    skills: ['detail'],
  }),
  m2({
    n: 195,
    prompt: 'Who will give a talk at the same time as Ms. Solberg?',
    opts: ['Amara Obi', 'Tomasz Wirth', 'Lena Ruiz', 'A member of the Program Committee'],
    ans: 'b',
    why: 'The program shows Ms. Solberg in Hall 1 at 9:30 A.M. on Day 2, and Tomasz Wirth in Hall 2 at the same time.',
    level: 'intermediate',
    skills: ['cross-reference'],
  }),
  m3({
    n: 196,
    prompt: 'What is the purpose of the memo?',
    opts: [
      'To announce the date of a staff meeting',
      'To introduce a new operations director',
      'To explain a change in parking fees',
      'To ask employees for input on a decision',
    ],
    ans: 'd',
    why: 'Before choosing a new office, the company wants to know "how each would affect your commute" and asks staff to complete a survey.',
    level: 'beginner',
    skills: ['main idea'],
  }),
  m3({
    n: 197,
    prompt: 'According to the memo, why is Trevane Marketing moving?',
    opts: [
      'Its current lease is ending.',
      'Its current building is being renovated.',
      'It has hired many new employees.',
      'It wants to be closer to its clients.',
    ],
    ans: 'a',
    why: 'The memo begins, "our lease at the Fulton Building expires on April 30."',
    level: 'beginner',
    skills: ['detail'],
  }),
  m3({
    n: 198,
    prompt: 'Where will the new office most likely be located?',
    opts: [
      'The Fulton Building',
      'Quarry Road Business Park',
      'Mercer Square',
      'Lantern Quay Tower',
    ],
    ans: 'd',
    why: 'The company chose the building that "the largest number of you said would shorten your commute". In the survey, that is Lantern Quay Tower (64 employees).',
    level: 'intermediate',
    skills: ['cross-reference'],
  }),
  m3({
    n: 199,
    prompt:
      'How much will an employee who drives to the new office most likely pay each month for parking?',
    opts: ['$0', '$42.50', '$60', '$120'],
    ans: 'c',
    why: 'Parking at Lantern Quay Tower costs $120 a month, and the company will cover half, leaving $60. ($42.50 would be half of the Mercer Square fee.)',
    level: 'advanced',
    skills: ['cross-reference'],
  }),
  m3({
    n: 200,
    prompt: 'In the email, the word "cover" in paragraph 1 is closest in meaning to',
    opts: ['hide', 'report on', 'protect', 'pay for'],
    ans: 'd',
    why: 'The company will "cover half of the monthly fee", meaning it will pay for half of it.',
    level: 'intermediate',
    skills: ['vocabulary in context'],
  }),
]);
