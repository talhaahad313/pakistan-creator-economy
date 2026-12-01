import { NOTE, SOURCE, d, type DemoArticle } from "../shared";
import { versionLinks } from "./trials";

/**
 * Ten sample case studies in the house style: a hook question, "The move",
 * "The part nobody tells you", "The scoreboard", "The business model", "Our
 * take", "Run the play". A real case study names the creator, is based on
 * interviews and documents, and only includes figures the creator has
 * confirmed. None are invented here.
 */
export const CASE_STUDIES: DemoArticle[] = [
  // HOUSE STYLE SAMPLE (case study). Colin and Samir style, chosen by the owner
  // on 1 December 2026 after comparing three versions of this story: a hook
  // question, "The move", "The part nobody tells you", "The scoreboard", "The
  // business model", "Our take", "Run the play". The two versions that were
  // not chosen are in ./trials.ts and linked from the top of this one.
  {
    slug: "demo-case-study-coding-teacher-two-languages",
    title: "This coding teacher built two channels from one course. Here is the playbook.",
    excerpt:
      "The channel was working, just not for the students it was made for. The fix became a second business. We break down how.",
    content: `${NOTE}

${versionLinks(1)}

Here is a question we keep coming back to: what do you do when your channel is working, but not for the people you built it for?

That is where one coding teacher found themselves. The English channel was growing. The numbers looked great. And yet students back home kept sending the same note. They could follow the code. They could not follow the teacher.

Most creators would add subtitles and call it a day. This teacher recorded the whole course again in the local language. And, almost by accident, built a second business.

Let's break it down.

## The move

Think of it as one format, two markets.

The teacher had three options on the table:

- **Subtitles.** Cheapest, but beginners cannot read and type code at once.
- **Dubbing.** Fastest, but it sounds flat.
- **Recording again.** The most expensive in time. Also the only one that feels like a real class.

They went all in on option three. Then they turned it into a system:

1. **Same code, same order** in both versions. One course, two voices.
2. **Technical words stay in English.** That is the language of the job market. Explain each term once, in plain words.
3. **Two channels, not one.** Each channel speaks to one audience, with its own titles, thumbnails and comments.

## The part nobody tells you

The first version failed before it even launched.

The teacher translated the English script line by line. It sounded like a reading, not a lesson. So they scrapped it and taught every idea again from zero, with examples from daily life at home.

This is the insight we think matters most. **An audience can tell the difference between content made for them and content adapted for them.** Every time.

## The scoreboard

Here is where it gets interesting for anyone who lives in their analytics.

By views, the new channel was losing. It grew more slowly for months.

But views were the wrong scoreboard. The teacher tracked three other things:

- **Finishing.** Are people watching lessons to the end?
- **Questions.** Are the comments confused, or curious?
- **Return visits.** Do viewers come back for the next lesson?

On finishing and questions, the local-language channel won clearly. Fewer people, far more involved.

## The business model

This is the bit we love. One library of lessons now feeds two different ways of earning.

- **The English channel is an ad business.** It reaches viewers around the world, and advertisers usually pay more for that reach.
- **The local-language channel is a product business.** Lower ad income per view. But this is the audience most likely to buy a course priced for them, in their own currency.

Different audience. Different way to earn. Same lessons underneath.

## Our take

We talk a lot about owning a niche, which just means being known for one specific thing. This is a reminder that language is a niche too, and often an empty one. While everyone fights for attention in English, this teacher found a room where almost nobody else was teaching well.

The cost is real. Double the recording, two communities to look after. But that effort is also the protection. Most people will not do it, which is exactly why it is worth doing.

## Run the play

1. Pick your **five strongest videos**.
2. Remake them for the audience you are missing. A new explanation, not a translation.
3. Give it **thirty days**.
4. Judge it on finishing, questions and returning viewers.

Then decide if you build the rest.

Is there an audience your content should reach, but your format is keeping out? That might be your next channel.`,
    content_type: "case_study",
    category: "growth-audience",
    geography: "south_asia",
    creator_type: "educator",
    why_it_matters:
      "While most creators compete in English, good teaching in Urdu and regional languages is still rare. For a Pakistani educator that is open ground, and a ready market for a course priced in rupees.",
    key_takeaways: [
      "One set of lessons can serve two markets if you teach it again, not translate it.",
      "Views are the wrong scoreboard. Watch finishing, questions and return visits.",
      "English earns through ads. The local language earns through paid products.",
      "Test with five videos for thirty days before building the rest.",
    ],
    source_name: SOURCE,
    published_at: d(15, 13),
  },
  {
    slug: "demo-case-study-recipe-reels-to-spice-brand",
    title: "This home cook turned one repeated comment into a spice brand. Here is the playbook.",
    excerpt:
      "Viewers kept asking the same question under every video. That question became a product you can hold in your hand.",
    content: `${NOTE}

What if your next business idea is already sitting in your comments, and you have scrolled past it a hundred times?

That is what happened to one home cook. They were posting short recipe videos. Under every single one, the same comment: which spice mix are you using?

There was no product. Just a question that would not go away. Let's break down what they did with it.

## The move

They stopped treating the comment as a compliment and started treating it as an order.

1. **Counted the question.** Hundreds of people asking the same thing is demand, written down for free.
2. **Made a tiny first batch.** Enough to test. Not enough to lose sleep over.
3. **Sold by direct message.** No website, no shop. A reply, a payment, a courier.
4. **Kept cooking on camera.** Every new recipe used the mix, so every video was the product working.

## The part nobody tells you

The first batch went wrong, and not because of the recipe.

The packets leaked in the courier. Deliveries took longer than promised. None of that showed up in planning. It only showed up with real orders from real people.

This is why the small batch matters so much. **A small batch makes your mistakes cheap.**

## The scoreboard

Sales on day one were not the number they watched. Launch sales mostly measure how much people like the creator.

They watched one thing instead: **repeat orders**. A first order means your video worked. A second order means your product did.

## The business model

Before, this was an ad and sponsor business, which goes up and down with views.

After, it had a second way to earn that does not need a video to go viral: a product people buy again when the packet runs out. The content stopped being the whole business and became the shop window for it.

## Our take

We think creators hugely overthink product ideas. They run surveys and make mood boards. Meanwhile the audience has been telling them what to sell, in public, for months.

The best creator products are rarely invented. They are noticed.

## Run the play

1. Read your last **fifty comments**. Write down any question that appears more than three times.
2. Make the **smallest possible version** of the answer.
3. Sell it **by hand** to twenty people.
4. Wait for the **second order** before you build anything bigger.`,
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
    title: "A tech reviewer launched a membership, then found out what members really wanted",
    excerpt:
      "Ad money went up and down every month. A membership made it steady. The surprise was what people were actually paying for.",
    content: `${NOTE}

Here is a question worth sitting with: what would your biggest fans pay you for, if you asked them?

One tech reviewer guessed. They guessed wrong. And the way they fixed it is the useful part.

They earned almost entirely from adverts. Some months were good, some were poor, and they never knew which was coming. So they opened a membership, a small monthly fee viewers pay for extras.

## The move

1. **Opened the membership** with a clear promise: bonus reviews every month.
2. **Ran it for six months** exactly as promised.
3. **Asked members what they valued.** The answer was not the bonus videos.
4. **Rebuilt the offer** around what they said: early looks, question sessions, and a say in what gets reviewed next.

## The part nobody tells you

The original promise nearly broke them.

Making extra videos every month, on top of the normal ones, was exhausting. And members did not even value them that much.

**They were working hardest on the part people cared about least.** That is very common with memberships, and almost nobody checks.

## The scoreboard

The number that mattered was not how many people joined. It was how many **stayed** month after month.

People joined for the bonus videos. They stayed for the access. Being heard, and being close to the work, turned out to be the real product.

## The business model

Ad income depends on what advertisers will pay to reach your viewers. Membership income does not. It depends only on whether a small group thinks you are worth a few rupees a month.

That shift, from unpredictable to steady, is what finally let them plan more than a month ahead.

## Our take

We think most creators design memberships backwards. They ask "what extra content can I make?" when the better question is "what access can I give?"

Access costs you far less time than content. And it is usually worth more to the people paying.

## Run the play

1. Message **ten of your most loyal viewers**. Ask what they would pay for.
2. Listen for answers about **access**, not content.
3. Promise only what you can **keep doing for a year**.
4. After six months, **ask again** and adjust.`,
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
    title: "This travel vlogger stopped chasing views and started taking viewers along",
    excerpt:
      "The videos were popular. The income was thin. Then they noticed a message that kept arriving.",
    content: `${NOTE}

What do you do when your videos are doing well and you still cannot pay for the next trip?

That was the problem for one travel vlogger. They made videos about mountain valleys and old cities. The views were strong. The ad income was not. Every trip cost more than the video about it earned.

Then they noticed something in their messages. Let's break it down.

## The move

The message was always some version of the same question: can we come with you next time?

1. **Ran one small trip.** A handful of people, one weekend, one place they knew well.
2. **Brought in a professional.** A licensed tour operator handled transport, stays and safety.
3. **Filmed it.** The next video was not just a place. It was real people having a good time in it.
4. **Opened the next trip** to the viewers of that video.

## The part nobody tells you

The trip itself was the easy bit. The admin nearly sank it.

Bookings, payments, questions about what to pack, questions about the weather. All of it landed on one person, every evening, for weeks.

They needed help much sooner than they thought. **The product was the trip. The job was the inbox.**

## The scoreboard

They stopped measuring a video by its views and started asking a different question: did it fill the next trip?

A video with fewer views that filled a trip was worth far more than a viral one that filled nothing. That changes what you choose to film.

## The business model

Views pay through adverts, and travel content does not earn much per view. Experiences are different. People pay real money to be there in person.

The channel went from being the business to being the thing that sells the business. Same videos. Completely different sums.

## Our take

We love this one because the idea came straight from the audience. They were not asking for more videos. They were asking to be in them.

But notice the choice that made it safe. They did not pretend to be a tour company. They partnered with one. Knowing what you are not qualified to do is a real skill.

## Run the play

1. Look for the **request you keep getting** in your messages.
2. Run **one small version** of it.
3. Hand the risky parts to a **professional**.
4. Get help with the **admin** before you need it.`,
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
    title: "A free study channel built a paid notes library. Here is how it works.",
    excerpt:
      "The videos helped students understand. The notes helped them revise. One stayed free, one did not.",
    content: `${NOTE}

Can you charge your audience for something and have them thank you for it?

One teacher managed exactly that. They ran a free channel for exam students. Every exam season, the same comment filled the page: please share your notes.

Here is how that request became a small, steady business.

## The move

1. **Kept every video free.** The channel stayed open to everyone, always.
2. **Turned messy notes into a tidy library.** One clear set per chapter, easy to print.
3. **Charged a small fee for the full set.** Low enough for a student to afford.
4. **Updated it every year.** When the syllabus changed, buyers got the new version.

## The part nobody tells you

People shared copies. Of course they did. They are students.

The teacher's first instinct was to chase every case. It was exhausting and it achieved nothing.

What worked instead was simple: **make the paid version better every year**. A shared copy is last year's notes. The real thing is always one step ahead.

## The scoreboard

They did not judge it by how much one student paid. That number was small on purpose.

They watched how many students bought, and whether those students told their friends. A fair price travels by word of mouth. An unfair one travels as a shared file.

## The business model

Most creator products aim for a high price and a few buyers. This went the other way: a low price and a lot of buyers.

It works because of the size of the audience. Exam students are one of the biggest groups there is, and they all need the same thing at the same time of year.

## Our take

We think the smartest decision here was the one about what to leave free. The teaching builds trust. The notes save time. They sold the time-saver and gave away the trust-builder.

Too many educators do it the other way round, and then wonder why the channel stops growing.

## Run the play

1. Find the thing your audience keeps asking you to **send them**.
2. **Clean it up** until a stranger could use it.
3. Price it so **your audience can afford it**.
4. **Improve it every year** instead of fighting every copy.`,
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
    title: "Three friends ran a comedy page. Then brands asked them to make the ads.",
    excerpt:
      "Brands liked the sketches so much they wanted the team behind them. That turned a page into a company.",
    content: `${NOTE}

When a brand says "we love your stuff", what are they really asking for?

Three friends found out. They ran a comedy page, writing, acting and editing short sketches. Brands sponsored the page. Then one brand asked something new: can you make a video for our channel instead?

That one request changed what the business was. Here is how they handled it.

## The move

1. **Said yes to one outside job,** and treated it as a test.
2. **Split the work in two.** Their own page stayed theirs. Client work became a studio with its own name.
3. **Wrote down their process.** How long a script takes, how many rounds of changes, what it costs.
4. **Hired one editor,** so client deadlines would not stop their own posts.

## The part nobody tells you

Early clients asked for change after change after change.

A thirty-second video turned into three weeks of edits. Nothing in the agreement said it could not.

So they fixed the agreement. **The number of rounds of changes is now written into every deal.** After that, extra rounds cost extra. The endless edits stopped almost overnight.

## The scoreboard

The tempting number to watch was client income, because it was bigger and faster.

The number they protected was something else: how often their own page still posted. They understood that the page was the reason clients called. If it went quiet, the phone would too.

## The business model

Sponsorship pays you for your audience. Production pays you for your skill. Those are two different things to sell, and most creators only sell the first.

Once the studio existed, a slow month on the page was no longer a crisis. The skill kept earning even when the views dipped.

## Our take

We see this all the time and it rarely gets named. A lot of creators are already running a small production company. They just have not noticed, so they have no process, no terms and no prices.

Give it a name and a contract, and the same work is suddenly a real business.

## Run the play

1. If a brand asks you to make something for **their** channel, say yes once, as a test.
2. Keep **client work separate** from your own content.
3. **Agree the number of changes** before you start.
4. Never let client work **stop your own posts**.`,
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
    title: "This podcaster replaced twenty small ads with one sponsor for the year",
    excerpt:
      "Selling ad slots one at a time was eating the week. One long partnership gave the time back.",
    content: `${NOTE}

How much of your week goes on selling, and how much on making?

For one podcaster the answer had become uncomfortable. They sold short ad spots, episode by episode. Each one meant emails, a script, an invoice and a reminder to pay. The selling was taking longer than the show.

So they changed the whole approach. Let's break it down.

## The move

1. **Looked back at every past sponsor.** One stood out: its customers were plainly the same people as the listeners.
2. **Offered that brand the whole year.** Every episode, plus a mention in the newsletter.
3. **Agreed clear terms.** What is included, when payments are due, and how either side can end it.
4. **Sent a short report every quarter.** Downloads, listener feedback, and what was coming next.

## The part nobody tells you

Putting everything on one sponsor is risky, and they knew it.

If that one brand walked away, the income would walk with it. For a while that worry was real.

Their answer was not to go back to twenty small deals. It was to **keep a backup list**: two or three brands who had already said they would step in.

## The scoreboard

Total income was not the only number that improved. The bigger change was hours.

One relationship to look after, instead of twenty. One invoice, instead of twenty. The time that came back went into the show itself, which is the reason anyone was listening.

## The business model

Selling ads one by one is a volume business. You are always starting from zero.

A yearly sponsor is a partnership business. And it comes with a bonus nobody expects: listeners trust a sponsor they hear every week far more than a new name each time. The ads work better, so the sponsor stays.

## Our take

We think creators chase new sponsors far too much and existing ones far too little. The best deal you can sign is usually with someone who has already paid you once.

That quarterly report is the quiet hero of this story. It costs an hour, and it is what makes a renewal an easy yes.

## Run the play

1. List **every sponsor** you have worked with.
2. Circle the one whose customers **match your audience** best.
3. Offer them a **longer deal** before you chase anyone new.
4. Keep **two backups** warm.`,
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
    title: "A beauty creator cut from daily posts to three a week, and grew faster",
    excerpt:
      "Posting every day was wearing them out and the account had stopped growing. Doing less turned out to be the fix.",
    content: `${NOTE}

Everyone tells you to post more. What if the answer is to post less?

One beauty creator posted every single day for a year. By the end they were tired, the videos had started to look the same, and the account had stopped growing.

What they did next goes against most advice you will hear. Here is the breakdown.

## The move

1. **Looked back at a year of videos** and found which ones people saved and shared.
2. **Cut to three videos a week,** each with more planning and better filming.
3. **Gave each day a job.** One tutorial, one honest review, one answer to a follower's question.
4. **Used the free days to reply.** Comments and messages got real answers.

## The part nobody tells you

The first two weeks were frightening.

Views dipped. Every instinct said go back to daily posting. Plenty of people would have.

They had set a rule before they started: **give it two months before judging it.** Without that rule, they would have quit in week two and learned nothing.

## The scoreboard

They stopped counting posts and stopped staring at views.

The numbers that mattered were **saves and shares**. A save means someone wants to come back to it. A share means someone thought a friend needed it. Those are the signals that a video was actually useful.

## The business model

Daily posting is a volume game, and volume has a ceiling: you. You run out of hours and ideas.

Three strong videos a week, plus real replies, builds something else. It builds a page people trust and return to. That is exactly what a brand is paying for when it hires you.

## Our take

We think "post every day" is advice from an earlier era that never got updated. It rewards effort, not usefulness.

When this creator looked back, a small handful of videos had done most of the work all year. That is true for almost everyone. The job is to find out which ones, and why.

## Run the play

1. Find your **five best videos** from the last year, by saves and shares.
2. Write down **what they have in common**.
3. Make **more of that**, and less of everything else.
4. Give the new plan **two months** before you judge it.`,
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
  {
    slug: "demo-case-study-fitness-coach-dms-to-app",
    title: "This fitness coach was running a business in their DMs. At fifty clients it broke.",
    excerpt:
      "Coaching by direct message worked for ten clients. At fifty it fell apart. The fix was not what you would expect.",
    content: `${NOTE}

What happens when the thing that got you your first ten customers stops working at fifty?

A fitness coach found out the hard way. They found clients through short workout videos, then coached each one by direct message. Plans sent as photos. Check-ins by voice note. Payments by bank transfer.

It felt personal, and it was. It was also about to collapse.

## The move

1. **Wrote down every task they repeated.** Sending plans, chasing check-ins, confirming payments.
2. **Chose a ready-made coaching app.** No custom software. Something that already existed.
3. **Moved new clients first.** Old clients switched only once it ran smoothly.
4. **Kept one thing human.** A weekly voice note to every client, outside the app.

## The part nobody tells you

Their first attempt moved everybody over at once. It was a mess.

Long-time clients were confused. A few were annoyed. They had signed up for a person, and suddenly they were being handed a login.

The second attempt went in small groups, each with a short how-to video. **Same tool, completely different reaction.** How you introduce a change matters as much as the change.

## The scoreboard

The obvious measure was time saved, and there was a lot of it. Evenings came back.

But the number they cared about most was whether clients **stayed**. That is why the weekly voice note survived. It was the one part of the old way that people would actually miss.

## The business model

Coaching by message has a hard limit. Every new client costs you the same amount of time as the last one.

A simple tool breaks that link. The repeated work happens once, for everyone. The coach's hours go on the part only they can do, and the business can finally grow past one person's evenings.

## Our take

We think a huge number of small businesses are stuck at exactly this point. Everything runs on chat messages. It works beautifully, right up until it does not.

The lesson is not "get an app". It is to notice what you repeat, and to protect the one personal touch people are really paying for.

## Run the play

1. Write down the tasks you **repeat for every customer**.
2. Look for a tool that **already does them**. Do not build your own.
3. Move people over in **small groups**, with a short how-to.
4. Keep **one personal touch**, and make it weekly.`,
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
    title: "A cricket channel was huge on match days and invisible in between. Here is the fix.",
    excerpt:
      "Views shot up during big matches and vanished after them. The answer was to stop depending on the calendar.",
    content: `${NOTE}

What do you do when your audience only shows up a few weeks a year?

A cricket fan started a channel explaining matches. Why a captain made a choice. How a bowler set up a batter. During a big series the views were enormous. Between them, almost nothing.

It is a problem for anyone whose content follows events. Here is how they got out of it.

## The move

1. **Made videos that do not expire.** Tactics explained, great past matches, how the rules actually work.
2. **Started a weekly email.** A short read for fans, whether or not a match was on.
3. **Opened a members' group.** A place to talk about the game all year round.
4. **Planned the quiet months early.** A list of timeless topics, ready before each series ended.

## The part nobody tells you

They built the early channel on match footage. Then the clips started coming down.

They did not own that footage, and the people who did had it removed. Months of work disappeared.

So they rebuilt around what was theirs: their own graphics, drawings and commentary. It was harder to make. **It was also impossible to take away.**

## The scoreboard

During a series, everything looks like it is working. That is the trap.

The number they started watching was views in a week with **no match at all**. If that number grew, the channel was becoming a habit. If it stayed flat, they were still just borrowing the sport's attention.

## The business model

A channel that depends on events earns like the events do, in bursts. You cannot plan around bursts.

The explainers kept bringing in new viewers months later. The email reached fans directly. The members' group paid every month. Three things that keep working when the stadium is empty.

## Our take

We think every creator who covers news, sport or trends should ask this question: what am I when nothing is happening?

If the answer is "nothing", you do not have a channel yet. You have a reaction to someone else's schedule.

## Run the play

1. List **ten topics** that will still matter a year from now.
2. Make **one this week**, in the middle of the busy season.
3. Start a **weekly email** so you can reach fans on quiet days.
4. Build only on material **you own**.`,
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
