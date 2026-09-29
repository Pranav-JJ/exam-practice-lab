import type { Difficulty, Option } from '../../../domain/types';
import { choices, defineForm, defineQuestions, originalPassage } from '../../shared/define';
import { RUBRICS } from '../../shared/rubrics';

// IELTS Academic Full-Length Mock Test 2. Every script, passage and task here is original
// and written for this app; names, places and studies are fictional.

const FORM_ID = 'ielts-academic-ft2';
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

// ---------------------------------------------------------------------------
// Listening scripts
// ---------------------------------------------------------------------------

const L_PART1 = `Clerk: Good morning, Brightwater Removals, Jess speaking. How can I help?
Caller: Hi. I'm moving flat next month, and I'd like to get a quote for the move, please.
Clerk: Of course. Can I start with your name?
Caller: It's Nadia Ellingham.
Clerk: Could you spell your surname for me?
Caller: Yes, it's E-L-L-I-N-G-H-A-M.
Clerk: Thank you. And where are you moving from?
Caller: Twenty-seven Quarry Road, here in Dunmore. That's Q-U-A-R-R-Y.
Clerk: And where are you moving to?
Caller: A village called Fernley, about forty miles north of here. It's spelt F-E-R-N-L-E-Y.
Clerk: Lovely. Have you got a date in mind?
Caller: I was hoping for the twenty-first of August, but my landlord needs the keys back by the nineteenth, so it'll have to be the eighteenth.
Clerk: The eighteenth. That's a Tuesday, and we do have a van free. Now, what sort of furniture will we be moving? Is there anything unusually large or fragile?
Caller: Most of it is flat-pack and easy to take apart. I was going to bring my fridge, but the new place already has one, so I'm leaving it behind. The only thing I'm really worried about is my piano. It belonged to my grandmother.
Clerk: That's no problem. Our team moves pianos all the time, but I'll make a note so they bring the right equipment. What about parking at your current address? Can the van get close to the building?
Caller: The street's usually full of cars, but there's a courtyard behind the building, and the van could park there.
Clerk: Great, the courtyard. Would you like us to supply packing boxes?
Caller: Yes, please. I thought twenty would do, but I've got a lot of books, so better make it thirty.
Clerk: Thirty boxes. Those are delivered free of charge a week before the move. We also offer two levels of insurance: standard cover, which is included in the price, and premium cover, which protects items of higher value.
Caller: Because of the piano, I think I'd better go for premium.
Clerk: Very sensible. So, the basic price for a move of that distance is six hundred and forty pounds, and premium cover adds forty-five, so the total comes to six hundred and eighty-five pounds.
Caller: That's within my budget. How will you confirm the arrival time?
Clerk: We normally phone customers the day before. Is that all right?
Caller: I can't really take calls at work. Could you send a text instead?
Clerk: Of course. We'll send you a text the afternoon before the move.`;

const L_PART2 = `Warden: Good morning, everyone, and welcome to Marsh End Wetland Reserve. I'm Rowan Tate, the senior warden, and I'm delighted that so many of you have signed up as volunteers. Before we walk round, I'll tell you a little about the reserve and how volunteering works.

Many visitors assume that this place has always been marshland, and some people think it was once farmland that was allowed to flood. In fact, until 1988 it was a gravel quarry. When the digging stopped, the pits filled with water, and the reserve was created around the largest of them, which is now our main lake.

Volunteers do all kinds of work here, and it changes with the seasons. In spring and summer, a lot of time goes into guiding school groups, and the monthly bird count goes on all year round. But the job that matters most in winter is cutting back the reeds. If we left them, they would spread across the open water within a few years, and the ducks and wading birds would have nowhere to feed.

A quick word about dogs, as people often ask. Dogs are welcome on the perimeter path, as long as they're on a lead, but they are never allowed on the inner trails, at any time of year.

You've all already completed the online application form, so thank you for that. Boots and gloves are provided, so there's no need to buy anything. Before you work on your own, though, you'll spend your first two shifts alongside one of our experienced volunteers, who'll show you how everything is done.

Finally, what should you report to me? If you find an injured bird, please don't try to handle it. The rescue centre in town will collect it, and their number is on the noticeboard. Litter is something we simply pick up ourselves as we go round. What I really need you to tell me about is any damage to the fences, because deer can get in through even a small gap, and they eat the young trees we've planted.

Now, let's look at the map. We're standing in the visitor centre, at the southern edge of the reserve, beside the car park. When you leave the centre, take the path to your left, so that you're walking clockwise round the lake. At the south-western corner is the children's play area. Carry on up the western shore and, about halfway along, you'll see the pond-dipping platform, which stretches out over the water. Where the path bends round the north-western corner, there's a small wooden shed. That's the tool store, where you'll collect your equipment at the start of each shift. The path then crosses the stream on a footbridge at the northern end of the lake. Just after the bridge, in the north-eastern corner, is Heron Hide, which is the best place on the reserve for watching birds. People often expect the hide to be on the island in the middle of the lake, but the island is left completely undisturbed for nesting birds, so nobody goes there. Coming back down the eastern shore, the land beside the path is the wildflower meadow, which is at its best in July. And finally, at the south-eastern corner of the lake, just before you get back to the car park, is the volunteers' hut, where you'll sign in every morning and where you can leave your bags.`;

const MAP = `Map of Marsh End Wetland Reserve (text version)

• The visitor centre and car park are at the southern edge of the reserve.
• A perimeter path runs all the way round a large central lake. A stream flows into the lake at its northern end.
• Positions on the path, going clockwise from the visitor centre: A (south-west corner of the lake), B (middle of the western shore), C (north-west corner), D (northern end, where the path crosses the stream), E (north-east corner), F (middle of the eastern shore), G (south-east corner).
• H is on a small island in the middle of the lake.`;

