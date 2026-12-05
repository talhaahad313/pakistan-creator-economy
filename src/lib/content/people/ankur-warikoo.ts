import type { FileArticle } from "../../demo/shared";
import { thumb, when, whoBox, yt } from "../helpers";

/**
 * Real story about Ankur Warikoo and the business behind his YouTube channel,
 * "warikoo". Researched on 1 to 5 December 2026; the fact sheet is in
 * research/dossiers/ankur-warikoo.md.
 * Every figure is his own claim or a named outlet's, with its date. Most
 * rupee figures come from YouTube's automatic captions, which drop or merge
 * digits, so they are rounded and each one is dated. Nothing is quoted. The
 * company has published no accounts. Uncertain figures are marked in the text.
 */

const LINKS = {
  youtube: "https://www.youtube.com/@warikoo",
  website: "https://ankurwarikoo.com",
  newsletter: "https://warikoo.substack.com",
  x: "https://x.com/warikoo",
  webveda: "https://www.webveda.com",
};

const WHO = whoBox(
  "Who is Ankur Warikoo?",
  "Ankur Warikoo is an Indian entrepreneur, educator, author and YouTuber. His channel, warikoo, had 7.19 million subscribers when we checked on 5 December 2026. He says his company, Zaan WebVeda, is owned by him and his wife, has no outside investors and has been profitable from the start.",
  [
    ["YouTube", LINKS.youtube],
    ["Website", LINKS.website],
    ["Newsletter", LINKS.newsletter],
    ["X", LINKS.x],
    ["WebVeda", LINKS.webveda],
  ],
);

const SRC = {
  shutdown: yt("idlYDraO3WM"),
  income2024: yt("cEeLdEx-jYE"),
  income2025: yt("0EAHy8ZrvT8"),
  income2021: yt("AKsGnju472s"),
  income2022: yt("OQ1CkwbUROQ"),
  brand2023: yt("ZwK-wwjaJh4"),
  shantanu: yt("7TSJO9Rfbds"),
  scaler: yt("DkPJJC-b9Q4"),
  isv: yt("Oo0YbJ6b5sM"),
  salary2024:
    "https://www.businesstoday.in/latest/trends/story/i-draw-a-salary-of-ankur-warikoo-reveals-how-much-he-earns-annually-453452-2024-11-12",
  income2024Report:
    "https://www.businesstoday.in/latest/trends/story/this-is-how-much-ankur-warikoo-earned-in-2024-influencer-reveals-income-from-youtube-instagram-5-other-streams-461232-2025-01-17",
  shutdownReport:
    "https://www.businesstoday.in/latest/trends/story/makes-no-sense-to-continue-ankur-warikoo-shuts-down-profitable-rs100-crore-courses-business-531869-2026-05-17",
  nearbuy: "https://www.outlookbusiness.com/the-big-story/lead-story/mistakes-maketh-a-warikoo-6639",
};

