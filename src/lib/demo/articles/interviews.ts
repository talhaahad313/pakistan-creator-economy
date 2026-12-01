import { NOTE, SOURCE, d, type DemoArticle } from "../shared";

/**
 * Ten sample interview breakdowns. Format: who is talking, the five lessons,
 * one thing to try this week. Lessons are paraphrased. A real breakdown names
 * the guest, links the interview and never invents a quotation.
 */
export const INTERVIEWS: DemoArticle[] = [
  // HOUSE STYLE SAMPLE (interview). Colin and Samir style, chosen by the owner
  // on 1 December 2026. Shape taken from their newsletter's Q&A: a short
  // introduction, bold questions, answers in the guest's own voice, then "Our
  // take". "Steal this" is our own addition. The answers in this sample are
  // written to show the format and say so on the page; a real Q&A uses only
  // the guest's actual words.
  {
    slug: "demo-interview-breakdown-solo-podcaster-planning",
    title: "Q&A: A solo podcaster on planning a year of episodes",
    excerpt:
      "Most podcasts do not end with a decision. They just stop. We asked someone who runs a weekly show alone how they keep going.",
    content: `${NOTE}

Most podcasts do not end with a big decision. They just stop. One busy week turns into three, and the show quietly disappears.

So we wanted to talk to someone who has kept going. This podcaster runs a weekly show alone, around a full-time job. No team. No editor. We asked how.

*This is a sample. The answers below are written to show the format. They are not a real person's words. A real Q&A names the guest, links the full interview and is edited only for length and clarity.*

**You have a full-time job. When do you actually make the show?**

One weekend a month. I record four episodes back to back, then I do not touch a microphone for three weeks. If I tried to record every week, I would have quit in the second month.

**What happens when a guest cancels?**

Nothing, and that is the whole idea. I keep a list of guests three months ahead. When someone drops out, I move the next name up. I never have to scramble.

**Do you ever skip a week?**

Yes, on purpose. I take one planned break every ten episodes, and I tell my listeners in advance. A planned break feels fine. An unplanned one feels like failing, and that feeling is what ends shows.

**How do you edit without it taking over your life?**

I made it boring. Same intro, same structure, same length every time. Fewer decisions means a faster edit.

**What is the one rule you never break?**

One night a week belongs to the show. My friends and family know not to book it. Everything else can move. That night cannot.

## Our take

We hear a lot of creators talk about motivation. This is a better answer: remove the need for it. Every reply here is about taking a decision out of the week, so that making the show needs less willpower.

It also explains why so many shows stop around episode ten. That is usually when the early excitement runs out, and there is no system to take its place.

## Steal this

1. Block **one recording weekend** next month.
2. Write the names of **four guests or topics** next to it.
3. Decide now which week will be your **first planned break**.`,
    content_type: "interview_breakdown",
    category: "growth-audience",
    geography: "global",
    creator_type: "podcast",
    why_it_matters:
      "Many Pakistani podcasts are run by one person with a day job. A simple system matters more than talent when there is no team to cover a bad week.",
    key_takeaways: [
      "Record several episodes at once so one bad week cannot stop the show.",
      "Keep a list of guests ready for the next three months.",
      "Plan your breaks, so a pause does not turn into quitting.",
    ],
    source_name: SOURCE,
    published_at: d(29, 10),
  },
  {
    slug: "demo-interview-breakdown-pricing-first-course",
    title: "A YouTube educator on pricing a first course",
    excerpt:
      "They priced their first course far too low. Here is what they learned, and how they would do it again.",
    content: `${NOTE}

## Who is talking

A teacher who spent years making free tutorials before selling a first paid course. The lessons below are paraphrased from their account of that first launch.

## The five lessons

1. **A low price does not make people trust you.** They set a very low price to be safe. Students took the course less seriously, and fewer finished it.
2. **Sell the result, not the hours.** "Twenty hours of video" is hard to value. "Build your first app in four weeks" is easy to value.
3. **Price for your two audiences separately.** They now offer one price in rupees for local students and one in dollars for viewers abroad.
4. **Start with a small group.** A first class of thirty people showed them which lessons were confusing before hundreds joined.
5. **Raise the price slowly, and say why.** Each new round added something, such as feedback or a community, and the price went up with it.

## Try this week

Write one sentence that finishes this line: "After this course, you will be able to..." If you cannot finish it, the course is not ready to sell.`,
    content_type: "interview_breakdown",
    category: "monetisation",
    geography: "south_asia",
    creator_type: "educator",
    why_it_matters:
      "Pricing in rupees for local students and in dollars for viewers abroad is a real choice every Pakistani educator faces.",
    key_takeaways: [
      "A very low price can make students value the course less.",
      "Describe what the student will be able to do at the end.",
      "Test with a small group before a big launch.",
    ],
    source_name: SOURCE,
    published_at: d(26, 10),
  },
  {
    slug: "demo-interview-breakdown-brand-manager-signing-creators",
    title: "What a brand manager looks for before signing a creator",
    excerpt:
      "It is not your follower count. A brand manager explains the five things they actually check.",
    content: `${NOTE}

## Who is talking

A brand manager at a consumer company who chooses which creators the brand works with. The lessons below are paraphrased from a conversation about how those choices are made.

## The five lessons

1. **Followers come last.** They look first at whether your audience is the people who buy the product. A small, right audience beats a big, wrong one.
2. **Comments tell the truth.** They read your comments to see if real people are talking, or if it is all emojis and bots.
3. **Your last five posts matter most.** Nobody scrolls back a year. If the recent work is weak, the deal stops there.
4. **Reply fast and clearly.** Creators who answer within a day, with a price and dates, get booked again. Slow replies lose deals.
5. **Send results without being asked.** A simple report after the campaign makes the manager look good to their boss. They remember that.

## Try this week

Look at your last five posts as if you were a stranger. Would you hire this person? Fix the one that lets you down.`,
    content_type: "interview_breakdown",
    category: "brand-partnerships",
    geography: "pakistan",
    creator_type: "brands_agencies",
    why_it_matters:
      "Most brand deals in Pakistan are decided by one or two people. Knowing what they check gives a small creator a fair chance against a bigger one.",
    key_takeaways: [
      "The right audience matters more than a large one.",
      "Real comments and strong recent posts win deals.",
      "Reply quickly, and send results after the campaign.",
    ],
    source_name: SOURCE,
    published_at: d(24, 10),
  },
  {
    slug: "demo-interview-breakdown-food-vlogger-phone-only",
    title: "A food vlogger on filming everything alone with one phone",
    excerpt:
      "No crew, no camera bag. A street-food vlogger explains how a single phone became enough.",
    content: `${NOTE}

## Who is talking

A food vlogger who films, edits and posts every video alone, using one phone. The lessons below are paraphrased from a conversation about working with very little.

## The five lessons

1. **Sound matters more than picture.** A small clip-on microphone made the biggest difference. Viewers forgive shaky video. They do not forgive bad sound.
2. **Film the food first.** Steam and sizzle only last a moment. Talk to the camera afterwards.
3. **Ask before you film people.** A quick, friendly ask gets better footage and avoids trouble with shop owners.
4. **Edit on the phone, the same day.** Waiting a week makes the job feel heavy. A same-day edit keeps it light.
5. **One style, repeated.** Same opening line, same order of shots. Viewers start to recognise the video in the first two seconds.

## Try this week

Film one short video with a rule: sound first. Stand close, find a quiet corner, and listen back before you leave.`,
    content_type: "interview_breakdown",
    category: "growth-audience",
    geography: "pakistan",
    creator_type: "short_form",
    why_it_matters:
      "Food is one of the most-watched topics in Pakistan, and most of it is filmed on phones. Good habits beat expensive gear.",
    key_takeaways: [
      "Clear sound matters more than a perfect picture.",
      "Edit the same day so the work never piles up.",
      "Repeat one style until people recognise it.",
    ],
    source_name: SOURCE,
    published_at: d(22, 10),
  },
  {
    slug: "demo-interview-breakdown-gaming-streamer-paying-community",
    title: "A gaming streamer on building a community that pays",
    excerpt:
      "Views pay a little. A few hundred loyal members pay the rent. A streamer explains the difference.",
    content: `${NOTE}

## Who is talking

A gaming streamer whose income comes mostly from paying members, not from ads. The lessons below are paraphrased from a conversation about how that community was built.

## The five lessons

1. **Learn names.** They greet regulars by name on stream. People stay where they feel known.
2. **Give members something small but real.** Early access, a private chat, a monthly game night. Nothing fancy.
3. **Stream on a timetable.** Same days, same time. Viewers plan their evenings around it.
4. **Let the community help run things.** Trusted members became moderators, the people who keep the chat friendly.
5. **Do not chase every new game.** Jumping between games brought new viewers who left again. Staying with a few built a home.

## Try this week

Pick one small thing only your most loyal viewers will get this month. Tell them about it by name.`,
    content_type: "interview_breakdown",
    category: "monetisation",
    geography: "global",
    creator_type: "youtube",
    why_it_matters:
      "Ad income per view is low for audiences in Pakistan. Money from a loyal community does not depend on that.",
    key_takeaways: [
      "A small loyal group can earn more than a large passing crowd.",
      "A fixed timetable turns viewers into regulars.",
      "Simple member benefits work if they feel personal.",
    ],
    source_name: SOURCE,
    published_at: d(20, 10),
  },
  {
    slug: "demo-interview-breakdown-newsletter-first-thousand-readers",
    title: "A newsletter writer on reaching the first thousand readers",
    excerpt:
      "No ads, no tricks. A writer explains the slow, simple steps that got them to a thousand readers.",
    content: `${NOTE}

## Who is talking

A writer who sends a weekly email newsletter on one narrow subject. The lessons below are paraphrased from a conversation about the first year.

## The five lessons

1. **Pick a subject smaller than feels safe.** A narrow topic was easier to be known for than a broad one.
2. **Ask the first fifty people yourself.** Friends, colleagues, old classmates. One message at a time.
3. **Send on the same day every week.** Readers began to expect it. Some even wrote in when it was late.
4. **End every email with one question.** Replies taught them what readers wanted next.
5. **Be useful to other writers.** Sharing someone else's newsletter often led to them sharing back.

## Try this week

Write down the fifty people who would truly want your first email. Send it to them, one by one.`,
    content_type: "interview_breakdown",
    category: "growth-audience",
    geography: "global",
    creator_type: "creator_business",
    why_it_matters:
      "An email list belongs to you, not to an app. For a Pakistani creator worried about a platform being blocked or changed, that is real security.",
    key_takeaways: [
      "A narrow subject is easier to be known for.",
      "The first readers come from asking people directly.",
      "A question at the end of each email shows you what to write next.",
    ],
    source_name: SOURCE,
    published_at: d(18, 10),
  },
  {
    slug: "demo-interview-breakdown-talent-manager-when-to-hire",
    title: "A talent manager on when a creator actually needs a manager",
    excerpt:
      "Most creators hire a manager too early or too late. A manager explains how to tell which one you are.",
    content: `${NOTE}

## Who is talking

A talent manager who looks after a small group of creators. A talent manager handles brand deals, contracts and scheduling in return for a share of the income. The lessons below are paraphrased.

## The five lessons

1. **Hire when replies are costing you money.** If you are missing or delaying brand emails every week, it is time.
2. **Not before the deals exist.** A manager cannot create demand from nothing. Early on, you are better off learning to do it yourself.
3. **Ask how many creators they manage.** Too many, and you will be at the back of the line.
4. **Read the contract for the exit.** How long are you tied in? What happens to deals in progress if you leave?
5. **A good manager says no for you.** Turning down the wrong brand protects your name.

## Try this week

Count the brand messages you got last month, and how many you answered within two days. That number tells you if you need help yet.`,
    content_type: "interview_breakdown",
    category: "creator-businesses",
    geography: "pakistan",
    creator_type: "brands_agencies",
    why_it_matters:
      "Creator management is still new in Pakistan and the terms vary a lot. Knowing what to ask protects you from a bad contract.",
    key_takeaways: [
      "Hire a manager when unanswered messages are costing you deals.",
      "Ask how many creators they handle and how you can leave.",
      "A good manager protects your name by saying no.",
    ],
    source_name: SOURCE,
    published_at: d(16, 10),
  },
  {
    slug: "demo-interview-breakdown-editor-ai-tools-own-voice",
    title: "A video editor on using AI tools without losing your own voice",
    excerpt:
      "AI can cut hours from editing. It can also make every video sound the same. An editor explains where to draw the line.",
    content: `${NOTE}

## Who is talking

A video editor who now runs their own channel and uses AI tools every day. The lessons below are paraphrased from a conversation about what to hand over and what to keep.

## The five lessons

1. **Give AI the boring jobs.** Captions, removing silences, sorting clips. These save hours and nobody notices.
2. **Keep the writing yours.** Scripts written by AI sounded like everyone else. Viewers felt it.
3. **Always check the captions.** Tools still get names, Urdu words and numbers wrong.
4. **Tell viewers when it matters.** If a voice or image is made by AI, they say so. Trust is slow to earn back.
5. **Learn one tool well.** Trying ten tools wasted more time than it saved.

## Try this week

Pick the single most boring part of your editing. Find one tool for only that job, and time how long it saves you.`,
    content_type: "interview_breakdown",
    category: "tools-ai",
    geography: "global",
    creator_type: "youtube",
    why_it_matters:
      "Many AI tools still struggle with Urdu and mixed Urdu-English speech. Pakistani creators need to check the output more carefully than most.",
    key_takeaways: [
      "Hand AI the dull, repeated jobs first.",
      "Keep your own writing and your own voice.",
      "Check captions carefully, especially names and Urdu words.",
    ],
    source_name: SOURCE,
    published_at: d(14, 10),
  },
  {
    slug: "demo-interview-breakdown-fashion-creator-clothing-label",
    title: "A fashion creator on turning followers into a clothing label",
    excerpt:
      "Followers liked the outfits. Would they pay for them? A creator explains how they found out before spending much.",
    content: `${NOTE}

## Who is talking

A fashion creator who launched a small clothing label for their own audience. The lessons below are paraphrased from a conversation about the first collection.

## The five lessons

1. **Test with a pre-order.** They showed the designs first and made only what people ordered. No unsold stock.
2. **Start with three pieces, not thirty.** A small range was easier to make well and easier to explain.
3. **Sizes cause most returns.** A clear size guide, with real measurements, cut complaints sharply.
4. **Show the making.** Videos of fabric, stitching and mistakes built more trust than polished shoots.
5. **Keep the content going.** When they stopped posting to run the label, sales dropped. The audience is the shop window.

## Try this week

Ask your followers one question: which of these three pieces would you actually buy? Count the answers before you make anything.`,
    content_type: "interview_breakdown",
    category: "creator-businesses",
    geography: "middle_east",
    creator_type: "creator_business",
    why_it_matters:
      "Clothing is one of the first products Pakistani creators think of. A pre-order lets you test the idea without risking your savings.",
    key_takeaways: [
      "Take orders before you make anything.",
      "A small first range is easier to do well.",
      "Keep posting. Your content is what sells the product.",
    ],
    source_name: SOURCE,
    published_at: d(12, 10),
  },
  {
    slug: "demo-interview-breakdown-finance-educator-simple-urdu",
    title: "A finance educator on explaining money in simple Urdu",
    excerpt:
      "Money advice is full of hard words. One educator built an audience by removing them.",
    content: `${NOTE}

## Who is talking

An educator who explains saving, budgeting and investing in everyday Urdu. The lessons below are paraphrased from a conversation about making a hard subject feel easy.

## The five lessons

1. **Use the words people use at home.** If a term needs explaining, they explain it once, with an example from daily life.
2. **One idea per video.** A video that tries to cover everything teaches nothing.
3. **Use real, small numbers.** Examples built around a normal monthly salary land better than big, distant figures.
4. **Say what you do not know.** Admitting limits made viewers trust the rest.
5. **Never promise returns.** They explain how things work, and leave the decision to the viewer.

## Try this week

Take the hardest word in your next video. Explain it the way you would to a younger cousin, in two sentences.`,
    content_type: "interview_breakdown",
    category: "growth-audience",
    geography: "pakistan",
    creator_type: "educator",
    why_it_matters:
      "There is a large audience in Pakistan that wants useful knowledge in plain Urdu. Being clear is a real advantage.",
    key_takeaways: [
      "Explain hard words once, with an everyday example.",
      "Teach one idea per video.",
      "Be honest about what you do not know, and never promise results.",
    ],
    source_name: SOURCE,
    published_at: d(10, 10),
  },
];