const L_PART3 = `Tutor: Hello, Kofi, Freya. Come and sit down. So, how's the coastal erosion project going?
Freya: Quite well, I think. We've finished all the fieldwork at Saltcombe Bay.
Tutor: Remind me why you chose Saltcombe. It's not the easiest place to get to.
Kofi: No, the bus only runs twice a day, which was a nuisance. And the cliffs at Redhaven are far more dramatic. But the council has measured the position of the cliff edge at Saltcombe every year since 1990, and we realised we could compare our measurements with theirs.
Tutor: Good reasoning. Did the fieldwork go smoothly?
Freya: Mostly. On our first visit the weather was perfect, and the tide went out exactly when the tide tables said it would. But the path down to the beach had been closed after a small landslip, so we had to walk an extra two kilometres to reach the beach from the other end.
Tutor: Annoying, but these things happen. What stood out in your findings?
Freya: For me, it was the sea wall at the northern end of the bay. It protects the houses behind it, but just beyond the end of the wall, the cliff has retreated much faster than anywhere else. I'd read that walls can push the problem further along the coast, but I never expected to see such a clear example.
Kofi: The residents we spoke to had noticed it too.
Tutor: That's a strong point for your discussion. Now, looking at your draft, it's a solid piece of work. It isn't too long, and your photographs are well chosen. What would really strengthen it is a comparison with a second site, one without any sea defences. You could use published data for that, so you wouldn't need another field trip.
Kofi: That makes sense. Redhaven might work, then.
Tutor: And what about the deadline?
Freya: We did think about asking for an extension, but we'd rather not. So we've agreed to finish a complete draft by Friday and spend next week improving it.
Tutor: Good. Let's talk about your methods. How did you find the equipment?
Kofi: Well, the tape measure was the simplest thing, and it cost almost nothing, but you can't use it alone. One person has to hold the end at the marker post while the other walks out to the cliff edge.
Freya: The GPS receiver was the opposite. It took a while to set up, but its readings agreed with each other to within a few centimetres every time. Nothing else came close for accuracy.
Tutor: And the drone?
Kofi: The footage looks impressive, but honestly, we couldn't get much from it. The shadows made it really hard to tell exactly where the cliff edge was.
Freya: Then there were the sediment traps. They did their job, but they're made of steel, and carrying them down the steps to the beach was exhausting.
Tutor: And the clinometer, for measuring the slope of the cliff?
Freya: That was brilliant, quick and easy. We'll definitely take it with us next time.
Kofi: We looked into hiring a laser scanner as well, but it was far too expensive, so we didn't use one in the end.`;

const L_PART4 = `Lecturer: Today I want to look at an industry that has almost completely vanished: the trade in natural ice. Before mechanical refrigeration became widespread, ice was cut from frozen lakes and rivers in cold regions and shipped, sometimes thousands of kilometres, to places where water never froze at all.

Let's begin with the harvest. Work could only start once the ice on a lake was at least thirty centimetres thick. The first task was to clear away any snow, using scrapers pulled by horses. This mattered because snow acts as insulation: it keeps the cold air away from the ice and slows down freezing. Once the surface was clear, workers marked out a grid and cut the ice into large blocks, using saws with enormous teeth. The blocks were then floated along channels cut in the ice towards the shore, where they were lifted out.

Storage was the next challenge. Ice was kept in ice houses with very thick walls, and the blocks were packed tightly in sawdust. Sawdust was an ideal material, because it was a waste product of the timber mills, so it cost almost nothing, and it slowed melting remarkably well.

Transporting ice by sea sounds like a recipe for disaster, but it worked better than you might expect. One reason the trade was profitable was that ships which would otherwise have sailed empty to warmer ports could carry ice instead of stones as ballast, the heavy material that keeps a ship stable. So shipping costs were very low.

What was all this ice used for? Its most important economic effect was on food. Ice allowed fish to be transported much further from the coast before it spoiled, and this changed diets in inland cities. In hospitals, doctors used ice to treat patients suffering from fever. And in warm cities, cold drinks became fashionable, especially in hotels, which competed to offer the most elaborate iced drinks.

So why did the trade decline? One factor was the growth of cities themselves. As towns expanded around the lakes, the water was increasingly contaminated by sewage, and customers began to worry about the quality of the ice they were buying. At the same time, a series of mild winters meant that in some years there was simply not enough ice to harvest. Both problems encouraged people to invest in ice factories, which could produce clean ice all year round.

To finish, I'd like to suggest that the natural ice trade left an important legacy. It created the expectation, among ordinary people, that fresh food should be available in every season. That expectation is something the modern food industry still depends on.`;

// ---------------------------------------------------------------------------
// Reading passages
// ---------------------------------------------------------------------------

const P1 = 'ielts-ft2-beavers';
const P2 = 'ielts-ft2-citizen-science';
const P3 = 'ielts-ft2-forgetting';

