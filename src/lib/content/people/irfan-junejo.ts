import type { FileArticle } from "../../demo/shared";
import { thumb, when, whoBox, yt } from "../helpers";

/**
 * Real story about Irfan Junejo. Researched on 1 and 2 December 2026; the
 * fact sheet is in research/dossiers/irfan-junejo.md.
 * The main interview (DawnNews English) is in English; the others are in
 * Urdu and English. All were read from YouTube's automatic captions, so
 * nothing is quoted and every figure is given as his own claim with its
 * date. Two figures the captions garbled are left out on purpose: the price
 * range he gave for one brand deal and the size of the campaign he says he
 * refunded (Talha Ahad Podcast, episode 101, at about 49:20 and 50:19).
 * They can be added once checked against the recording.
 */

const LINKS = {
  youtube: "https://www.youtube.com/@IrfanJunejo",
  instagram: "https://www.instagram.com/irfanjunejo/",
};

const WHO = whoBox(
  "Who is Irfan Junejo?",
  "Irfan Junejo is a YouTuber and filmmaker from Karachi, known for cinematic vlogs and short documentaries about the city's food and streets. He posted his first vlog on 1 January 2017. In December 2026 his YouTube channel had about 1.49 million subscribers.",
  [
    ["YouTube", LINKS.youtube],
    ["Instagram", LINKS.instagram],
  ],
);

const SRC = {
  dawn: yt("fKOHVkxBFzU"),
  hustle: yt("DUeECliRKoE"),
  tap: yt("Ol7kOb3o6YE"),
  dreamCareer: yt("0cI5GwZQ1GA"),
  reels: yt("fSuKU9T7BEQ"),
  karachiRoll: yt("sSD750bQ4ug"),
  firstVlog: yt("3dfSYe4F5Nc"),
  channel: "https://www.youtube.com/@IrfanJunejo/about",
  aurora: "https://aurora.dawn.com/news/1145420",
  tribuneQuit: "https://tribune.com.pk/story/2154512/entertainment",
  dawnImagesQuit: "https://images.dawn.com/news/1184643",
  tribuneMillion: "https://tribune.com.pk/story/2265749/entertainment",
  tribuneReturn: "https://tribune.com.pk/story/2313200/entertainment",
  dailyPakistanLoop:
    "https://en.dailypakistan.com.pk/10-Jan-2026/irfan-junejos-loop-all-you-need-to-know-about-viral-coffee-everyones-lining-up-for",
};

