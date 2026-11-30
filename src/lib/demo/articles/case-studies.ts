import { NOTE, SOURCE, d, type DemoArticle } from "../shared";
import { versionLinks } from "./trials";

/**
 * Ten sample case studies. Format: the starting point, what they did, what
 * worked, what did not, what you can copy. A real case study names the
 * creator, is based on interviews and documents, and only includes figures the
 * creator has confirmed. None are invented here.
 */
export const CASE_STUDIES: DemoArticle[] = [
  {
    slug: "demo-case-study-recipe-reels-to-spice-brand",
    title: "From recipe Reels to a packaged spice brand",
    excerpt:
      "Viewers kept asking one question in the comments. That question became a product you can hold in your hand.",
    content: `${NOTE}

## The starting point

A home cook was posting short recipe videos. Every video got the same comment, again and again: which spice mix are you using? There was no product. Just a question that would not go away.

## What they did

1. **Treated the comments as orders.** If hundreds of people ask the same thing, that is demand.
2. **Made a small first batch.** Enough to test, not enough to lose sleep over.
3. **Sold through direct messages first.** No website, no shop. Just replies, a payment and a courier.
4. **Kept cooking on camera.** Every new recipe used the mix, so every video showed the product working.

## What worked

Selling to people who already trusted the recipes. And watching for repeat orders. A second order means the product is good, not just the video.

## What did not

Packaging. The first packets leaked in the courier. Delivery took longer than promised. These problems only showed up with real orders.

## What you can copy

Read your comments for the question people keep asking. Then make a tiny first batch and sell it by hand before you build anything bigger.`,
    content_type: "case_study",
    category: "creator-businesses",
    geography: "pakistan",
    creator_type: "creator_business",
    why_it_matters:
      "Food is one of Pakistan's most-watched topics. A product built on trust can reach buyers that advertising alone would struggle to win.",
    key_takeaways: [
      "The same question asked again and again is a sign of demand.",
      "Start with a small batch so mistakes stay cheap.",
      "Repeat orders show that the product can stand on its own.",
    ],
    source_name: SOURCE,
    published_at: d(27, 13),
  },
  {
    slug: "demo-case-study-tech-reviewer-membership-tier",
    title: "A tech reviewer's membership tier, one year in",
    excerpt:
      "Ad money went up and down every month. A paid membership made it steady. The surprise was what members actually wanted.",
    content: `${NOTE}

## The starting point

A tech reviewer earned mostly from ads on their videos. Some months were good. Some were poor, and they never knew why. Planning anything was hard.

## What they did

1. **Opened a paid membership.** A membership is a small monthly fee viewers pay for extras.
2. **Promised extra videos.** Members would get bonus reviews every month.
3. **Listened after six months.** Members said they wanted something else.
4. **Changed the offer.** Fewer extra videos. More access: early looks, question sessions and a say in what gets reviewed.

## What worked

Access. Members cared about being heard and being close to the work. And the steady monthly income made it possible to plan ahead.

## What did not

The first promise. Making extra videos every month was exhausting, and members did not value them as much as expected.

## What you can copy

Before you promise extra content, ask your most loyal viewers what they would pay for. The answer is often your time and attention, not more videos.`,
    content_type: "case_study",
    category: "monetisation",
    geography: "global",
    creator_type: "youtube",
    why_it_matters:
      "Membership income does not depend on what advertisers pay for viewers in your country. That makes it worth a lot to creators with Pakistani audiences.",
    key_takeaways: [
      "A membership turns unpredictable income into steady income.",
      "Members often pay for access, not for extra videos.",
      "Do not promise something you cannot keep making.",
    ],
    source_name: SOURCE,
    published_at: d(22, 11),
  },
  {
    slug: "demo-case-study-travel-vlogger-group-trips",
    title: "A travel vlogger who stopped chasing views and started running trips",
    excerpt:
      "The videos were popular but the income was thin. Taking viewers along on the trip changed the business.",
    content: `${NOTE}

## The starting point

A travel vlogger made videos about mountain valleys and old cities. The views were strong. The income from ads was not. Every trip cost more than the video earned.

## What they did

1. **Noticed the message that kept coming.** Viewers asked: can we come with you next time?
2. **Ran one small trip.** A handful of people, one weekend, one place they knew well.
3. **Worked with a local partner.** A licensed tour operator handled transport, stays and safety.
4. **Filmed the trip itself.** The next video showed real people having a good time.

## What worked

Keeping the group small. People came for the creator, and a small group meant everyone got time with them. Partnering with a professional kept the risky parts in expert hands.

## What did not

Doing the planning alone at first. Bookings, payments and questions took over every evening. They needed help sooner than they thought.

## What you can copy

If your viewers ask to join you, start with one small, safe version. Let a professional handle what you are not trained for.`,
    content_type: "case_study",
    category: "monetisation",
    geography: "pakistan",
    creator_type: "creator_business",
    why_it_matters:
      "Travel content about Pakistan has a big audience at home and abroad. Experiences can earn where ads cannot.",
    key_takeaways: [
      "A request you keep getting may be your next product.",
      "Start small, and partner with a professional for safety.",
      "Get help with bookings before it swallows your time.",
    ],
    source_name: SOURCE,
    published_at: d(25, 13),
  },
  {
    slug: "demo-case-study-study-channel-paid-notes-library",
    title: "A study channel that built a paid notes library",
    excerpt:
      "Free videos helped students understand. Paid notes helped them revise. Together they made a small, steady business.",
    content: `${NOTE}

## The starting point

A teacher ran a free channel for exam students. Every exam season, the same request filled the comments: please share your notes.

## What they did

1. **Kept every video free.** The channel stayed open to everyone.
2. **Turned the notes into a tidy library.** One clear set per chapter, easy to print.
3. **Charged a small fee for the full set.** Low enough for a student to afford.
4. **Updated the notes each year.** When the syllabus changed, buyers got the new version.

## What worked

Selling something that saved students time right before exams. And keeping the price fair, which meant students told their friends instead of sharing copies.

## What did not

Some copies were shared anyway. Chasing every case was a waste of energy. Making the paid version better each year worked more than trying to lock it down.

## What you can copy

Find the thing your audience keeps asking you to send them. Clean it up, price it fairly, and keep improving it.`,
    content_type: "case_study",
    category: "monetisation",
    geography: "pakistan",
    creator_type: "educator",
    why_it_matters:
      "Exam preparation is one of the largest audiences in Pakistan. A low-priced product that many students buy can add up to real income.",
    key_takeaways: [
      "Keep the teaching free and sell what saves time.",
      "A fair price spreads by word of mouth.",
      "Improve the product each year instead of fighting every copy.",
    ],
    source_name: SOURCE,
    published_at: d(23, 13),
  },
  {
    slug: "demo-case-study-comedy-page-production-studio",
    title: "A comedy page that became a small production studio",
    excerpt:
      "Brands liked the sketches so much they asked the team to make ads. That turned a page into a company.",
    content: `${NOTE}

## The starting point

Three friends ran a comedy page. They wrote, acted and edited short sketches. Brands began to sponsor the page. Then something new happened: a brand asked them to make a video for the brand's own channel.

## What they did

1. **Said yes to one outside job.** They treated it as a test.
2. **Separated the two kinds of work.** Their own page stayed theirs. Client work became a studio with its own name.
3. **Wrote down their process.** How long a script takes, how many rounds of changes, what it costs.
4. **Hired one editor.** So client deadlines did not stop their own posts.

## What worked

Keeping their own page alive. It was the proof of what they could do, and the reason clients called.

## What did not

Unlimited changes. Early clients asked for edit after edit. Now the number of rounds is written into every agreement.

## What you can copy

If brands like your style, they may pay you to make things for them. Agree the number of changes before you start.`,
    content_type: "case_study",
    category: "creator-businesses",
    geography: "south_asia",
    creator_type: "short_form",
    why_it_matters:
      "Many Pakistani creators already make ads informally for brands. Treating it as a proper service, with clear terms, makes it a real business.",
    key_takeaways: [
      "Your own page is your best advertisement.",
      "Keep client work and your own content separate.",
      "Agree the number of edits before the job starts.",
    ],
    source_name: SOURCE,
    published_at: d(21, 13),
  },
  {
    slug: "demo-case-study-podcaster-one-yearly-sponsor",
    title: "A podcaster who replaced many small ads with one yearly sponsor",
    excerpt:
      "Selling ad slots one at a time was eating the week. One long partnership gave the time back.",
    content: `${NOTE}

## The starting point

A podcaster sold short ad spots, episode by episode. Each one meant emails, a script, an invoice and a reminder to pay. The selling took longer than making the show.

## What they did

1. **Looked at which sponsor fitted best.** One brand's customers were clearly the same people as the listeners.
2. **Offered that brand the whole year.** Every episode, plus a mention in the newsletter.
3. **Agreed clear terms.** What is included, when payments are due, and how either side can end it.
4. **Sent a short report every quarter.** Downloads, feedback from listeners and what was coming next.

## What worked

One relationship instead of twenty. Listeners also trusted a sponsor they heard every week more than a different one each time.

## What did not

Putting everything on one sponsor felt risky, and it was. They now keep a list of two or three brands who could step in.

## What you can copy

Look at your past sponsors. Which one fits your audience best? Offer them a longer deal before you chase new names.`,
    content_type: "case_study",
    category: "brand-partnerships",
    geography: "global",
    creator_type: "podcast",
    why_it_matters:
      "Podcast audiences in Pakistan are loyal but still small. One well-matched sponsor can be worth more than many small ones.",
    key_takeaways: [
      "One long partnership can replace many small sales.",
      "Listeners trust a sponsor they hear regularly.",
      "Keep a backup list, so you do not depend on one brand.",
    ],
    source_name: SOURCE,
    published_at: d(19, 13),
  },
  {
    slug: "demo-case-study-beauty-creator-fewer-posts",
    title: "A beauty creator who went from daily posts to three a week",
    excerpt:
      "Posting every day was wearing them out. Posting less, and better, grew the account faster.",
    content: `${NOTE}

## The starting point

A beauty creator posted every single day for a year. They were tired, the videos were starting to look the same, and growth had stopped.

## What they did

1. **Looked back at which videos people saved and shared.** A small number did most of the work.
2. **Cut to three videos a week.** Each one got more planning and better filming.
3. **Gave each day a job.** One tutorial, one honest review, one answer to a follower's question.
4. **Used the free days to reply.** Comments and messages got real answers.

## What worked

Quality and routine. Followers knew what to expect on which day. Replying to comments built loyalty that daily posting never had.

## What did not

The first two weeks. Views dipped, and it was tempting to go back. They gave the new plan two months before judging it.

## What you can copy

Find your best five videos from last year. Ask what they share. Then make more of that, and less of everything else.`,
    content_type: "case_study",
    category: "growth-audience",
    geography: "global",
    creator_type: "short_form",
    why_it_matters:
      "Many Pakistani creators juggle content with studies or a job. Posting less but better is a plan they can actually keep up.",
    key_takeaways: [
      "A few strong videos usually do most of the work.",
      "A weekly routine tells followers what to expect.",
      "Give a new plan time before you judge it.",
    ],
    source_name: SOURCE,
    published_at: d(17, 13),
  },
  // TRIAL (30 November 2026): the owner asked for this one piece to be rewritten
  // as a blend of two voices, an Axios-style editor (bold lead-ins, short
  // bullets, a bottom line) and a Colin and Samir-style creator writer
  // (conversational, a clear opinion, "steal this"), with more substance: the
  // options, the trade-offs, what to measure and how the money works. It does
  // not follow the fixed case-study format. If the owner approves it, this
  // becomes the pattern for the rest. Two more versions of the same story, in
  // other voices, are in ./trials.ts and linked from the top of this one.
  {
    slug: "demo-case-study-coding-teacher-two-languages",
    title: "One course, two languages: what a coding teacher learned by teaching it twice",
    excerpt:
      "Recording a whole course again in a second language sounds like double the work. For one teacher it built a second audience, and a second business.",
    content: `${NOTE}

${versionLinks(1)}

A coding teacher had a channel that was growing nicely in English. Then the same message kept arriving from students at home. They could follow the code. They could not follow the explanation.

So the teacher did something most creators avoid. They taught the whole course again, in the local language.

**The big picture:** Most advice says pick one language and stick to it. This teacher treated language as a second product instead. Same lessons, same code, two audiences that want different things.

## Three ways to do it, and why they picked the hardest

There are three ways to reach people in a second language. They are not equal.

- **Subtitles.** The cheapest option. They help people who read quickly. But a beginner struggles to read subtitles and type code at the same time.
- **Dubbing.** A new voice over the old video, recorded by a person or made by AI. It is fast. It often sounds stiff, because a spoken explanation does not translate word for word.
- **Recording again.** Teaching the lesson from scratch. The most work, and the only one that sounds like a real teacher in the room.

They chose to record again, with three rules:

1. **Same code, same order.** A student can move between the two versions without getting lost.
2. **Technical words stay in English.** Variable, function, loop. Job adverts, error messages and help pages are all in English, so students need those words. Each one gets a plain explanation the first time it appears.
3. **A separate channel.** One language per channel. Titles, thumbnails and comments all match, and the app learns exactly who each channel is for.

## The trade-off

**Yes, but:** it is close to double the recording, plus two comment sections to answer.

- The first attempt was a word-for-word translation of the English script. It sounded like reading, not teaching. They threw it away.
- What worked was explaining each idea fresh, the way you would to a student sitting next to you, with examples from daily life at home.

## What to measure

**Views will fool you here.** The local-language channel grew more slowly, and for months it looked like the weaker one. Three other signs told the real story:

- **Do people finish?** Look at how much of each lesson gets watched, lesson by lesson.
- **What do the comments ask?** "What is this?" means people are confused. "How do I do the next thing?" means they are learning.
- **Do they come back** for lesson two, three and four?

On the first two, the local-language version was clearly ahead.

## The money

**Follow the audience, not the views.** The two channels earn in different ways.

- **English** reaches viewers in many countries. Advertisers usually pay more to reach those viewers.
- **The local language** reaches students at home. The ad income per view is lower. But these are the viewers most likely to pay for a course priced for them, in their own currency.

One set of lessons. Two different businesses.

## Our take

The lazy version of this story is "translate your content". The real lesson is harder. A second language only works if you are willing to teach again, not just talk again. That effort is exactly why so few people do it, and why the ones who do have so little competition.

## Steal this

1. Pick your **five best lessons**. Not the whole course.
2. Record them again in the second language. Explain the idea fresh. Do not translate the script.
3. Run them for a month. Compare finishing, questions and returning viewers with the originals.
4. Only then decide whether to do the rest.

**The bottom line:** Test with five lessons before you bet a year on fifty.`,
    content_type: "case_study",
    category: "growth-audience",
    geography: "south_asia",
    creator_type: "educator",
    why_it_matters:
      "Good skills teaching in Urdu and regional languages is far rarer than in English. For a Pakistani educator, the second language is where the open space is, and where a course priced in rupees can find its buyers.",
    key_takeaways: [
      "Subtitles and dubbing are cheaper, but only recording again sounds like teaching.",
      "Keep technical words in English and explain each one once, simply.",
      "Judge the second language by finishing and questions, not by views.",
      "The two audiences earn differently: one through ads, one through paid courses.",
    ],
    source_name: SOURCE,
    published_at: d(15, 13),
  },
  {
    slug: "demo-case-study-fitness-coach-dms-to-app",
    title: "A fitness coach who moved clients from DMs to a simple app",
    excerpt:
      "Coaching through direct messages worked for ten clients. At fifty it fell apart. A basic app fixed it.",
    content: `${NOTE}

## The starting point

A fitness coach found clients through short workout videos. They coached each client through direct messages: plans as photos, check-ins by voice note, payments by bank transfer.

## What they did

1. **Listed everything they repeated.** Sending plans, chasing check-ins, confirming payments.
2. **Chose a ready-made coaching app.** No custom software. Something that already existed.
3. **Moved new clients first.** Old clients switched once it was working smoothly.
4. **Kept one personal touch.** A weekly voice note to every client, outside the app.

## What worked

Clients could see their plan and progress in one place. The coach got evenings back. The weekly voice note kept it feeling personal.

## What did not

Moving everyone at once. The first try confused long-time clients. Doing it in small groups, with a short how-to video, went much better.

## What you can copy

Write down the tasks you repeat for every customer. Look for a tool that already does them before you think about building your own.`,
    content_type: "case_study",
    category: "tools-ai",
    geography: "middle_east",
    creator_type: "creator_business",
    why_it_matters:
      "Many services in Pakistan run entirely on WhatsApp. That works at a small size, and becomes the thing that stops you growing.",
    key_takeaways: [
      "What works for ten customers can break at fifty.",
      "Use a ready-made tool before building anything.",
      "Keep one personal touch so it still feels human.",
    ],
    source_name: SOURCE,
    published_at: d(13, 13),
  },
  {
    slug: "demo-case-study-cricket-channel-beyond-match-days",
    title: "A cricket analysis channel that built a business beyond match days",
    excerpt:
      "Views shot up during big matches and vanished between them. The fix was to stop depending on the calendar.",
    content: `${NOTE}

## The starting point

A cricket fan started a channel explaining matches: why a captain made a choice, how a bowler set up a batter. During big series the views were huge. Between them, almost nothing.

## What they did

1. **Made videos that do not expire.** Explainers on tactics, great past matches, how the rules work.
2. **Started a weekly email.** A short read for fans, whether or not a match was on.
3. **Opened a members' group.** A place to talk about the game all year.
4. **Planned the quiet months in advance.** A list of timeless topics, ready before each series ended.

## What worked

Videos that stay useful. They kept bringing in new viewers months later. The email gave the channel a way to reach fans directly.

## What did not

Using match footage. Clips they did not own were removed. They switched to their own graphics, drawings and commentary.

## What you can copy

If your views depend on events, make a list of ten topics that will still matter next year. Start one this week.`,
    content_type: "case_study",
    category: "creator-businesses",
    geography: "pakistan",
    creator_type: "youtube",
    why_it_matters:
      "Cricket drives enormous attention in Pakistan, but only on some days. Creators who plan for the quiet weeks build something that lasts.",
    key_takeaways: [
      "Make videos that stay useful after the event is over.",
      "An email list lets you reach fans on quiet days.",
      "Do not build on footage you do not own.",
    ],
    source_name: SOURCE,
    published_at: d(11, 13),
  },
];