export const IELTS_FT2_PASSAGES = [
  originalPassage(
    P1,
    'The Return of the Beaver',
    `A. Few animals have shaped the European landscape as profoundly as the Eurasian beaver, and few have been so thoroughly removed from it. For centuries beavers were hunted for their thick fur, for their meat and for castoreum, an oily substance produced by glands near the tail, which was used in perfume and in traditional medicine. By the early twentieth century, only a handful of small, isolated populations survived across the whole of Europe and northern Asia. Legal protection and a long series of reintroductions have since reversed this decline, and beavers have now returned to rivers from which they had been absent for hundreds of years.

B. Beavers are best known for building dams, and the purpose of these structures is often misunderstood. They are not built to store food. Beavers live in lodges, mounds of sticks and mud with entrances below the waterline, and a dam raises the water level so that these entrances stay hidden from predators such as wolves and foxes. The animals seem to be driven less by a plan than by a simple instinct: they respond to the sound of running water. In one often-repeated experiment, a loudspeaker playing the sound of a flowing stream was placed on a riverbank, and the local beavers covered it with sticks and mud.

C. The ponds created by beaver dams have a significant effect on how water moves through a landscape. After heavy rain, a series of dams slows the flow of a stream, holding water back and releasing it gradually. This can reduce flooding in towns and villages further downstream. In dry periods, the same ponds act as reservoirs, so that streams which might otherwise dry up continue to flow. The wetlands that form around beaver ponds also improve water quality, because they trap sediment and fertiliser washed off nearby farmland before these reach the river.

D. Beavers also increase the variety of wildlife in the places where they settle. Trees killed by rising water are often left standing, and these dead trunks provide nest holes for woodpeckers and roosting sites for bats. Surveys of beaver ponds have repeatedly recorded greater numbers of frogs and dragonflies than in comparable streams without beavers. The effect on fish is more debated. Anglers have long worried that dams prevent migratory fish such as salmon and trout from swimming upstream to breed. However, most studies suggest that fish are able to cross the dams, particularly when water levels are high after rain.

E. Some of the clearest evidence comes from a five-year trial in the Kelderwood valley, where a family of beavers was released into a fenced site of around three hectares. Researchers led by Dr Tamsin Holloway measured the flow of water entering and leaving the site throughout the trial. They found that after storms, peak flows leaving the site were on average around thirty per cent lower than those entering it. "The beavers built thirteen dams in the first four years," Holloway says. "Together, they behave like a sponge."

F. Not everyone welcomes the beaver's return. Farmers have reported flooded fields, trees felled in orchards and drainage channels blocked by dams. Where conflicts arise, a number of solutions are available. Pipes known as flow devices can be installed through a dam so that the water behind it cannot rise above a set level, and protective wire mesh can be wrapped around valuable trees. In some countries, beavers that cause serious damage may be trapped and moved elsewhere, and as a last resort, culling is permitted.

G. The debate now centres on how beavers should be managed in the future. Some conservationists argue that the animals should be allowed to spread freely, while others believe that releases should take place only in enclosed sites until their effects are better understood. What is not in doubt is that, after centuries of absence, beavers are once again changing the rivers of Europe.`,
  ),
  originalPassage(
    P2,
    'Science by the Crowd',
    `A. Amateurs have contributed to science for centuries. In the nineteenth century, networks of volunteers recorded daily rainfall and temperatures, and keen naturalists sent notes on birds and plants to museums and learned societies. What has changed in recent decades is the scale of their involvement. The spread of the internet and, above all, of the smartphone, with its camera and satellite positioning, has made it possible for millions of people to take part in research, often without leaving their homes. The term 'citizen science' is now used to describe this kind of collaboration between professional researchers and the public.

B. Projects generally ask volunteers to do one of two things. In the first kind, volunteers collect data: they count the birds that visit their gardens, photograph insects in their local park or measure the rainfall in their street. In the second kind, the data have already been gathered, and volunteers help to analyse them online. They may sort millions of telescope images of galaxies according to their shape, or transcribe handwritten logbooks from old sailing ships, whose daily weather records help climate scientists to reconstruct past conditions at sea.

C. For many years, professional scientists were doubtful about the value of this work, and their main concern was accuracy. Dr Hana Kowalczyk, an ecologist who has studied volunteer wildlife surveys, compared records submitted by the public with those made by experts at the same sites. "Volunteers were excellent at identifying common species, and were correct more than ninety per cent of the time," she says. "Where they had difficulty was with rare species, which they sometimes confused with more familiar ones." Projects now use several methods to deal with such problems. Volunteers may be asked to submit photographs, which are then checked by specialists, and in online projects the same image is often shown to several volunteers, with the final answer decided by a majority vote.

D. Once these checks are in place, the advantages of citizen science become clear. A small team of professionals can study only a few locations for a limited period, whereas thousands of volunteers can collect observations across a whole country, year after year. One such scheme, the NightWing project, has gathered records of moths from private gardens for more than two decades. Its data revealed that many species had shifted their ranges northwards, a change that would have been impossible to detect from a handful of study sites. "No research grant could ever pay for that many observers," says Professor Daniel Achebe, who helped to analyse the results.

E. Volunteers also gain from taking part. Surveys of participants report that they learn new skills, spend more time outdoors and come to understand better how science works. However, these benefits are not evenly shared. Studies of who joins citizen science projects consistently find that participants tend to be older, well educated and relatively wealthy. The sociologist Marisol Vega argues that this is a missed opportunity. "If projects want to reach people who rarely have contact with science, they need to go to them, through schools, community groups and workplaces, rather than waiting for volunteers to come forward," she says.

F. As citizen science has grown, it has also raised questions of fairness. Volunteers are rarely named as authors of the research papers that use their data, and in some cases it is unclear who owns the information they have collected. Some projects now list every volunteer in their publications, and others hold events at which results are shared with participants. Vega believes that such gestures matter, but that they are not enough on their own. "At the very least, volunteers should be told clearly how their data will be used before they begin," she says.`,
  ),
  originalPassage(
    P3,
    'The Uses of Forgetting',
    `A. Most of us treat forgetting as a kind of failure. We picture memory as a storehouse, and forgetting as what happens when something leaks out of it. The market for memory-training apps, puzzle books and dietary supplements that promise to keep our recall sharp depends on this picture, and on the anxiety that goes with it. I want to suggest that it gets memory badly wrong. Forgetting is not simply the absence of remembering; it is a process that does useful work.

B. Consider what a perfect memory would be like. A small number of people have been identified who can recall, in extraordinary detail, what happened on almost every day of their adult lives. One might expect them to treasure this ability. In fact, many describe it as a burden. They find it hard to let go of old embarrassments and disagreements, which return to them as vividly as if they had happened yesterday. Their experience suggests that the capacity to forget is part of what allows the rest of us to move on.

C. Neuroscience offers a further reason to value forgetting. There is growing evidence that the brain does not merely lose memories through neglect but actively weakens some of the connections that store them, and that much of this happens during sleep. One likely purpose is to reduce interference between old and new information. Remembering where you parked your car this morning is easier if the memory of where you parked it last week has faded. Forgetting details also helps us to generalise. A young child who retained every particular of every dog they had met might struggle to form the simple idea of 'a dog' at all.

D. Forgetting also seems to protect our emotional well-being. Researchers have found that the feelings attached to unpleasant memories usually fade more quickly than those attached to pleasant ones. We remember that a holiday was spoiled by rain, but the frustration we felt at the time weakens, while the pleasure of the good days tends to last. I would not claim that this works in the same way for everyone; there is evidence that the pattern is weaker in people who are depressed. But for most people, it appears to be one of the ways in which the mind recovers from difficult experiences.

E. If forgetting is useful, this has consequences for how we learn. Students often revise by cramming, reading the same material again and again just before an exam. Rereading notes feels productive, because the material becomes familiar, but that sense of ease is a poor guide to what will be remembered later. Psychologists have shown that spacing study sessions out, so that some forgetting occurs in between, makes the information more durable in the long run. The effort of recalling half-forgotten material is what researchers call a 'desirable difficulty'. Teachers could make more use of this by spreading revision across a course and by setting frequent low-stakes tests, which ask students to retrieve what they have learned without the pressure of a final grade.

F. What, then, of the fear that digital devices are making us forgetful? We now store phone numbers, appointments and directions on our phones rather than in our heads, and some commentators see this as a sign of mental decline. I am less worried. Humans have always relied on external stores of memory, from written notes and books to the knowledge of family and friends. What matters is not where information is stored but whether we can still think with it. I would, however, draw a line at one habit. In several studies, people who photographed objects in a museum later remembered fewer details of those objects than people who had simply looked at them. When the camera replaces attention, we risk keeping a record of our experiences without really having had them.

G. None of this means that all forgetting is welcome. Losing memories through illness is a serious matter, and no one would wish it on anyone. But the ordinary forgetting of everyday life deserves a better reputation. A good memory is not one that keeps everything. It is one that keeps what matters.`,
  ),
];

// Reservation applied to every item; it keeps this mock unseen in random practice.
const r = { reservedForForm: FORM_ID };

type Row = readonly [id: string, prompt: string, answer: string, explanation: string, Difficulty];

