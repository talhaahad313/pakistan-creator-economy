import type { FileArticle } from "../demo/shared";
import { GUIDE_ARTICLES } from "./guides";
import { NEWS_ARTICLES } from "./news";
import { ALI_ABDAAL } from "./people/ali-abdaal";
import { JOHNNY_HARRIS } from "./people/johnny-harris";
import { JUNAID_AKRAM } from "./people/junaid-akram";
import { IRFAN_JUNEJO } from "./people/irfan-junejo";
import { FOOD_FUSION } from "./people/food-fusion";
import { ANKUR_WARIKOO } from "./people/ankur-warikoo";
import { SHEHZAD_GHIAS } from "./people/shehzad-ghias";
import { MRBEAST } from "./people/mrbeast";

/**
 * REAL STORIES, kept in a file until the site has a database.
 *
 * Unlike the demonstration pieces, these are about real people and real
 * events, so the editorial rules in CLAUDE.md apply in full:
 *  - Every fact comes from a source that was actually read, and the sources
 *    are named and linked at the end of the story.
 *  - No invented facts, figures or quotations. What people said is
 *    paraphrased and attributed ("he said", "by his account"); nothing is put
 *    in quotation marks unless it is verbatim.
 *  - Where sources disagree, or a figure is the person's own claim, the story
 *    says so.
 *  - Each story introduces the person in about three lines ("Who is ...",
 *    written as a Markdown blockquote) and links to their own channels.
 *  - A YouTube link on a line of its own becomes an embedded player, so the
 *    reader can watch the source.
 *  - `featured_image` is the source video's own preview image, shown as a
 *    preview of that video and credited to the channel.
 *  - `is_demo` is false.
 *
 * Researched and checked against the linked pages on 1 December 2026.
 */

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
/** 1 December 2026, Pakistan time. */
const at = (hour: number) => new Date(Date.UTC(2026, 11, 1, hour - 5, 0, 0)).toISOString();

const RAJ = {
  youtube: "https://www.youtube.com/@rajshamani",
  instagram: "https://www.instagram.com/rajshamani/",
  x: "https://x.com/rajshamani",
};
const CS = {
  youtube: "https://www.youtube.com/@ColinandSamir",
  site: "https://colinandsamir.com/",
  newsletter: "https://www.thepublishpress.com/",
  instagram: "https://www.instagram.com/colinandsamir/",
};

const WHO_RAJ = `> **Who is Raj Shamani?**
>
> An Indian entrepreneur from Indore and the host of *Figuring Out with Raj Shamani*. In November 2026 his show announced it had become the most-subscribed podcast on YouTube. He started out as a teenager in his family's soap business and now runs a company called Figuring Out Media.
>
> Find him: [YouTube](${RAJ.youtube}) · [Instagram](${RAJ.instagram}) · [X](${RAJ.x})`;

const WHO_CS = `> **Who are Colin and Samir?**
>
> Colin Rosenblum and Samir Chaudry are two creators from Los Angeles who make a show about other creators. They host *The Colin and Samir Show* on YouTube, which had about 1.6 million subscribers in December 2026, and they founded The Publish Press, a newsletter about the creator economy.
>
> Find them: [YouTube](${CS.youtube}) · [Website](${CS.site}) · [Newsletter](${CS.newsletter}) · [Instagram](${CS.instagram})`;

const SRC = {
  houseOfX:
    "https://www.buzzincontent.com/story/content-creator-raj-shamani-launches-tech-platform-to-help-creators-build-d2c-brands",
  publishPressArchive: "https://publishpress.substack.com/archive",
  rajOnCs: yt("seWlwD8-5hg"),
  rajOnCsText:
    "https://singjupost.com/colin-and-samir-interview-raj-shamani-how-he-built-the-biggest-podcast-on-youtube-transcript/",
  rajOnSat: yt("Fk7h9-qFebY"),
  rajOnSatText:
    "https://singjupost.com/raj-shamani-building-the-1-podcast-in-india-and-becoming-1-in-the-world-transcript/",
  podnews: "https://podnews.net/press-release/raj-shamani-youtube-22",
  netInfluencerRaj:
    "https://www.netinfluencer.com/raj-shamani-figuring-out-passes-diary-of-a-ceo-joe-rogan-youtube-subscribers/",
  netInfluencerWme: "https://www.netinfluencer.com/?p=54485",
  yourstory: "https://yourstory.com/2021/10/entrepreneur-raj-shamani-talks-entrepreneurial-journey",
  creatorScience: "https://creatorscience.com/podcast/colinandsamir/",
  digiday:
    "https://digiday.com/future-of-tv/how-youtube-stars-colin-and-samir-went-from-nearly-quitting-to-creating-their-own-media-company/",
  tubefilterMillion: "https://www.tubefilter.com/2022/12/22/youtube-millionaires-colin-samir/",
  tubefilterCourse: "https://www.tubefilter.com/2024/01/18/kajabi-launch-colin-and-samir-course-creator-startup/",
  tubefilterFire: "https://www.tubefilter.com/2025/01/13/los-angeles-wildfire-corridor-crew-markiplier-colin-samir/",
  tubefilterLa: "https://www.tubefilter.com/2026/03/10/colin-and-samir-press-publish-la-creator-event/",
  netInfluencerLexus:
    "https://www.netinfluencer.com/colin-samir-partner-with-lexus-on-four-part-youtube-creative-series/",
  csCourses: "https://colinandsamir.com/creator-startup",
};

