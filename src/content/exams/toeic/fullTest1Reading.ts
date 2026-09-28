import type { Difficulty } from '../../../domain/types';
import { choices, defineQuestions, originalPassage } from '../../shared/define';

// TOEIC Listening & Reading, Full Test 1 — Reading section (items 101–200).
// All texts, companies and people are fictional and were written for this app.

const FORM = 'toeic-lr-ft1';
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
    id: `toeic-ft1-r-${s.n}`,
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
  p6a: 'toeic-ft1-p-fernwood-move',
  p6b: 'toeic-ft1-p-clearledger-memo',
  p6c: 'toeic-ft1-p-tollan-coffee',
  p6d: 'toeic-ft1-p-summit-letter',
  t1: 'toeic-ft1-p-texts-price-sheet',
  t2: 'toeic-ft1-p-water-notice',
  t3: 'toeic-ft1-p-quill-ad',
  t4: 'toeic-ft1-p-kestrel-email',
  t5: 'toeic-ft1-p-brennan-invoice',
  t6: 'toeic-ft1-p-launch-chat',
  t7: 'toeic-ft1-p-greenway-article',
  t8: 'toeic-ft1-p-library-letter',
  t9: 'toeic-ft1-p-hollin-article',
  t10: 'toeic-ft1-p-clinic-email',
  d1: 'toeic-ft1-p-retail-forum',
  d2: 'toeic-ft1-p-marisol-catering',
  m1: 'toeic-ft1-p-brightwater-kayak',
  m2: 'toeic-ft1-p-fairhaven-classes',
  m3: 'toeic-ft1-p-dunmore-market',
};