export const IRFAN_JUNEJO: FileArticle[] = [
  {
    slug: "irfan-junejo-a-million-views-pays-about-300-dollars",
    title: "Irfan Junejo estimates a million views pay him $300 to $400. Here is where his money really comes from.",
    excerpt:
      "In a 40-minute interview about money he explained his prices, his payment terms and why Instagram now brings in most of his income. We added what he has said elsewhere.",
    content: `How much does a million views on YouTube pay a creator in Pakistan?

[Irfan Junejo](${LINKS.youtube}) gave a number: about 300 to 400 US dollars. He has almost 1.5 million subscribers, and he says YouTube adverts were never his main income. Brand deals were. In January 2026 he sat down for an interview mostly about money. It is the clearest account we have found of how a top Pakistani creator gets paid.

${WHO}

## The interviews

The main one is **All Things Money** on DawnNews English, with host Fatima Attarwala, published on 5 January 2026. It runs for 40 minutes and it is in English.

We also used two longer conversations, mostly in Urdu:

- **The Talha Ahad Podcast**, episode 101, 18 October 2024.
- **Hustle**, episode 133, 9 August 2025.

We read YouTube's automatic captions, which contain mistakes, so everything is paraphrased. These are not his exact words. Every figure is his own estimate or claim.

## The story so far

- **1 January 2017 →** His first vlog. By his account, YouTube had only recently started paying creators in Pakistan. He earned about 6 dollars in the first month.
- **February 2020 →** He steps away from daily vlogging, The Express Tribune and Dawn Images reported. He said he had anxiety and was struggling with his mental health.
- **September 2020 →** The channel passes one million subscribers, according to The Express Tribune.
- **July 2021 →** He returns after about 17 months.
- **October 2022 →** In a video on his own channel, he gives up his plan to become a director of TV commercials.
- **Ramadan 2023 →** He starts making daily food reels. He has said this move into short video restarted his career.
- **January 2026 →** His coffee brand, Loop, opens in Karachi, Daily Pakistan reported.

## What he said about where the money is

1. **Adverts pay very little.** For a million views on a video of 10 to 12 minutes, he estimates 300 to 400 dollars. For a video of 30 to 40 minutes, 600 to 700. The reason he gave: 70 to 80% of his viewers are in Pakistan, where advertisers pay less.
2. **Brands were always the business.** Most of his income has come from brands throughout his career. When he started, he says, it was mainly AdSense and the odd sponsor. That is how he survives without uploading every day.
3. **Instagram is now about 90% of his income.** Six or seven years ago it was a small part. He said brands prefer Reels because they can post the video with him as a partner, pay to push it to more people, and choose who sees it by area and age. A YouTube video sits on his channel and the brand cannot do any of that.
4. **TikTok pays nothing directly.** He said there is no way to earn from TikTok itself in Pakistan. The only money there is brand work.

## What he said about price

5. **A starting figure.** For a creator with 10,000 followers who is being approached by brands, he suggested about Rs 25,000 to 30,000 for one reel. With very strong filming and storytelling, he said, it could be Rs 100,000, because the brand gets a finished advert it would otherwise pay Rs 300,000 to 400,000 to produce.
6. **Raise it when the enquiries keep coming.** He said he has tripled his price for a reel in three years. His rule: if demand continues, the price goes up, and it never comes down.
7. **If nobody says no, you are too cheap.** His test: 20 enquiries in a month and 19 say yes means you are charging far too little.
8. **He sells the whole film, not his face.** He writes, shoots and edits. If a brand paid only for him to appear and hired its own crew and editor, he said, it would cost two or three times more. That is why he can charge what he does.

## What he said about getting paid

9. **Half up front.** His terms: 50% when the idea is approved. The rest when the video is finished and approved, but **before** it is published.
10. **Small creators get the worst deal.** He said creators with 10,000 to 20,000 followers are told they will be paid when a 90-day payment cycle ends.
11. **The problem is how brands pay, not how much.** Creators here should not compare their fees with fees abroad, he said, because living costs are different. What they should complain about is late payment. International brands he has worked with paid on the promised date. With local ones he described delayed cheques.
12. **Affiliate deals with no fee are a bad bargain.** If a brand pays you only when someone buys, he said, it is using your audience for free until then.

## What he said about sponsors and his audience

13. **His viewers have complained.** He admitted that his audience is not happy with how many sponsored videos he makes. He thinks most of his videos are now sponsored.
14. **So he works harder on the paid ones.** His argument: the fee lets him hire better lights and crew and spend longer editing, and viewers know it is an advert, so it has to be more interesting. He suggested a balance of three or four sponsored pieces to five or six unpaid ones a month.
15. **What he refuses.** He said he has never promoted nicotine pouches or a conventional bank. His rule: if you would not recommend it to a friend, say no to the money.
16. **Make it first, then sell it.** On the Talha Ahad Podcast he said that pitching his own ideas to brands has rarely worked. What works is making the thing, showing it, and asking who wants to pay for the next one.

## What he said about the work

17. **Learn to edit yourself.** You can hire people to film, he said. Editing is your signature. On Hustle he said nobody else has ever edited one of his videos.
18. **A small team.** In August 2025 he said he had three permanent people: two managers and a researcher. Everyone else is hired per project.
19. **He stopped filming his own life.** He struggled with anxiety when his income depended on showing his day. His videos are now about other things: food, Karachi, football, travel. On the Talha Ahad Podcast he called that change the best thing he has done for his mental health in six or seven years.
20. **Make the video you want to watch.** His example: a Netflix series about street food in Asia left out Karachi. He took that personally and made his own Karachi food documentaries.
21. **Start with one a week.** His advice to a beginner was one video or reel a week. You cannot buy a new camera every time, he said, but you can improve the writing, the editing or the sound every time.

## What he said about what comes next

22. **Why he has not moved abroad.** On the Talha Ahad Podcast in October 2024 he said 85% of his audience was in Pakistan. Brands pay him for that audience. Switching to English would lose the Pakistani audience. He has not moved to Dubai, because 85% of his audience is in Pakistan.
23. **Fame does not last.** He thinks an average creator in Pakistan gets about five years. So he says: earn, then put the money into a business.
24. **He is doing that.** He is a partner in Loop Coffee, where he looks after the brand and the marketing, not the daily running. He also has a clothing line and a stake in an education consultancy. He has said the clothing line does not pay well.
25. **One offer he regrets turning down.** By his account, a fintech (e-wallet) company offered him a share of the company in its early days and he said no.
26. **The goal.** He wants making videos to become a hobby again, not his only income.

He also said, on the Talha Ahad Podcast, that he once returned the whole fee for his biggest campaign after the brand came under a public boycott, because, he says, he did not want to become the target of public anger over the boycott. That is his account. He did not name the brand.

## By the numbers

All his own figures.

- **$300 to $400 →** what a million views pays him on a video of 10 to 12 minutes
- **About 90% →** the share of his income that now comes from Instagram work
- **50% →** what he takes in advance, before he starts
- **3 times →** how much his price for a reel has risen in three years
- **Rs 25,000 to 30,000 →** his suggested price for a reel at 10,000 followers
- **3 →** permanent people on his team, in August 2025

## Our take

We think the most useful thing here is not the 300 dollars. It is point nine.

Half in advance and the rest before publishing. Read that against what [Junaid Akram says](/articles/junaid-akram-what-he-says-about-money-brands-and-failed-channels): brands in Pakistan take at least four months to pay. Both men work in the same market. His terms mean the balance is paid before he publishes.

He says he can charge what he does because he delivers the whole film, not just his face, and he gives a discount only when a brand accepts his payment terms and creative freedom. He is selling a finished film that the brand could not get made for the same price. The more of the work you do yourself, the more you can ask for, and the firmer your terms can be.

We would add one caution. His own audience has told him there are too many adverts. He wants income beyond brand work, and Loop is his latest step.

## Steal this

1. Write your terms down: **half before you start, the rest before you publish.**
2. Count your enquiries this month. If **nearly everyone says yes**, raise your price.
3. **Learn to edit.** It is the one skill he says you should never hand over.
4. For every paid piece, plan **one or two unpaid ones**.
5. Check where your brand enquiries come from. If it is Instagram, **put your best work there**.
6. Our guides to [pricing your first brand deal](/articles/how-to-price-your-first-brand-deal) and [reading a contract](/articles/how-to-read-a-brand-contract) cover the paperwork.

## Watch: the money interview

${SRC.dawn}

## Watch: his conversation on the Talha Ahad Podcast

${SRC.tap}

## Watch: one of his Karachi food stories

${SRC.karachiRoll}

## Sources

- ["Irfan Junejo On Content, Sponsorships, and Building A Business Beyond YouTube"](${SRC.dawn}), All Things Money, DawnNews English, 5 January 2026
- ["@IrfanJunejo's Honest Take on Fame, Family and Money"](${SRC.tap}), Talha Ahad Podcast, episode 101, 18 October 2024
- ["Irfan Junejo Opens Up About Fame, Money & His Competition"](${SRC.hustle}), Hustle, episode 133, 9 August 2025
- His own videos: ["Dream Career ko Bye Bye Kar Dia"](${SRC.dreamCareer}), 8 October 2022, ["How I got 3 Crore Views in 19 Days"](${SRC.reels}), 11 April 2023, and [his first vlog](${SRC.firstVlog}), 1 January 2017
- The Express Tribune, [11 February 2020](${SRC.tribuneQuit}), [26 September 2020](${SRC.tribuneMillion}) and [31 July 2021](${SRC.tribuneReturn})
- [Dawn Images](${SRC.dawnImagesQuit}), 12 February 2020
- [Aurora](${SRC.aurora}), Dawn's marketing magazine
- [Daily Pakistan on Loop Coffee](${SRC.dailyPakistanLoop}), 10 January 2026
- [His YouTube channel](${SRC.channel}), checked 1 December 2026`,
    content_type: "interview_breakdown",
    category: "brand-partnerships",
    geography: "pakistan",
    creator_type: "youtube",
    is_demo: false,
    why_it_matters:
      "These are prices, payment terms and advert earnings from a creator whose audience is mostly in Pakistan. If you are about to name a price to a brand here, this is the nearest thing to a public rate guide.",
    key_takeaways: [
      "By his estimate, a million views on a 10 to 12 minute video pays about $300 to $400.",
      "He says Instagram work is now about 90% of his income.",
      "He takes half in advance and the rest before the video is published.",
      "He suggests Rs 25,000 to 30,000 a reel for a creator with 10,000 followers.",
    ],
    source_name: "DawnNews English",
    source_url: SRC.dawn,
    original_published_at: "2026-01-05",
    featured_image: thumb("fKOHVkxBFzU"),
    featured_image_alt: "Preview image of Irfan Junejo on All Things Money, DawnNews English",
    featured_image_credit: "preview of the video, DawnNews English on YouTube",
    published_at: when(2026, 12, 2, 10),
  },
];
