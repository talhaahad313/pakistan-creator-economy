import { NOTE, QA_NOTE, SOURCE, d, type DemoArticle } from "../shared";

/**
 * Ten sample interviews in the house style: a "Q&A:" headline, a short
 * introduction, bold questions with answers, "Our take", "Steal this". The
 * guests are illustrative, so the answers are sample text and every piece
 * says so on the page (QA_NOTE). A real Q&A names the guest, links the
 * interview and uses only the guest's actual words.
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
    title: "Q&A: A YouTube educator on pricing a first course",
    excerpt:
      "They priced their first course far too low. We asked what went wrong, and how they would do it again.",
    content: `${NOTE}

Almost every educator we talk to tells the same story about their first course. They made it cheap, to be safe. Then they regretted it.

This teacher spent years making free tutorials before selling anything. We asked about that first launch, and what the price taught them.

${QA_NOTE}

**How did you pick the price for your first course?**

Badly. I chose a number low enough that nobody could complain. I thought a low price would make people trust me. It did the opposite.

**What went wrong?**

People did not take it seriously. They bought it and never opened it. Fewer students finished than I expected, and the ones who paid least asked for the most.

**What do you say now, when someone asks what the course is?**

I stopped selling hours. "Twenty hours of video" means nothing. Now I say what you will be able to do at the end. "Build your first app in four weeks." People can put a value on that.

**You have viewers at home and abroad. How do you price for both?**

Two prices. One in rupees for students here, one in dollars for viewers abroad. Same course, same support. It felt strange at first. It is simply fair.

**How do you raise the price without upsetting people?**

Slowly, and I always say why. Each round adds something, like feedback or a community, and the price goes up with it. Nobody minds paying more for more.

## Our take

We think the instinct to price low comes from a good place. You do not want to take advantage of your audience. But a very low price sends a signal you did not mean to send: this is not worth much.

The real fix is not a higher number. It is a clearer promise. Once you can say exactly what a student will be able to do, the price stops feeling like a guess.

## Steal this

1. Finish this sentence: **"After this course, you will be able to..."**
2. If you cannot finish it, the course is not ready to sell.
3. Test it on a **small first group** before a big launch.`,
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
    title: "Q&A: A brand manager on what they check before signing a creator",
    excerpt:
      "It is not your follower count. We asked the person who actually makes the decision what they look at.",
    content: `${NOTE}

Creators spend a lot of time guessing what brands want. So we asked one.

This brand manager works at a consumer company and decides which creators the brand hires. We wanted to know what really happens on their side of the email.

${QA_NOTE}

**What is the first thing you look at?**

Not followers. I look at who is following. If your audience is the people who buy our product, you are interesting to me, even if the number is small. A big audience of the wrong people is no use.

**How do you tell if an audience is real?**

I read the comments. Are people actually talking, or is it rows of emojis? Real questions and real replies tell me more than any statistic you send.

**How far back do you scroll?**

About five posts. Nobody goes back a year. If your recent work is weak, I stop there, however good the old videos were.

**What makes you work with someone a second time?**

Speed and clarity. Creators who reply within a day, with a price and dates, get booked again. I have lost count of the good creators I gave up on because they took a week to answer.

**What do most creators never do?**

Send results. A short report after the campaign makes me look good in front of my boss. I remember the people who do that.

## Our take

We found this strangely comforting. Almost nothing on this list is about being famous. It is about being the right fit, and being easy to work with.

That is good news if you are small. You cannot fix your follower count this week. You can fix your reply time today.

## Steal this

1. Look at your **last five posts** as if you were a stranger. Would you hire this person?
2. Fix or replace the weakest one.
3. After your next campaign, send a **short results note** without being asked.`,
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
    title: "Q&A: A food vlogger on filming everything alone with one phone",
    excerpt:
      "No crew, no camera bag. We asked a street-food vlogger how a single phone became enough.",
    content: `${NOTE}

There is a belief that you need a proper camera before you can start. We wanted to talk to someone who proves it wrong every week.

This food vlogger films, edits and posts every video alone, on one phone. We asked how they make it work.

${QA_NOTE}

**If you could only upgrade one thing, what would it be?**

Sound. I bought a small clip-on microphone and it changed everything. Viewers forgive a shaky picture. They will not sit through bad sound.

**What do you film first when you arrive?**

The food. Steam and sizzle last a few seconds, so I catch them straight away. I talk to the camera afterwards, when nothing is going cold.

**How do you film in a busy shop without causing trouble?**

I ask. A quick, friendly question to the owner gets me better shots and no arguments. Most people say yes when you ask first.

**When do you edit?**

The same day, on the phone. If I wait a week, it starts to feel like homework. Same day keeps it light.

**How do you make your videos feel like yours?**

I repeat myself on purpose. Same opening line, same order of shots. People recognise the video in the first two seconds, before they see my name.

## Our take

We think gear is the most common reason people give for not starting, and the least true. This is a full-time-quality channel made with what is already in your pocket.

What is doing the work here is habit, not equipment. Sound first. Edit the same day. Repeat one style until people know it.

## Steal this

1. Film one short video with a single rule: **sound first**.
2. Stand close, find a quiet corner, and **listen back before you leave**.
3. Edit it **today**, not next week.`,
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
    title: "Q&A: A gaming streamer on building a community that pays",
    excerpt:
      "Views pay a little. A few hundred loyal members pay the rent. We asked a streamer how they built the second thing.",
    content: `${NOTE}

Most creators think about growth as one number going up. This streamer thinks about it differently.

Their income comes mostly from paying members, not from adverts. We asked how you turn people who watch into people who stay.

${QA_NOTE}

**What is the first thing you did that worked?**

I learned names. When a regular joins the stream, I say hello to them by name. It sounds tiny. People stay where they feel known.

**What do members actually get for their money?**

Small things that are real. Early access, a private chat, one game night a month. Nothing fancy. It only has to feel like it is for them.

**How important is a schedule?**

It is everything. Same days, same time. My viewers plan their evenings around the stream. If I moved it around, they would find something else to do.

**You let members help run things. Why?**

Because I cannot be everywhere. A few trusted members became moderators, the people who keep the chat friendly. They care about the place as much as I do.

**What mistake did you make early on?**

Chasing every new game. It brought in new viewers who left as soon as the next game came out. When I stuck with a few games, people stayed.

## Our take

We talk to a lot of creators who are stressed about views. This is a useful reset. A few hundred people who pay every month are worth more, and feel better, than a huge crowd passing through.

Notice how unglamorous the method is. Names, a timetable, a private chat. Community is mostly just turning up when you said you would.

## Steal this

1. Pick **one small thing** only your most loyal viewers will get this month.
2. Tell them about it **by name**.
3. Fix your **days and time**, and keep them for a month.`,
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
    title: "Q&A: A newsletter writer on reaching the first thousand readers",
    excerpt:
      "No adverts, no tricks. We asked a writer about the slow, simple steps that got them to a thousand.",
    content: `${NOTE}

Everyone wants to know how to get to a thousand readers. The honest answer is usually boring, and that is why we like it.

This writer sends a weekly email on one narrow subject. We asked them to walk us through the first year.

${QA_NOTE}

**How did you choose what to write about?**

I picked a subject smaller than felt safe. A broad topic would have put me up against everybody. A narrow one let me be the person for that one thing.

**Where did your first readers come from?**

I asked them. Friends, colleagues, old classmates, one message at a time. The first fifty did not find me. I went and found them.

**How strict are you about sending?**

Very. Same day every week. After a few months, readers expected it. A couple even wrote to me when it was late, which told me it mattered to them.

**How do you know what to write next?**

I end every email with one question. The replies tell me what people want. I rarely have to guess.

**What helped you grow that people do not expect?**

Being useful to other writers. When I shared someone else's newsletter, they often shared mine back. Nobody grows alone.

## Our take

We think the first fifty readers are the part people skip. They want a growth trick, when what works is sending fifty personal messages.

It is slow. It is also the only stage where you can talk to every single reader, and those conversations shape everything after.

## Steal this

1. Write down the **fifty people** who would truly want your first email.
2. Send it to them **one by one**.
3. End it with **one question**, and read every reply.`,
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
    title: "Q&A: A talent manager on when a creator actually needs one",
    excerpt:
      "Most creators hire a manager too early or too late. We asked a manager how to tell which one you are.",
    content: `${NOTE}

"Do I need a manager?" is one of the questions we hear most. So we asked someone who is one.

A talent manager handles brand deals, contracts and scheduling for creators, in return for a share of the income. This one looks after a small group. We asked for the honest answer.

${QA_NOTE}

**When does a creator really need a manager?**

When unanswered messages are costing you money. If you are missing or delaying brand emails every week, you need help. That is the sign.

**And when is it too early?**

Before the deals exist. I cannot create demand out of nothing. If brands are not writing to you yet, you are better off learning to do it yourself. You will understand your own business far better.

**What should a creator ask before signing with a manager?**

How many creators I look after. If the answer is a big number, you will be at the back of the line. Then ask who actually replies to your messages, me or an assistant.

**What should they look for in the contract?**

The exit. How long are you tied in? What happens to deals that are half-done if you leave? People read the percentage and skip the ending.

**What does a good manager do that creators do not expect?**

Says no for you. Turning down the wrong brand protects your name. It is the most valuable thing I do, and nobody sees it.

## Our take

We like how plain this is. A manager is not a sign you have made it. A manager is someone you hire to solve one specific problem: too many deals, not enough hours.

If you do not have that problem yet, a manager cannot fix it. And if you do, the contract's ending matters more than its percentage.

## Steal this

1. Count the **brand messages** you got last month.
2. Count how many you answered **within two days**.
3. If you are missing most of them, start asking around. If not, **wait**.`,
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
    title: "Q&A: A video editor on using AI without losing your own voice",
    excerpt:
      "AI can cut hours from editing. It can also make every video sound the same. We asked an editor where the line is.",
    content: `${NOTE}

Every creator we know is asking the same thing about AI: how much of this should I hand over?

This video editor now runs their own channel and uses AI tools every day. We asked what they give to the machine, and what they keep.

${QA_NOTE}

**What do you let AI do?**

The boring jobs. Captions, cutting out silences, sorting clips. Those save me hours and nobody watching can tell.

**What do you never hand over?**

The writing. I tried scripts written by AI and they sounded like everybody else. My viewers felt it before I did. The comments went quiet.

**Where does AI still get things wrong?**

Captions. Names, numbers, and especially Urdu words. I check every line. A wrong name in a caption is embarrassing, and it stays there forever.

**Do you tell viewers when you use it?**

When it matters, yes. If a voice or an image is made by AI, I say so. Trust takes years to build and one video to lose.

**What would you tell someone who is just starting with these tools?**

Learn one tool properly. I wasted months trying ten of them. One tool you know well beats ten you half understand.

## Our take

We think this is the clearest rule we have heard on AI: hand over what nobody notices, keep what people came for.

Viewers do not follow you for your captions. They follow you for how you think and how you sound. That is the one part a tool makes worse, not better.

## Steal this

1. Name the **most boring part** of your editing.
2. Find **one tool** for only that job.
3. **Time it.** If it does not save you real time, drop it.`,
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
    title: "Q&A: A fashion creator on turning followers into a clothing label",
    excerpt:
      "Followers liked the outfits. Would they pay for them? We asked a creator how they found out without betting their savings.",
    content: `${NOTE}

A like is free. A purchase is not. That gap is where a lot of creator products fail.

This fashion creator launched a small clothing label for their own audience. We asked how they tested the idea before spending real money.

${QA_NOTE}

**How did you know people would actually buy?**

I did not, so I asked them to prove it. I showed the designs first and only made what people ordered. That is a pre-order. No unsold boxes in my bedroom.

**How big was the first collection?**

Three pieces. I wanted thirty. Three was easier to make well, and much easier to explain in one video.

**What caused the most problems?**

Sizes. Almost every return was a sizing issue. Once I posted a proper guide with real measurements, the complaints dropped right away.

**What kind of content sold the clothes?**

The messy kind. Fabric, stitching, the samples that went wrong. People trusted that far more than polished photo shoots.

**What surprised you most?**

When I stopped posting to run the label, sales fell. I had thought the business was the clothes. The business is the audience. The content is the shop window.

## Our take

We think the pre-order is the most underused tool creators have. It turns "would you buy this?" into "you have bought this", before a single thing is made.

And that last answer is the real lesson. The moment you treat content as a distraction from the product, the product stops selling.

## Steal this

1. Show your followers **three pieces** and ask which one they would actually buy.
2. **Count the answers** before you make anything.
3. Take **orders first**, then produce.`,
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
    title: "Q&A: A finance educator on explaining money in simple Urdu",
    excerpt:
      "Money advice is full of hard words. We asked an educator who built an audience by taking them out.",
    content: `${NOTE}

Money is one of those subjects that makes people feel stupid. Most of that is the vocabulary, not the ideas.

This educator explains saving, budgeting and investing in everyday Urdu. We asked how they make a hard subject feel easy.

${QA_NOTE}

**What is your rule for language?**

I use the words people use at home. If I need a difficult term, I explain it once, with an example from daily life. After that I can use it freely.

**How much do you try to cover in one video?**

One idea. Only one. A video that tries to cover everything teaches nothing. People remember a single clear thought.

**How do you choose your examples?**

I keep the numbers small and familiar. An example built around a normal monthly salary lands far better than huge figures nobody can picture.

**What do you do when you do not know something?**

I say so. I used to worry it would make me look weak. It did the opposite. People trusted everything else more.

**Is there anything you refuse to do?**

Promise returns. I explain how things work and I leave the decision to the viewer. I am a teacher, not their adviser.

## Our take

We think being clear is badly underrated as a skill. Anyone can make a subject sound complicated. Making it sound simple takes real understanding.

There is also a quiet business point here. The audience for plain, useful Urdu is enormous, and very few people serve it well. Simple is not the small market. It is the big one.

## Steal this

1. Take the **hardest word** in your next video.
2. Explain it the way you would to a **younger cousin**, in two sentences.
3. Cut the video down to **one idea**.`,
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