const PEOPLE_STORIES: FileArticle[] = [
  // ------------------------------------------------------------------ Raj Shamani
  {
    slug: "raj-shamani-colin-and-samir-how-he-built-youtubes-biggest-podcast",
    title: "Raj Shamani told Colin and Samir how he built one of YouTube's biggest podcasts. Here are the lessons.",
    excerpt:
      "In a 98-minute conversation, the host of Figuring Out walked through the soap business, the 100-day Reels sprint and where the money comes from. We pulled out what a creator here can use.",
    content: `Two shows we follow closely just ended up in the same room.

In November 2026, [Colin and Samir](${CS.youtube}) sat down with [Raj Shamani](${RAJ.youtube}), days after his show announced it had become the most-subscribed podcast on YouTube. It is one of the most useful conversations about building an audience in South Asia that we have come across.

${WHO_RAJ}

## The conversation

The episode is called "The New King of Podcasts". It went up on Colin and Samir's YouTube channel on 18 November 2026 and runs for about 1 hour 38 minutes.

Everything below is our summary of what he said. We have paraphrased throughout. These are not his exact words.

## What he said

1. **Start in a market small enough to win.** He argued for winning one tiny market first and only then expanding. Being number one in a small space, he said, lets you charge several times more than being one of many in a big one.
2. **Nobody would hire him, so he became his own client.** After a falling-out over the family business, he wanted to start an agency. The people he pitched told him he had no influence and no followers. He took that as the job: build the audience himself.
3. **The 100-day sprint.** During the pandemic he posted between three and seven Reels a day for roughly 90 to 100 days. By his account, that took him from nothing to about 300,000 followers on Instagram.
4. **The podcast started tiny.** The first episode of Figuring Out was a live Zoom call with about 50 people watching. A later run of 54 audio-only episodes, he said, drew 40 to 50 listeners each.
5. **Sell the promise, not the guest.** For international guests, he reshapes the conversation for an Indian audience and builds the title and thumbnail around a promise that guest has not made anywhere else.
6. **Build around who you are, not a topic.** His advice to new creators was to build the brand around your own insecurity and ambition. Creators tied to a single topic, he said, get stuck.
7. **Keep a list of what you will not do.** Early on he turned down money from tobacco and betting companies. He said that discipline later attracted brands that pay better.

## By the numbers

These are his own figures, as he gave them on the show.

- **110 to 120 million →** views a month on his channel
- **About 70% →** of that audience is in India
- **₹70,000 →** what his first brand deal, with upGrad, paid in 2021
- **About 50 →** people watching the first episode of Figuring Out

## The money

He listed a long set of income lines, including ads, sponsorships, live shows, speaking, consulting and books. He described sponsorship as big business and ad income as a very small part, because advertisers pay little to reach viewers in India. Asked which piece is biggest, he said his other businesses now outweigh the podcast itself.

His point for other creators is one that matters a great deal here. Do not judge a market by its ad rates. An audience that brands badly want to reach can support a real business, even where ads pay very little.

## Our take

We have written before that ad money per view is low for audiences in this part of the world. This conversation is the best answer to that worry we have heard. One of the largest podcasts on YouTube was built in a low-ad-rate market, and by his account ads are a very small part of how it earns.

The part we would underline is the list of things he refuses. That is easy to admire once someone is famous. He says he made it when he was small and needed the money.

## Steal this

1. Name the **smallest market** you could realistically be number one in.
2. Write your own **not-to-do list** before a brand offers you money to break it.
3. Pick **one format** and post it daily for 90 days before you judge it.

## Watch the full interview

${SRC.rajOnCs}

## Sources

- ["The New King of Podcasts"](${SRC.rajOnCs}), The Colin and Samir Show, 18 November 2026
- [Transcript of the episode](${SRC.rajOnCsText}), The Singju Post, 19 November 2026`,
    content_type: "interview_breakdown",
    category: "growth-audience",
    geography: "south_asia",
    creator_type: "podcast",
    is_featured: true,
    is_demo: false,
    why_it_matters:
      "Pakistan and India share the same problem: advertisers pay little per view. He says ad income is a very small part of his business, which is exactly the model creators here need to study.",
    key_takeaways: [
      "Win one small market first, then expand.",
      "He says ad income is a very small part of what he earns.",
      "Do not judge a market by its ad rates.",
      "Decide what you will refuse before the offers arrive.",
    ],
    source_name: "The Colin and Samir Show",
    source_url: SRC.rajOnCs,
    original_published_at: "2026-11-18",
    featured_image: thumb("seWlwD8-5hg"),
    featured_image_alt: "Preview image of the episode The New King of Podcasts on The Colin and Samir Show",
    featured_image_credit: "preview of the video, Colin and Samir on YouTube",
    published_at: at(12),
  },
  {
    slug: "raj-shamani-records-225-episodes-a-year-publishes-150",
    title: "Raj Shamani records about 225 episodes a year, and does not publish a third of them",
    excerpt:
      "On stage in New York, he explained what he refuses to release, why he distrusts the niche-expert model, and what he got wrong when he started a company.",
    content: `Most advice for creators is about making more. This is a conversation about what to hold back.

In a live recording in New York, [Raj Shamani](${RAJ.youtube}) spoke to Simi Shah, host of the podcast South Asian Trailblazers. He was unusually open about the episodes he never released, and about what he got wrong when he started a company.

${WHO_RAJ}

## The conversation

The episode is titled "Raj Shamani: Building the #1 Podcast in India and Becoming #1 in the World". It was published on 10 April 2026 and runs for about 57 minutes.

What follows is our summary. We have paraphrased throughout. These are not his exact words.

## What he said

1. **A third of what he records never comes out.** He said he records roughly 220 to 230 episodes a year and publishes about 150. The rest are dropped.
2. **Some episodes are held back on principle.** He described never releasing one recorded episode because, in his view, it was gossip without insight, even though he expected it to do very well.
3. **He stays out of the easy categories.** He said he avoids subjects such as horror, religion and astrology, which he noted are the ones that tend to top podcast charts in India.
4. **Trust beats niche.** He argued that the idea of the narrow niche expert is out of date. What matters more, in his view, is whether an audience trusts you across several subjects.
5. **The ten-year test.** He said he only enters a field if he could stay in it for a decade while being underestimated.
6. **His origin story is less dramatic than the legend.** He said the popular version, that he had no choice but to work at 16, is overstated. His father's business was making a profit of roughly ₹40,000 to ₹50,000 a month, and he said he never had to support the family.
7. **He questions his own reason for starting House of X.** He said his co-founders now run that company and he holds only a very small share. Looking back, he said his mistake was the motive: he started it to prove that he could.

## By the numbers

These are his own figures, as he gave them in the conversation.

- **220 to 230 →** episodes he records in a year
- **About 150 →** episodes he actually publishes
- **₹70,000 →** his first brand deal, for one Reel
- **10 →** years he wants to be able to stay in any field he enters

## Our take

We think the most valuable line in this conversation is the one about dropped episodes. Every creator is told to publish more. Here is the biggest podcaster on YouTube saying he throws away roughly a third of his work.

That is expensive. Each of those recordings cost a guest's time, a crew and an edit. He is saying the audience's trust is worth more than the views he gave up.

We also respect how plainly he corrects his own myth. The honest version of a story is usually less dramatic, and more useful.

## Steal this

1. Decide **what you will not publish**, and write it down.
2. Before you start something new, ask whether you could **do it for ten years**.
3. Look at your last ten posts. Is there one you would **not release** if you held yourself to a higher bar?

## Watch the full interview

${SRC.rajOnSat}

## Sources

- ["Raj Shamani: Building the #1 Podcast in India and Becoming #1 in the World"](${SRC.rajOnSat}), South Asian Trailblazers, 10 April 2026
- [Transcript of the episode](${SRC.rajOnSatText}), The Singju Post, 3 June 2026`,
    content_type: "interview_breakdown",
    category: "growth-audience",
    geography: "south_asia",
    creator_type: "podcast",
    is_demo: false,
    why_it_matters:
      "The topics he avoids are the same ones that reliably get views in Pakistan too. His bet is that trust outlasts them, and the size of his audience suggests the bet can pay.",
    key_takeaways: [
      "He says he records about 220 to 230 episodes a year and publishes about 150.",
      "He avoids categories that reliably top the charts.",
      "He only enters a field he could stay in for ten years.",
      "He says he started one of his companies for the wrong reason.",
    ],
    source_name: "South Asian Trailblazers",
    source_url: SRC.rajOnSat,
    source_author: "Simi Shah",
    original_published_at: "2026-04-10",
    featured_image: thumb("Fk7h9-qFebY"),
    featured_image_alt: "Preview image of Raj Shamani on South Asian Trailblazers",
    featured_image_credit: "preview of the video, South Asian Trailblazers on YouTube",
    published_at: at(10),
  },
  {
    slug: "raj-shamani-case-study-soap-business-to-most-subscribed-podcast",
    title: "From a soap business in Indore to 23 million YouTube subscribers: the Raj Shamani playbook",
    excerpt:
      "It looks like an overnight success in 2026. It took four and a half years to reach his first 100,000 followers. We break down what he did in between.",
    content: `How do you build one of the largest podcasts on YouTube from a city most of the world's media has never visited?

In 2026, [Raj Shamani](${RAJ.youtube})'s channel grew by roughly eight million subscribers in under a year. It is tempting to read that as luck. The record says otherwise. Let's break it down.

${WHO_RAJ}

## The move

1. **He started with a product, not content.** As a teenager he went to work in his father's detergent business in Indore.
2. **He built an audience slowly, in public.** A 2021 profile in YourStory reported that it took him about four and a half years to reach his first 100,000 followers.
3. **He went all in during the pandemic.** The same profile says he handed the soap business to his father after the pandemic hit, to focus on content. On Colin and Samir's show he described posting between three and seven Reels a day for roughly 90 to 100 days.
4. **He started the podcast small and kept going.** By his own account, the first episode of Figuring Out was a live Zoom call with about 50 viewers, and a later run of 54 audio-only episodes drew 40 to 50 listeners each.
5. **He set rules for himself early.** He says he turned down tobacco and betting money when he was still small, and that he avoids categories such as horror, religion and astrology.

## The part nobody tells you

The slow years are the story. Four and a half years to 100,000 followers. Dozens of podcast episodes that almost nobody watched.

There was also a detour. In April 2023 he launched House of X, a platform to help creators build consumer brands. Three years later he said his co-founders now run it, that he holds only a very small share, and that his reason for starting it, to prove he could, was a mistake.

And the famous origin story has a correction attached, from the man himself. He has said the version in which he had no choice but to work at 16 is overstated.

## The scoreboard

Subscribers to his YouTube channel during 2026:

- **14.0 million →** on 1 January, according to data cited by Net Influencer
- **19.7 million →** on 8 October, when he signed with the agency WME
- **22 million →** on 13 November, when the show announced it was the most-subscribed podcast on YouTube
- **23.2 million →** on 1 December, as shown on his channel

One caution, also from Net Influencer: on the day of the announcement, his lead over the next show was very narrow, because YouTube rounds its public subscriber counts.

## The business model

On Colin and Samir's show in November 2026 he described where the money comes from. He called sponsorship big business and ad income a very small part, because advertisers pay little to reach viewers in India. Around those sit live shows, speaking, consulting and books. He added that his other businesses now outweigh the podcast itself.

In October 2026, Net Influencer reported that his company, Figuring Out Media, has more than 120 employees.

## Our take

We think the lazy reading of this story is "post a lot and get lucky". The record shows something else: a person who spent years being ignored, chose restrictions that cost him money early, and built an income that does not depend on ad rates.

That last point is the one for creators here. He did not wait for his market to pay well. He built a business that works in the market he has.

## Run the play

1. Expect **slow years**. Plan your money so you can survive them.
2. Write your **rules** while you are small.
3. Build your income around **sponsors and your own products**, not ad rates.
4. When something is not working, **say so and step back**, as he did with House of X.

## Watch: one of his best-known episodes

His conversation with the President of France, published in February 2026, is the featured video on his channel.

${yt("9QXCkMTbrSk")}

## Sources

- ["The New King of Podcasts"](${SRC.rajOnCs}), The Colin and Samir Show, 18 November 2026, and [its transcript](${SRC.rajOnCsText})
- [Raj Shamani on South Asian Trailblazers](${SRC.rajOnSat}), 10 April 2026, and [its transcript](${SRC.rajOnSatText})
- [YourStory profile](${SRC.yourstory}), 14 October 2021
- [BuzzInContent on the launch of House of X](${SRC.houseOfX}), 11 April 2023
- [Net Influencer on the subscriber milestone](${SRC.netInfluencerRaj}), 13 November 2026
- [Net Influencer on the WME signing](${SRC.netInfluencerWme}), 8 October 2026
- [The show's announcement](${SRC.podnews}), via Podnews, 13 November 2026
- [His YouTube channel](${RAJ.youtube}), checked 1 December 2026`,
    content_type: "case_study",
    category: "creator-businesses",
    geography: "south_asia",
    creator_type: "podcast",
    is_demo: false,
    why_it_matters:
      "He built a global-scale show from a mid-sized Indian city, in a market where ads pay little. The conditions are close to what a creator in Lahore, Karachi or Faisalabad faces.",
    key_takeaways: [
      "It took about four and a half years to reach his first 100,000 followers.",
      "He set rules about what he would refuse while he was still small.",
      "Ad income is, by his account, a very small part of the business.",
      "He openly says he started one of his companies for the wrong reason.",
    ],
    source_name: "The Colin and Samir Show, South Asian Trailblazers, YourStory, Net Influencer",
    source_url: SRC.netInfluencerRaj,
    featured_image: thumb("9QXCkMTbrSk"),
    featured_image_alt: "Preview image of Raj Shamani's episode with the President of France",
    featured_image_credit: "preview of the video, Raj Shamani on YouTube",
    published_at: at(9),
  },
  {
    slug: "raj-shamani-figuring-out-most-subscribed-podcast-on-youtube",
    title: "Raj Shamani's Figuring Out says it is now the most-subscribed podcast on YouTube",
    excerpt:
      "The show says it passed The Diary of a CEO and The Joe Rogan Experience in November. The lead was narrow, and the growth behind it was not.",
    content: `A podcast recorded in India is now the most-subscribed podcast on YouTube, according to the show itself.

On 13 November 2026, *Figuring Out with Raj Shamani* announced that it had reached 22 million subscribers. That put it ahead of The Diary of a CEO, at 21.9 million, and The Joe Rogan Experience, at 21.2 million.

${WHO_RAJ}

The trade publication Net Influencer, citing data from ThoughtLeaders, laid out how fast it happened. The channel passed 20 million subscribers on 23 October, overtook Joe Rogan's show on 5 November and passed Steven Bartlett's a week later.

It also added two notes of caution. On the day of the announcement the gap to the next show was very small, because YouTube rounds the subscriber numbers it shows in public. And the announcement does not explain which shows it compared itself with.

A few weeks earlier, in October, he had signed with the talent agency WME, which now represents him outside India.

## By the numbers

- **22 million →** subscribers on 13 November, according to the show's announcement
- **14.0 million →** subscribers on 1 January 2026, according to data cited by Net Influencer
- **8 million →** subscribers the show says it added during 2026
- **22% →** share of its YouTube subscribers outside India, according to the show
- **23.2 million →** subscribers shown on his channel on 1 December

The show also says it gets 1.4 billion views a month across platforms. The announcement does not explain how that figure is counted, so we are reporting it as the show's own claim.

## Our take

We think the headline matters less than the direction. Being ahead by a rounding error is not a meaningful lead, and it may well change from week to week.

What does matter is where the growth came from. The largest podcast audiences on YouTube used to be built in the United States and Britain. One of them is now built in India, largely in a mix of Hindi and English, for viewers that Western advertisers pay very little to reach.

For anyone making content in South Asia, that changes what looks possible.

## Your move

1. Stop treating a local-language audience as a smaller prize.
2. Read how he earns, in our [breakdown of his interview with Colin and Samir](/articles/raj-shamani-colin-and-samir-how-he-built-youtubes-biggest-podcast). It is mostly sponsorship, not ads.
3. Treat every "biggest in the world" claim with care, including this one. Ask who is counting, and how.

## Watch: his recent episode with Sam Altman

Published on 3 November 2026, shortly before the milestone.

${yt("TjPPIf-M6KE")}

## Sources

- [The show's announcement](${SRC.podnews}), via Podnews, 13 November 2026
- [Net Influencer's report](${SRC.netInfluencerRaj}), 13 November 2026
- [Net Influencer on the WME signing](${SRC.netInfluencerWme}), 8 October 2026
- [His YouTube channel](${RAJ.youtube}), checked 1 December 2026`,
    content_type: "news",
    category: "platforms",
    geography: "south_asia",
    creator_type: "podcast",
    is_demo: false,
    why_it_matters:
      "It is the clearest sign yet that a show made in South Asia, in local languages, can reach the very top of a global platform.",
    key_takeaways: [
      "The show announced 22 million subscribers on 13 November 2026.",
      "Its lead over the next show was very narrow on the day.",
      "The channel started 2026 at about 14 million subscribers.",
      "He signed with the agency WME in October 2026.",
    ],
    source_name: "Podnews and Net Influencer",
    source_url: SRC.netInfluencerRaj,
    original_published_at: "2026-11-13",
    featured_image: thumb("TjPPIf-M6KE"),
    featured_image_alt: "Preview image of Raj Shamani's episode with Sam Altman",
    featured_image_credit: "preview of the video, Raj Shamani on YouTube",
    published_at: at(11),
  },

  // ------------------------------------------------------------- Colin and Samir
  {
    slug: "colin-and-samir-do-not-count-youtube-ad-money-in-their-budget",
    title: "Colin and Samir do not count YouTube ad money in their budget. Here is why.",
    excerpt:
      "On the Creator Science podcast, the two explained how they price sponsorships, why they set a floor, and the test every new format has to pass.",
    content: `What if you ran your channel as though YouTube paid you nothing?

That is close to how [Colin and Samir](${CS.youtube}) plan their business. In a conversation with Jay Clouse on the Creator Science podcast, they explained why, and it is one of the clearest lessons on creator money we have heard.

${WHO_CS}

## The conversation

The episode is "Colin & Samir on the future of their channel and the creator economy", number 263 of Creator Science. It was released in July 2025 and runs for a little under an hour.

What follows is our summary. We have paraphrased throughout. These are not their exact words.

## What they said

1. **Ad money stays out of the plan.** They said they leave YouTube's ad payments out of their budgets, forecasts and hiring decisions, because it is the one income they cannot control.
2. **They learned it the hard way.** Samir said the channel's revenue was essentially flat for its first five years, and that money pressure pushed them into decisions they did not want to make.
3. **Sponsorships are sold from a menu.** They described selling brand deals from a pitch deck with a price sheet, not negotiating each one from scratch.
4. **There is a floor.** They set a lowest price, based on what they actually need to earn, and do not go below it.
5. **The early price did not add up.** Colin said they once charged probably around $1,200 for a sponsored mention. They would have needed about eight of those a month and could fill one or two, so it could not support them.
6. **A format must survive 52 weeks.** Their test for a new format is whether they could make it every week for a year.
7. **Merchandise is mostly about loyalty, for now.** Colin described it as a way for fans to belong. Samir said it could become real income, and Colin called it a missed opportunity.
8. **They doubt Shorts as a way to earn.** Short videos lower the barrier to getting attention, they said, but are weak at turning it into money.

## By the numbers

Their own figures, from the conversation.

- **0 →** how much YouTube ad money they count in their budget
- **About $1,200 →** what they once charged for a sponsored mention
- **52 →** weeks a format has to be able to last
- **3 →** times a week their newsletter goes out. They said it has never missed a send

## Our take

We think the budgeting rule is the one to copy first. Leave out the income you cannot control, and plan around what you can. If ad money arrives, it is a bonus.

That advice lands even harder here. If two creators in Los Angeles, with one of the best-paid audiences in the world, will not build their plans on ad money, a creator with a Pakistani audience has even less reason to.

The floor price matters just as much. A price based on what you need is a price you can defend.

## Steal this

1. Write next month's budget **without** any ad income in it.
2. Work out your **floor**: the lowest price that still covers your costs.
3. Ask of your current format: could I do this **every week for a year**?

## Watch the full interview

${yt("O50HPQ1eHYY")}

## Sources

- [Creator Science, episode 263](${SRC.creatorScience}), with a full transcript, July 2025
- [Video of the conversation](${yt("O50HPQ1eHYY")}), Jay Clouse on YouTube, July 2025`,
    content_type: "interview_breakdown",
    category: "monetisation",
    geography: "global",
    creator_type: "youtube",
    is_demo: false,
    why_it_matters:
      "Ad income per view is far lower for Pakistani audiences than for American ones. If creators in Los Angeles refuse to plan around it, creators here have even more reason to build on sponsors and products.",
    key_takeaways: [
      "They leave YouTube ad money out of their budget because they cannot control it.",
      "They sell sponsorships from a price sheet and set a floor price.",
      "A format has to be something they could make every week for a year.",
    ],
    source_name: "Creator Science",
    source_url: SRC.creatorScience,
    source_author: "Jay Clouse",
    original_published_at: "2025-07-15",
    featured_image: thumb("O50HPQ1eHYY"),
    featured_image_alt: "Preview image of Colin and Samir's interview with Jay Clouse",
    featured_image_credit: "preview of the video, Jay Clouse on YouTube",
    published_at: at(8),
  },
  {
    slug: "colin-and-samir-case-study-nearly-quit-then-built-a-media-company",
    title: "Colin and Samir nearly quit in 2019. Then they picked one subject and built a company around it.",
    excerpt:
      "In 2019 their books showed them $18,000 in the hole. Today they run a show, a newsletter, courses and live events.",
    content: `What do you do when you have been making videos for years and you are still losing money?

In 2019, [Colin and Samir](${CS.youtube}) were in that position. Digiday later reported that their books showed them $18,000 in the hole. Today they run a show, a newsletter, a set of courses and live events. Here is how that turned around.

${WHO_CS}

## The move

1. **They started in a niche.** The two began working together on a YouTube channel called The Lacrosse Network, and later made videos for brands.
2. **They went independent.** According to Digiday, they left the sports media company Whistle in 2016.
3. **A sponsor bought them time.** Digiday reported that a year-long brand ambassador contract with Samsung, offered in early 2020, gave them the income to work out what the channel should be about.
4. **They picked one subject.** During the pandemic they turned the channel into a talk show about creators. Samir later described that to Tubefilter as the turning point.
5. **They added a newsletter.** The Publish Press began in 2021. The earliest issue in its archive is dated April of that year.
6. **Then courses and events.** In January 2024 they launched a paid course with the platform Kajabi. In September 2025 they held their first self-hosted live event, in Brooklyn.

## The part nobody tells you

The low point was not at the start. It came several years in, after brand work with large companies and a channel that looked healthy from the outside.

In a 2025 interview on the Creator Science podcast, Samir said the channel's revenue was essentially flat for its first five years.

And in January 2025, both of them lost their homes in the Pacific Palisades area of Los Angeles, as Tubefilter reported at the time.

## The scoreboard

Subscribers to their main YouTube channel:

- **More than 700,000 →** in April 2022, according to Digiday
- **1 million →** in December 2022, marked on stage at a creator conference, according to Tubefilter
- **About 1.64 million →** on 1 December 2026, as shown on their channel

Tubefilter also reported that they keep the words value over views written on a whiteboard. After the first million, Samir said, they set no further subscriber target.

## The business model

There are four main parts.

- **Sponsorship.** They sell brand deals from a pitch deck with a price sheet, and have said they keep YouTube ad money out of their budget entirely.
- **The newsletter.** The Publish Press is free and goes out three times a week. In July 2026, Net Influencer reported that their newsletter reaches more than 160,000 creators and executives.
- **Courses.** Their site currently lists three, priced at $25, $299 and $899.
- **Events.** Their first event, in Brooklyn, drew more than 400 people, according to Tubefilter. A second, Press Publish LA, was announced for 28 May 2026.

No source we read gives a figure for their total revenue, so we are not offering one.

## Our take

We think the lesson is in step four. For years they made good videos about many things. The business only started working when they chose one subject and stayed with it.

The second lesson is how each part feeds the next. The show builds trust. The newsletter reaches people between episodes. The courses and events are things that trust lets them sell. None of it depends on what YouTube decides to pay.

## Run the play

1. If you cover many subjects, ask which **one** you could own.
2. Use one good sponsor deal to **buy yourself time**, not a lifestyle.
3. Add a second way to reach your audience that **you control**, such as email.
4. Only then build something to **sell**.

## Watch: their own account, from 2019

Recorded the year things were at their worst.

${yt("Yk4KG9Vc2Hs")}

## Sources

- [Digiday profile](${SRC.digiday}), 12 April 2022
- [The Publish Press archive on Substack](${SRC.publishPressArchive}), earliest issue April 2021
- [Tubefilter interview with Samir](${SRC.tubefilterMillion}), 22 December 2022
- [Tubefilter on the course launch](${SRC.tubefilterCourse}), 18 January 2024
- [Tubefilter on the Los Angeles fires](${SRC.tubefilterFire}), 13 January 2025
- [Tubefilter on Press Publish LA](${SRC.tubefilterLa}), 10 March 2026
- [Net Influencer](${SRC.netInfluencerLexus}), 15 July 2026
- [Creator Science, episode 263](${SRC.creatorScience}), July 2025
- [Their courses page](${SRC.csCourses}) and [YouTube channel](${CS.youtube}), checked 1 December 2026`,
    content_type: "case_study",
    category: "creator-businesses",
    geography: "global",
    creator_type: "youtube",
    is_demo: false,
    why_it_matters:
      "Their path, one subject, then a newsletter, then things to sell, needs no large audience to begin and no dependence on ad rates. That makes it unusually easy to adapt here.",
    key_takeaways: [
      "The business turned when they chose one subject and stayed with it.",
      "A year-long sponsor deal gave them the time to change direction.",
      "They earn from sponsorship, a newsletter, courses and events.",
      "They keep YouTube ad money out of their budget.",
    ],
    source_name: "Digiday, Tubefilter, Net Influencer, Creator Science",
    source_url: SRC.digiday,
    featured_image: thumb("Yk4KG9Vc2Hs"),
    featured_image_alt: "Preview image of the video The Story of Colin and Samir",
    featured_image_credit: "preview of the video, Colin and Samir on YouTube",
    published_at: at(7),
  },
  {
    slug: "colin-and-samir-start-over-lexus-youtube-series",
    title: "Colin and Samir make a four-part YouTube series with Lexus, called Start Over",
    excerpt:
      "The series began in July 2026 and runs through the year. It shows what a large brand deal looks like when it is a show, not an advert.",
    content: `What does a brand deal look like when the brand pays for a whole series, not a mention?

In July 2026, [Colin and Samir](${CS.youtube}) began a four-part YouTube series made with the car company Lexus. It is called "Colin & Samir Start Over", and according to Net Influencer the first episode came out on 14 July, with the rest released through the year.

${WHO_CS}

The trade publication reported that the series features two Lexus vehicles, the GX 550 and the RZ 550e, that the company Portal A helped with the production, and that Google supported the partnership.

The idea behind it is personal. Both of them lost their homes in the Pacific Palisades area of Los Angeles in January 2025. According to the report, the series grew out of a personal reset after that.

A video from the series, titled "My burned down car.", was published on their channel on 29 July 2026.

## By the numbers

- **4 →** episodes in the series
- **14 July 2026 →** the date of the first episode, according to Net Influencer
- **2 →** Lexus vehicles featured
- **More than 160,000 →** people their newsletter reaches, according to the same report

## Our take

We think this is worth studying because of the shape of the deal, not the size of the brand.

Most sponsorships are a mention inside a video. Here the brand paid for a series with its own name, its own story and its own run of episodes. The cars are in it, but the subject is the creators.

That is where the top of this business is heading. Brands are learning that an audience will watch a creator's show for an hour, and will skip an advert in seconds.

It also fits something they have said in interviews: that they sell sponsorships from a price sheet and do not rely on YouTube's ad money. A series like this is what that approach looks like at scale.

## Your move

1. Next time you pitch a brand, offer **a short series** as well as a single post.
2. Build the idea around **your story**, with the product inside it.
3. Read how they price their work, in our [breakdown of their Creator Science interview](/articles/colin-and-samir-do-not-count-youtube-ad-money-in-their-budget).

## Watch: a video from the series

${yt("w9UnL0FjT8U")}

## Sources

- [Net Influencer's report](${SRC.netInfluencerLexus}), 15 July 2026
- [Tubefilter on the Los Angeles fires](${SRC.tubefilterFire}), 13 January 2025
- ["My burned down car."](${yt("w9UnL0FjT8U")}), Colin and Samir on YouTube, 29 July 2026`,
    content_type: "news",
    category: "brand-partnerships",
    geography: "global",
    creator_type: "youtube",
    is_demo: false,
    why_it_matters:
      "Brands in Pakistan mostly buy single posts. A series built around the creator's own story is a format local creators can pitch at any budget.",
    key_takeaways: [
      "The deal is a four-part series, not a sponsored mention.",
      "The series is built around the creators' own story.",
      "It began in July 2026 and runs through the year.",
    ],
    source_name: "Net Influencer",
    source_url: SRC.netInfluencerLexus,
    original_published_at: "2026-07-15",
    featured_image: thumb("w9UnL0FjT8U"),
    featured_image_alt: "Preview image of the video My burned down car. by Colin and Samir",
    featured_image_credit: "preview of the video, Colin and Samir on YouTube",
    published_at: at(6),
  },
];

/**
 * Every real piece on the site while there is no database. The first stories
 * (Raj Shamani, Colin and Samir) are above; later ones live in ./people (one
 * file per person), ./news and ./guides.
 */
export const REAL_ARTICLES: FileArticle[] = [
  ...PEOPLE_STORIES,
  ...MRBEAST,
  ...JOHNNY_HARRIS,
  ...ALI_ABDAAL,
  ...JUNAID_AKRAM,
  ...IRFAN_JUNEJO,
  ...FOOD_FUSION,
  ...ANKUR_WARIKOO,
  ...SHEHZAD_GHIAS,
  ...NEWS_ARTICLES,
  ...GUIDE_ARTICLES,
];
