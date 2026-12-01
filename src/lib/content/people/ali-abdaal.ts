import type { FileArticle } from "../../demo/shared";
import { thumb, when, whoBox, yt } from "../helpers";

/**
 * Real stories about Ali Abdaal. Researched on 1 December 2026.
 * Every money figure is his own: said in an interview or published by him.
 * None is audited, and the stories say so. The interviews were read from
 * YouTube's automatic captions, so nothing is quoted.
 */

const LINKS = {
  youtube: "https://www.youtube.com/@aliabdaal",
  website: "https://aliabdaal.com/",
  newsletter: "https://aliabdaal.com/newsletter/",
  instagram: "https://www.instagram.com/AliAbdaal/",
};

const WHO = whoBox(
  "Who is Ali Abdaal?",
  "Ali Abdaal is a former doctor who became a YouTuber and author, with about 6.7 million subscribers in December 2026. He was born in Karachi, grew up in Lesotho and the UK, and studied medicine at Cambridge. He wrote the book Feel-Good Productivity and teaches people to build online businesses.",
  [
    ["YouTube", LINKS.youtube],
    ["Website", LINKS.website],
    ["Newsletter", LINKS.newsletter],
    ["Instagram", LINKS.instagram],
  ],
);

const SRC = {
  liftOff: yt("aK773kfKUsQ"),
  moneywise: yt("Azer0Apmje0"),
  colinAndSamir: yt("NcYt79DjNwY"),
  income2022: yt("KvDHMeJJ_cY"),
  about: "https://aliabdaal.com/about/",
  channel: "https://www.youtube.com/@aliabdaal/about",
  sixYears: "https://aliabdaal.com/newsletter/6-years-of-sunday-snippets/",
  penguin: "https://www.penguin.co.uk/books/446560/feel-good-productivity-by-abdaal-ali/9781529159394",
};