export const TOEIC_FT1_READING_PASSAGES = [
  // ---------- Part 6 ----------
  originalPassage(
    ID.p6a,
    'Email: Fernwood Hardware Is Moving',
    `To: Fernwood Hardware Rewards Members
From: Dana Whitfield, Store Manager
Subject: Our new location

Dear Valued Customer,

We are pleased to announce that Fernwood Hardware ___(131)___ to a larger location at 480 Birch Avenue on June 1. The new store will offer twice the floor space of our current building, allowing us to stock a wider ___(132)___ of tools, paint and garden supplies. ___(133)___ Our current store on Mill Road will remain open until May 28.

To celebrate the move, we will host a grand opening event on June 3. The first 100 visitors will receive a free toolbox, and all purchases made that day will be ___(134)___ 15 percent.

We look forward to welcoming you.

Sincerely,
Dana Whitfield`,
  ),
  originalPassage(
    ID.p6b,
    'Memo: New Expense System',
    `To: All Employees
From: Priya Raman, Finance Department
Date: September 9
Subject: New expense system

Beginning October 1, all travel and meal expenses must be submitted through ClearLedger, our new online expense system. Paper forms will no longer be ___(135)___ after that date.

ClearLedger allows you to photograph receipts with your phone and attach them directly to your report. ___(136)___, reimbursements will be processed within five business days rather than the current three weeks.

Training sessions will be held in Room 210 on September 18 and 19. ___(137)___ To reserve a seat, please contact Luis Ortega at extension 4417. Employees who cannot attend may watch a recorded version of the session, ___(138)___ will be posted on the company intranet.`,
  ),
  originalPassage(
    ID.p6c,
    'Article: Tollan Coffee Roasters Expands',
    `Ridgeview Gazette — Business Briefs

LANSFORD (April 12) — Tollan Coffee Roasters announced yesterday that it will open its first café outside the city next month. The café, located in the Harbor Point shopping center, will ___(139)___ coffee roasted daily at the company's Lansford facility.

Founded in 2016 by siblings Mara and Elias Tollan, the company began by selling beans at farmers' markets. It now supplies more than 60 restaurants across the region. ___(140)___

"Our customers kept asking when we would be closer to them," said Mara Tollan. "Harbor Point was the ___(141)___ choice because so many of them live nearby."

The café will employ about 15 people. Applications are being accepted ___(142)___ the company's Web site until April 30.`,
  ),
  originalPassage(
    ID.p6d,
    'Letter: Summit Fitness Center Membership',
    `Dear Mr. Haddad,

Thank you for renewing your membership at Summit Fitness Center. Your new membership card is ___(143)___. Please bring your old card to the front desk so that it can be deactivated.

We would also like to inform you that our swimming pool will be closed for repairs from July 8 to July 22. ___(144)___ During this period, members may use the pool at our Eastgate location at no additional ___(145)___.

If you have any questions, please do not hesitate to contact us. We appreciate your continued ___(146)___.

Sincerely,
Karen Bosworth
Membership Services`,
  ),

  // ---------- Part 7: single passages ----------
  originalPassage(
    ID.t1,
    'Text-Message Chain: Price Sheet',
    `Gavin Rourke (9:12 A.M.)
Hi Lena. I'm at the Westbrook office for the client meeting, but the receptionist says Mr. Ibarra is running 30 minutes late.

Lena Kowalski (9:14 A.M.)
Thanks for letting me know. Do you have the updated price sheet with you?

Gavin Rourke (9:15 A.M.)
I have the one from last week. Did something change?

Lena Kowalski (9:16 A.M.)
The shipping rates went up on Monday. I'll email you the new version now.

Gavin Rourke (9:17 A.M.)
Great. I'll print it at the business center downstairs before he arrives.

Lena Kowalski (9:18 A.M.)
Perfect. Good luck!`,
  ),
  originalPassage(
    ID.t2,
    'Notice: Water Service Interruption',
    `NOTICE TO RESIDENTS — Carrow Park Apartments

Water service to Buildings C and D will be shut off on Tuesday, March 14, from 9:00 A.M. to 1:00 P.M. while plumbers replace a main valve. Buildings A and B will not be affected.

Residents are advised to store drinking water in advance. Bottled water will be available free of charge in the lobby of Building A throughout the shutdown.

We apologize for any inconvenience. Questions may be directed to the management office at 555-0182.`,
  ),
  originalPassage(
    ID.t3,
    'Advertisement: Quill & Page Print Studio',
    `Quill & Page Print Studio
Business cards, brochures, banners and more — printed in-house at our Dunmore Street shop.

• Standard orders ready in two business days
• Rush service (same day) available for orders placed before 11:00 A.M., for an additional fee
• Free design consultation for first-time customers

This month only: Order 500 or more business cards and receive a matching set of 100 letterhead sheets at no charge.

Visit www.quillandpage.example or call 555-0147. Open Monday–Saturday, 8:00 A.M.–6:00 P.M.`,
  ),
  originalPassage(
    ID.t4,
    'Email: Interview Invitation',
    `To: Tomas Reyes
From: Helena Marsh
Date: May 2
Subject: Your application

Dear Mr. Reyes,

Thank you for applying for the position of warehouse supervisor at Kestrel Distribution. We were impressed by your eight years of experience in inventory management and would like to invite you for an interview.

Interviews will take place at our Oakridge facility on May 10 and May 11. Each interview will last about an hour and will include a short tour of the warehouse floor. Because the tour passes through active loading areas, please wear closed-toe shoes.

Please reply to this email by May 6 to let us know which date you prefer. If neither date is convenient, we can arrange a video interview instead.

Best regards,
Helena Marsh
Human Resources Coordinator`,
  ),
  originalPassage(
    ID.t5,
    'Invoice: Brennan Office Interiors',
    `Brennan Office Interiors — INVOICE #20417

Customer: Ashford Legal Group, 22 Canal Street, Suite 400
Order date: August 3
Delivery date: August 17

Item | Quantity | Unit price | Total
Ergonomic desk chair (gray) | 12 | $185.00 | $2,220.00
Adjustable standing desk | 4 | $420.00 | $1,680.00
Filing cabinet, 3-drawer | 6 | $150.00 | $900.00
Delivery and assembly | — | — | $250.00

Subtotal: $5,050.00
Loyalty discount (5% on furniture only): –$240.00
Amount due: $4,810.00

Payment is due within 30 days of delivery. Unassembled items may be returned within 14 days of delivery.`,
  ),
  originalPassage(
    ID.t6,
    'Online Chat: Product Launch Venue',
    `Rita Okonjo [2:03 P.M.]
Has anyone booked the venue for the product launch on the 24th?

Sam Leclerc [2:05 P.M.]
I called the Linden Hotel this morning. Their ballroom is taken that day, but the garden terrace is free.

Rita Okonjo [2:06 P.M.]
An outdoor space in late October? I'm not sure about that.

Wen Zhao [2:08 P.M.]
The terrace has a retractable roof and heaters. I went to an event there last fall, and it was very comfortable.

Rita Okonjo [2:09 P.M.]
Oh, that changes things. Sam, can you ask them to hold it for us until Friday?

Sam Leclerc [2:10 P.M.]
Will do. I'll also ask for their catering menu.

Wen Zhao [2:11 P.M.]
I can prepare the guest list in the meantime.`,
  ),
  originalPassage(
    ID.t7,
    'Article: Greenway Transit Adds Evening Routes',
    `Greenway Transit Adds Evening Routes

HOLTON (June 3) — Greenway Transit will add four new evening bus routes beginning July 1, the company announced on Monday. — [1] — The routes will connect the Holton business district with residential neighborhoods to the north and east.

According to Greenway spokesperson Adaeze Nwosu, the decision followed a rider survey conducted in March. — [2] — "More than half of the people who responded said they work shifts that end after 9:00 P.M.," Ms. Nwosu said. "Until now, they had few options for getting home."

The new buses will run every 20 minutes until midnight. — [3] — Fares will remain unchanged at $2.25 per ride. Riders can view the updated schedules on Greenway's mobile app. — [4] —`,
  ),
  originalPassage(
    ID.t8,
    'Letter: Orchard Lane Public Library',
    `Orchard Lane Public Library
14 Orchard Lane, Pembury

October 5

Ms. Yusra Demir
88 Fenwick Road, Pembury

Dear Ms. Demir,

On behalf of the Friends of Orchard Lane Library, I would like to thank you for donating 140 books to our collection last month. Many of the titles, particularly the travel guides and cookbooks, have already been borrowed several times.

Books that duplicate titles already on our shelves will be offered at our annual book sale on November 12. All proceeds from the sale will go toward expanding the children's reading room, which we hope to reopen in the spring.

As a token of our appreciation, we have enclosed two tickets to our author evening with novelist Harlan Petrov on October 27.

With gratitude,
Colette Ambrose
Chair, Friends of Orchard Lane Library`,
  ),
  originalPassage(
    ID.t9,
    'Article: Local Manufacturer Cuts Packaging Waste',
    `Local Manufacturer Cuts Packaging Waste
By Ines Carvalho

BRAYFORD (February 20) — Hollin Ceramics, a maker of kitchen tableware based in Brayford, has replaced nearly all of the plastic foam in its shipping boxes with molded paper made from recycled newspapers. The change, completed in January, took the company almost two years.

"Our plates and bowls are fragile, so we couldn't simply switch to a thinner material," said operations director Felix Harmon. "We tested more than a dozen designs before finding one that protected our products as well as foam did."

The new packaging costs about 8 percent more to produce. However, because it is lighter, Hollin expects to save on shipping fees, and Mr. Harmon predicts the change will pay for itself within three years. Customer response has also been positive; the company has received hundreds of messages praising the move.

Hollin now plans to share its packaging design with other small manufacturers in the region through a series of free workshops beginning in April.`,
  ),
  originalPassage(
    ID.t10,
    'Email: Front Desk Changes',
    `To: All Northfield Clinic staff
From: Owen Pratt, Office Manager
Date: January 8
Subject: Front desk changes

Hello everyone,

Starting Monday, January 15, patients will check in using the new tablets at the front desk rather than filling out paper forms. — [1] — The tablets will automatically update each patient's contact and insurance information in our records system.

Two members of the reception team, Jolene Ward and Marcus Fry, attended training on the system last week. — [2] — They will be available to help colleagues during the first two weeks.

Because the check-in process is expected to be faster, we will also begin accepting walk-in patients on Saturday mornings starting February 3. — [3] — A revised staff schedule for Saturdays will be posted in the break room by January 20. — [4] —

Thank you,
Owen`,
  ),

  // ---------- Part 7: multiple passages ----------
  originalPassage(
    ID.d1,
    'Schedule and Email: Pacific Retail Forum',
    `Text 1: Schedule

Pacific Retail Forum — Day 2 (Thursday, May 16)
Corliss Convention Center

9:00–10:00 A.M. | Keynote: "The Future of the Neighborhood Store" — Beatrix Mwangi | Hall A
10:15–11:15 A.M. | Workshop: Pricing Strategies for Small Shops — Daniel Osei | Room 104
10:15–11:15 A.M. | Panel: Hiring and Keeping Seasonal Staff | Room 106
11:30 A.M.–12:30 P.M. | Workshop: Social Media on a Budget — Priscilla Tan | Room 104
12:30–1:30 P.M. | Lunch | Atrium
1:30–2:30 P.M. | Workshop: Designing Store Layouts — Kenji Adebayo | Room 108

Text 2: Email

To: Forum attendees registered for Day 2
From: Corliss Events Team
Date: May 14
Subject: Schedule update

Please note one change to Thursday's program. Because of a flight delay, Priscilla Tan will not arrive until the afternoon. Her workshop will therefore switch time slots with Kenji Adebayo's session, which will now take place in the morning. Room assignments for both sessions will stay the same. Lunch will be served as planned.

We apologize for any inconvenience.`,
  ),
  originalPassage(
    ID.d2,
    'Advertisement and Email: Marisol Catering',
    `Text 1: Advertisement

Marisol Catering — Corporate Lunch Packages

Basic | Sandwich platter, salad, bottled water | $14 per person
Standard | Hot entrée, two sides, salad, dessert, beverages | $22 per person
Premium | Choice of two hot entrées, three sides, salad, dessert bar, beverages, service staff | $35 per person

Minimum order: 15 people. Orders for 50 or more people receive a 10% discount. Delivery is free within the Eastfield area; a $40 fee applies elsewhere. Please place orders at least 72 hours in advance.

Text 2: Email

To: orders@marisolcatering.example
From: Anika Sorensen, Delta Freight Solutions
Date: March 3
Subject: Lunch order

Hello,

I'd like to order lunch for our team training day on Friday, March 7. We expect 40 people. We would like hot food and dessert, but we won't need service staff, since our own team will set everything up. Our office recently moved from Eastfield to the Barrow Industrial Park, so please note the new delivery address: 17 Kiln Road.

Could you also confirm whether you can provide vegetarian options? About ten of our employees do not eat meat.

Thanks,
Anika Sorensen`,
  ),
  originalPassage(
    ID.m1,
    'Web Page, Email and Review: Brightwater Kayak Tours',
    `Text 1: Web page

Brightwater Kayak Tours — Tour Options

Harbor Sunrise Tour: 2 hours, departs 6:30 A.M., $45 per person. Beginners welcome.
Lighthouse Explorer: 4 hours, departs 9:00 A.M., $80 per person. Includes lunch on Gull Island. Some paddling experience required.
Sunset Glide: 2 hours, departs 6:00 P.M., $50 per person. Beginners welcome.

All tours include equipment and a certified guide. Groups of six or more receive 15% off. Tours may be canceled because of strong winds; in such cases, we offer a full refund or a new booking.

Text 2: Email

To: bookings@brightwaterkayak.example
From: Desmond Kilbride
Date: July 9
Subject: Booking for July 20

Hello,

I'd like to book a tour for my family of four on July 20. None of us has kayaked before, and my children are early risers, so a morning tour would suit us best. We'd love to see the lighthouse, but I understand that may not be possible for first-timers. Please let me know what's available.

Desmond Kilbride

Text 3: Online review

Posted July 23 by D. Kilbride ★★★★★

Our guide, Nadia, was patient and funny, and she pointed out a family of seals near the harbor wall. We had to reschedule once because of the weather, but the staff made it easy — we simply went two days later than planned. My only suggestion: bring a waterproof bag for your phone. I'll be back next summer to try the longer tour.`,
  ),
  originalPassage(
    ID.m2,
    'Notice, Form and Email: Fairhaven Community Center',
    `Text 1: Notice

Fairhaven Community Center — Spring Class Registration

Registration opens March 1 for members and March 8 for nonmembers. Classes begin the week of March 25.

Beginner Watercolor | Mondays 6:00–8:00 P.M. | Leah Moreau | $60 members / $80 nonmembers
Conversational Spanish | Tuesdays 7:00–8:30 P.M. | Raúl Ibanez | $75 members / $95 nonmembers
Introduction to Pottery | Wednesdays 6:00–8:00 P.M. | Owen Castellano | $90 members / $110 nonmembers (materials included)
Chair Yoga | Thursdays 10:00–11:00 A.M. | Grace Liang | $40 members / $55 nonmembers

Class sizes are limited to 12. Refunds are available until one week before a class begins.

Text 2: Registration form

Name: Beatriz Salgado
Member ID: FC-2281
Date submitted: March 2
Class: Introduction to Pottery
Payment: $90 (credit card)
Comments: I have a work commitment on the evening of the first session. Is there any way to make it up?

Text 3: Email

To: Beatriz Salgado
From: Fairhaven Registration Office
Date: March 4
Subject: Your registration

Dear Ms. Salgado,

Thank you for registering. Unfortunately, Mr. Castellano will not be able to teach this season, so the class will instead be led by Tamsin Hale, a local ceramic artist. The schedule and fee are unchanged. Regarding your question, Ms. Hale holds an open studio on Saturday mornings, and you are welcome to attend on March 30 to make up the first session.

Please let us know if you have any other questions.

Fairhaven Registration Office`,
  ),
  originalPassage(
    ID.m3,
    'Article, Schedule and Email: Dunmore Market Hall',
    `Text 1: Article

Dunmore Market Hall Reopens After Renovation

DUNMORE (September 2) — After an 18-month renovation, the historic Dunmore Market Hall will reopen to the public on Saturday, September 14. The 1890s building now has a glass roof, a mezzanine seating area and space for 40 vendors, up from 28 before the renovation.

Market manager Clara Voss said about half of the new stalls have gone to first-time vendors. "We wanted to give young businesses a chance to reach customers," she said. The hall will be open Wednesday through Sunday. A series of cooking demonstrations will be held on the mezzanine every Saturday from opening day through October 5.

Text 2: Schedule

Saturday Cooking Demonstrations — Mezzanine Stage, 11:00 A.M.

September 14: Fresh Pasta Basics — Luca Bernardi, Trattoria Bernardi
September 21: Cooking with Seasonal Squash — Hana Kobayashi, Green Row Farm (stall 12)
September 28: Bread Without a Bakery — Tobias Lindqvist, Lindqvist Loaves (stall 31)
October 5: Spices of the Silk Road — Samira Nazari, Nazari Spice Co. (stall 7)

Demonstrations are free. Seating is limited to 60 and is first come, first served.

Text 3: Email

To: Clara Voss
From: Tobias Lindqvist
Date: September 22
Subject: Next Saturday

Hi Clara,

I've just learned that the delivery of my new portable oven has been delayed until October 1, so I won't be able to bake on stage next Saturday as planned. Would it be possible to swap dates with Samira? I've already spoken to her, and she's happy to present earlier.

On a brighter note, since opening day my stall has sold out of rye loaves every afternoon, so I've hired a second baker.

Thanks,
Tobias`,
  ),
];