export const ANKUR_WARIKOO: FileArticle[] = [
  {
    slug: "ankur-warikoo-case-study-how-he-earns-and-why-he-shut-his-courses",
    title: "Ankur Warikoo says his courses made ₹100 crore. Then he turned them into a subscription.",
    excerpt:
      "Ankur Warikoo publishes what his company earns, year by year. We went through his videos, his interviews and the business press to see where the money came from, and why he stopped selling single courses in May 2026.",
    content: `What do you do when the product that earned you the most money starts to feel wrong to sell?

Ankur Warikoo is an Indian creator who makes videos on money, careers and self-development. For years, online courses were his largest single income stream in every year he has shared figures for in his company, in every year he has shared figures for. In May 2026 he stopped selling single courses and moved everything into a yearly membership. He has also published his company's income for most years since 2021, which is unusual, and it gives us numbers to work with. Let's break it down.

${WHO}

## A note on sources

We read his videos on YouTube, most of them in full. We also read two long guest interviews in full, one from May 2025 and one from November 2026. We read business reports from Business Today from November 2024, January 2025 and May 2026, the WebVeda homepage on 5 December 2026, and his own website and newsletter. Where we could only read a summary of an article, we say so in the text.

Most of his videos come with automatic captions, and those often drop or merge the digits in large rupee amounts. So we round, and we give every figure with its date. A lakh is 100,000 rupees. A crore is 10 million rupees. Every figure here is his own claim or a named outlet's. His figures are his own and unaudited, so we cannot check them against company accounts. Where his own pages disagree, we say so.

## The move

1. **He tested the idea for free.** In the early months of the Covid lockdowns, in 2020, he ran about 17 live webinars over four months. People paid what they liked, with a minimum of one rupee. He estimates he taught around 4,000 people across the 17 webinars. (His video of 16 May 2026.)
2. **He started selling courses in October 2020.** The company behind them, Zaan WebVeda, dates from 2011, by his account. He filmed the courses properly, launched them in December 2020 and started paid ads in January 2021. (His video of 25 December 2021.)
3. **He switched YouTube ads off.** The audience built the channel, he says, and he did not want to interrupt it. With about 1.1 million subscribers in 2021, he estimated that ads would have paid ₹8 to 12 lakh a month. (Same video.) The ads have stayed off since. In his 2025 video he estimated that ads on his two channels would have brought in about ₹4.5 crore that year, using his rule of thumb of ₹50 per 1,000 views. (27 December 2025.)
4. **He kept his selling away from his content.** He says he decided early never to sell inside his videos. The course ads run from separate accounts, and every rupee spent on them has to bring back more than a rupee, or the ad is stopped. (2021 video.)
5. **He chose his brand partners carefully.** At first, he says, he took deals with brands he did not fully believe in, because the money felt like free money. From about mid 2020 he took only brands he used himself or whose founders he knew. His rule in 2025 was that a brand must pass two of three tests: he uses it personally, he knows its founder or chief executive, and it has existed for at least five years. He says he turns down nine in every ten approaches. (2025 video.)
6. **He kept the company free of outside money.** He says it is owned half by him and half by his wife, Ruchi, with no investors and no plan for any. In place of employee share options, he says, 10 per cent of profit goes back to the team every quarter. (1 January 2025 video; May 2025 interview.)
7. **He published the numbers.** Most years he has made a video that breaks down what the company earned, where the money came from, and what he and his wife are paid. He draws a salary of ₹50 lakh a year, and he says his wife draws ₹75 lakh. (1 January 2025 video. He posted the ₹50 lakh figure on X in November 2024, as Business Today reported.)
8. **He made books a yearly product.** He credits Chiki Sarkar, who published his first two books through Juggernaut, with the advice to write one book a year. He treats a book as one more format, like a video or a newsletter. Ghostwriters, people who draft a book for someone else, compile his material from years of posts and videos. He edits. (May 2025 interview.)

## The part nobody tells you

Several parts of this story are not flattering, and most of them he has said himself.

**Ads wore people out.** In a 2022 interview with Outlook Business, which we read through a summary of the article, he said some people complained they were tired of seeing his face. He put that down to heavy ad spend on Google and Facebook. In May 2026 he apologised to people he had annoyed with ads on YouTube and Instagram.

**Selling courses was expensive.** In 2025 he says the company spent ₹4.98 crore on marketing to sell ₹7.35 crore of courses. He says plainly that this is not efficient, and that fixing it is what the team is working on. (27 December 2025 video.)

**Course income fell for two years.** It went from ₹14.22 crore in 2023 to ₹9.56 crore in 2024. He calls 2024 a disaster for courses in revenue terms, though a strong year for building new ones. (1 January 2025 video.) By 2025 the figure was ₹7.35 crore.

**His company numbers do not always agree.** In May 2024 he said the company had done about ₹27 crore of revenue in the year before, at a margin of about 25 per cent. In January 2025 he gave the 2023 total as about ₹24.8 crore. In May 2025 he put the previous year at about ₹20 crore, with a margin of about 30 per cent, which he gave as "if I'm right", read from captions. His January 2025 video gave 2024 as ₹16.84 crore. The periods may be counted differently, but he does not say so, and we could not resolve it. We use the figure from each video, with its date.

**The royalty numbers do not match either.** The title of his May 2025 interview says ₹4.5 crore in book royalties. His own income videos give ₹3.30 crore for 2023 and ₹1.65 crore for 2024. We use the videos, because they are his own year-by-year figures.

**Even the course details shift.** His 2025 video said a new course came out each quarter. The WebVeda homepage today says a new expert course launches every week. The average price he gave in May 2024 was about ₹750. In May 2025 he said about ₹1,100.

**The team count moved as well.** In May 2025 he said there were 22 people, 11 in the core team and 11 outside partners. In November 2026 he called it a very small company of 33 people. We found no explanation for the gap.

**The old big business ended in layoffs.** When he left nearbuy in 2019, the company he had built from Groupon India, he says it had annual sales of about ₹500 to 550 crore and was profitable. He blames himself. The company had sold investors the idea of a ₹5,000 crore business, and venture capital, the money that backs young firms in the hope of very large wins, has no use for a company of ₹500 crore. Outlook Business reported that 80 of about 400 staff were laid off. He says he broke down at the all-hands meeting where he announced it. (Indian Silicon Valley, 4 May 2024; Outlook Business, 1 October 2022, read through a summary.)

**The 2026 numbers are not out.** The membership began in May 2026. No revenue figure for it has been published. The WebVeda homepage says it has more than 520,000 members, but it does not say how many of them pay.

## The business model

Ankur Warikoo describes his company as three units: Brand Warikoo, for his personal brand and content; WebVeda, for education; and an investing unit. (Business Today, 17 January 2025, and his video of 1 January 2025.) The company is bootstrapped, which means it has been funded from its own money, not from outside investors. Here is how each part earns, by his account.

- **Content and community** earns from brand deals, talks at companies and colleges, and book royalties. YouTube ads are off. He says this is the part where, in January 2025, he said the company wanted to earn the least. By his own 2025 figures, the content side (₹8.99 crore) earned more than courses (₹7.35 crore), because its job is to build trust, and the trust spills over into the courses. He puts its income at ₹8 to 10 crore a year. (May 2025 interview.)
- **Courses, sold through WebVeda,** were his largest single income stream in every year he has shared, according to his figures. Counted as a group, though, his brand deals, talks, royalties and affiliate income were larger than courses in 2021, 2022 and 2025. Each course is recorded, with lifetime access, a free update every six months, one live question-and-answer session a month in May 2024. WebVeda's own FAQ now says its courses are self-paced, with no live classes, and a refund within 14 days with no questions asked. He says the completion rate is about 72 per cent, against what he calls 30 to 40 per cent at best across the industry. (May 2024 interview.) He puts the cheapest course at ₹399 and the most expensive at ₹2,500. (May 2025 interview.)
- **The selling engine** is separate. He says first-time ad viewers convert on the course page at 5 to 7 per cent. But a person who saw the ad, did not buy, then looked him up or watched his videos and came back, converts at nearly 36 per cent. That is why he says the trust matters more than the ad. (May 2024 interview.)
- **Books** pay royalties, which is the share of each book's price that goes to the author. He says the author gets about 8 to 10 per cent of the cover price on a paperback and 12 to 15 per cent on a hardcover. His example: a ₹300 book that sells 10,000 copies pays the author about ₹3 lakh, and he says selling 10,000 copies is very hard. (2025 video.) He says he has been India's best-selling author for each of the last three years. (Scaler masterclass, 12 November 2026.) We have not checked that against sales data.
- **Affiliate income** is a commission on sales made through links to products such as investment apps and shopping sites. He says all of it goes to pay school and college fees for students who cannot afford them. (2025 video.)
- **Investing** is the company's surplus, put into startups, listed shares and mutual funds, and not into property. He says he is the only person responsible and that he relies on experts. (May 2025 interview.) He does not give a current value.

**How the team works.** Everyone works remotely, on their own schedule, with no office and no meetings. Each task has a deadline set by the process and is tracked in Asana, and a report goes out every Tuesday. (May 2025 interview.) Pay is tied to a self-rating that he reviews: 40 per cent for finishing on time and 60 per cent for quality. Processes are reviewed every six months. (May 2025 interview.) He says the company uses 67 pieces of software and has built none of its own. He says technology is its biggest monthly cost, bigger than its people. (May 2025 interview.) In November 2026 he said the back end of content, including scripts, thumbnails, subtitles, editing and audio, is now largely AI, and that he is the one on camera. (Scaler masterclass.)

**Margins.** He says the company made a profit margin of 25 to 32 per cent in 2024, and 15 to 18 per cent in 2025, which he puts at about ₹2 to 2.5 crore. (His videos of 1 January 2025 and 27 December 2025.)

**What changed in May 2026.** On 15 May 2026 he announced, and the next day explained in a webinar for his students, that WebVeda would stop selling single courses. Instead, for ₹1,999 a year, a member gets every course, current and future. Membership also includes a members-only community with online and offline events, and job listings matched to the member's CV and skills. Members who refer a friend earn 10 per cent. Students who had bought a course keep it for life, and all 5 lakh of them were given a year of membership free. (16 May 2026 video; webveda.com, 5 December 2026.)

He gives three reasons. He had reached the limit of what he can teach himself, and he cannot teach subjects such as digital marketing or coding. He felt uneasy telling a student who had finished one course to buy the next. And AI had cut the cost of delivering a course so far that one more course costs the company nothing. (16 May 2026 video.) Business Today reported that the courses business had made ₹100 crore in revenue and ₹25 crore in profit over five years, in the outlet's own wording. (17 May 2026.)

## The scoreboard

Each figure is his claim, unless a named outlet is given.

- **2021 total:** more than ₹12 crore. (His 2021 video, 25 December 2021, description.) The 2021 video gives only the total. The 2021 split is from his 1 January 2025 video, read from captions.
- **2022 total:** ₹27 crore. (His 2022 video description, 3 January 2023.) Courses were about ₹12.97 crore, brand deals about ₹10.58 crore and book royalties about ₹1 crore, read from captions in his 2024 video.
- **2023 total:** about ₹24.8 crore. (His 2024 video, 1 January 2025.) Courses were ₹14.22 crore, the peak year for courses. Royalties were ₹3.30 crore, which he ties to a new publishing deal with a large advance.
- **2024 total:** ₹16.84 crore. (His 2024 video, 1 January 2025, description.) Courses were ₹9.56 crore, brand deals ₹2.76 crore, talks ₹2.38 crore, royalties ₹1.65 crore, affiliate income ₹48 lakh and YouTube ads 14 paise. Margin 25 to 32 per cent.
- **2025 total:** about ₹16.35 crore, read from captions. (His 2025 video, 27 December 2025.) Courses were ₹7.35 crore, brand deals ₹4.76 crore, talks ₹2.81 crore and royalties ₹1.12 crore. Margin 15 to 18 per cent. Marketing to sell courses cost ₹4.98 crore.
- **Affiliate income in 2025:** about ₹30 lakh, from which he says 45 students were helped with fees. (His 2025 video.)
- **Courses over five years:** about ₹100 crore of course business, about 500,000 students, an average spend of about ₹2,175 per student, and an average refund rate of 6.8 per cent. (His video of 16 May 2026.) Business Today reported the same ₹100 crore on 17 May 2026.
- **Audience on 5 December 2026:** 7.19 million YouTube subscribers (channel page). More than 113,000 newsletter subscribers (Substack). He says he has 17.8 million followers across all platforms (his website, undated). Business Today reported in January 2025 that his combined following was above 14.8 million.
- **Members on 5 December 2026:** more than 520,000 on the WebVeda homepage, at ₹1,999 a year. This is the company's own count. No revenue figure has been published.
- **Students:** about 441,000 in May 2025, adding 6,000 to 10,000 a month, by his account. (May 2025 interview.) About 500,000 in May 2026. (His video of 16 May 2026.)
- **Team:** 22 people in May 2025, by his account. 33 people in November 2026, by his account.

## Our take

We think the most useful thing about Ankur Warikoo is not a single tactic. It is the habit of putting the numbers on the record. Because he has done that, we can see where the money came from. Courses and brand deals carried most of it. Ads were never the main source, even when they were on, and he has chosen to keep them off.

We can also see the weak spots. Course income fell from ₹14.22 crore in 2023 to ₹7.35 crore in 2025. In 2025 he spent ₹4.98 crore to sell ₹7.35 crore of courses. He calls that inefficient, and we think it is a warning sign, not a detail.

The membership is the boldest move in the story and the least proven. The reasons he gives make sense to us. He cannot teach everything himself, selling the next course to a finished student felt wrong, and AI made each extra course cheap to deliver. But a yearly membership is a bet that people keep paying. Until the company shares what the switch brings in, treat it as a plan, not a result.

The idea we would take away is the trust argument. By his own figures, a first-time ad viewer converts at about 5 to 7 per cent, while someone who saw the ad, then looked him up or watched his videos and came back, converts at close to 36 per cent. That is why he keeps the teaching and the selling apart. It is also why his business depends on his reputation staying intact, and that is a risk worth watching.

## Run the play

1. **Know where your money comes from, every year.** He has several income streams and tracks each one. Start a simple sheet with one row per stream and the date of each total.
2. **Teach before you sell.** Give useful free material for a long time before you ask for money. He says that is why people come back to buy.
3. **Give every ad a rule.** His rule: every rupee spent on ads must bring back more than a rupee, or the ad is stopped. Keep your teaching channel free of selling.
4. **Pick partners you have used.** He takes brand deals only from products he uses, from founders he knows, and from companies that have existed for at least five years.
5. **Test before you build.** He ran about 17 pay-what-you-like live sessions before he paid to film a course. Test the demand before you spend on production.
6. **Pay your team on a fixed rule.** His rule is 10 per cent of profit each quarter, with pay tied to quality and to finishing on time.
7. **Write every day.** He says a book came out of his daily writing, and that you should not set out to write a book at all.

## Watch

His own account of the shutdown and the membership switch, 36 minutes long. It is in Hindi, with automatic captions, so check the figures on screen.

${SRC.shutdown}

## Sources

- [Why did I shut my 100 Crore courses business](${SRC.shutdown}), warikoo on YouTube, 16 May 2026
- [How Much MONEY did we Make in 2024? Income Sources REVEALED!](${SRC.income2024}), warikoo on YouTube, 1 January 2025
- [How Much Money Did I Make This Year?](${SRC.income2025}), warikoo on YouTube, 27 December 2025
- [How much Money did I make in 2021?](${SRC.income2021}), warikoo on YouTube, 25 December 2021
- [How I doubled my income in 2022](${SRC.income2022}), warikoo on YouTube, 3 January 2023 (description read)
- [Growing my BRAND from 0 to 70 CRORES!](${SRC.brand2023}), warikoo on YouTube, 14 November 2023 (description read)
- [S4E16: How Is Ankur Warikoo Scaling a ₹70 Cr EdTech Company](${SRC.shantanu}), The BarberShop with Shantanu, 16 May 2025
- [The ₹100 Crore Content Playbook](${SRC.scaler}), Scaler School of Business, 12 November 2026
- [Ankur Warikoo Unfiltered On Money, Education Business, Content Creation & Life](${SRC.isv}), Indian Silicon Valley, 4 May 2024
- [Business Today, on his X post about his salary](${SRC.salary2024}), 12 November 2024
- [Business Today, on his 2024 income](${SRC.income2024Report}), 17 January 2025
- [Business Today, on the shutdown of the courses business](${SRC.shutdownReport}), 17 May 2026
- [Outlook Business, "Mistakes Maketh A Warikoo"](${SRC.nearbuy}), 1 October 2022 (read through a summary)
- [YouTube channel warikoo](${LINKS.youtube}), read 5 December 2026 (7.19 million subscribers)
- [Ankur Warikoo's website](${LINKS.website}) and [warikoo Wanderings newsletter](${LINKS.newsletter}), read 5 December 2026 (audience counts)
- [WebVeda](${LINKS.webveda}), read 5 December 2026 (members, prices and refund policy)`,
    content_type: "case_study",
    category: "creator-businesses",
    geography: "south_asia",
    creator_type: "youtube",
    is_demo: false,
    why_it_matters:
      "If you make videos, run a course or sell a paid product, this is a case study in what happens when a creator stops selling single products and moves to a yearly subscription. It shows what he says worked, what he says went wrong, and which numbers are still missing.",
    key_takeaways: [
      "By his own account, courses earned the most of his company's money every year, while YouTube ads stayed off from 2021.",
      "Course income fell from ₹14.22 crore in 2023 to ₹7.35 crore in 2025, and he says selling courses cost ₹4.98 crore in 2025.",
      "In May 2026 he replaced single course sales with a ₹1,999 yearly membership. No revenue figure for it has been published.",
      "Every figure here is his own claim or a named outlet's, with its date. Most come from captions, so check them on screen.",
    ],
    source_name: "warikoo on YouTube",
    source_url: SRC.shutdown,
    original_published_at: "2026-05-16",
    featured_image: thumb("idlYDraO3WM"),
    featured_image_alt: "Preview image of the video Why did I shut my 100 Crore courses business by warikoo",
    featured_image_credit: "preview of the video, warikoo on YouTube",
    published_at: when(2026, 12, 5, 9),
  },
];