/** Builds one objective item per row for a task that shares its options and passage. */
const rows = (
  base: Omit<Item, 'id' | 'prompt' | 'explanation' | 'questionType'> &
    Partial<Pick<Item, 'questionType'>>,
  intro: string,
  list: readonly Row[],
): Item[] =>
  list.map(([id, prompt, answer, explanation, difficulty], i) => ({
    ...r,
    questionType: 'single-choice',
    ...base,
    id: `ielts-ft2-${id}`,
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

/** Builds one completion item per blank; the first carries the task instructions. */
const blanks = (
  base: Omit<Item, 'id' | 'prompt' | 'explanation' | 'questionType'>,
  intro: string,
  instruction: string,
  list: readonly FillRow[],
): Item[] =>
  list.map(([id, prompt, answers, explanation, difficulty], i) => ({
    ...r,
    ...base,
    id: `ielts-ft2-${id}`,
    questionType: 'fill-blank',
    prompt: `${i === 0 ? intro : ''}${instruction}\n\n${prompt}`,
    acceptedAnswers: [...answers],
    explanation,
    difficulty,
  }));

// ---------------------------------------------------------------------------
// Option lists shared by matching tasks
// ---------------------------------------------------------------------------

const MAP_OPTIONS = letters('A', 'B', 'C', 'D', 'E', 'F', 'G', 'H');

const EQUIPMENT: Option[] = [
  { id: 'A', text: 'A. It was too expensive to use.' },
  { id: 'B', text: 'B. It gave the most accurate results.' },
  { id: 'C', text: 'C. They will use it again next time.' },
  { id: 'D', text: 'D. It was difficult to carry.' },
  { id: 'E', text: 'E. It needed two people to operate.' },
  { id: 'F', text: 'F. It produced results that were hard to interpret.' },
  { id: 'G', text: 'G. It was damaged during the fieldwork.' },
];

const HEADINGS: Option[] = [
  { id: 'i', text: 'i. An old practice transformed by technology' },
  { id: 'ii', text: 'ii. Volunteers who go on to become professional scientists' },
  { id: 'iii', text: 'iii. Two different kinds of contribution' },
  { id: 'iv', text: "iv. Ways of checking the quality of volunteers' work" },
  { id: 'v', text: 'v. The cost of training volunteers' },
  { id: 'vi', text: 'vi. Covering distances and time periods beyond professional teams' },
  { id: 'vii', text: 'vii. Benefits that are not shared equally' },
  { id: 'viii', text: "viii. Recognition and the use of volunteers' data" },
  { id: 'ix', text: 'ix. The first scientific uses of the smartphone' },
];

const PEOPLE: Option[] = [
  { id: 'A', text: 'A. Dr Hana Kowalczyk' },
  { id: 'B', text: 'B. Professor Daniel Achebe' },
  { id: 'C', text: 'C. Marisol Vega' },
];

const SUMMARY_BOX: Option[] = [
  { id: 'A', text: 'A. sleep' },
  { id: 'B', text: 'B. interference' },
  { id: 'C', text: 'C. difficulty' },
  { id: 'D', text: 'D. low-stakes' },
  { id: 'E', text: 'E. childhood' },
  { id: 'F', text: 'F. attention' },
  { id: 'G', text: 'G. formal' },
  { id: 'H', text: 'H. neglect' },
];

const SUMMARY = `The brain appears to weaken some memory connections on purpose, and much of this takes place during (37) ______. This probably reduces (38) ______ between older and newer information. There are lessons for education too: when some forgetting occurs between study sessions, the effort of recalling the material creates a 'desirable (39) ______'. Teachers could therefore set frequent (40) ______ tests.`;

const gap = (n: string) => `${SUMMARY}\n\nWhich word fills gap (${n})?`;

export const IELTS_FT2_QUESTIONS = defineQuestions(d, [
  // ------------------------------- Listening Part 1 -------------------------------
  ...blanks(
    {
      sectionId: 'listening',
      taskType: 'Form completion',
      audioScript: L_PART1,
      skills: ['form completion', 'detail'],
    },
    'Part 1, Questions 1–10. ',
    'Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.',
    [
      [
        'l01',
        'Brightwater Removals — quotation\nName: Nadia ______',
        ['Ellingham'],
        'The caller spells her surname: E-L-L-I-N-G-H-A-M.',
        'beginner',
      ],
      [
        'l02',
        'Current address: 27 ______ Road, Dunmore',
        ['Quarry'],
        '"Twenty-seven Quarry Road… That\'s Q-U-A-R-R-Y."',
        'beginner',
      ],
      [
        'l03',
        'Moving to: the village of ______',
        ['Fernley'],
        'She is moving to "a village called Fernley", spelt F-E-R-N-L-E-Y.',
        'intermediate',
      ],
      [
        'l04',
        'Date of move: ______ August',
        ['18', '18th', 'eighteenth'],
        'She hoped for the twenty-first, but the keys must be returned by the nineteenth, "so it\'ll have to be the eighteenth".',
        'intermediate',
      ],
      [
        'l05',
        'Item needing special care: a ______',
        ['piano'],
        'The fridge is being left behind; "the only thing I\'m really worried about is my piano".',
        'intermediate',
      ],
      [
        'l06',
        'Parking: van can use the ______ behind the building',
        ['courtyard'],
        'The street is usually full, "but there\'s a courtyard behind the building, and the van could park there".',
        'intermediate',
      ],
    ],
  ),
  {
    ...r,
    id: 'ielts-ft2-l07',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'numeric',
    audioScript: L_PART1,
    prompt:
      'Complete the form. Write ONE WORD AND/OR A NUMBER.\n\nNumber of packing boxes required: ______',
    acceptedAnswers: ['30'],
    explanation:
      'She first thinks twenty would do, but because of her books says "better make it thirty".',
    difficulty: 'intermediate',
    skills: ['form completion', 'numbers and letters'],
  },
  {
    ...r,
    id: 'ielts-ft2-l08',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'fill-blank',
    audioScript: L_PART1,
    prompt: 'Complete the form. Write ONE WORD AND/OR A NUMBER.\n\nInsurance: ______ cover',
    acceptedAnswers: ['premium'],
    explanation:
      'Standard cover is included, but "because of the piano, I think I\'d better go for premium".',
    difficulty: 'intermediate',
    skills: ['form completion', 'detail'],
  },
  {
    ...r,
    id: 'ielts-ft2-l09',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'numeric',
    audioScript: L_PART1,
    prompt: 'Complete the form. Write ONE WORD AND/OR A NUMBER.\n\nTotal price: £ ______',
    acceptedAnswers: ['685'],
    explanation:
      'The basic price is £640 and premium cover adds £45, "so the total comes to six hundred and eighty-five pounds". £640 is a distractor.',
    difficulty: 'intermediate',
    skills: ['form completion', 'numbers and letters'],
  },
  {
    ...r,
    id: 'ielts-ft2-l10',
    sectionId: 'listening',
    taskType: 'Form completion',
    questionType: 'fill-blank',
    audioScript: L_PART1,
    prompt:
      'Complete the form. Write ONE WORD AND/OR A NUMBER.\n\nArrival time to be confirmed by: ______',
    acceptedAnswers: ['text'],
    explanation:
      'The company normally phones, but she cannot take calls at work: "Could you send a text instead?" The clerk agrees.',
    difficulty: 'intermediate',
    skills: ['form completion', 'detail'],
  },

  // ------------------------------- Listening Part 2 -------------------------------
  {
    ...r,
    id: 'ielts-ft2-l11',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART2,
    prompt:
      'Part 2, Questions 11–15. Choose the correct letter.\n\nBefore it became a nature reserve, the site was',
    options: choices('a marsh.', 'farmland.', 'a gravel quarry.', 'a reservoir.'),
    correctAnswer: 'c',
    explanation:
      'Visitors assume it was always marshland, and some think it was farmland, "in fact, until 1988 it was a gravel quarry".',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft2-l12',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART2,
    prompt:
      'Choose the correct letter.\n\nAccording to the warden, the most important task for volunteers in winter is',
    options: choices(
      'guiding school groups.',
      'counting birds.',
      'cutting back reeds.',
      'repairing paths.',
    ),
    correctAnswer: 'c',
    explanation:
      'School groups are a spring and summer job and the bird count is all year, "but the job that matters most in winter is cutting back the reeds".',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft2-l13',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART2,
    prompt: 'Choose the correct letter.\n\nWhat does the warden say about dogs?',
    options: choices(
      'They are not allowed anywhere on the reserve.',
      'They may use the perimeter path on a lead.',
      'They may use the inner trails outside the nesting season.',
      'They may be let off the lead on the perimeter path.',
    ),
    correctAnswer: 'b',
    explanation:
      '"Dogs are welcome on the perimeter path, as long as they\'re on a lead, but they are never allowed on the inner trails, at any time of year."',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft2-l14',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART2,
    prompt: 'Choose the correct letter.\n\nBefore working alone, new volunteers must',
    options: choices(
      'complete an online application form.',
      'buy suitable boots.',
      'work with an experienced volunteer.',
      'pass a bird identification test.',
    ),
    correctAnswer: 'c',
    explanation:
      'The form is already done and boots are provided. "Before you work on your own… you\'ll spend your first two shifts alongside one of our experienced volunteers."',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft2-l15',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART2,
    prompt: 'Choose the correct letter.\n\nThe warden asks volunteers to report',
    options: choices('injured birds.', 'litter.', 'damaged fences.', 'sightings of deer.'),
    correctAnswer: 'c',
    explanation:
      'Injured birds go to the rescue centre and litter is picked up by volunteers. "What I really need you to tell me about is any damage to the fences."',
    difficulty: 'advanced',
    skills: ['detail'],
  },
  ...rows(
    {
      sectionId: 'listening',
      taskType: 'Map labelling',
      audioScript: L_PART2,
      passage: MAP,
      options: MAP_OPTIONS,
      skills: ['map labelling', 'detail'],
    },
    'Questions 16–20. Label the map. Choose the correct letter, A–H.',
    [
      [
        'l16',
        'Pond-dipping platform',
        'B',
        'Walking clockwise, "up the western shore and, about halfway along, you\'ll see the pond-dipping platform". B is the middle of the western shore.',
        'intermediate',
      ],
      [
        'l17',
        'Tool store',
        'C',
        '"Where the path bends round the north-western corner, there\'s a small wooden shed. That\'s the tool store."',
        'intermediate',
      ],
      [
        'l18',
        'Heron Hide',
        'E',
        '"Just after the bridge, in the north-eastern corner, is Heron Hide." It is not on the island (H), which nobody visits.',
        'advanced',
      ],
      [
        'l19',
        'Wildflower meadow',
        'F',
        '"Coming back down the eastern shore, the land beside the path is the wildflower meadow."',
        'intermediate',
      ],
      [
        'l20',
        "Volunteers' hut",
        'G',
        '"At the south-eastern corner of the lake, just before you get back to the car park, is the volunteers\' hut."',
        'intermediate',
      ],
    ],
  ),

  // ------------------------------- Listening Part 3 -------------------------------
  {
    ...r,
    id: 'ielts-ft2-l21',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART3,
    prompt:
      'Part 3, Questions 21–25. Choose the correct letter.\n\nWhy did the students choose Saltcombe Bay for their study?',
    options: choices(
      'It was easy to reach by public transport.',
      'It had the most dramatic cliffs in the area.',
      'Records of the cliff position were already available.',
      'Their tutor had recommended it.',
    ),
    correctAnswer: 'c',
    explanation:
      'The bus "only runs twice a day" and Redhaven\'s cliffs are more dramatic, but "the council has measured the position of the cliff edge at Saltcombe every year since 1990".',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft2-l22',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART3,
    prompt:
      'Choose the correct letter.\n\nWhat problem did the students have on their first visit?',
    options: choices(
      'The weather was poor.',
      'The tide came in earlier than expected.',
      'They had to take a longer route to the beach.',
      'Some of their equipment was missing.',
    ),
    correctAnswer: 'c',
    explanation:
      'The weather was perfect and the tide was as predicted, but the path was closed, "so we had to walk an extra two kilometres".',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft2-l23',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART3,
    prompt: 'Choose the correct letter.\n\nWhat stood out most for Freya in their findings?',
    options: choices(
      'how little local residents knew about erosion',
      'how clearly a sea wall had increased erosion nearby',
      'how quickly the southern end of the bay was eroding',
      'how few houses were at risk from the sea',
    ),
    correctAnswer: 'b',
    explanation:
      'Beyond the end of the sea wall "the cliff has retreated much faster than anywhere else… I never expected to see such a clear example." The residents had noticed it too.',
    difficulty: 'advanced',
    skills: ['speaker attitude', 'detail'],
  },
  {
    ...r,
    id: 'ielts-ft2-l24',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART3,
    prompt:
      'Choose the correct letter.\n\nThe tutor suggests that the students could improve their report by',
    options: choices(
      'adding more photographs.',
      'making it shorter.',
      'comparing it with another site.',
      'carrying out another field trip.',
    ),
    correctAnswer: 'c',
    explanation:
      'The report "isn\'t too long" and the photos are "well chosen". "What would really strengthen it is a comparison with a second site", using published data, "so you wouldn\'t need another field trip".',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft2-l25',
    sectionId: 'listening',
    taskType: 'Multiple choice',
    questionType: 'single-choice',
    audioScript: L_PART3,
    prompt: 'Choose the correct letter.\n\nWhat have the students decided about the deadline?',
    options: choices(
      'They will ask for an extension.',
      'They will finish a full draft by Friday.',
      'They will divide the writing between them.',
      'They will hand the report in a week early.',
    ),
    correctAnswer: 'b',
    explanation:
      'They considered an extension "but we\'d rather not. So we\'ve agreed to finish a complete draft by Friday".',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  ...rows(
    {
      sectionId: 'listening',
      taskType: 'Matching',
      audioScript: L_PART3,
      options: EQUIPMENT,
      skills: ['matching features', 'speaker attitude'],
    },
    'Questions 26–30. What do the students say about each piece of equipment? Choose the correct letter, A–G. There are more comments than pieces of equipment.',
    [
      [
        'l26',
        'tape measure',
        'E',
        '"You can\'t use it alone. One person has to hold the end at the marker post while the other walks out to the cliff edge." It "cost almost nothing", so A is wrong.',
        'intermediate',
      ],
      [
        'l27',
        'GPS receiver',
        'B',
        'Its readings "agreed with each other to within a few centimetres every time. Nothing else came close for accuracy."',
        'intermediate',
      ],
      [
        'l28',
        'drone',
        'F',
        '"We couldn\'t get much from it. The shadows made it really hard to tell exactly where the cliff edge was."',
        'advanced',
      ],
      [
        'l29',
        'sediment traps',
        'D',
        '"They\'re made of steel, and carrying them down the steps to the beach was exhausting."',
        'intermediate',
      ],
      [
        'l30',
        'clinometer',
        'C',
        '"We\'ll definitely take it with us next time." The laser scanner, not an item here, was the one that was too expensive.',
        'intermediate',
      ],
    ],
  ),

  // ------------------------------- Listening Part 4 -------------------------------
  ...blanks(
    {
      sectionId: 'listening',
      taskType: 'Note completion',
      audioScript: L_PART4,
      skills: ['note completion', 'detail'],
    },
    'Part 4, Questions 31–40. ',
    'Complete the notes. Write ONE WORD ONLY for each answer.\n\nThe natural ice trade',
    [
      [
        'l31',
        'Harvest: snow was cleared because it acts as ______ and slows freezing',
        ['insulation'],
        '"Snow acts as insulation: it keeps the cold air away from the ice and slows down freezing."',
        'intermediate',
      ],
      [
        'l32',
        'Harvest: blocks were floated along ______ towards the shore',
        ['channels'],
        '"The blocks were then floated along channels cut in the ice towards the shore."',
        'intermediate',
      ],
      [
        'l33',
        'Storage: blocks were packed in ______, a cheap waste product of timber mills',
        ['sawdust'],
        '"The blocks were packed tightly in sawdust… a waste product of the timber mills."',
        'beginner',
      ],
      [
        'l34',
        'Shipping: ships carried ice instead of stones as ______, which kept costs low',
        ['ballast'],
        'Ships "could carry ice instead of stones as ballast, the heavy material that keeps a ship stable".',
        'advanced',
      ],
      [
        'l35',
        'Uses: ice allowed ______ to be transported further from the coast',
        ['fish'],
        '"Ice allowed fish to be transported much further from the coast before it spoiled."',
        'intermediate',
      ],
      [
        'l36',
        'Uses: in hospitals, ice was used to treat patients with ______',
        ['fever'],
        '"Doctors used ice to treat patients suffering from fever."',
        'intermediate',
      ],
      [
        'l37',
        'Uses: cold drinks became fashionable, especially in ______',
        ['hotels'],
        '"Cold drinks became fashionable, especially in hotels."',
        'intermediate',
      ],
      [
        'l38',
        'Decline: lake water was increasingly contaminated by ______',
        ['sewage'],
        '"The water was increasingly contaminated by sewage."',
        'advanced',
      ],
      [
        'l39',
        'Decline: a series of ______ winters reduced the harvest',
        ['mild'],
        '"A series of mild winters meant that in some years there was simply not enough ice to harvest."',
        'intermediate',
      ],
      [
        'l40',
        'Legacy: people expected fresh food to be available in every ______',
        ['season'],
        'The trade "created the expectation… that fresh food should be available in every season".',
        'intermediate',
      ],
    ],
  ),

  // ------------------------------- Reading Passage 1 -------------------------------
  ...rows(
    {
      sectionId: 'reading',
      taskType: 'True/False/Not Given',
      passageId: P1,
      questionType: 'true-false',
      options: TFNG,
      skills: ['true false not given'],
    },
    'Questions 1–7. Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.',
    [
      [
        'r01',
        'Beavers were hunted partly for a substance that was used to make perfume.',
        'true',
        'Paragraph A: castoreum, "an oily substance produced by glands near the tail, which was used in perfume".',
        'beginner',
      ],
      [
        'r02',
        'Beavers build dams in order to store food for the winter.',
        'false',
        'Paragraph B: dams "are not built to store food"; they keep lodge entrances hidden from predators.',
        'beginner',
      ],
      [
        'r03',
        'Beavers appear to build in response to a particular sound.',
        'true',
        'Paragraph B: "they respond to the sound of running water", as the loudspeaker experiment showed.',
        'intermediate',
      ],
      [
        'r04',
        'Beaver dams tend to make flooding worse further down a river.',
        'false',
        'Paragraph C: dams slow the flow of water, which "can reduce flooding in towns and villages further downstream".',
        'intermediate',
      ],
      [
        'r05',
        'Salmon numbers have fallen in rivers where beavers have returned.',
        'not-given',
        "Paragraph D mentions anglers' worries and says most studies find fish can cross dams, but gives no information about salmon numbers.",
        'advanced',
      ],
      [
        'r06',
        'The beavers in the Kelderwood trial built more than twenty dams.',
        'false',
        'Paragraph E: "The beavers built thirteen dams in the first four years."',
        'intermediate',
      ],
      [
        'r07',
        'Most farmers in the Kelderwood area were opposed to the trial.',
        'not-given',
        "Paragraph F describes farmers' complaints in general, but nothing is said about local farmers' views of the Kelderwood trial.",
        'advanced',
      ],
    ],
  ),
  ...blanks(
    {
      sectionId: 'reading',
      taskType: 'Note completion',
      passageId: P1,
      skills: ['note completion'],
    },
    'Questions 8–13. ',
    'Complete the notes. Choose NO MORE THAN TWO WORDS from the passage for each answer.\n\nBeavers and their environment',
    [
      [
        'r08',
        'Benefits: wetlands around ponds trap sediment and ______ from farmland',
        ['fertiliser', 'fertilizer'],
        'Paragraph C: wetlands "trap sediment and fertiliser washed off nearby farmland".',
        'intermediate',
      ],
      [
        'r09',
        'Benefits: dead trees provide nest holes for ______',
        ['woodpeckers'],
        'Paragraph D: dead trunks "provide nest holes for woodpeckers".',
        'beginner',
      ],
      [
        'r10',
        'Benefits: ponds support greater numbers of frogs and ______',
        ['dragonflies'],
        'Paragraph D: "greater numbers of frogs and dragonflies".',
        'beginner',
      ],
      [
        'r11',
        "Problems: dams may block farmers' ______",
        ['drainage channels', 'channels'],
        'Paragraph F: farmers report "drainage channels blocked by dams". "Channels" alone also keeps the meaning in this gap.',
        'intermediate',
      ],
      [
        'r12',
        'Solutions: pipes called ______ stop water rising above a set level',
        ['flow devices'],
        'Paragraph F: "Pipes known as flow devices can be installed through a dam so that the water… cannot rise above a set level."',
        'intermediate',
      ],
      [
        'r13',
        'Solutions: valuable trees can be protected with wire ______',
        ['mesh'],
        'Paragraph F: "protective wire mesh can be wrapped around valuable trees".',
        'beginner',
      ],
    ],
  ),

  // ------------------------------- Reading Passage 2 -------------------------------
  ...rows(
    {
      sectionId: 'reading',
      taskType: 'Matching headings',
      passageId: P2,
      options: HEADINGS,
      skills: ['matching headings', 'main idea'],
    },
    'Questions 14–19. The reading passage has six paragraphs, A–F. Choose the correct heading for each paragraph from the list. There are more headings than paragraphs, and each heading can be used only once.',
    [
      [
        'r14',
        'Paragraph A',
        'i',
        'Paragraph A: amateurs have helped for centuries, but "what has changed… is the scale", thanks to the internet and smartphones.',
        'intermediate',
      ],
      [
        'r15',
        'Paragraph B',
        'iii',
        'Paragraph B: "Projects generally ask volunteers to do one of two things": collect data or analyse it.',
        'intermediate',
      ],
      [
        'r16',
        'Paragraph C',
        'iv',
        'Paragraph C describes concerns about accuracy and the methods now used to deal with them: expert-checked photographs and majority votes. Doubts about accuracy are only the starting point; the paragraph is mainly about how quality is now checked.',
        'advanced',
      ],
      [
        'r17',
        'Paragraph D',
        'vi',
        'Paragraph D: volunteers "can collect observations across a whole country, year after year", unlike a small professional team.',
        'intermediate',
      ],
      [
        'r18',
        'Paragraph E',
        'vii',
        'Paragraph E: volunteers gain from taking part, but "these benefits are not evenly shared".',
        'intermediate',
      ],
      [
        'r19',
        'Paragraph F',
        'viii',
        'Paragraph F: volunteers are rarely named as authors, ownership of data is unclear, and they "should be told clearly how their data will be used".',
        'intermediate',
      ],
    ],
  ),
  ...rows(
    {
      sectionId: 'reading',
      taskType: 'Matching features',
      passageId: P2,
      options: PEOPLE,
      skills: ['matching features'],
    },
    'Questions 20–23. Match each statement with the correct person, A, B or C. You may use any letter more than once.',
    [
      [
        'r20',
        'Volunteers should know in advance what will happen to the information they provide.',
        'C',
        'Paragraph F, Vega: "volunteers should be told clearly how their data will be used before they begin".',
        'intermediate',
      ],
      [
        'r21',
        'It would be financially impossible to replace volunteer observers with paid researchers.',
        'B',
        'Paragraph D, Achebe: "No research grant could ever pay for that many observers."',
        'intermediate',
      ],
      [
        'r22',
        'Volunteers are less reliable when identifying uncommon species.',
        'A',
        'Paragraph C, Kowalczyk: "Where they had difficulty was with rare species."',
        'beginner',
      ],
      [
        'r23',
        'Projects should actively seek out people who have little contact with science.',
        'C',
        'Paragraph E, Vega: projects "need to go to them, through schools, community groups and workplaces".',
        'intermediate',
      ],
    ],
  ),
  ...blanks(
    {
      sectionId: 'reading',
      taskType: 'Sentence completion',
      passageId: P2,
      skills: ['sentence completion'],
    },
    'Questions 24–26. ',
    'Complete the sentences. Choose NO MORE THAN TWO WORDS from the passage for each answer.',
    [
      [
        'r24',
        'Some volunteers transcribe handwritten ______ from old sailing ships so that past weather at sea can be reconstructed.',
        ['logbooks'],
        'Paragraph B: volunteers "transcribe handwritten logbooks from old sailing ships".',
        'intermediate',
      ],
      [
        'r25',
        'In some online projects, several volunteers classify the same image and the result is decided by a ______.',
        ['majority vote'],
        'Paragraph C: "the final answer decided by a majority vote".',
        'intermediate',
      ],
      [
        'r26',
        'Records from the NightWing project showed that many moth species had shifted their ranges ______.',
        ['northwards'],
        'Paragraph D: "many species had shifted their ranges northwards".',
        'beginner',
      ],
    ],
  ),

  // ------------------------------- Reading Passage 3 -------------------------------
  {
    ...r,
    id: 'ielts-ft2-r27',
    sectionId: 'reading',
    taskType: 'Multiple choice',
    passageId: P3,
    questionType: 'single-choice',
    prompt:
      'Questions 27–30. Choose the correct letter.\n\nThe writer mentions memory-training apps and supplements in paragraph A as examples of',
    options: choices(
      'research methods used to study memory.',
      'products that rely on the belief that forgetting is a problem.',
      'effective ways of improving recall.',
      'new technologies that damage our memory.',
    ),
    correctAnswer: 'b',
    explanation:
      'Paragraph A: the market for these products "depends on this picture", that forgetting is a failure, "and on the anxiety that goes with it".',
    difficulty: 'intermediate',
    skills: ['detail', 'purpose'],
  },
  {
    ...r,
    id: 'ielts-ft2-r28',
    sectionId: 'reading',
    taskType: 'Multiple choice',
    passageId: P3,
    questionType: 'single-choice',
    prompt:
      'What point does the writer make about people with an exceptional memory for their own lives?',
    options: choices(
      'They are envied by most people who meet them.',
      'Many of them find their ability difficult to live with.',
      'They tend to forget new information quickly.',
      'They are particularly good at learning.',
    ),
    correctAnswer: 'b',
    explanation:
      'Paragraph B: "many describe it as a burden", since old embarrassments return "as vividly as if they had happened yesterday".',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft2-r29',
    sectionId: 'reading',
    taskType: 'Multiple choice',
    passageId: P3,
    questionType: 'single-choice',
    prompt: 'According to paragraph C, forgetting details helps people to',
    options: choices(
      'sleep more deeply.',
      'form general ideas.',
      'recognise familiar faces.',
      'learn foreign languages.',
    ),
    correctAnswer: 'b',
    explanation:
      'Paragraph C: "Forgetting details also helps us to generalise", as in a child forming "the simple idea of \'a dog\'".',
    difficulty: 'intermediate',
    skills: ['detail'],
  },
  {
    ...r,
    id: 'ielts-ft2-r30',
    sectionId: 'reading',
    taskType: 'Multiple choice',
    passageId: P3,
    questionType: 'single-choice',
    prompt: 'Why does the writer refer to people photographing objects in a museum?',
    options: choices(
      'to show that technology has always supported human memory',
      'to illustrate one way in which using a device may weaken memory of an experience',
      'to argue that museums should not allow cameras',
      'to suggest that photographs are more reliable than notes',
    ),
    correctAnswer: 'b',
    explanation:
      'Paragraph F: the writer "would, however, draw a line at one habit"; people who photographed objects "remembered fewer details", and "when the camera replaces attention" we lose the experience.',
    difficulty: 'advanced',
    skills: ['purpose'],
  },
  ...rows(
    {
      sectionId: 'reading',
      taskType: 'Yes/No/Not Given',
      passageId: P3,
      questionType: 'true-false',
      options: YNNG,
      skills: ['yes no not given', "writer's views"],
    },
    "Questions 31–36. Do the following statements agree with the claims of the writer? Choose YES if the statement agrees with the writer's claims, NO if it contradicts them, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
    [
      [
        'r31',
        'Forgetting is simply a failure to keep information.',
        'no',
        'Paragraph A: "Forgetting is not simply the absence of remembering; it is a process that does useful work."',
        'intermediate',
      ],
      [
        'r32',
        'The feelings linked to unpleasant memories usually weaken faster than those linked to pleasant ones.',
        'yes',
        'Paragraph D: "the feelings attached to unpleasant memories usually fade more quickly than those attached to pleasant ones".',
        'intermediate',
      ],
      [
        'r33',
        'The fading of painful feelings works in the same way for everyone.',
        'no',
        'Paragraph D: "I would not claim that this works in the same way for everyone"; the pattern is weaker in people who are depressed.',
        'intermediate',
      ],
      [
        'r34',
        'Rereading notes can give students a false impression of how much they will remember.',
        'yes',
        'Paragraph E: rereading "feels productive… but that sense of ease is a poor guide to what will be remembered later".',
        'advanced',
      ],
      [
        'r35',
        'Relying on external stores of information is a new kind of human behaviour.',
        'no',
        'Paragraph F: "Humans have always relied on external stores of memory, from written notes and books to the knowledge of family and friends."',
        'intermediate',
      ],
      [
        'r36',
        'Companies that sell memory-improvement products should be more tightly regulated.',
        'not-given',
        'Paragraph A says this market depends on anxiety about forgetting, but the writer expresses no view on regulation.',
        'advanced',
      ],
    ],
  ),
  ...rows(
    {
      sectionId: 'reading',
      taskType: 'Summary completion',
      passageId: P3,
      options: SUMMARY_BOX,
      skills: ['summary completion'],
    },
    'Questions 37–40. Complete the summary using the list of words, A–H. Choose the correct letter for each gap.',
    [
      [
        'r37',
        gap('37'),
        'A',
        'Paragraph C: the brain weakens connections, "and… much of this happens during sleep".',
        'intermediate',
      ],
      [
        'r38',
        gap('38'),
        'B',
        'Paragraph C: "One likely purpose is to reduce interference between old and new information."',
        'intermediate',
      ],
      [
        'r39',
        gap('39'),
        'C',
        'Paragraph E: the effort of recalling half-forgotten material is "a \'desirable difficulty\'".',
        'intermediate',
      ],
      [
        'r40',
        gap('40'),
        'D',
        'Paragraph E: teachers could set "frequent low-stakes tests", taken "without the pressure of a final grade", so formal (G) does not fit.',
        'intermediate',
      ],
    ],
  ),

  // ------------------------------- Writing -------------------------------
  {
    ...r,
    id: 'ielts-ft2-w1',
    sectionId: 'writing',
    taskType: 'Task 1',
    questionType: 'writing',
    passage:
      'How used coffee grounds are made into fuel logs (text version of a diagram; fictional)\n\n1. Used coffee grounds are collected from cafés in sealed bins twice a week.\n2. The grounds are taken by electric van to a processing plant.\n3. They are sieved to remove paper filters and other waste.\n4. The grounds are dried in a heated rotating drum (120°C), which reduces their moisture from 60% to 10%. Heat from the drum is reused to warm the plant.\n5. Oil is extracted from the dried grounds and sold to cosmetics manufacturers.\n6. The remaining grounds are mixed with a natural binding agent.\n7. The mixture is pressed into logs by a compression machine.\n8. The logs are packed in cardboard boxes and delivered to shops.',
    prompt:
      'You should spend about 20 minutes on this task.\n\nThe diagram shows how used coffee grounds are turned into logs that can be burned as fuel.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
    rubric: RUBRICS.ieltsTask1,
    minWords: 150,
    suggestedSeconds: 1200,
    difficulty: 'intermediate',
    skills: ['process description'],
  },
  {
    ...r,
    id: 'ielts-ft2-w2',
    sectionId: 'writing',
    taskType: 'Task 2',
    questionType: 'writing',
    prompt:
      'You should spend about 40 minutes on this task.\n\nSome cities have banned private cars from their central areas, and some people believe that every city should do the same.\n\nTo what extent do you agree or disagree?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
    rubric: RUBRICS.ieltsTask2,
    minWords: 250,
    suggestedSeconds: 2400,
    difficulty: 'advanced',
    skills: ['argument'],
  },

  // ------------------------------- Speaking -------------------------------
  {
    ...r,
    id: 'ielts-ft2-s1',
    sectionId: 'speaking',
    taskType: 'Part 1',
    questionType: 'speaking',
    audioScript:
      "Examiner: Now, let's talk about the weather. What kind of weather do you like best? Does the weather ever change your plans? What is your favourite season of the year, and why? Has the weather where you live changed since you were a child?",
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
    id: 'ielts-ft2-s2',
    sectionId: 'speaking',
    taskType: 'Part 2',
    questionType: 'speaking',
    prompt:
      'Part 2. Describe a time when you had to wait a long time for something important.\n\nYou should say:\n• what you were waiting for\n• how long you had to wait\n• what you did while you were waiting\nand explain how you felt when the wait was over.\n\nYou have one minute to prepare, then speak for one to two minutes.',
    rubric: RUBRICS.speaking,
    prepSeconds: 60,
    responseSeconds: 120,
    suggestedSeconds: 240,
    difficulty: 'intermediate',
    skills: ['long turn'],
  },
  {
    ...r,
    id: 'ielts-ft2-s3',
    sectionId: 'speaking',
    taskType: 'Part 3',
    questionType: 'speaking',
    audioScript:
      "Examiner: We've been talking about a time you had to wait for something. I'd like to discuss with you some more general questions about patience. Do you think people are less patient today than they were in the past? Why? In what kinds of jobs is patience especially important? Some people say that technology has made us expect everything immediately. Do you agree?",
    prompt:
      "Part 3. Discuss each of the examiner's questions aloud. Give extended answers with reasons, examples and, where possible, more than one point of view. Note your key points below.",
    rubric: RUBRICS.speaking,
    responseSeconds: 240,
    suggestedSeconds: 300,
    difficulty: 'advanced',
    skills: ['discussion'],
  },
]);

const bySection = (sectionId: string) =>
  IELTS_FT2_QUESTIONS.filter((q) => q.sectionId === sectionId);

export const IELTS_FT2_FORM = defineForm({
  id: FORM_ID,
  examId: 'ielts',
  blueprintId: 'ielts-academic',
  title: 'IELTS Academic Full-Length Mock Test 2',
  description:
    'A second complete, original IELTS Academic practice test: four Listening parts (40 questions), three Reading passages (40 questions), Writing Tasks 1 and 2, and a three-part Speaking test.',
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