export const ALI_ABDAAL: FileArticle[] = [
  {
    slug: "ali-abdaal-lift-off-where-the-money-comes-from",
    title: "Ali Abdaal says his business makes about $5 million a year. Only a small part comes from YouTube adverts.",
    excerpt:
      "In an interview from October 2026 he broke down where the money comes from, what it costs to run, and why the big profits stopped feeling exciting.",
    content: `If a channel has almost seven million subscribers, how much of the money comes from YouTube?

Less than you would think. In October 2026, [Ali Abdaal](${LINKS.youtube}) went through his numbers in an interview, and the adverts on his videos turned out to be one of the smallest parts.

${WHO}

## The conversation

The episode is called "Ali Abdaal: After 10 Years on YouTube, This Is What Comes Next". It was published on 28 October 2026 on Lift Off, a show hosted by Aman Manazir, and runs for about 1 hour 15 minutes. Ali mentions that the host once took his course on YouTube.

We worked from the automatic captions on the video. Everything below is paraphrased. These are not his exact words, and every figure is his own.

## What he said

1. **About $5 million a year.** He said the business has made roughly that much every year since 2021.
2. **Most of it is courses.** By his account, about $3.5 million comes from courses, about $1 million from sponsors and about $300,000 from YouTube's adverts.
3. **Courses pay now. Software might pay later.** He described courses as money that arrives today but a business nobody would buy, with a life of a few years. He also owns part of a software company that makes apps. He sees that as the part that could bring in steady income, or be sold one day.
4. **It costs more than $2 million a year to run.** That means the business has to make $2 million before he earns anything. He compared it to a hamster wheel that spins faster with every person he hires.
5. **The big profits stopped being exciting.** The first two years of making more than $1 million in profit were a thrill, he said. After that, chasing a bigger number felt hollow. Money made him happier mostly by removing things he did not enjoy.
6. **He had a slump, then found a new goal.** For about half of 2025 he questioned why he was still pushing. He came out of it wanting to build an online business school, and expects to work on it for ten years.
7. **He wants his team in the room.** He has an office in Hong Kong. For people who work closely with him, he said he would choose someone slightly less skilled who is there in person over the best person working remotely.
8. **Three reasons to make a video.** He sorts ideas by what they are for: how the video feels, how many people will watch, and how useful it is to the viewer and to the business.

## By the numbers

His own figures, as he gave them in October 2026.

- **About $5 million →** what the business makes in a year
- **About $3.5 million →** the part that comes from courses
- **About $300,000 →** the part that comes from YouTube's adverts
- **More than $2 million →** yearly costs
- **About 300 →** students who have joined his newest programme

## Our take

Look at the second point again. By his figures, YouTube's adverts bring in about six dollars of every hundred the business makes.

That is the pattern we keep finding. [Colin and Samir](/articles/colin-and-samir-do-not-count-youtube-ad-money-in-their-budget) do not count ad money in their budget. [MrBeast's videos lose money](/articles/mrbeast-case-study-videos-lose-money-chocolate-makes-it), and his chocolate is where the profit is. The channel is how people find you. The business is what you sell them.

We also think point four deserves more attention than it gets. A $5 million business that costs $2 million to run has to earn $2 million before he keeps anything. He admits that is a little stressful, though he says the business has never made him anxious. He also says chasing bigger profits began to feel hollow. Not many creators at his size say so in public.

## Steal this

1. Work out **what share of your income** comes from platform adverts. If it is nearly all of it, that is your risk.
2. Before each video, decide which of the three it is for: **feel, reach or usefulness**.
3. Before you hire, ask what it does to **the amount you must earn each month**.

In the same interview he said what separates the students who make it: they start with something they already know, sell something people actually want, and do not stop.

## Watch the full interview

${SRC.liftOff}

## Sources

- ["Ali Abdaal: After 10 Years on YouTube, This Is What Comes Next"](${SRC.liftOff}), Lift Off with Aman Manazir, 28 October 2026
- [His YouTube channel](${SRC.channel}), checked 1 December 2026
- [His own account of his background](${SRC.about}), read 1 December 2026`,
    content_type: "interview_breakdown",
    category: "monetisation",
    geography: "global",
    creator_type: "educator",
    is_demo: false,
    why_it_matters:
      "A creator with millions of subscribers says adverts are a small part of his income. The lesson is the same at any size, and matters most where advert rates are low: build something to sell.",
    key_takeaways: [
      "By his account the business makes about $5 million a year.",
      "About $3.5 million of that comes from courses.",
      "YouTube's adverts bring in about $300,000.",
      "Costs are more than $2 million a year.",
    ],
    source_name: "Lift Off with Aman Manazir",
    source_url: SRC.liftOff,
    original_published_at: "2026-10-28",
    featured_image: thumb("aK773kfKUsQ"),
    featured_image_alt: "Preview image of Ali Abdaal on Lift Off with Aman Manazir",
    featured_image_credit: "preview of the video, Lift Off with Aman Manazir on YouTube",
    published_at: when(2026, 12, 1, 1),
  },
  {
    slug: "ali-abdaal-case-study-doctor-to-five-million-dollar-business",
    title: "Ali Abdaal's first 65 videos earned $2.27. How did a junior doctor turn that into a business?",
    excerpt:
      "He kept his hospital job for two years, taught what he already knew, and built his own course. Then he hired too fast. His own numbers tell the story.",
    content: `What would you do if your first 65 videos earned you $2.27?

That is what [Ali Abdaal](${LINKS.youtube}) says YouTube paid him in 2017. Five years later, by his own published figures, the business around his channel took in $4.6 million. Let's break it down.

${WHO}

## The move

1. **He started a business as a student.** While studying medicine from 2012, he ran a small company that helped other students get into medical school. He says it helped pay for his degree.
2. **He started YouTube to promote it.** That was the summer of 2017. By his account, it took 52 videos in six months to reach 1,000 subscribers.
3. **He kept his job.** He worked for two years as a junior doctor in England's National Health Service while the channel grew.
4. **He taught what he already knew.** His early videos were study tips and advice for medical students. In September 2019 he began teaching classes on Skillshare, a website that pays teachers when people watch their lessons.
5. **He built a course of his own.** In late 2020 he launched a live course on how to make YouTube videos alongside a job. He has said he hoped for about 10 sign-ups and got about 350.
6. **Then he left medicine.** He took a break in August 2020 and decided in 2021 not to go back.
7. **He wrote a book.** Feel-Good Productivity came out in December 2023. Its publisher says it has sold more than 400,000 copies.

## The part nobody tells you

The growth nearly broke the business.

In an interview with Colin and Samir in August 2023, he said his team went from about 8 full-time people to 18 in roughly a month. He called it a terrible idea. He hired four writers and ended up making half as many videos.

The numbers show it. By his own figures, costs rose from about $1.5 million in 2021 to about $2.5 million in 2022. Revenue went up, and profit went down.

In the same year, he says, Skillshare changed how it pays teachers, and his income from it halved overnight.

In 2023 he made the team smaller and gave up his London office.

## The scoreboard

These are his own published figures, in US dollars, from a video he released in January 2023. They are not audited.

- **2017 →** $2.27, from 65 videos
- **2018 →** $24,615
- **2019 →** about $130,000
- **2020 →** $1.2 million
- **2021 →** $4.05 million
- **2022 →** $4.6 million, with costs of about $2.5 million

In October 2026 he said the business has made roughly $5 million a year since then, with costs of more than $2 million.

## The business model

In 2022, by his own breakdown, the money came from many places:

- **Live courses →** about $1.76 million
- **Skillshare →** about $778,000
- **YouTube's adverts →** about $653,000
- **Sponsors on his videos →** about $599,000
- **Affiliate links →** about $236,000. An affiliate link pays you a small cut when someone buys through it.

The biggest part was the course he owned. That was deliberate. He told Colin and Samir that when his Skillshare income got close to $1 million a year, he decided it was not safe to depend on it, and set a goal: at least half of his income should come from products he owns.

By October 2026 he had gone further. He said courses then made up about $3.5 million of the $5 million.

## Our take

We think the most useful number in this story is the smallest one. Sixty-five videos. Two dollars and twenty-seven cents.

Most people would have stopped. He could keep going because he was not relying on it. He had a job, and he was making videos about something he already knew well.

The second lesson is the Skillshare one. Income from someone else's platform can halve overnight, and his did. The course he owned was the part nobody could change for him.

And the third is the hiring. More people did not mean more videos. It meant fewer.

## Run the play

1. **Keep your job** while the channel is small. It buys you time.
2. **Teach what you already know.** Your degree, your trade or your job is a topic.
3. Aim to earn at least half your income from **something you own**.
4. **Earn the money first, then hire.** He says start people as freelancers.

## Watch: his own breakdown of the numbers

${SRC.income2022}

## Sources

- ["How Much Money I Made as a YouTuber & Entrepreneur (2022)"](${SRC.income2022}), Ali Abdaal on YouTube, 5 January 2023
- ["An Honest Conversation with Ali Abdaal"](${SRC.colinAndSamir}), The Colin and Samir Show, 14 August 2023
- ["Ali Abdaal: After 10 Years on YouTube, This Is What Comes Next"](${SRC.liftOff}), Lift Off with Aman Manazir, 28 October 2026
- ["Ali Abdaal Doesn't Need $100,000,000."](${SRC.moneywise}), Moneywise, 2 September 2025
- [His own account of his background](${SRC.about}) and [his newsletter of 16 April 2024](${SRC.sixYears})
- [Penguin's page for Feel-Good Productivity](${SRC.penguin}), read 1 December 2026`,
    content_type: "case_study",
    category: "creator-businesses",
    geography: "global",
    creator_type: "educator",
    is_demo: false,
    why_it_matters:
      "Doctors, engineers and teachers in Pakistan have knowledge people want. This is a model for turning a profession into a channel without quitting first.",
    key_takeaways: [
      "By his account, his first 65 videos earned $2.27.",
      "He kept his hospital job for two years while the channel grew.",
      "His own course became the largest part of his income.",
      "He says hiring too fast raised costs and cut the number of videos.",
    ],
    source_name: "Ali Abdaal on YouTube",
    source_url: SRC.income2022,
    original_published_at: "2023-01-05",
    featured_image: thumb("KvDHMeJJ_cY"),
    featured_image_alt: "Preview image of the video How Much Money I Made as a YouTuber and Entrepreneur by Ali Abdaal",
    featured_image_credit: "preview of the video, Ali Abdaal on YouTube",
    published_at: when(2026, 12, 1, 0),
  },
];
