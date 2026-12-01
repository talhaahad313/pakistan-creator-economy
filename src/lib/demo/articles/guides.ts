import { NOTE, SOURCE, d, type DemoArticle } from "../shared";

/**
 * Ten sample guides and explainers. Format: the short version, step by step,
 * common mistakes, quick checklist. The advice is general. Nothing here quotes
 * a platform threshold or a market price, because those change and must be
 * checked at the source before a real guide is published.
 */
export const GUIDES: DemoArticle[] = [
  {
    slug: "demo-playbook-rate-card-brands-will-read",
    title: "Writing a rate card that brands will actually read",
    excerpt:
      "One page, four sections. What to put in, what to leave out, and how to show prices without trapping yourself.",
    content: `${NOTE}

## The short version

A rate card is a one-page price list for your work. It answers a brand's first three questions before they ask: who watches you, what do you offer, and what does it cost?

## Step by step

1. **Your audience, in one paragraph.** Who follows you, where they live and why they come to you. Take the numbers from your app's analytics and write the date you took them.
2. **What you offer.** List each thing separately: a full video, a mention inside a video, a set of stories, a post. Say exactly what the brand gets.
3. **Prices as starting points.** Write "from" before each price. It shows your range and leaves room to charge more for bigger jobs.
4. **Your terms.** When you get paid, how many rounds of changes are included, and how long the brand can reuse your content.

## Common mistakes

- Making it three pages long. Nobody reads past the first.
- Filling it with your life story.
- Using numbers you cannot prove with a screenshot.

## Quick checklist

- One page only
- Each offer listed on its own line
- A "from" price for each
- Payment, changes and reuse all stated`,
    content_type: "practical_guide",
    category: "brand-partnerships",
    geography: "pakistan",
    creator_type: "brands_agencies",
    why_it_matters:
      "Many deals in Pakistan are still agreed over WhatsApp. A clear one-page rate card speeds things up and shows you take the work seriously.",
    key_takeaways: [
      "Keep it to one page.",
      "List each offer separately, with a starting price.",
      "State payment, changes and reuse up front.",
      "Only include numbers you can prove.",
    ],
    source_name: SOURCE,
    published_at: d(28, 9),
  },
  {
    slug: "demo-playbook-sponsorship-pitch-email-structure",
    title: "The five-part structure of a sponsorship pitch email",
    excerpt:
      "A short email about the brand beats a long one about you. Here is a simple structure you can copy.",
    content: `${NOTE}

## The short version

Brand inboxes are full. If your email can be understood in thirty seconds, it has a real chance of a reply. Keep the whole thing under 150 words.

## Step by step

1. **A clear subject line.** Name the brand and your idea. Never just "Collaboration".
2. **Why this brand.** One sentence that shows you know what they sell and who buys it.
3. **Your idea.** What you would make, in what format, and why your audience would care.
4. **Proof.** One or two results or examples, with links.
5. **One next step.** Offer to send your rate card, or suggest a short call.

## Common mistakes

- Starting with a long introduction about yourself.
- Sending the same email to fifty brands.
- Asking "are you interested?" with no idea attached.

## Quick checklist

- Under 150 words
- The brand's name in the subject line
- One clear idea
- One link that proves you can do it
- One easy next step`,
    content_type: "practical_guide",
    category: "brand-partnerships",
    geography: "global",
    creator_type: null,
    why_it_matters:
      "Creators who write to brands directly, instead of waiting to be found, build their own flow of work without depending on agencies.",
    key_takeaways: [
      "Lead with the brand's interest, not your story.",
      "Pitch one clear idea.",
      "End with a single, easy next step.",
    ],
    source_name: SOURCE,
    published_at: d(21, 10),
  },
  {
    slug: "demo-explainer-five-ways-creators-earn",
    title: "The five ways creators earn, and how they fit together",
    excerpt:
      "Ads, sponsors, payments from your audience, products and services. Most creators who last use at least three.",
    content: `${NOTE}

## The short version

Almost all creator income comes from five places. Once you can name them, it gets much easier to decide what to try next.

## Step by step

1. **Platform ads.** The app shows adverts and shares the money with you. It grows with views, and you have the least control over it.
2. **Sponsorship.** A brand pays to reach your audience. This depends on trust and on your topic, more than on raw numbers.
3. **Payments from your audience.** Memberships, subscriptions and tips. A small share of your viewers pay you directly.
4. **Products.** Courses, merchandise, physical goods. More work to make, but you own them.
5. **Services.** Consulting, speaking, editing or making content for others. Limited by your time, but often the quickest to start.

## Common mistakes

- Relying on ads alone.
- Launching a product before you have an audience that trusts you.
- Trying all five at once.

## Quick checklist

- Which of the five do you earn from today?
- Which one would be easiest to add next?
- If one stopped tomorrow, would you be all right?`,
    content_type: "industry_insight",
    category: "monetisation",
    geography: "global",
    creator_type: null,
    why_it_matters:
      "Ad money per view is low for audiences in Pakistan. That makes sponsorship, products and services matter more here than in richer ad markets.",
    key_takeaways: [
      "There are five main ways creators earn.",
      "Ads and sponsors follow attention. Products and services follow trust.",
      "A mix of at least three protects you if one changes.",
    ],
    source_name: SOURCE,
    published_at: d(25, 13),
  },
  {
    slug: "demo-explainer-cpm-rpm-earnings-vs-views",
    title: "CPM, RPM and why your earnings do not match your views",
    excerpt:
      "Two short terms explain most of the confusion about video income. One is what advertisers pay. The other is what you get.",
    content: `${NOTE}

## The short version

Two creators with the same views can earn very different amounts. The reason usually comes down to two numbers: CPM and RPM.

## Step by step

1. **CPM is what advertisers pay.** It stands for cost per mille, and "mille" means a thousand. It is the price an advertiser pays for a thousand ad views.
2. **RPM is what you receive.** It stands for revenue per mille. It is what you earn for every thousand views of your videos, after the platform takes its share.
3. **Why RPM is usually lower.** Not every view shows an advert, and the platform keeps part of the money.
4. **What moves the numbers.** Where your viewers live, what your videos are about, and the time of year.

## Common mistakes

- Comparing your earnings with a creator whose viewers are in another country.
- Judging a video by views alone.
- Changing your topic only to chase higher ad rates.

## Quick checklist

- Do you know your RPM for the last three months?
- Which countries do most of your viewers come from?
- Which of your topics earns the most per thousand views?`,
    content_type: "industry_insight",
    category: "monetisation",
    geography: "global",
    creator_type: "youtube",
    why_it_matters:
      "A channel watched mostly in Pakistan will usually earn less per view than one watched abroad. Your language and topic affect who watches.",
    key_takeaways: [
      "CPM is what advertisers pay. RPM is what you earn.",
      "RPM is usually lower than CPM.",
      "Viewer location, topic and season change both.",
    ],
    source_name: SOURCE,
    published_at: d(20, 10),
  },
  {
    slug: "demo-playbook-read-brand-contract-before-signing",
    title: "How to read a brand contract before you sign it",
    excerpt:
      "You do not need to be a lawyer. You need to find six things. Here is where to look.",
    content: `${NOTE}

## The short version

A contract is just a written list of promises. Before you sign, find six things: the work, the money, the dates, the changes, the reuse and the exit.

## Step by step

1. **The work.** Exactly what are you making, and how many pieces?
2. **The money.** How much, and when is it paid? Before or after you post?
3. **The dates.** When is your draft due, and when must it go live?
4. **The changes.** How many rounds of edits can the brand ask for?
5. **The reuse.** Can the brand use your content elsewhere, such as in ads? For how long?
6. **The exit.** What happens if the brand cancels, or if you cannot deliver?

## Common mistakes

- Signing on your phone without reading to the end.
- Agreeing to "exclusivity", which means not working with competitors, without an end date.
- Starting work before the contract is signed by both sides.

## Quick checklist

- All six points found and understood
- An end date on anything that limits you
- Payment date written in days, not "soon"
- A copy saved somewhere safe

If a large deal has terms you do not understand, pay a lawyer to read it once. It costs far less than a bad contract.`,
    content_type: "practical_guide",
    category: "brand-partnerships",
    geography: "pakistan",
    creator_type: "brands_agencies",
    why_it_matters:
      "Late payment is one of the most common complaints among creators in Pakistan. A written payment date gives you something firm to point to.",
    key_takeaways: [
      "Find the work, money, dates, changes, reuse and exit.",
      "Anything that limits you needs an end date.",
      "Do not start until both sides have signed.",
    ],
    source_name: SOURCE,
    published_at: d(18, 9),
  },
  {
    slug: "demo-playbook-start-channel-with-a-phone",
    title: "How to start a video channel with only a phone",
    excerpt:
      "You already own the camera. Here is what to do in your first month, without buying anything expensive.",
    content: `${NOTE}

## The short version

The phone in your pocket is enough to start. What you need most is a clear topic, decent sound and the habit of posting.

## Step by step

1. **Pick one topic.** Something you can talk about fifty times without getting bored.
2. **Fix your sound first.** Record in a quiet room, close to the phone. A cheap clip-on microphone is the best first purchase.
3. **Face a window.** Daylight on your face looks better than most lights.
4. **Keep the first videos short.** Say one useful thing, then stop.
5. **Post on fixed days.** Two days a week you can keep is better than every day for a fortnight.
6. **Read every comment.** Your next ten video ideas are in there.

## Common mistakes

- Waiting for a better camera.
- Covering five topics so nobody knows what the channel is for.
- Deleting early videos because they feel awkward. Everyone's do.

## Quick checklist

- One topic chosen
- Sound tested by listening back
- Two posting days picked
- Five video ideas written down before you film the first`,
    content_type: "practical_guide",
    category: "growth-audience",
    geography: "pakistan",
    creator_type: "youtube",
    why_it_matters:
      "Most people in Pakistan come online through a phone, as both viewers and creators. Starting with what you have is normal here, not a weakness.",
    key_takeaways: [
      "A phone, a quiet room and a window are enough.",
      "Good sound matters more than a good camera.",
      "A posting routine you can keep beats a burst of effort.",
    ],
    source_name: SOURCE,
    published_at: d(16, 9),
  },
  {
    slug: "demo-playbook-plan-month-of-content-one-afternoon",
    title: "How to plan a month of content in one afternoon",
    excerpt:
      "Stop waking up wondering what to post. Three hours of planning can cover the next four weeks.",
    content: `${NOTE}

## The short version

The hardest part of posting is deciding what to post. Do all of that deciding in one sitting, and the rest of the month gets lighter.

## Step by step

1. **Choose three themes.** For example: teach something, show your process, answer a question.
2. **Give each theme a day.** Monday teaches, Wednesday shows, Friday answers.
3. **List four ideas under each theme.** That is twelve posts, enough for a month.
4. **Write one line for each.** Just the main point. Not a script.
5. **Mark which ones you can film together.** Same place, same clothes, one session.
6. **Leave two gaps.** For something that happens in the news or a trend worth joining.

## Common mistakes

- Planning so tightly there is no room for anything new.
- Writing full scripts on planning day. You will run out of energy.
- Throwing the plan away after one bad week.

## Quick checklist

- Three themes
- Fixed days for each
- Twelve one-line ideas
- Two free slots
- One filming session booked in your calendar`,
    content_type: "practical_guide",
    category: "growth-audience",
    geography: "global",
    creator_type: "short_form",
    why_it_matters:
      "Most Pakistani creators fit content around studies or a job. One planning session a month makes it possible to stay consistent.",
    key_takeaways: [
      "Decide everything in one sitting, then just make it.",
      "Three themes on fixed days give your page a rhythm.",
      "Leave space for something unplanned.",
    ],
    source_name: SOURCE,
    published_at: d(14, 9),
  },
  // HOUSE STYLE SAMPLE (guide). Colin and Samir style, chosen by the owner on
  // 1 December 2026. They publish no written guides; they teach through
  // courses. This follows the shape of those courses: a promise, who it is
  // for, what you will have at the end, a named framework taught in steps
  // with a short exercise each, a worksheet to fill in, common questions, and
  // "Our take".
  {
    slug: "demo-playbook-price-your-first-brand-deal",
    title: "How to price your first brand deal",
    excerpt:
      "Fifteen minutes, three numbers, one price sheet. Leave with a price you can say out loud without apologising.",
    content: `${NOTE}

**The promise:** in fifteen minutes you will have a price for your first brand deal, and a sentence you can say out loud without apologising.

## This is for you if

- A brand has asked "what are your rates?" and you froze.
- You have been paid in free products and want to be paid in money.
- You have picked a number before, with no idea if it was fair.

**Skip this one if** you already have a manager who handles your pricing.

## By the end you will have

- Your **floor**: the lowest price you will accept.
- Your **quote**: the price you actually say.
- A **price sheet**, with the extras listed separately.

## The three numbers

We call it **Floor, Fit, Extras**. Three numbers, in that order.

### 1. The floor

This is what the job costs you. Go below it and you are paying to work.

Add up your hours: planning, filming, editing, changes and messages. Multiply by what an hour of your time is worth. Then add your costs, such as travel, props or a helper.

**Exercise (5 minutes):** write down the real hours for your last video. Most creators find it took far longer than they thought.

### 2. The fit

Now look at the brand. Are your followers exactly the people they want to reach?

- **A close fit** means you are hard to replace. Quote well above your floor.
- **A loose fit** means the brand has other choices. Stay closer to it.

**Exercise (3 minutes):** in one sentence, write who follows you and why this brand would want them. If you cannot, the fit is loose.

### 3. The extras

Making the video is one job. These are separate jobs, with separate prices:

- **Usage.** The brand reuses your video, for example as a paid ad.
- **Exclusivity.** You agree not to work with their competitors.
- **Speed.** They need it in three days, not three weeks.

**Exercise (2 minutes):** tick which extras this brand is asking for. Each tick is its own line on your price sheet.

## Your price sheet

Copy this and fill it in:

- Hours on the job: [ ]
- Value of one hour of my time: [ ]
- My costs: [ ]
- **My floor** (hours × value, plus costs): [ ]
- **My quote** (the floor, raised for fit): [ ]
- Usage, and for how many months: [ ]
- Exclusivity, and for how many months: [ ]

*An example with made-up numbers, only to show the sums: 10 hours at Rs 2,000 an hour, plus Rs 5,000 in costs, gives a floor of Rs 25,000.*

Then say it: "For this I charge [your quote]. Usage and exclusivity are priced separately." Then stop talking, and wait.

## Questions we get

**What if they say it is too expensive?** Ask what their budget is, then offer less work for less money. Never the same work for less.

**Should I ever work for free products?** If the brand truly has no budget and you want the product, that is your call. If the brand has a marketing budget, ask for money.

**How do I know what other creators charge?** Mostly you cannot, and their audience is not yours anyway. That is why you start from your own floor.

## Our take

New creators ask "what should I charge?" as if one correct answer exists somewhere. It does not. But there is a wrong answer: any number you cannot explain. Know your floor, and you can walk into any conversation calm.`,
    content_type: "practical_guide",
    category: "monetisation",
    geography: "pakistan",
    creator_type: null,
    why_it_matters:
      "Prices for creator work in Pakistan are rarely shared openly. Having your own method protects you from accepting far too little.",
    key_takeaways: [
      "Your floor is your hours times the value of your time, plus your costs.",
      "A close fit with the brand's customers lets you quote well above the floor.",
      "Usage, exclusivity and speed are extras, each with its own price.",
      "A price you can explain is one you can say with confidence.",
    ],
    source_name: SOURCE,
    published_at: d(12, 9),
  },
  {
    slug: "demo-playbook-one-long-video-ten-short-clips",
    title: "How to turn one long video into ten short clips",
    excerpt:
      "You already did the hard work in the long video. Here is how to get ten more posts out of it.",
    content: `${NOTE}

## The short version

A long video or podcast is full of small moments that stand on their own. Find them, cut them and add a clear first line. One recording can feed your page for weeks.

## Step by step

1. **Watch it once with a notepad.** Write the time of every moment that made you nod, laugh or learn something.
2. **Pick moments that make sense alone.** If a clip needs the previous five minutes to be understood, skip it.
3. **Start each clip on the strongest sentence.** Cut the warm-up.
4. **Add captions.** Many people watch with the sound off.
5. **Reframe for a tall screen.** Keep the speaker's face in the middle.
6. **Point back to the full video.** A line at the end or in the caption.

## Common mistakes

- Cutting clips that are too long. Shorter usually holds attention better.
- Posting all ten in one day.
- Forgetting to say where the full version is.

## Quick checklist

- Ten moments marked with times
- Each one understandable on its own
- Captions on every clip
- Spread over two or three weeks`,
    content_type: "practical_guide",
    category: "growth-audience",
    geography: "global",
    creator_type: "youtube",
    why_it_matters:
      "Long interviews and podcasts are growing fast in Pakistan, and most new viewers find them through short clips first.",
    key_takeaways: [
      "One long recording can become weeks of short posts.",
      "Choose moments that make sense without context.",
      "Always add captions and point to the full video.",
    ],
    source_name: SOURCE,
    published_at: d(10, 9),
  },
  {
    slug: "demo-explainer-what-an-email-list-is",
    title: "What an email list is, and why every creator should start one",
    excerpt:
      "Followers live on someone else's app. An email list is the one audience that is truly yours.",
    content: `${NOTE}

## The short version

An email list is simply a list of people who have asked to hear from you by email. Apps can change their rules, or stop working in your country. Your list goes wherever you go.

## Step by step

1. **Pick a free email tool.** Several let you start at no cost. Choose one and move on.
2. **Give people a reason to join.** A weekly tip, a free checklist, early news about your work.
3. **Put the sign-up link everywhere.** Your bio, your video descriptions, the end of your posts.
4. **Send something on a fixed day.** Short is fine. Regular is what matters.
5. **Write like you talk.** One person reading, not a crowd.
6. **Ask for a reply.** A question at the end turns readers into people you know.

## Common mistakes

- Adding people who never asked to join. It is rude, and in many places it breaks the rules.
- Only writing when you have something to sell.
- Waiting until you are "big enough". A list of fifty real people is a real start.

## Quick checklist

- A tool chosen
- One clear reason to sign up
- The link in your bio
- A sending day picked`,
    content_type: "industry_insight",
    category: "growth-audience",
    geography: "global",
    creator_type: "creator_business",
    why_it_matters:
      "Apps have been blocked or restricted in Pakistan before. An email list lets you reach your audience no matter what happens to one platform.",
    key_takeaways: [
      "Your followers belong to the app. Your email list belongs to you.",
      "Give people one clear reason to sign up.",
      "Send regularly, even when you have nothing to sell.",
    ],
    source_name: SOURCE,
    published_at: d(8, 9),
  },
];
