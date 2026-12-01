import { NOTE, NUMBERS_NOTE, SOURCE, d, type DemoArticle } from "../shared";

/**
 * Ten sample news stories in the house style: a plain headline naming who did
 * what, what happened, "By the numbers", "Our take", "Your move". The numbers
 * blocks count things from the story itself; no figures are invented.
 */
export const NEWS: DemoArticle[] = [
  // HOUSE STYLE SAMPLE (news). The owner chose the Colin and Samir style on
  // 1 December 2026. Shape taken from their newsletter: a plain headline, what
  // happened, "By the numbers", "Our take". "Your move" is our own addition.
  {
    slug: "demo-short-video-revenue-share-rules",
    title: "A major video platform is changing how short videos get paid",
    excerpt:
      "The shared pot is going. Payouts will follow the adverts around your own video. Three quiet rules decide how much of that reaches you.",
    content: `${NOTE}

A major video platform says it is changing the way it pays creators for short videos. The old system is on its way out. A new one, tied to adverts, is coming in.

Here is what is actually changing.

Until now, ad money went into one big pot. The platform split that pot between creators, based on each one's share of all the views. Under the new plan, your payout follows the adverts shown around **your** video. Less shared tip jar, more your own till.

That sounds simple. It is not, because three things quietly decide how much reaches you:

- **Where your viewers are.** Advertisers pay more to reach some countries than others.
- **What music you use.** A track from the platform's own library can take a share of that video's money.
- **Whether the video is yours.** Reposted or lightly edited clips are usually left out completely.

## By the numbers

- **1 →** shared pot, replaced by a payout per video
- **3 →** things that can shrink that payout: location, music and reposts
- **0 →** what creators earn in countries the programme has not reached yet

*In a real story, the platform's own figures go here, each one linked to its source.*

## Our take

Every platform announces a pay change with one big, exciting number. That number is never the story. The story is in the rules about who qualifies, and those are written country by country.

We think this is good news for creators who make original videos, and bad news for accounts built on reposts. That is probably the point.

## Your move

1. Check whether creators in Pakistan can join the paid programme yet.
2. Look at your last ten videos. How many used library music? How many were fully your own?
3. Wait for one real payout before you change your plan.`,
    content_type: "news",
    category: "platforms",
    geography: "global",
    creator_type: "short_form",
    is_featured: true,
    why_it_matters:
      "Payout rules are set country by country. Before you plan around a new payout, check whether creators in Pakistan are even eligible.",
    key_takeaways: [
      "Payouts move from a shared pot to the adverts around your own video.",
      "Viewer location, library music and reposts can all shrink what you get.",
      "The rules on who qualifies matter more than the headline number.",
    ],
    source_name: SOURCE,
    published_at: d(30, 9),
  },
  {
    slug: "demo-karachi-podcast-studios-first-time-hosts",
    title: "Karachi's podcast studios are filling up with first-time hosts",
    excerpt:
      "You can now rent a studio by the hour instead of buying the gear. Starting got easy. Lasting did not.",
    content: `${NOTE}

Walk into a rented podcast studio in Karachi on a weekend and you will see something new: people recording their very first episode.

A few years ago, a video podcast meant buying cameras, microphones and lights before you had said a word. Now you book a studio by the hour. It comes with the gear and someone to run it. You talk for two hours and leave with a finished episode.

That changes who gets to start. It also changes what makes a show stand out.

- **Looking good is now normal.** When everyone rents the same studio, picture and sound stop being special.
- **The idea does the work.** Who you talk to, and what you ask, is the real difference.
- **The hard part moved.** Episode one is easy. Episode ten is where most shows stop.

## By the numbers

- **1 →** booking that can cover two or three episodes
- **2 →** hours in the studio for one finished episode
- **10 →** the episode where the early excitement tends to run out

${NUMBERS_NOTE}

## Our take

We love that the door is open. But cheap production does not create a show. It removes an excuse.

The studios will be full of first episodes this year, and much emptier of fortieth ones. The hosts who last will be the ones who walked in with a plan, not just a booking.

## Your move

1. Before you book, write down your first eight guests or topics.
2. Record two or three episodes in one booking.
3. Plan your short clips before you record. That is how new people will find you.`,
    content_type: "news",
    category: "creator-businesses",
    geography: "pakistan",
    creator_type: "podcast",
    why_it_matters:
      "Cheaper production means more Pakistani shows will launch. The ones that last will be the ones with a clear format and the discipline to keep going.",
    key_takeaways: [
      "Renting a studio turns a big upfront cost into a small cost per episode.",
      "Good production is now normal, so it no longer sets you apart.",
      "Your format, guests and clips decide whether the show survives.",
    ],
    source_name: SOURCE,
    published_at: d(29, 15),
  },
  {
    slug: "demo-gulf-brands-year-long-creator-deals",
    title: "Gulf brands are swapping one-off posts for year-long creator deals",
    excerpt:
      "More brands want one creator for a whole year instead of a single post. Steadier money, with strings attached.",
    content: `${NOTE}

Some brands in the Gulf are changing how they hire creators. Instead of paying for one post, they are signing one creator for six months or a full year.

Think about the difference. A one-off post is a quick job: you post, you get paid, it ends. A long deal is closer to a part-time job. The brand gets a familiar face. You get income you can plan around.

It sounds like pure good news. Two clauses decide whether it really is.

- **Exclusivity.** You agree not to work with the brand's competitors. That can block other good offers for a year.
- **Usage rights.** The brand's permission to reuse your video, for example as a paid ad. That is worth extra money, and it is often not priced.

## By the numbers

- **1 →** creator, instead of a new face for every campaign
- **12 →** months some of these deals run for
- **2 →** clauses to read before anything else: exclusivity and usage

${NUMBERS_NOTE}

## Our take

We think long deals are where this industry is heading, and that is mostly healthy. Brands get better work from someone who knows them. Creators get to stop chasing invoices.

But a year is a long time to be locked in. The creators who do well here will be the ones who price what they are giving up, not just what they are being paid.

## Your move

1. Ask exactly which competitors you cannot work with, and for how long.
2. Ask where your videos will be used, and whether they will run as ads.
3. Add up what you might earn from other brands in that time. The long deal should beat it.`,
    content_type: "news",
    category: "brand-partnerships",
    geography: "middle_east",
    creator_type: "brands_agencies",
    why_it_matters:
      "Gulf brands often work with Pakistani creators and creators from the Pakistani community abroad. Knowing these two clauses before you sign can protect a year of your income.",
    key_takeaways: [
      "A long deal gives you steady income in exchange for some freedom.",
      "Exclusivity and usage rights are where most of the value sits.",
      "Add up the work you will have to turn down, and price that in.",
    ],
    source_name: SOURCE,
    published_at: d(28, 11),
  },
  {
    slug: "demo-edtech-creator-free-channel-paid-cohort",
    title: "An education creator turns a free channel into a paid class",
    excerpt:
      "The lessons stay free. What students pay for is deadlines, classmates and someone checking their work.",
    content: `${NOTE}

An education creator with a popular free channel has launched something paid. And it is not what you would expect.

It is not a recorded course. It is a cohort, which simply means a small group that learns together on a schedule, with a teacher checking their work.

Here is the clever part. Nothing went behind a paywall. Every free video is still free. The paid class sells something the videos cannot give: deadlines, classmates and feedback.

- **Information is free now.** Anyone can find a tutorial.
- **Finishing is hard.** People pay for the push, the answers and the check.
- **Small works.** A class of twenty or thirty shows you what is confusing before hundreds join.

## By the numbers

- **0 →** free videos removed to make room for the paid class
- **3 →** things students are really buying: deadlines, classmates, feedback
- **1 →** question that shapes the whole class: what are you stuck on?

${NUMBERS_NOTE}

## Our take

We keep seeing creators try to sell more information to people who are already drowning in it. This is the smarter move. Sell the finish line, not the lessons.

It also means your free channel is not competing with your paid product. It is the front door to it.

## Your move

1. Ask your audience one question: what are you stuck on?
2. Run a small first group, even at a low price. Treat it as a test.
3. Ask every student what they can do now that they could not do before. Use those answers to explain the next class.`,
    content_type: "news",
    category: "monetisation",
    geography: "south_asia",
    creator_type: "educator",
    why_it_matters:
      "Pakistan has a huge audience for tutorials and exam help. A small paid class works even where ad money per view is low.",
    key_takeaways: [
      "Keep the free lessons free. They bring people to you.",
      "People pay for deadlines, feedback and a group, not for more videos.",
      "Start with a small class and learn before you grow.",
    ],
    source_name: SOURCE,
    published_at: d(27, 10),
  },
  {
    slug: "demo-live-commerce-sellers-becoming-creators",
    title: "In Southeast Asia, live sellers are turning into full-time creators",
    excerpt:
      "Shop owners who went live just to sell stock are finding out the audience is worth more than the stock.",
    content: `${NOTE}

Here is a path into the creator economy that nobody planned.

In parts of Southeast Asia, small shop owners started selling on live video. It is called live commerce, which just means selling products during a live stream while viewers ask questions and buy on the spot.

At first it was a way to move stock. Then something shifted. Viewers kept coming back, and not for the products. They came back for the person.

- **Trust became the product.** People buy from someone they feel they know.
- **The host can sell anything.** Once the audience is there, brands will pay you to sell for them.
- **It is a grind.** Hours live, several days a week. That part is real.

## By the numbers

- **1 →** phone, which is all the equipment most sellers start with
- **2 →** ways a trusted host earns: their own stock, and other brands' products
- **0 →** followers you keep if the app changes its rules and you have no list of your own

${NUMBERS_NOTE}

## Our take

We think this is one of the most honest routes to an audience. Nobody set out to be an influencer. They set out to sell something, showed up every day, and the audience came.

The lesson for everyone else: you do not need to pick between being a seller and being a creator. The line between them is getting thinner every year.

## Your move

1. If you already sell online, try one short live session a week.
2. Write down the questions viewers ask. They tell you what to make or stock next.
3. Collect phone numbers or emails from buyers, with their permission.`,
    content_type: "news",
    category: "monetisation",
    geography: "southeast_asia",
    creator_type: "short_form",
    why_it_matters:
      "Selling through social media is already common in Pakistan. The step from seller to creator is smaller than it looks.",
    key_takeaways: [
      "Viewers return for the host, not only the product.",
      "A trusted host can earn from their own stock and from brands.",
      "Keep your own list of customers. Do not depend on one app.",
    ],
    source_name: SOURCE,
    published_at: d(26, 14),
  },
  {
    slug: "demo-newsletter-platform-sponsorship-marketplace",
    title: "A newsletter platform adds a marketplace to match small writers with sponsors",
    excerpt:
      "Finding a sponsor used to mean weeks of emails. Now a tool does the matching, and takes a cut.",
    content: `${NOTE}

If you write a small newsletter, you know the worst part is not the writing. It is finding a sponsor.

A newsletter platform is trying to fix that. It has added a marketplace: a place inside the tool where advertisers can find newsletters, book an ad and pay, with no long email threads.

Before this, small writers wrote to brands one by one, and most gave up. Now the platform does the matching and handles the payment. In return, it keeps a share of the fee.

- **Less chasing.** You can land a first sponsor without knowing anyone at a brand.
- **Lower prices, at first.** When advertisers can compare many newsletters in one place, prices get pushed down.
- **The relationship is still yours to build.** A sponsor who likes the result can book you directly next time.

## By the numbers

- **1 →** place where advertisers can compare many newsletters side by side
- **2 →** numbers a sponsor will ask you for: how many people open, and who they are
- **1 →** thank-you email that can turn a single ad into a regular one

${NUMBERS_NOTE}

## Our take

We are of two minds on this. A marketplace is a brilliant first step, because the hardest sponsor to get is the first one.

But a marketplace also turns you into a row in a list, compared on price. Use it to get in the door. Do not plan to live there.

## Your move

1. Know your two numbers: how many people open your emails, and who they are.
2. Try one marketplace ad to learn what a sponsor expects.
3. Afterwards, send the sponsor a short note with the results.`,
    content_type: "news",
    category: "tools-ai",
    geography: "global",
    creator_type: "creator_business",
    why_it_matters:
      "Writers in Pakistan often have loyal but small audiences. Tools like this make it possible to earn from a small list without a sales team.",
    key_takeaways: [
      "A marketplace saves you from chasing sponsors one by one.",
      "Expect lower prices than a deal you arrange yourself.",
      "Use the first ad to start a direct relationship.",
    ],
    source_name: SOURCE,
    published_at: d(25, 9),
  },
  {
    slug: "demo-survey-where-creator-income-comes-from",
    title: "A new survey asks where creator income really comes from. Read this before you share it.",
    excerpt:
      "Every few months a survey about creator earnings goes viral. Almost nobody asks the one question that matters: who answered it?",
    content: `${NOTE}

You have seen this before. A new survey lands, claiming to show what creators earn. Within a day the numbers are all over your feed.

Another one has just been released. Because this is a sample story, we are not showing its figures. What we want to talk about is how to read a report like this, because most people read them wrong.

- **Who answered?** A survey of full-time creators in the United States tells you very little about a part-time creator in Lahore.
- **How many answered?** A few hundred replies can still be useful. Treat the result as a rough picture, not a fact.
- **Is it an average?** A handful of very high earners can drag an average up. Look for the typical, middle figure instead.

## By the numbers

- **3 →** questions to ask before you trust any survey: who, how many, and average or typical
- **1 →** page to find first: the one explaining how the survey was done
- **0 →** how much another market's prices should decide your own

${NUMBERS_NOTE}

## Our take

We read these reports for a living, and here is our honest view: the amounts are the least useful part. They describe someone else's market.

The useful part is the mix. Is most of the income coming from brands, from ads or from products? That pattern travels across borders far better than any dollar figure.

## Your move

1. Find the page that explains how the survey was done. If there is none, be careful.
2. Compare the mix of income, not the amounts.
3. Ask yourself which of those income types you have not tried yet.`,
    content_type: "research_report",
    category: "policy-industry",
    geography: "global",
    creator_type: null,
    why_it_matters:
      "Most creator surveys are done in the US and Europe. Read them for the pattern, not the amounts, and do not price your work off someone else's market.",
    key_takeaways: [
      "Always ask who answered the survey and how many people did.",
      "Averages hide the gap between a few top earners and everyone else.",
      "Use the mix of income types to spot what you have not tried.",
    ],
    source_name: SOURCE,
    published_at: d(24, 12),
  },
  {
    slug: "demo-local-brands-usage-rights-contracts",
    title: "Local brands are starting to ask creators for usage rights",
    excerpt:
      "One line in a contract lets a brand run your video as an advert for months. Many creators sign it without charging for it.",
    content: `${NOTE}

There is a line showing up in more brand contracts. It is short, it is easy to miss, and it can be worth more than the post itself.

It is about usage rights. That is the brand's permission to reuse your content. Without it, the video lives on your page. With it, the brand can put the same video on its own page, on a billboard or in paid ads.

Why now? Brands have noticed that creator videos often work better as adverts than expensive studio shoots. So they want the right to reuse them.

- **Your face can run as an ad for months,** long after the campaign you agreed to.
- **It can block other deals.** A competitor will not hire you while your face is selling the first brand.
- **It is a separate thing to sell.** Making the video is one job. Letting the brand advertise with it is another.

## By the numbers

- **1 →** line in the contract that changes what the whole deal is worth
- **4 →** words to search for: usage, licence, paid media, perpetual
- **3 →** questions to ask: where, for how long, and will it be boosted?

${NUMBERS_NOTE}

## Our take

We think this is the single most underpriced thing in creator deals right now. Not because brands are being sneaky, but because most creators do not know it is a thing they can charge for.

"Perpetual" means forever. Nobody should be giving a brand their face forever, for free, by accident.

## Your move

1. Search every contract for those four words.
2. Ask the three questions before you agree a price.
3. Quote one price for the post, and a separate one for usage, with an end date.`,
    content_type: "news",
    category: "brand-partnerships",
    geography: "pakistan",
    creator_type: "brands_agencies",
    why_it_matters:
      "Many creators in Pakistan still agree deals over WhatsApp with no written terms. Asking three simple questions about usage can change what a deal is worth.",
    key_takeaways: [
      "Usage rights let a brand reuse your video, often as a paid ad.",
      "Charge for usage separately from making the content.",
      "Always agree where, for how long, and an end date.",
    ],
    source_name: SOURCE,
    published_at: d(23, 16),
  },
  {
    slug: "demo-photo-app-longer-videos-main-feed",
    title: "A photo-sharing app is testing longer videos in its main feed",
    excerpt:
      "An app built on short clips is trying videos of several minutes. If it sticks, creators who can hold attention win.",
    content: `${NOTE}

For years, one popular photo and video app has rewarded the same thing: clips under a minute. Now it is testing something different.

Some creators can now post videos that run for several minutes and still appear in the main feed, where most people scroll.

Before anyone rebuilds their whole plan, one thing matters. This is a test. Apps try things and drop them all the time.

- **Depth could finally pay.** If you teach, explain or tell stories, a longer video gives you room.
- **The first seconds still decide everything.** A long video only gets watched if the opening earns it.
- **Short clips are not going anywhere.** Think of long videos as an extra, not a replacement.

## By the numbers

- **1 →** test, running for some creators, not for everyone
- **2 →** numbers to compare on your own page: how many start, and how long they stay
- **1 →** longer video worth making now, on the topic your followers ask about most

${NUMBERS_NOTE}

## Our take

We have watched this cycle a few times. An app gets big on short videos, then slowly makes room for longer ones, because longer viewing means more adverts.

So our guess is that this sticks in some form. But a guess is not a plan. The creators who benefit will be the ones who ran a small experiment early, not the ones who bet everything on a rumour.

## Your move

1. Do not rebuild your plan around a test.
2. Make one longer video on a topic your followers keep asking about.
3. Watch how long people stay, not just how many start.`,
    content_type: "news",
    category: "platforms",
    geography: "global",
    creator_type: "short_form",
    why_it_matters:
      "Many Pakistani creators teach or explain in Urdu and English, which suits longer videos. A feed that rewards depth would favour them.",
    key_takeaways: [
      "A test is not a permanent change. Do not rebuild around it.",
      "Longer videos help creators who teach or tell stories.",
      "Watch how long people stay, not just how many click.",
    ],
    source_name: SOURCE,
    published_at: d(22, 13),
  },
  {
    slug: "demo-payment-service-payouts-pakistan-creators",
    title: "A payment service is opening payouts to more creators in Pakistan",
    excerpt:
      "Getting paid from abroad may get easier for some creators. The fee is only half the story.",
    content: `${NOTE}

Ask any creator in Pakistan who earns from abroad what their biggest headache is. Many will not say the algorithm. They will say getting paid.

A payment service now says it will let more creators here receive money from overseas clients and platforms. For anyone who has waited weeks for a transfer, that is welcome.

It is still worth slowing down before you switch. More services are competing for this business, and each one works a little differently.

- **The fee is only part of the cost.** The exchange rate a service uses can cost you more than its fee.
- **Speed varies.** Some payments land in a day. Others take a week or more.
- **There are limits.** Some services cap how much you can receive each month.

## By the numbers

- **2 →** costs on every transfer: the fee you see, and the exchange rate you do not
- **1 →** number that matters: the rupees that actually land in your account
- **3 →** things to check before you sign up: speed, limits and which platforms it works with

${NUMBERS_NOTE}

## Our take

We think more competition here is plainly good. For years, creators in Pakistan have lost a slice of every payment just getting it home.

But "lower fees" is a marketing line, not a result. The only fair test is to send the same payment through two services and count what arrives.

## Your move

1. Compare the rupees that reach your account for the same payment through two services.
2. Check which platforms and clients the service works with before you sign up.
3. Keep a record of every payment. You will need it for taxes, and if anything goes missing.`,
    content_type: "news",
    category: "policy-industry",
    geography: "pakistan",
    creator_type: null,
    why_it_matters:
      "A large share of creator income in Pakistan comes from abroad. A few percent lost on each transfer adds up over a year.",
    key_takeaways: [
      "Compare the rupees that reach your account, not just the fee.",
      "Check speed, limits and which platforms are supported.",
      "Keep a record of every payment you receive.",
    ],
    source_name: SOURCE,
    published_at: d(21, 11),
  },
];
