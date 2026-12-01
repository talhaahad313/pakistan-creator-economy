import { NOTE, SOURCE, d, type DemoArticle } from "../shared";

/** Ten sample news stories. Format: what happened, what changed, what it means for you, what to do now. */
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
    title: "Podcast studios in Karachi are filling up with first-time hosts",
    excerpt:
      "You can now rent a studio by the hour instead of buying gear. Starting is easier. Staying consistent is still the hard part.",
    content: `${NOTE}

A few years ago, starting a video podcast meant buying cameras, microphones and lights. Now a new host can walk into a rented studio, record for two hours and walk out with a finished episode.

## What changed

Studios that rent by the hour have opened across the city. They come with cameras, sound and someone to run them. So the big upfront cost has turned into a small cost per episode.

## What it means for you

- **Good picture and sound are no longer special.** When everyone can rent the same studio, quality alone will not make you stand out.
- **Your idea matters more.** Who you talk to, and what you ask, is now the real difference.
- **The hard part moved.** The first episode is easy. Episode ten, when the excitement fades, is where most shows stop.

## What to do now

1. Before booking a studio, write down your first eight guests or topics. If you cannot, you are not ready yet.
2. Record two or three episodes in one booking. It saves money and builds a small backup.
3. Plan how each episode will be cut into short clips. That is how new people will find you.`,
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
    title: "Brands in the Gulf are swapping one-off posts for year-long creator deals",
    excerpt:
      "More brands want one creator for a whole year instead of one post. That means steadier money, and some strings attached.",
    content: `${NOTE}

Some brands in the Gulf are changing how they work with creators. Instead of paying for a single post, they sign one creator for six months or a full year.

## What changed

A one-off post is a quick job: you post, you get paid, it ends. A long deal is more like a part-time job. The brand gets a familiar face. You get income you can count on.

## What it means for you

- **Steadier income.** You know what is coming each month, which makes it easier to plan.
- **Exclusivity.** This means you agree not to work with the brand's competitors. It can block other good offers.
- **Usage rights.** This is the brand's permission to reuse your video, for example as a paid ad. It is worth extra money.

## What to do now

1. Ask exactly which competitors you cannot work with, and for how long.
2. Ask where your videos will be used, and whether they will run as ads.
3. Work out what you might earn from other brands in that time. Your long deal should pay more than what you give up.`,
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
    title: "An education creator turns a free channel into a paid cohort programme",
    excerpt:
      "Free lessons bring people in. A small paid class with deadlines and feedback is where the real business is.",
    content: `${NOTE}

An education creator with a popular free channel has launched a paid programme. It is not a recorded course. It is a cohort: a small group that learns together, on a schedule, with a teacher checking their work.

## What changed

The creator did not put the lessons behind a paywall. The free videos stay free. What people pay for is different: deadlines, classmates and feedback.

## What it means for you

- **Free lessons are everywhere.** People do not pay for information any more. They can find it.
- **People pay for help finishing.** Someone to push them, answer questions and check their work.
- **Small is fine.** A class of twenty or thirty lets you learn what works before you grow.

## What to do now

1. Ask your audience one question: what are you stuck on? The answer is your first paid class.
2. Run a small first group, even if the price is low. Treat it as a test.
3. Ask every student what they could do at the end that they could not do before. Use those answers to explain the next class.`,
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
    title: "In Southeast Asia, live-commerce sellers are becoming full-time creators",
    excerpt:
      "Shop owners who started going live just to sell things are finding out the audience is worth more than the stock.",
    content: `${NOTE}

In parts of Southeast Asia, small shop owners began selling on live video. Live commerce simply means selling products during a live stream, while viewers ask questions and buy on the spot. Many of those sellers now look a lot like creators.

## What changed

At first the live stream was just a way to move stock. Over time, viewers started coming back for the person, not only the product. That changes the business. A trusted host can sell almost anything.

## What it means for you

- **Trust is the real asset.** People buy from someone they feel they know.
- **You can sell other people's products.** Once you have an audience, brands may pay you to host for them.
- **It is hard work.** Going live for hours, several days a week, is tiring. Plan for that.

## What to do now

1. If you already sell online, try one short live session a week. Talk, answer questions, show the product in use.
2. Keep a note of the questions people ask. They tell you what to make or stock next.
3. Collect phone numbers or emails from buyers, with their permission. A platform can change its rules. Your list stays yours.`,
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
    title: "A newsletter platform adds a sponsorship marketplace for small writers",
    excerpt:
      "A tool that matches small newsletters with advertisers could save writers weeks of chasing sponsors. It also takes a cut.",
    content: `${NOTE}

A newsletter platform has added a marketplace for sponsors. A marketplace here is a place inside the tool where advertisers can find newsletters, book an ad and pay, without long email threads.

## What changed

Finding a sponsor used to mean writing to brands one by one. Small writers often gave up. Now the platform does the matching and handles the payment, and keeps a share of the fee.

## What it means for you

- **Less chasing.** You can get a first sponsor without knowing anyone at a brand.
- **Lower prices at first.** Marketplaces tend to push prices down, because advertisers can compare many newsletters quickly.
- **You still own the relationship if you build it.** A sponsor who likes the results may book you directly next time.

## What to do now

1. Know your numbers: how many people open your emails, and who they are.
2. Try one marketplace ad to learn what a sponsor expects.
3. After it runs, send the sponsor a short thank-you with the results. That is how a one-time ad becomes a regular one.`,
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
    title: "A new creator survey asks where the income really comes from",
    excerpt:
      "Before you trust a survey about creator earnings, ask who answered it. Here is a simple way to read one.",
    content: `${NOTE}

Every few months a new survey claims to show how much creators earn. The numbers travel fast on social media. Most people share them without asking the one question that matters: who took the survey?

## What changed

A new survey has been released on how creators make money. This is a sample write-up, so no real figures are shown here. What matters is how you read a report like this.

## What it means for you

- **Check who answered.** A survey of full-time creators in the United States tells you little about a part-time creator in Lahore.
- **Check how many.** A few hundred answers can still be useful, but treat the numbers as a rough picture.
- **Averages can fool you.** A handful of very high earners can pull the average up. Look for the "typical" or middle figure instead.

## What to do now

1. Find the page in the report that explains how the survey was done. If there is none, be careful.
2. Compare the mix of income, not the amounts. Is most of it from brands, ads or products?
3. Use it to ask a question about your own work: which of these income types have you not tried?`,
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
      "One line in a contract can let a brand run your video as an advert for months. Many creators sign it without charging for it.",
    content: `${NOTE}

More brand contracts now include a line about usage rights. It is easy to miss. It can also be worth more than the post itself.

## What changed

Usage rights are the brand's permission to reuse your content. Without it, the video lives on your page. With it, the brand can put the same video on its own page, on a billboard or in paid ads.

Brands have learned that creator videos often work better as ads than studio shoots. So they ask for the right to reuse them.

## What it means for you

- **Your face may run as an ad for months.** Long after the campaign you agreed to.
- **It can block other deals.** A competitor may not hire you while your face is selling the first brand.
- **It is a separate thing to charge for.** Making the video is one job. Letting the brand advertise with it is another.

## What to do now

1. Search every contract for the words "usage", "licence", "paid media" and "perpetual". Perpetual means forever.
2. Ask three questions: where will it be used, for how long, and will it be boosted as an ad?
3. Give a price for the post, and a separate price for usage, with an end date.`,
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
    title: "A photo-sharing app starts testing longer videos in the main feed",
    excerpt:
      "An app known for short clips is trying videos of several minutes. If it sticks, creators who can hold attention will benefit.",
    content: `${NOTE}

A popular photo and video app is testing longer videos in its main feed. Until now, the feed has mostly rewarded clips of under a minute.

## What changed

The test lets some creators post videos that run for several minutes and still appear in the main feed, where most people scroll. A test like this is not a promise. Apps try things and drop them all the time.

## What it means for you

- **Depth could be rewarded.** If you explain, teach or tell stories, longer videos give you room.
- **The first seconds still decide everything.** A longer video is only watched if the opening earns it.
- **Short clips are not going away.** Think of long videos as an extra, not a replacement.

## What to do now

1. Do not rebuild your plan around a test. Wait to see if it reaches everyone.
2. Pick one topic your followers keep asking about. Make one longer video on it and compare the results with your usual clips.
3. Watch how long people stay, not just how many start. That number tells you if the format suits you.`,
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
    title: "A payment service opens payouts to more creators in Pakistan",
    excerpt:
      "Getting paid from abroad may get easier for some creators. Fees and exchange rates still decide how much reaches your account.",
    content: `${NOTE}

A payment service has said it will let more creators in Pakistan receive money from overseas clients and platforms. For anyone who has waited weeks for a payment, that is welcome news. It is still worth reading the terms before you switch.

## What changed

Creators who earn from foreign brands or platforms need a way to bring that money home. More services are now competing to offer this. Each one works a little differently.

## What it means for you

- **The fee is only part of the cost.** The exchange rate the service uses can cost you more than the fee itself.
- **Speed varies.** Some payments arrive in a day. Others take a week or more.
- **Limits exist.** There may be a cap on how much you can receive each month.

## What to do now

1. Compare what actually lands in your account, in rupees, for the same payment through two services.
2. Check which platforms and clients the service works with before you sign up.
3. Keep records of every payment. You will need them for taxes and if anything goes missing.`,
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
