import { NOTE, SOURCE, d, type DemoArticle } from "../shared";

/**
 * VOICE TRIALS. On 30 November 2026 the owner asked to see one case study
 * written three ways before choosing a house voice:
 *   1. in the style of Colin and Samir. CHOSEN on 1 December 2026; it is now
 *      the listed article in case-studies.ts.
 *   2. in the style of Ali Abdaal (below)
 *   3. a blend of an Axios-style editor and a Colin and Samir-style writer
 *      (below)
 * Versions 2 and 3 are reachable by link only: they are kept out of the
 * homepage, section pages and "more" lists so each section still shows ten
 * pieces. The facts are the same in all three. Nothing is attributed to the
 * people whose style is being borrowed. Delete this file when the owner no
 * longer needs the comparison.
 */

const V1 = "/articles/demo-case-study-coding-teacher-two-languages";
const V2 = "/articles/demo-case-study-coding-teacher-two-languages-v2";
const V3 = "/articles/demo-case-study-coding-teacher-two-languages-v3";

/** The line at the top of each version that links to the other two. */
export const versionLinks = (current: 1 | 2 | 3) => {
  const names = ["Colin and Samir style (chosen)", "Ali Abdaal style", "Axios and Colin and Samir blend"];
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
    title: "One course, two languages: what a coding teacher learned by teaching it twice",
    excerpt:
      "Recording a whole course again in a second language sounds like double the work. For one teacher it built a second audience, and a second business.",
    content: `${NOTE}

${versionLinks(3)}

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
    why_it_matters:
      "Good skills teaching in Urdu and regional languages is far rarer than in English. For a Pakistani educator, the second language is where the open space is, and where a course priced in rupees can find its buyers.",
    key_takeaways: [
      "Subtitles and dubbing are cheaper, but only recording again sounds like teaching.",
      "Keep technical words in English and explain each one once, simply.",
      "Judge the second language by finishing and questions, not by views.",
      "The two audiences earn differently: one through ads, one through paid courses.",
    ],
  },
];
