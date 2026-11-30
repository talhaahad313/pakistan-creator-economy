import { NOTE, SOURCE, d, type DemoArticle } from "../shared";

/**
 * VOICE TRIALS (30 November 2026). The owner asked to see the same case study
 * written three ways before choosing a house voice:
 *   1. a blend of an Axios-style editor and a Colin and Samir-style writer
 *      (the listed article, in case-studies.ts)
 *   2. in the style of Ali Abdaal (below)
 *   3. in the style of Colin and Samir (below)
 * Versions 2 and 3 are reachable by link only: they are kept out of the
 * homepage, section pages and "more" lists so each section still shows ten
 * pieces. The facts are the same in all three. Nothing is attributed to the
 * people whose style is being borrowed. Delete this file once a voice is
 * chosen.
 */

const V1 = "/articles/demo-case-study-coding-teacher-two-languages";
const V2 = "/articles/demo-case-study-coding-teacher-two-languages-v2";
const V3 = "/articles/demo-case-study-coding-teacher-two-languages-v3";

/** The line at the top of each version that links to the other two. */
export const versionLinks = (current: 1 | 2 | 3) => {
  const names = ["Axios and Colin and Samir blend", "Ali Abdaal style", "Colin and Samir style"];
  const links = [V1, V2, V3]
    .map((href, i) => (i + 1 === current ? `**Version ${i + 1}: ${names[i]}**` : `[Version ${i + 1}: ${names[i]}](${href})`))
    .join(" · ");
  return `Same story, three voices: ${links}`;
};

const shared = {
  content_type: "case_study",
  category: "growth-audience",
  geography: "south_asia",
  creator_type: "educator",
  source_name: SOURCE,
  published_at: d(15, 13),
} as const;

export const TRIALS: DemoArticle[] = [
  {
    ...shared,
    slug: "demo-case-study-coding-teacher-two-languages-v2",
    title: "Why one teacher recorded their whole course twice, and the lesson I took from it",
    excerpt:
      "The hard option felt like double the work. It turned out to be the only one that worked. I think that is true more often than we would like.",
    content: `${NOTE}

${versionLinks(2)}

I came across a story recently that I have not been able to stop thinking about.

A coding teacher had a channel doing well in English. Good views, kind comments, steady growth. By any normal measure, it was working.

But one message kept showing up from students at home. They could follow the code. They just could not follow the explanation.

And here is the bit I find genuinely interesting. Instead of adding subtitles and moving on, the teacher recorded the entire course again in the local language. Every lesson. From scratch.

My first reaction was: that sounds exhausting. My second was: I think there is something in here for all of us.

So here are the three things I took away.

## 1. The easy option is usually the one that does not work

There were three ways to do this.

- **Subtitles.** Quick and cheap. But a beginner cannot really read subtitles and type code at the same time.
- **Dubbing.** A new voice over the old video. Fast, but it tends to sound stiff.
- **Recording again.** By far the most work.

The teacher picked the third. And I think the reason is simple: it was the only one that actually solved the student's problem.

I notice this in my own work all the time. When something is not landing, I reach for the quick fix. A better title. A shorter intro. It rarely helps, because the real problem sits deeper.

**A question worth asking:** what problem is my audience actually having, and am I solving that, or just the easy version of it?

## 2. Teach, do not translate

Here is my favourite detail. The first attempt was a word-for-word translation of the English script. It sounded like someone reading aloud. So the teacher threw it away and explained each idea fresh, the way you would to a friend sitting beside you.

They also kept the technical words in English. Variable, function, loop. Students will meet those words in job adverts and error messages, so they need them. Each word just gets a plain explanation the first time.

I love this, because it is such a good reminder of what teaching really is. It is not passing on information. It is meeting someone where they are.

## 3. Measure what matters, not what is loud

For months, the new channel looked like the weaker one. It grew more slowly. If you only looked at views, you would have called it a mistake.

But the teacher looked at different things:

- **Are people finishing the lessons?**
- **What are they asking in the comments?** "What is this?" means confusion. "How do I do the next thing?" means progress.
- **Are they coming back?**

On finishing and on questions, the local-language channel was clearly ahead.

There is a money side to this too. The English channel reaches viewers in many countries, where advertisers usually pay more. The local-language channel earns less from ads, but its viewers are the ones most likely to pay for a course priced for them. So it is really two small businesses built from one set of lessons.

## A small experiment to try

You do not need to redo everything. I would treat it as an experiment.

1. Pick your five best pieces of work.
2. Remake them for the audience you are not reaching. Explain them fresh.
3. Give it one month.
4. Look at finishing, questions and returning viewers. Not views.

If it works, brilliant. If it does not, you have lost a few weekends and learned something real.

The thing that stays with me is this. The hard option felt like double the work. In the end it was the only one that worked. I suspect that is true more often than we would like.

What is the "record it again" in your own work?`,
    why_it_matters:
      "Good skills teaching in Urdu and regional languages is far rarer than in English. For a Pakistani educator, the second language is where the open space is.",
    key_takeaways: [
      "The quick fix often solves the easy version of the problem, not the real one.",
      "Teaching again works. Translating the script does not.",
      "Judge the result by finishing and questions, not by views.",
      "Treat it as a one-month experiment with your five best pieces.",
    ],
  },
  {
    ...shared,
    slug: "demo-case-study-coding-teacher-two-languages-v3",
    title: "This coding teacher built two channels from one course. Here is the playbook.",
    excerpt:
      "The channel was working, just not for the students it was made for. The fix became a second business. We break down how.",
    content: `${NOTE}

${versionLinks(3)}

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
    why_it_matters:
      "While most creators compete in English, good teaching in Urdu and regional languages is still rare. For a Pakistani educator that is open ground, and a ready market for a course priced in rupees.",
    key_takeaways: [
      "One set of lessons can serve two markets if you teach it again, not translate it.",
      "Views are the wrong scoreboard. Watch finishing, questions and return visits.",
      "English earns through ads. The local language earns through paid products.",
      "Test with five videos for thirty days before building the rest.",
    ],
  },
];