const q6a = on(P6, ID.p6a);
const q6b = on(P6, ID.p6b);
const q6c = on(P6, ID.p6c);
const q6d = on(P6, ID.p6d);

export const TOEIC_FT1_READING = defineQuestions({ examId: 'toeic', blueprintId: 'toeic-lr' }, [
  // ================= Part 5: Incomplete Sentences (101–130) =================
  p5({
    n: 101,
    prompt:
      'The marketing director prefers to review all press releases ______ before they are published.',
    opts: ['she', 'her', 'herself', 'hers'],
    ans: 'c',
    why: 'The reflexive "herself" emphasizes that the director does the reviewing personally. "She", "her" and "hers" cannot stand alone after the object "press releases".',
    level: 'intermediate',
    skills: ['grammar'],
  }),
  p5({
    n: 102,
    prompt: 'Customers who purchase a laptop this week will receive a ______ carrying case.',
    opts: ['freely', 'free', 'freedom', 'freed'],
    ans: 'b',
    why: 'An adjective is needed before the noun phrase "carrying case": "a free carrying case". "Freely" is an adverb and "freedom" is a noun.',
    level: 'beginner',
    skills: ['word forms'],
  }),
  p5({
    n: 103,
    prompt: 'The shipment from Delmont Supplies is expected to arrive ______ Thursday morning.',
    opts: ['in', 'at', 'to', 'on'],
    ans: 'd',
    why: 'Days of the week, including "Thursday morning", take "on". "In the morning" is correct only without a specific day.',
    level: 'beginner',
    skills: ['prepositions'],
  }),
  p5({
    n: 104,
    prompt: 'All visitors must sign in at the front desk ______ entering the laboratory.',
    opts: ['before', 'until', 'whereas', 'so that'],
    ans: 'a',
    why: '"Before" can be followed by a gerund ("before entering") and gives the logical order: sign in first, then enter. "Whereas" and "so that" need a full clause, and "until entering" does not make sense here.',
    level: 'beginner',
    skills: ['prepositions', 'conjunctions'],
  }),
  p5({
    n: 105,
    prompt: 'The board was impressed by the ______ of the new marketing proposal.',
    opts: ['original', 'originally', 'originality', 'originate'],
    ans: 'c',
    why: 'After "the" and before "of", a noun is required: "the originality of the proposal".',
    level: 'intermediate',
    skills: ['word forms'],
  }),
  p5({
    n: 106,
    prompt: 'Harwell Bakery has ______ its opening hours to accommodate early-morning commuters.',
    opts: ['delayed', 'extended', 'enlarged', 'postponed'],
    ans: 'b',
    why: 'Businesses "extend" their hours to open longer. Hours are not "enlarged", and "delayed" or "postponed" would not help early commuters.',
    level: 'intermediate',
    skills: ['vocabulary'],
  }),
  p5({
    n: 107,
    prompt:
      'Neither the sales manager ______ her team members were informed of the schedule change.',
    opts: ['and', 'or', 'but', 'nor'],
    ans: 'd',
    why: '"Neither" pairs with "nor" (neither A nor B).',
    level: 'beginner',
    skills: ['conjunctions'],
  }),
  p5({
    n: 108,
    prompt: 'The new printer is ______ faster than the one we used last year.',
    opts: ['much', 'very', 'more', 'most'],
    ans: 'a',
    why: '"Much" can intensify a comparative adjective ("much faster"). "Very faster" and "more faster" are ungrammatical, and "most" is superlative.',
    level: 'intermediate',
    skills: ['grammar'],
  }),
  p5({
    n: 109,
    prompt: 'Applications for the internship program must be submitted ______ March 31.',
    opts: ['as soon as', 'in case of', 'no later than', 'along with'],
    ans: 'c',
    why: '"No later than" introduces a deadline date. "As soon as" needs a clause, and the others do not express a deadline.',
    level: 'intermediate',
    skills: ['prepositions', 'vocabulary'],
  }),
  p5({
    n: 110,
    prompt:
      "Mr. Okafor's presentation was so ______ that several attendees requested copies of his slides.",
    opts: ['information', 'informative', 'inform', 'informatively'],
    ans: 'b',
    why: 'After "was so", an adjective describing the presentation is needed: "so informative that...".',
    level: 'beginner',
    skills: ['word forms'],
  }),
  p5({
    n: 111,
    prompt: 'If the weather ______ favorable, the company picnic will be held at Lakeside Park.',
    opts: ['will be', 'being', 'were', 'is'],
    ans: 'd',
    why: 'In a first conditional, the if-clause uses the simple present ("If the weather is...") while the main clause uses "will". "Were" belongs to an unreal (second) conditional, which does not match "will be held".',
    level: 'intermediate',
    skills: ['grammar'],
  }),
  p5({
    n: 112,
    prompt: 'Each department head is responsible for ______ that safety guidelines are followed.',
    opts: ['ensuring', 'ensure', 'ensures', 'ensured'],
    ans: 'a',
    why: 'The preposition "for" must be followed by a noun or gerund: "responsible for ensuring".',
    level: 'beginner',
    skills: ['grammar', 'word forms'],
  }),
  p5({
    n: 113,
    prompt:
      'The conference will feature speakers from ______ the retail and hospitality industries.',
    opts: ['both', 'either', 'neither', 'whether'],
    ans: 'a',
    why: '"And" in the phrase signals the correlative "both ... and". "Either" pairs with "or", "neither" with "nor", and "whether" with "or".',
    level: 'beginner',
    skills: ['conjunctions'],
  }),
  p5({
    n: 114,
    prompt: 'Ms. Chen has worked at Brightline Logistics ______ 2019.',
    opts: ['for', 'since', 'during', 'from'],
    ans: 'b',
    why: 'With the present perfect and a starting point in time (2019), "since" is used. "For" needs a length of time, such as "for six years".',
    level: 'beginner',
    skills: ['prepositions'],
  }),
  p5({
    n: 115,
    prompt:
      'The finance team ______ reviewed the quarterly figures before sending them to the auditors.',
    opts: ['careful', 'carefully', 'care', 'carefulness'],
    ans: 'b',
    why: 'An adverb is needed to modify the verb "reviewed": "carefully reviewed".',
    level: 'beginner',
    skills: ['word forms'],
  }),
  p5({
    n: 116,
    prompt: 'Passengers are reminded to keep their belongings with them ______ times.',
    opts: ['in all', 'on all', 'at all', 'for all'],
    ans: 'c',
    why: '"At all times" is the fixed expression meaning "always".',
    level: 'beginner',
    skills: ['prepositions'],
  }),
  p5({
    n: 117,
    prompt:
      "The restaurant's new menu includes several dishes ______ ingredients are sourced from local farms.",
    opts: ['which', 'who', 'whom', 'whose'],
    ans: 'd',
    why: 'A possessive relative pronoun is needed: the ingredients belong to the dishes, so "dishes whose ingredients...".',
    level: 'intermediate',
    skills: ['grammar'],
  }),
  p5({
    n: 118,
    prompt:
      'Staff members who wish to attend the workshop should ______ their supervisor by Friday.',
    opts: ['notify', 'report', 'explain', 'describe'],
    ans: 'a',
    why: '"Notify" takes a person as its direct object ("notify their supervisor"). "Report", "explain" and "describe" need "to" before a person ("report to", "explain to").',
    level: 'intermediate',
    skills: ['vocabulary'],
  }),
  p5({
    n: 119,
    prompt: "The company's profits rose ______ during the third quarter, exceeding all forecasts.",
    opts: ['significant', 'significance', 'significantly', 'signify'],
    ans: 'c',
    why: 'An adverb is needed to modify the verb "rose": "rose significantly".',
    level: 'beginner',
    skills: ['word forms'],
  }),
  p5({
    n: 120,
    prompt: '______ the delay in shipping, the client agreed to keep the original order.',
    opts: ['Although', 'Despite', 'Unless', 'Because'],
    ans: 'b',
    why: 'A noun phrase ("the delay in shipping") follows, so a preposition is required. "Despite" also gives the contrast in meaning. "Although", "unless" and "because" are conjunctions that need a clause.',
    level: 'intermediate',
    skills: ['prepositions', 'conjunctions'],
  }),
  p5({
    n: 121,
    prompt:
      'The hotel offers a complimentary shuttle service to guests ______ are staying three nights or longer.',
    opts: ['whom', 'which', 'who', 'whose'],
    ans: 'c',
    why: 'A subject relative pronoun for people is needed before the verb "are staying": "guests who are staying". "Whom" is an object form, and "which" is for things.',
    level: 'beginner',
    skills: ['grammar'],
  }),
  p5({
    n: 122,
    prompt: 'By the time the new manager arrives next month, the renovation ______.',
    opts: ['has completed', 'will have been completed', 'completed', 'is completing'],
    ans: 'b',
    why: '"By the time ... next month" calls for the future perfect, and the renovation receives the action, so the passive "will have been completed" is correct.',
    level: 'advanced',
    skills: ['grammar'],
  }),
  p5({
    n: 123,
    prompt: 'The survey results were ______ with the predictions made by the research team.',
    opts: ['consist', 'consisting', 'consistently', 'consistent'],
    ans: 'd',
    why: 'After the linking verb "were", an adjective is needed; "consistent with" is the standard collocation.',
    level: 'intermediate',
    skills: ['word forms'],
  }),
  p5({
    n: 124,
    prompt: 'Please keep your receipt, as it will be required for any ______ or exchange.',
    opts: ['refund', 'refunded', 'refundable', 'refundably'],
    ans: 'a',
    why: 'A noun parallel to "exchange" is needed after "any": "any refund or exchange".',
    level: 'intermediate',
    skills: ['word forms'],
  }),
  p5({
    n: 125,
    prompt: 'Only employees with a valid security badge are ______ to enter the server room.',
    opts: ['consented', 'agreed', 'admitted', 'permitted'],
    ans: 'd',
    why: '"Be permitted to do" means "be allowed to do". "Consented" and "agreed" are not used in this passive pattern, and "admitted" is followed by "to/into" plus a place, not an infinitive.',
    level: 'intermediate',
    skills: ['vocabulary'],
  }),
  p5({
    n: 126,
    prompt: 'The training manual is available in print ______ online.',
    opts: ['as well as', 'in addition', 'moreover', 'furthermore'],
    ans: 'a',
    why: '"As well as" can join two parallel phrases ("in print as well as online"). "In addition", "moreover" and "furthermore" are sentence adverbs that cannot link two phrases like this.',
    level: 'intermediate',
    skills: ['conjunctions'],
  }),
  p5({
    n: 127,
    prompt: 'Mr. Patel will lead the orientation session ______ Ms. Duarte is on vacation.',
    opts: ['during', 'while', 'meanwhile', 'throughout'],
    ans: 'b',
    why: 'A clause ("Ms. Duarte is on vacation") follows, so a conjunction is required. "While" is a conjunction; "during" and "throughout" are prepositions, and "meanwhile" is an adverb.',
    level: 'intermediate',
    skills: ['conjunctions'],
  }),
  p5({
    n: 128,
    prompt: 'The contract ______ that all deliveries be made before 10:00 A.M.',
    opts: ['stipulation', 'stipulating', 'stipulates', 'to stipulate'],
    ans: 'c',
    why: 'The sentence needs a main verb that agrees with the singular subject "The contract": "stipulates".',
    level: 'advanced',
    skills: ['grammar', 'word forms'],
  }),
  p5({
    n: 129,
    prompt: "The project was completed ahead of schedule, ______ the team's efficient planning.",
    opts: ['in spite of', 'instead of', 'regardless of', 'thanks to'],
    ans: 'd',
    why: 'Efficient planning caused the early finish, so a phrase showing cause is needed: "thanks to".',
    level: 'intermediate',
    skills: ['prepositions', 'vocabulary'],
  }),
  p5({
    n: 130,
    prompt: 'Had the supplier notified us earlier, we ______ an alternative vendor.',
    opts: ['could have found', 'can find', 'will find', 'have found'],
    ans: 'a',
    why: '"Had the supplier notified us" is an inverted third conditional (= "If the supplier had notified us"), so the result clause needs "could/would have + past participle".',
    level: 'advanced',
    skills: ['grammar'],
  }),

  // ================= Part 6: Text Completion (131–146) =================
  q6a({
    n: 131,
    prompt: blank(131),
    opts: ['moved', 'has moved', 'will be moving', 'was moving'],
    ans: 'c',
    why: 'The move takes place on June 1, and the store is still at Mill Road until May 28, so a future form is needed: "will be moving".',
    level: 'intermediate',
    skills: ['grammar', 'cohesion'],
  }),
  q6a({
    n: 132,
    prompt: blank(132),
    opts: ['variety', 'various', 'vary', 'variously'],
    ans: 'a',
    why: 'After "a wider", a noun is needed: "a wider variety of tools".',
    level: 'beginner',
    skills: ['word forms'],
  }),
  q6a({
    n: 133,
    prompt: insert(133),
    opts: [
      'Unfortunately, the Birch Avenue store has been closed permanently.',
      'Our paint department was recently reduced in size.',
      'Please return any rented equipment to the Birch Avenue location by May 1.',
      'In addition, the new site has a parking lot with space for 80 vehicles.',
    ],
    ans: 'd',
    why: 'The paragraph describes advantages of the new store; "In addition" adds another one. The Birch Avenue store has not opened yet, so the other choices contradict the email.',
    level: 'intermediate',
    skills: ['sentence insertion', 'cohesion'],
  }),
  q6a({
    n: 134,
    prompt: blank(134),
    opts: ['reduced from', 'discounted by', 'lowered to', 'priced at'],
    ans: 'b',
    why: 'Purchases are "discounted by 15 percent" (the price is reduced by that amount). "Lowered to" and "priced at" would make 15 percent the final price, which is illogical.',
    level: 'intermediate',
    skills: ['prepositions', 'vocabulary'],
  }),
  q6b({
    n: 135,
    prompt: blank(135),
    opts: ['accepting', 'acceptance', 'accepts', 'accepted'],
    ans: 'd',
    why: 'Paper forms receive the action, so the passive "will no longer be accepted" is needed.',
    level: 'beginner',
    skills: ['grammar', 'word forms'],
  }),
  q6b({
    n: 136,
    prompt: blank(136),
    opts: ['Instead', 'In addition', 'Otherwise', 'Nevertheless'],
    ans: 'b',
    why: 'Faster reimbursement is a second benefit of the system, added to the photo feature, so "In addition" fits. There is no contrast or condition.',
    level: 'intermediate',
    skills: ['cohesion'],
  }),
  q6b({
    n: 137,
    prompt: insert(137),
    opts: [
      'Paper forms may be picked up in Room 210.',
      'The finance office will be closed on October 1.',
      'Each session will last approximately 45 minutes.',
      'Receipts older than five years will be destroyed.',
    ],
    ans: 'c',
    why: 'The sentence adds a detail about the training sessions just mentioned. Paper forms are being discontinued, and the other choices are unrelated.',
    level: 'intermediate',
    skills: ['sentence insertion', 'cohesion'],
  }),
  q6b({
    n: 138,
    prompt: blank(138),
    opts: ['which', 'who', 'where', 'what'],
    ans: 'a',
    why: 'A relative pronoun for a thing ("a recorded version") is needed after the comma: ", which will be posted".',
    level: 'intermediate',
    skills: ['grammar'],
  }),
  q6c({
    n: 139,
    prompt: blank(139),
    opts: ['serving', 'served', 'serve', 'server'],
    ans: 'c',
    why: 'The base form of the verb follows the modal "will": "will serve coffee".',
    level: 'beginner',
    skills: ['word forms'],
  }),
  q6c({
    n: 140,
    prompt: insert(140),
    opts: [
      "The farmers' market will close for the winter season.",
      'Its wholesale business has grown by roughly 20 percent each year.',
      'Harbor Point is scheduled to be demolished next spring.',
      'Mara Tollan declined to comment on the new café.',
    ],
    ans: 'b',
    why: "The paragraph traces the company's growth; supplying restaurants is wholesale business, so this sentence continues the idea. Ms. Tollan does comment, and a demolished site would not host a new café.",
    level: 'intermediate',
    skills: ['sentence insertion', 'cohesion'],
  }),
  q6c({
    n: 141,
    prompt: blank(141),
    opts: ['naturally', 'nature', 'naturalize', 'natural'],
    ans: 'd',
    why: 'An adjective is needed between "the" and the noun "choice": "the natural choice" (the obvious choice).',
    level: 'beginner',
    skills: ['word forms'],
  }),
  q6c({
    n: 142,
    prompt: blank(142),
    opts: ['through', 'among', 'across', 'beside'],
    ans: 'a',
    why: '"Through" expresses the means by which applications are submitted: "through the company\'s Web site".',
    level: 'intermediate',
    skills: ['prepositions'],
  }),
  q6d({
    n: 143,
    prompt: blank(143),
    opts: ['enclosure', 'enclosed', 'encloses', 'enclosing'],
    ans: 'b',
    why: '"Is enclosed" (included with this letter) is the passive adjective form used in letters. "Is enclosure" lacks an article, and the active forms need an object.',
    level: 'intermediate',
    skills: ['word forms'],
  }),
  q6d({
    n: 144,
    prompt: insert(144),
    opts: [
      "The work is needed to replace the pool's heating system.",
      'The Eastgate pool will also be closed during this time.',
      'Your membership fee has been refunded in full.',
      'Swimming lessons will be offered for the first time in July.',
    ],
    ans: 'a',
    why: 'The sentence explains the repairs just mentioned. Members are told to use the Eastgate pool, so it is not closed; a refund conflicts with the renewal; lessons are unlikely while the pool is closed.',
    level: 'intermediate',
    skills: ['sentence insertion', 'cohesion'],
  }),
  q6d({
    n: 145,
    prompt: blank(145),
    opts: ['price', 'fare', 'charge', 'fine'],
    ans: 'c',
    why: '"At no additional charge" is the standard expression for "free". A "fare" is for transportation, and a "fine" is a penalty.',
    level: 'intermediate',
    skills: ['vocabulary'],
  }),
  q6d({
    n: 146,
    prompt: blank(146),
    opts: ['loyal', 'loyally', 'loyaler', 'loyalty'],
    ans: 'd',
    why: 'After the possessive "your" and the adjective "continued", a noun is required: "your continued loyalty".',
    level: 'beginner',
    skills: ['word forms'],
  }),

  // ================= Part 7: single passages (147–175) =================
  on(
    P7,
    ID.t1,
  )({
    n: 147,
    prompt: 'Why did Mr. Rourke write to Ms. Kowalski?',
    opts: [
      'To ask for directions to an office',
      'To report that a meeting will start late',
      'To cancel an appointment with a client',
      'To request a change in shipping rates',
    ],
    ans: 'b',
    why: 'He writes that "Mr. Ibarra is running 30 minutes late" for the client meeting.',
    level: 'beginner',
    skills: ['main idea'],
  }),
  on(
    P7,
    ID.t1,
  )({
    n: 148,
    prompt:
      'At 9:15 A.M., what does Mr. Rourke most likely mean when he writes, "Did something change?"',
    opts: [
      'He thinks the meeting has been moved to another day.',
      'He wants to know whether the client changed an order.',
      'He wonders whether his copy of the price sheet is out of date.',
      'He is asking about a new office location.',
    ],
    ans: 'c',
    why: "He has last week's price sheet and asks if anything changed; Ms. Kowalski confirms that shipping rates went up, so his copy is outdated.",
    level: 'intermediate',
    skills: ['inference'],
  }),
  on(
    P7,
    ID.t2,
  )({
    n: 149,
    prompt: 'What is the purpose of the notice?',
    opts: [
      'To announce a temporary interruption in service',
      'To introduce a new building manager',
      'To explain an increase in water charges',
      'To request that residents report leaks',
    ],
    ans: 'a',
    why: 'Water to Buildings C and D will be shut off for four hours on March 14 while a valve is replaced.',
    level: 'beginner',
    skills: ['main idea'],
  }),
  on(
    P7,
    ID.t2,
  )({
    n: 150,
    prompt: 'What will be available in Building A?',
    opts: [
      'A temporary management office',
      'Extra parking spaces',
      'Replacement valves for residents',
      'Free bottled water',
    ],
    ans: 'd',
    why: '"Bottled water will be available free of charge in the lobby of Building A."',
    level: 'beginner',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.t3,
  )({
    n: 151,
    prompt: 'What is indicated about rush service?',
    opts: [
      'It is free for first-time customers.',
      'It is available only on Saturdays.',
      'It requires an order to be placed before 11:00 A.M.',
      'It applies only to banners.',
    ],
    ans: 'c',
    why: 'Same-day rush service is "available for orders placed before 11:00 A.M., for an additional fee".',
    level: 'beginner',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.t3,
  )({
    n: 152,
    prompt: 'How can a customer receive free letterhead?',
    opts: [
      'By scheduling a design consultation',
      'By ordering at least 500 business cards',
      'By visiting the shop on a weekday',
      'By paying for rush service',
    ],
    ans: 'b',
    why: 'The monthly offer gives 100 letterhead sheets with an order of "500 or more business cards".',
    level: 'beginner',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.t4,
  )({
    n: 153,
    prompt: 'Why was the email sent?',
    opts: [
      'To confirm a job offer',
      'To request a list of references',
      'To describe a new warehouse',
      'To invite an applicant to an interview',
    ],
    ans: 'd',
    why: 'Ms. Marsh writes that the company "would like to invite you for an interview".',
    level: 'beginner',
    skills: ['main idea'],
  }),
  on(
    P7,
    ID.t4,
  )({
    n: 154,
    prompt: 'What is Mr. Reyes asked to do?',
    opts: [
      'Wear suitable footwear',
      'Bring a copy of his résumé',
      'Arrive one hour early',
      'Complete a safety course',
    ],
    ans: 'a',
    why: 'Because the tour passes through loading areas, he is asked to "wear closed-toe shoes".',
    level: 'beginner',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.t4,
  )({
    n: 155,
    prompt: 'What is suggested about the interview?',
    opts: [
      'It will be held on May 6.',
      'It can be conducted online if necessary.',
      'It will be led by the warehouse supervisor.',
      'It will take place at a different company.',
    ],
    ans: 'b',
    why: '"If neither date is convenient, we can arrange a video interview instead." May 6 is only the reply deadline.',
    level: 'intermediate',
    skills: ['inference'],
  }),
  on(
    P7,
    ID.t5,
  )({
    n: 156,
    prompt: 'Of which item did Ashford Legal Group order the largest quantity?',
    opts: ['Standing desks', 'Filing cabinets', 'Desk chairs', 'Bookshelves'],
    ans: 'c',
    why: 'The invoice lists 12 chairs, compared with 4 desks and 6 cabinets. No bookshelves were ordered.',
    level: 'beginner',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.t5,
  )({
    n: 157,
    prompt: 'What is indicated about the discount?',
    opts: [
      'It is offered only to first-time customers.',
      'It was applied to the entire subtotal.',
      'It expires on August 17.',
      'It does not apply to delivery and assembly.',
    ],
    ans: 'd',
    why: 'The discount is "5% on furniture only": 5% of $4,800 (the furniture total) is $240, so the $250 delivery fee was excluded.',
    level: 'intermediate',
    skills: ['detail', 'inference'],
  }),
  on(
    P7,
    ID.t5,
  )({
    n: 158,
    prompt: 'By when must the invoice most likely be paid?',
    opts: ['By August 17', 'By September 16', 'By September 2', 'By August 31'],
    ans: 'b',
    why: 'Payment is due within 30 days of delivery, and delivery was on August 17, so the deadline is September 16.',
    level: 'advanced',
    skills: ['inference'],
  }),
  on(
    P7,
    ID.t6,
  )({
    n: 159,
    prompt: 'What are the writers mainly discussing?',
    opts: [
      'Choosing a location for an event',
      'Planning a hotel renovation',
      'Reviewing a catering bill',
      'Designing a new product',
    ],
    ans: 'a',
    why: 'The chat is about booking a venue for the product launch at the Linden Hotel.',
    level: 'beginner',
    skills: ['main idea'],
  }),
  on(
    P7,
    ID.t6,
  )({
    n: 160,
    prompt:
      'At 2:06 P.M., what does Ms. Okonjo most likely mean when she writes, "I\'m not sure about that"?',
    opts: [
      'She doubts that the hotel is available on the 24th.',
      'She does not know who made the booking.',
      'She thinks the ballroom is too small.',
      'She is concerned that an outdoor space may be too cold.',
    ],
    ans: 'd',
    why: 'She reacts to "An outdoor space in late October?" and changes her mind once Mr. Zhao mentions the roof and heaters, so her worry was the weather.',
    level: 'intermediate',
    skills: ['inference'],
  }),
  on(
    P7,
    ID.t6,
  )({
    n: 161,
    prompt: 'What will Mr. Zhao most likely do next?',
    opts: [
      'Call the Linden Hotel',
      'Prepare a list of guests',
      'Request a catering menu',
      'Visit the garden terrace',
    ],
    ans: 'b',
    why: 'He writes, "I can prepare the guest list in the meantime." Mr. Leclerc will contact the hotel and ask for the menu.',
    level: 'beginner',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.t7,
  )({
    n: 162,
    prompt: 'Why is Greenway Transit adding new routes?',
    opts: [
      'To reduce traffic in the business district',
      'To replace routes that were canceled',
      "To respond to riders' late working hours",
      'To serve a newly built station',
    ],
    ans: 'c',
    why: 'The survey showed that more than half of respondents work shifts ending after 9:00 P.M. and had few ways to get home.',
    level: 'intermediate',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.t7,
  )({
    n: 163,
    prompt: 'What is NOT mentioned about the new routes?',
    opts: [
      'They will use electric buses.',
      'They will begin operating on July 1.',
      'Buses will run every 20 minutes.',
      'Fares will stay the same.',
    ],
    ans: 'a',
    why: 'The start date, frequency and unchanged fares are all stated; the type of bus is never mentioned.',
    level: 'intermediate',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.t7,
  )({
    n: 164,
    prompt:
      'In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? "Those surveyed were asked about their working hours and which neighborhoods most needed better service."',
    opts: ['[1]', '[2]', '[3]', '[4]'],
    ans: 'b',
    why: '"Those surveyed" refers back to the rider survey mentioned just before [2], and the question about working hours leads into Ms. Nwosu\'s quote about shifts that end after 9:00 P.M. The survey has not been mentioned before [1], and [3] and [4] are about schedules and fares.',
    level: 'advanced',
    skills: ['sentence insertion', 'cohesion'],
  }),
  on(
    P7,
    ID.t8,
  )({
    n: 165,
    prompt: 'Why did Ms. Ambrose write the letter?',
    opts: [
      'To announce the reopening of a reading room',
      'To thank someone for a donation',
      'To request the return of borrowed books',
      'To invite someone to join a committee',
    ],
    ans: 'b',
    why: 'She writes "to thank you for donating 140 books to our collection".',
    level: 'beginner',
    skills: ['main idea'],
  }),
  on(
    P7,
    ID.t8,
  )({
    n: 166,
    prompt: 'According to the letter, what will happen to some of the donated books?',
    opts: [
      "They will be moved to the children's reading room.",
      'They will be returned to Ms. Demir.',
      'They will be sold to raise money.',
      'They will be given to another library.',
    ],
    ans: 'c',
    why: 'Duplicate titles will be offered at the book sale, and the proceeds will fund the reading room expansion.',
    level: 'intermediate',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.t8,
  )({
    n: 167,
    prompt: 'What was included with the letter?',
    opts: [
      'Tickets to an event',
      'A library membership card',
      'A book by Harlan Petrov',
      'A receipt for tax purposes',
    ],
    ans: 'a',
    why: '"We have enclosed two tickets to our author evening."',
    level: 'beginner',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.t9,
  )({
    n: 168,
    prompt: 'What is the article mainly about?',
    opts: [
      'The opening of a new ceramics factory',
      'A rise in shipping costs for manufacturers',
      'A survey of customer attitudes',
      "A company's move to a different packaging material",
    ],
    ans: 'd',
    why: 'The article describes how Hollin Ceramics replaced plastic foam with molded recycled paper.',
    level: 'beginner',
    skills: ['main idea'],
  }),
  on(
    P7,
    ID.t9,
  )({
    n: 169,
    prompt: 'According to Mr. Harmon, why did the change take so long?',
    opts: [
      "The company's products break easily.",
      'Recycled newspapers were hard to obtain.',
      'Customers opposed the change at first.',
      'The factory had to be rebuilt.',
    ],
    ans: 'a',
    why: 'He says the products are "fragile", so many designs had to be tested before one protected them as well as foam.',
    level: 'intermediate',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.t9,
  )({
    n: 170,
    prompt: 'What is suggested about the new packaging?',
    opts: [
      'It is heavier than the old packaging.',
      'It is produced by another company.',
      'It is expected to save money over time.',
      'It will be used only for plates.',
    ],
    ans: 'c',
    why: 'Although it costs more to make, lower shipping fees mean it "will pay for itself within three years".',
    level: 'intermediate',
    skills: ['inference'],
  }),
  on(
    P7,
    ID.t9,
  )({
    n: 171,
    prompt: 'The word "share" in paragraph 4 is closest in meaning to',
    opts: ['divide', 'make available', 'own jointly', 'announce'],
    ans: 'b',
    why: 'Hollin will make its design available to other manufacturers by teaching it in free workshops.',
    level: 'intermediate',
    skills: ['vocabulary in context'],
  }),
  on(
    P7,
    ID.t10,
  )({
    n: 172,
    prompt: 'What is the main purpose of the email?',
    opts: [
      'To welcome new reception staff',
      'To request feedback on a records system',
      'To announce changes to how patients check in',
      'To explain a new insurance policy',
    ],
    ans: 'c',
    why: 'The email explains that patients will check in on tablets instead of paper forms and mentions related changes.',
    level: 'beginner',
    skills: ['main idea'],
  }),
  on(
    P7,
    ID.t10,
  )({
    n: 173,
    prompt: 'Who most likely are Ms. Ward and Mr. Fry?',
    opts: [
      'Technicians from the tablet manufacturer',
      'Patients who tested the system',
      'New managers at the clinic',
      'Employees who can help others use the tablets',
    ],
    ans: 'd',
    why: 'They are members of the reception team who were trained and "will be available to help colleagues".',
    level: 'intermediate',
    skills: ['inference'],
  }),
  on(
    P7,
    ID.t10,
  )({
    n: 174,
    prompt: 'What will happen on February 3?',
    opts: [
      'The clinic will begin seeing walk-in patients on Saturdays.',
      'The tablets will be installed.',
      'Staff training on the system will begin.',
      'A new schedule will be posted.',
    ],
    ans: 'a',
    why: 'Walk-in patients will be accepted on Saturday mornings "starting February 3". The schedule is posted by January 20.',
    level: 'beginner',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.t10,
  )({
    n: 175,
    prompt:
      'In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? "Please check it carefully and let me know of any conflicts."',
    opts: ['[1]', '[2]', '[3]', '[4]'],
    ans: 'd',
    why: '"It" must refer to something staff can check for conflicts: the revised staff schedule mentioned just before [4].',
    level: 'advanced',
    skills: ['sentence insertion', 'cohesion'],
  }),

  // ================= Part 7: double passages (176–185) =================
  on(
    P7,
    ID.d1,
  )({
    n: 176,
    prompt: 'What is the purpose of the email?',
    opts: [
      'To announce a change in session times',
      'To introduce a new keynote speaker',
      'To ask attendees to choose a workshop',
      'To confirm lunch reservations',
    ],
    ans: 'a',
    why: 'The email explains that two workshops will switch time slots.',
    level: 'beginner',
    skills: ['main idea'],
  }),
  on(
    P7,
    ID.d1,
  )({
    n: 177,
    prompt: 'According to the email, why will Ms. Tan arrive late?',
    opts: [
      'She has another presentation.',
      'Her flight has been delayed.',
      'Her room assignment changed.',
      'She is attending the keynote.',
    ],
    ans: 'b',
    why: 'The email says "Because of a flight delay, Priscilla Tan will not arrive until the afternoon."',
    level: 'beginner',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.d1,
  )({
    n: 178,
    prompt: 'At what time will the workshop on store layouts now begin?',
    opts: ['10:15 A.M.', '1:30 P.M.', '11:30 A.M.', '9:00 A.M.'],
    ans: 'c',
    why: "Mr. Adebayo's layout workshop swaps with Ms. Tan's 11:30 A.M. slot, according to the schedule.",
    level: 'intermediate',
    skills: ['cross-reference'],
  }),
  on(
    P7,
    ID.d1,
  )({
    n: 179,
    prompt: 'Where will the workshop on social media be held?',
    opts: ['In Room 106', 'In Room 108', 'In Hall A', 'In Room 104'],
    ans: 'd',
    why: "The email says room assignments stay the same, and the schedule lists Ms. Tan's workshop in Room 104. Only the time changes, to 1:30 P.M.",
    level: 'advanced',
    skills: ['cross-reference'],
  }),
  on(
    P7,
    ID.d1,
  )({
    n: 180,
    prompt: 'What is indicated about the panel on seasonal staff?',
    opts: [
      'It has been canceled.',
      'It takes place at the same time as another session.',
      'It will be led by Ms. Tan.',
      'It will be held in the Atrium.',
    ],
    ans: 'b',
    why: 'The schedule shows the panel from 10:15 to 11:15 A.M., the same slot as the pricing workshop.',
    level: 'intermediate',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.d2,
  )({
    n: 181,
    prompt: 'What is the main purpose of the email?',
    opts: [
      'To complain about a late delivery',
      'To ask about job openings',
      'To place a catering order',
      'To cancel a training day',
    ],
    ans: 'c',
    why: 'Ms. Sorensen writes, "I\'d like to order lunch for our team training day."',
    level: 'beginner',
    skills: ['main idea'],
  }),
  on(
    P7,
    ID.d2,
  )({
    n: 182,
    prompt: 'Which package will Ms. Sorensen most likely choose?',
    opts: ['Basic', 'Premium', 'A custom package', 'Standard'],
    ans: 'd',
    why: 'She wants hot food and dessert but no service staff. Standard includes a hot entrée and dessert; Premium adds service staff, and Basic has no hot food.',
    level: 'intermediate',
    skills: ['cross-reference'],
  }),
  on(
    P7,
    ID.d2,
  )({
    n: 183,
    prompt: "What is true about Ms. Sorensen's order?",
    opts: [
      'A delivery fee will be charged.',
      'It qualifies for a 10 percent discount.',
      'It was placed too late.',
      'It is below the minimum order size.',
    ],
    ans: 'a',
    why: 'Her office has moved out of Eastfield, and the ad says a $40 fee applies outside that area. Forty people is above the minimum but below 50, and March 3 is more than 72 hours before March 7.',
    level: 'advanced',
    skills: ['cross-reference'],
  }),
  on(
    P7,
    ID.d2,
  )({
    n: 184,
    prompt: 'What does Ms. Sorensen ask Marisol Catering about?',
    opts: [
      'Setting up tables',
      'Meals for people who do not eat meat',
      'Paying by credit card',
      'Delivery to Eastfield',
    ],
    ans: 'b',
    why: 'She asks whether vegetarian options are available because about ten employees do not eat meat.',
    level: 'beginner',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.d2,
  )({
    n: 185,
    prompt: 'In the email, the word "note" in paragraph 1 is closest in meaning to',
    opts: ['pay attention to', 'remark on', 'play', 'sign'],
    ans: 'a',
    why: '"Please note the new delivery address" asks the caterer to pay attention to it.',
    level: 'intermediate',
    skills: ['vocabulary in context'],
  }),

  // ================= Part 7: triple passages (186–200) =================
  on(
    P7,
    ID.m1,
  )({
    n: 186,
    prompt: "Which tour did Mr. Kilbride's family most likely take?",
    opts: ['Lighthouse Explorer', 'Sunset Glide', 'Harbor Sunrise Tour', 'A private evening tour'],
    ans: 'c',
    why: 'The family are beginners who want a morning tour. Harbor Sunrise departs at 6:30 A.M. and welcomes beginners, and the review mentions the harbor wall.',
    level: 'intermediate',
    skills: ['cross-reference'],
  }),
  on(
    P7,
    ID.m1,
  )({
    n: 187,
    prompt: 'Why is the Lighthouse Explorer probably unsuitable for the Kilbride family?',
    opts: [
      'It requires some paddling experience.',
      'It departs too early in the morning.',
      'It is not offered on weekends.',
      'It is only for groups of six or more.',
    ],
    ans: 'a',
    why: 'The web page says the Lighthouse Explorer requires "some paddling experience", and the email says none of the family has kayaked before.',
    level: 'intermediate',
    skills: ['cross-reference'],
  }),
  on(
    P7,
    ID.m1,
  )({
    n: 188,
    prompt: 'How much did the family most likely pay for the tour?',
    opts: ['$153', '$180', '$200', '$320'],
    ans: 'b',
    why: 'Four people × $45 = $180. The 15% group discount applies only to groups of six or more, so it does not apply.',
    level: 'advanced',
    skills: ['cross-reference', 'inference'],
  }),
  on(
    P7,
    ID.m1,
  )({
    n: 189,
    prompt: 'On what date did the family most likely go kayaking?',
    opts: ['July 9', 'July 20', 'July 22', 'July 23'],
    ans: 'c',
    why: 'They booked for July 20, and the review says they went "two days later than planned" because of the weather.',
    level: 'advanced',
    skills: ['cross-reference'],
  }),
  on(
    P7,
    ID.m1,
  )({
    n: 190,
    prompt: 'What does Mr. Kilbride recommend in his review?',
    opts: [
      'Booking the tour well in advance',
      'Asking for a particular guide',
      'Bringing lunch to Gull Island',
      'Carrying a waterproof bag',
    ],
    ans: 'd',
    why: '"My only suggestion: bring a waterproof bag for your phone."',
    level: 'beginner',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.m2,
  )({
    n: 191,
    prompt: 'What is indicated about Ms. Salgado?',
    opts: [
      'She is a member of the community center.',
      'She has taken a pottery class before.',
      'She teaches at the community center.',
      'She paid for her class in cash.',
    ],
    ans: 'a',
    why: 'Her form shows a member ID, she registered on March 2 (before nonmember registration opened) and she paid the $90 member fee.',
    level: 'intermediate',
    skills: ['cross-reference'],
  }),
  on(
    P7,
    ID.m2,
  )({
    n: 192,
    prompt: 'What is true about the Introduction to Pottery class?',
    opts: [
      'It meets on Thursday mornings.',
      'It has no limit on class size.',
      'It is the least expensive class.',
      'Its fee covers the cost of materials.',
    ],
    ans: 'd',
    why: 'The notice lists the pottery fee with "(materials included)". It meets on Wednesdays, classes are limited to 12, and Chair Yoga is cheaper.',
    level: 'beginner',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.m2,
  )({
    n: 193,
    prompt: "Who will teach Ms. Salgado's class?",
    opts: ['Owen Castellano', 'Tamsin Hale', 'Leah Moreau', 'Grace Liang'],
    ans: 'b',
    why: 'The notice lists Mr. Castellano, but the email says the class "will instead be led by Tamsin Hale".',
    level: 'intermediate',
    skills: ['cross-reference'],
  }),
  on(
    P7,
    ID.m2,
  )({
    n: 194,
    prompt: 'What does the registration office suggest that Ms. Salgado do?',
    opts: [
      'Switch to a different class',
      'Request a refund',
      'Attend a session on a Saturday',
      'Register again after March 8',
    ],
    ans: 'c',
    why: "She may make up the first session at Ms. Hale's open studio on Saturday, March 30.",
    level: 'beginner',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.m2,
  )({
    n: 195,
    prompt: 'In the email, the word "holds" in paragraph 1 is closest in meaning to',
    opts: ['hosts', 'grips', 'contains', 'keeps back'],
    ans: 'a',
    why: 'To "hold an open studio" means to host or organize it.',
    level: 'intermediate',
    skills: ['vocabulary in context'],
  }),
  on(
    P7,
    ID.m3,
  )({
    n: 196,
    prompt: 'What is mentioned about Dunmore Market Hall?',
    opts: [
      'It will be open every day of the week.',
      'It has more space for vendors than before.',
      'It was built less than 50 years ago.',
      'It is managed by Tobias Lindqvist.',
    ],
    ans: 'b',
    why: 'The hall now has "space for 40 vendors, up from 28". It is open Wednesday through Sunday, dates from the 1890s and is managed by Clara Voss.',
    level: 'beginner',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.m3,
  )({
    n: 197,
    prompt: 'What is indicated about the cooking demonstrations?',
    opts: [
      'They take place in the afternoon.',
      'They require advance reservations.',
      'They are held on Sundays.',
      'They are free to attend.',
    ],
    ans: 'd',
    why: 'The schedule says "Demonstrations are free." They start at 11:00 A.M. on Saturdays, and seating is first come, first served.',
    level: 'beginner',
    skills: ['detail'],
  }),
  on(
    P7,
    ID.m3,
  )({
    n: 198,
    prompt: 'On what date was Mr. Lindqvist originally scheduled to give his demonstration?',
    opts: ['September 14', 'September 21', 'September 28', 'October 5'],
    ans: 'c',
    why: 'The schedule lists his bread demonstration on September 28, which is the "next Saturday" after his email of September 22.',
    level: 'intermediate',
    skills: ['cross-reference'],
  }),
  on(
    P7,
    ID.m3,
  )({
    n: 199,
    prompt:
      "If Mr. Lindqvist's request is approved, what will most likely take place on September 28?",
    opts: [
      'A demonstration about spices',
      'A demonstration about squash',
      'A demonstration about fresh pasta',
      'A demonstration about bread',
    ],
    ans: 'a',
    why: 'He asks to swap dates with Samira, whose "Spices of the Silk Road" demonstration is scheduled for October 5, so she would present on September 28.',
    level: 'advanced',
    skills: ['cross-reference', 'inference'],
  }),
  on(
    P7,
    ID.m3,
  )({
    n: 200,
    prompt: 'What does Mr. Lindqvist say about his business?',
    opts: [
      'It is moving to a larger stall.',
      'It has stopped selling rye bread.',
      'It received a new oven last week.',
      'It has hired an additional employee.',
    ],
    ans: 'd',
    why: 'Because his rye loaves sell out every afternoon, "I\'ve hired a second baker." His oven will not arrive until October 1.',
    level: 'intermediate',
    skills: ['detail'],
  }),
]);
