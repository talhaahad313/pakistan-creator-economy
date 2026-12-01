import type { FileArticle } from "../../demo/shared";
import { thumb, when, whoBox, yt } from "../helpers";

/**
 * Real stories about MrBeast (Jimmy Donaldson). Researched on 1 December 2026.
 * The interview breakdown rests on a third-party transcript with merged
 * speaker labels, so nothing is quoted and every point is attributed. Money
 * figures for the company come from Bloomberg's reporting on investor
 * documents (republished by Fortune) and are labelled as such.
 */

const LINKS = {
  youtube: "https://www.youtube.com/@MrBeast",
  instagram: "https://www.instagram.com/mrbeast/",
  x: "https://x.com/MrBeast",
  feastables: "https://feastables.com/",
};

const WHO = whoBox(
  "Who is MrBeast?",
  "Jimmy Donaldson, known as MrBeast, runs the most-subscribed channel on YouTube, with about 529 million subscribers in December 2026. He is known for huge challenge and giveaway videos. His company, Beast Industries, also owns the chocolate brand Feastables.",
  [
    ["YouTube", LINKS.youtube],
    ["Instagram", LINKS.instagram],
    ["X", LINKS.x],
    ["Feastables", LINKS.feastables],
  ],
);

const SRC = {
  csInterview: yt("xf0Mli0LVgI"),
  csTranscript: "https://thetranscriptdesk.substack.com/p/mrbeast-reflects-on-the-state-of",
  bloomberg: "https://fortune.com/2025/03/11/youtube-biggest-star-mrbeast-makes-more-money-chocolate-videos/",
  fortuneOct26:
    "https://fortune.com/2026/10/21/mrbeast-jimmy-donaldson-creator-economy-evolution-fortune-500-holding-company-steven-bartlett/",
  channel: "https://www.youtube.com/@MrBeast/about",
  colinAndSamir: "https://www.youtube.com/@ColinandSamir",
};

export const MRBEAST: FileArticle[] = [
  {
    slug: "mrbeast-colin-and-samir-beast-games-lost-money-why-he-did-it",
    title: "MrBeast says his Amazon show lost him tens of millions. He told Colin and Samir why he made it anyway.",
    excerpt:
      "In an 80-minute conversation, the biggest creator on YouTube explained why most creators should not start a product company, and why a brand deal can beat one.",
    content: `What does the biggest creator on YouTube tell other creators not to do?

In a conversation with [Colin and Samir](${SRC.colinAndSamir}), published in January 2025, [MrBeast](${LINKS.youtube}) was unusually direct about it. Do not copy his product business. And think hard before you take a streaming deal.

${WHO}

## The conversation

The episode is called "MrBeast Reflects on the State of YouTube". It went up on Colin and Samir's channel on 29 January 2025 and runs for about 1 hour 20 minutes. The hosts say it was his fifth time on the show.

What follows is our summary. We have paraphrased throughout. These are not his exact words.

## What he said

1. **The show lost money.** He said he went over budget on *Beast Games*, his competition series for Amazon's Prime Video, and lost tens of millions of dollars on it.
2. **He did it for reach.** Some people only watch streaming services, he argued, just as some only watch TikTok. Being everywhere builds the audience that later buys his products.
3. **Story now matters more than data.** He said that for about 18 months his focus had moved away from watch-time charts and towards making viewers care about the people on screen.
4. **Most creators should not start a product company.** A real product business, he said, means people buying again and again for years. Most creator brands spike and then fall. His advice was to partner with someone who has done it before, and handle the marketing yourself.
5. **A brand deal can beat a failed product.** He gave a made-up example: a creator paid $50,000 for a promotion, seven times a year, earns about $350,000 with no risk. A product that fails leaves nothing after four years of work.
6. **Take less money for more control.** On streaming deals, he advised accepting a lower fee in return for creative control and ownership of the idea. If you believe the first season will do well, he said, sell only that season and negotiate the rest afterwards. Above all, get someone who has done many of these deals to negotiate for you.
7. **YouTube gives you ten seconds.** On YouTube, he said, he has about ten seconds to prove the title and thumbnail were honest. A streaming viewer will give a show a few minutes.
8. **Chocolate is a mission too.** He said Feastables guarantees cocoa farmers a living-income price, and that he wants to prove an ethical chocolate company can work at very large scale.

## By the numbers

His own figures and examples, as he gave them on the show.

- **Tens of millions →** dollars he says he lost on Beast Games
- **$350,000 →** what his example creator earns a year from seven brand deals, risk-free
- **About 10 →** seconds he says he has to convince a YouTube viewer that the video is real
- **Maybe 100 →** people at Feastables, by his rough guess

## Our take

We think point four is the one most creators need to hear, because it comes from the person everyone is trying to copy.

Every creator with an audience is told to launch a product. Here is one of the few creators whose product has lasted, saying most people should not. His reasoning is simple: selling something once is marketing. Selling it for ten years is a different job, and it is not the job you trained for.

For a creator here, the brand-deal sum is the practical part. A steady run of fairly priced deals is a real business. It is not the consolation prize.

## Steal this

1. Before you launch a product, ask: will people **buy this again** next year?
2. If you do launch, find a **partner who has run that kind of business**.
3. Add up what **seven fairly priced brand deals** a year would pay you. Compare that with your product idea.

## Watch the full interview

${SRC.csInterview}

## Sources

- ["MrBeast Reflects on the State of YouTube"](${SRC.csInterview}), The Colin and Samir Show, 29 January 2025
- [Transcript of the episode](${SRC.csTranscript}), The Transcript Desk
- [His YouTube channel](${SRC.channel}), checked 1 December 2026`,
    content_type: "interview_breakdown",
    category: "creator-businesses",
    geography: "global",
    creator_type: "youtube",
    is_demo: false,
    why_it_matters:
      "If you have been told that your own product line is the next step, hear this first. One of the few creators whose product has lasted says a steady run of brand deals is the safer business for most people.",
    key_takeaways: [
      "He says he lost tens of millions of dollars on his Amazon show, and made it for reach.",
      "He advises most creators not to start a product company alone.",
      "By his sums, steady brand deals can beat a product that fails.",
      "On streaming deals, he says take less money for more control.",
    ],
    source_name: "The Colin and Samir Show",
    source_url: SRC.csInterview,
    original_published_at: "2025-01-29",
    featured_image: thumb("xf0Mli0LVgI"),
    featured_image_alt: "Preview image of MrBeast on The Colin and Samir Show",
    featured_image_credit: "preview of the video, Colin and Samir on YouTube",
    published_at: when(2026, 12, 1, 5),
  },
  {
    slug: "mrbeast-case-study-videos-lose-money-chocolate-makes-it",
    title: "MrBeast's videos lose money. His chocolate makes it. Investors cover the gap.",
    excerpt:
      "Investor documents reported by Bloomberg show a media arm that lost almost $80 million in a year, and a chocolate brand that made a profit. Investors cover the difference.",
    content: `What if the most-watched videos in the world are not the business, but the advert for it?

That is close to how [MrBeast](${LINKS.youtube})'s company works. In March 2025, Bloomberg reported on documents the company had shown to investors. They describe a business most fans would not recognise. Let's break it down.

${WHO}

## The move

1. **He started early and kept going.** His channel was created in February 2012. In January 2017 he published a video of himself counting to 100,000, which runs for almost 24 hours.
2. **He made the videos bigger every year.** In November 2021 he published a real-life version of the TV series *Squid Game*, with a $456,000 prize.
3. **He put the money back in.** Bloomberg reported that an average video on his main channel costs $3 million to $4 million to make.
4. **He built products on top of the audience.** The chocolate brand Feastables followed, and later a snack brand and other ventures.
5. **He hired experienced operators.** In 2024 he brought in Jeffrey Housenbold, a former chief executive of the photo company Shutterfly, to run the company.
6. **He went to streaming.** His competition series *Beast Games* began on Amazon's Prime Video in December 2024.

## The part nobody tells you

The famous part of the business loses money.

According to the investor documents Bloomberg reported on, the media side of the company, meaning YouTube plus the Amazon show, lost almost $80 million in 2024. Bloomberg reported that the company as a whole had lost money three years in a row, including almost $60 million in 2024.

The Amazon show is the clearest case. Bloomberg reported that Amazon paid about $100 million for the first season, and that the company spent more than that making it. MrBeast himself has said he lost tens of millions of dollars on it.

## The scoreboard

- **About $250 million →** sales at Feastables in 2024, with more than $20 million in profit, according to the investor documents reported by Bloomberg
- **Almost $80 million →** the loss on the media side in the same year, from the same documents
- **Almost $60 million →** the loss for the whole company in 2024, as reported by Bloomberg
- **About $5 billion →** the company's valuation in a 2024 funding round, according to people familiar with it who spoke to Bloomberg
- **529 million →** subscribers on his main channel on 1 December 2026

These are reported figures, not audited accounts. According to Bloomberg, the documents held real numbers for the first nine months of 2024 and estimates for the rest. It is the most recent full year we could find numbers for.

## The business model

His chief executive put it plainly to Bloomberg: the content is a marketing investment in the rest of the company.

The videos build an enormous audience. The chocolate, which people buy again and again in shops, is where the profit is.

But do the sum. A profit of about $20 million does not cover a loss of almost $80 million. Investors pay for the gap. Bloomberg reported that the company had raised more than $450 million over four years.

The company does not plan to lose money for ever. According to the same report, the chief executive put the losses down to early mistakes, planned to cut about $100 million of costs, and forecast that the media side would turn a profit too.

So this is a model that needs two things most creators do not have: outside investors willing to fund losses, and a product that sells at very large scale.

## Our take

We think this is the most misunderstood business in the creator economy. People see the views and assume the videos are the product. The company's own chief executive describes them as marketing.

That is useful to know, because it changes what there is to copy. You cannot copy $4 million videos funded by investors. You can copy the idea underneath: decide what your content is for. If it is for selling something you own, measure it by what it sells, not by what the platform pays you.

He has also warned other creators against following him too closely. In our [breakdown of his interview with Colin and Samir](/articles/mrbeast-colin-and-samir-beast-games-lost-money-why-he-did-it), he says most creators should not start a product company on their own.

## Run the play

1. Write one sentence: **what is my content for?**
2. If the answer is "to sell something", **measure the selling**, not the views.
3. Do not spend more on a video than **your own business** can earn back.
4. Before copying anyone's model, find out **who is paying for it**.

## Watch: the video that defined his style

${yt("0e3GPea1Tyg")}

## Sources

- [Bloomberg's report on the company's investor documents](${SRC.bloomberg}), republished by Fortune, 11 March 2025
- [Fortune on Beast Industries](${SRC.fortuneOct26}), 21 October 2026
- ["MrBeast Reflects on the State of YouTube"](${SRC.csInterview}), The Colin and Samir Show, 29 January 2025
- ["I Counted To 100,000!"](${yt("xWcldHxHFpo")}) and ["$456,000 Squid Game In Real Life!"](${yt("0e3GPea1Tyg")}), MrBeast on YouTube
- [His YouTube channel](${SRC.channel}), checked 1 December 2026`,
    content_type: "case_study",
    category: "creator-businesses",
    geography: "global",
    creator_type: "youtube",
    is_demo: false,
    why_it_matters:
      "It shows where the profit in the largest creator business comes from: a product people buy again and again, not platform payouts. That logic holds at any size.",
    key_takeaways: [
      "Reported investor documents show his media side lost almost $80 million in 2024.",
      "His chocolate brand made a profit, but not enough to cover that loss.",
      "His chief executive calls the content a marketing investment.",
      "The model depends on outside investors and a product that sells at huge scale.",
    ],
    source_name: "Bloomberg, via Fortune",
    source_url: SRC.bloomberg,
    original_published_at: "2025-03-11",
    featured_image: thumb("0e3GPea1Tyg"),
    featured_image_alt: "Preview image of the video $456,000 Squid Game In Real Life! by MrBeast",
    featured_image_credit: "preview of the video, MrBeast on YouTube",
    published_at: when(2026, 12, 1, 4),
  },
];
