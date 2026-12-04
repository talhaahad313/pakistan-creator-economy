import type { FileArticle } from "../../demo/shared";
import { thumb, when, whoBox, yt } from "../helpers";

/**
 * Real story about Junaid Akram. Researched on 1 and 2 December 2026; the
 * fact sheet is in research/dossiers/junaid-akram.md.
 * The interviews are mostly in Urdu and were read from YouTube's automatic
 * captions, which have no speaker labels. Nothing is quoted, every figure is
 * given as his own claim with its date, and figures the captions garbled
 * (his first fee, his Patreon numbers, what Facebook pays him) are left out.
 */

const LINKS = {
  youtube: "https://www.youtube.com/@GanjiSwag",
  facebook: "https://www.facebook.com/junaid.akram",
  instagram: "https://www.instagram.com/ganjiswag/",
};

const WHO = whoBox(
  "Who is Junaid Akram?",
  "Junaid Akram, known as Ganjiswag, is a comedian, YouTuber and podcaster from Karachi. In December 2026 his main YouTube channel had about 1.27 million subscribers and his Facebook page almost 1.9 million followers. He started with stand-up comedy in 2010, worked in sales in Dubai, and has hosted Junaid Akram's Podcast since October 2018.",
  [
    ["YouTube", LINKS.youtube],
    ["Facebook", LINKS.facebook],
    ["Instagram", LINKS.instagram],
  ],
);

const SRC = {
  digitales: yt("s_cr66OW05Q"),
  hustle: yt("_edHsmpge6c"),
  excuseMe: yt("6okq2fe4gZo"),
  ary: yt("sl43-sqOJ6s"),
  ownClip: yt("2rTqFS_HwL8"),
  response: yt("zr97-msjLoE"),
  firstPodcast: yt("H7UEJemZ_OM"),
  tripleTrouble: yt("ICHkrMtJjtc"),
  channel: "https://www.youtube.com/@ganjiswag/about",
  dawn2016: "https://images.dawn.com/news/1176028",
  tribune2017: "https://tribune.com.pk/story/1372892/entertainment",
  tribune2022: "https://tribune.com.pk/story/2360457/entertainment",
  journalismPakistan:
    "https://www.journalismpakistan.com/influencer-junaid-akram-apologizes-for-paid-promotion-of-punjab-government",
  aaj: "https://english.aaj.tv/news/amp/330380074",
};

export const JUNAID_AKRAM: FileArticle[] = [
  {
    slug: "junaid-akram-what-he-says-about-money-brands-and-failed-channels",
    title: "Junaid Akram made comedy for years before a brand paid him. Here is what he has said about the money.",
    excerpt:
      "We went through five recordings from 2022 to 2026. He is unusually open about what pays, what failed, and why he says sponsors in Pakistan take at least four months to pay.",
    content: `How long would you keep making videos if nobody paid you?

For [Junaid Akram](${LINKS.youtube}), the answer was about four years. He is one of the best-known comedians on Pakistani YouTube, and he talks about the business more openly than almost anyone. So we went through his long interviews and pulled out what is useful.

${WHO}

## The interviews

We worked from five recordings:

- **DigiTales**, with host Faizan S Syed, 31 May 2024. Two hours, and the richest of the five.
- **Hustle**, with host Maham Khalid, 20 December 2022.
- **Excuse Me with Ahmad Ali Butt**, 24 December 2023.
- **ARY Podcast**, 19 November 2026. Short and recent.
- **His own video** answering a viewer's question about why creator businesses struggle in Pakistan, 7 October 2025.

Most of it is in Urdu. We read YouTube's automatic captions, which contain mistakes, so everything below is paraphrased. These are not his exact words. Every figure is his own claim, and we give the date he said it.

## The money, in order

This is the part most people skip. Look at the gaps between the dates.

- **2010 →** An open mic at the T2F cafe in Karachi, his start in stand-up, according to The Express Tribune.
- **2012 →** His first comedy sketch goes viral. Dawn Images reported that it had about 50,000 views by the next morning. It earned nothing. He moved to Dubai and took a sales job.
- **End of 2015 or 2016 →** His first paid work for a brand, while still in Dubai. He has given both dates. Dawn Images reported a video sponsored by Foodpanda by August 2016.
- **2016 to early 2017 →** He leaves the job and moves back to Karachi.
- **2018 →** He rents a studio. The first episode of his podcast goes out on 24 October.
- **After 2018 →** YouTube's advert money becomes meaningful. That is how the host summed it up in the 2024 interview, and he agreed.

So: two years of stand-up before the first viral video. About four more before a brand paid. At least two more before the platform paid.

## What he said about getting paid

1. **Never quote in thousands.** For his first brand deal he planned to ask for 50,000. Before replying he phoned another creator, who told him never to quote a brand in thousands. He asked for a figure in lakhs. A lakh is 100,000. The brand agreed at once, and he wondered why he had not asked for more.
2. **One deal is not a career.** He did not resign after the first payment. A deal can come once or twice, he said in 2026, and you should not burn your boat until the work is regular. He left Dubai only when brand income kept coming and had passed his salary.
3. **The platform pays last.** In his early years, he said, YouTube's adverts brought in very little. In that 2024 interview, the money of those years was put down to sponsors, partnerships and paid talks at colleges and events.
4. **Views from Pakistan pay less.** He said in 2023 that what matters is where your viewers are, not where the channel is registered. By his example, 10,000 views from Australia pay more than 200,000 from Pakistan. His own content, he added, is sometimes so much about Karachi that it means little even to someone in Lahore.

## What he said about building a team

5. **Buy tools before property.** He said other people put their first earnings into a plot. He bought a camera. Then he hired someone to run it. Then a computer for editing, then an editor, then a studio.
6. **The studio was a bet.** When he rented a studio for the podcast in 2018, creator friends asked why he would pay a lakh rupees in rent when he was doing fine filming at home. He has called starting the podcast a huge risk. He also said working from home was making him unhappy, and he wanted a place he had to put shoes on to go to.
7. **It is a big team.** He said he had 28 people in December 2023 and 26 in July 2024, where a typical YouTuber has two to four. In 2022 he said that of all his channels, only the main one made money. In July 2024 he said more than half of what he runs loses money.

## What he said about failing

8. **Thirty formats, thirteen left.** In 2024 he said his main channel carried 13 shows, the survivors of about 30 he had tried.
9. **Your audience does not follow you everywhere.** He opened a gaming channel, a sports channel, a cooking channel and others. He assumed a small share of his millions of followers would come along. They did not. His lesson: viewers want him on screen, in everything.
10. **The education channel cost about a crore.** A crore is 10 million rupees. He said he spent about that on a channel teaching school subjects through animation, ran it for about a year and a half, and paused it. The people watching turned out to be animators and designers, not students.
11. **He still thinks it was right to try.** He would rather fail now, he said, than wonder at 60 what might have happened.

## What he said about sponsors today

This comes from his own video of October 2025, and it is the most direct account we have found of how sponsorship works for a creator in Pakistan.

12. **There are now more adverts than he would like.** He said his videos used to be about 70% entertainment and 30% promotion, and that this has now tipped the other way. The reason he gave: he sets himself an income target for the year.
13. **Brands pay late.** By his account, nobody pays in under four months.
14. **Almost every deal is a one-off.** He said that if five brands signed with him for a year, he would hit his target and run far fewer adverts. Brands do not want that. The one exception he named is the car company MG, which gave him a car. In return he has committed to make content for them over a fixed period. He called it the first deal of that kind in his career.
15. **Why he sells no T-shirts.** He said few fans would pay Rs 2,000 for a T-shirt, so it makes no sense. He has also said he will not sell a course. In May 2024 he told DigiTales he expected many buyers to give up within three months and then blame him, and he did not want money that left most buyers unhappy.
16. **Fans cannot easily pay him directly.** Many viewers have no bank card, he said, which holds back memberships. He also said TikTok does not pay creators in Pakistan at all.

## What he said about the work itself

17. **Three questions.** His test for an idea, from 2026: do you like it, does the public react to it, and will a brand pay for it? His example was science videos. He loves them. A biscuit brand will not sponsor one.
18. **Cut a trailer.** He makes long videos, then cuts a 90-second vertical clip that sends people to the full one. If he does not hold a viewer in the first five seconds, he said, the thumb keeps scrolling.
19. **Think like your own customer.** As a salesman in Dubai he noticed that he hated sales calls at 9am himself. So he started calling at 11. He applies the same test to videos: if you only watch short clips yourself, do not make 26-minute videos.
20. **If your channel is falling, stop and think.** Take a break, work out what went wrong, and come back with something better. Do not sit refreshing the numbers.

## The mistake he owned

In the summer of 2024 he published a video praising the Punjab government's first 100 days. It was paid for, and it did not say so.

After a backlash he posted a response on his own channel. He said leaving out the label was a mistake and took responsibility for it. He also called the video lazy, because he had made it from his studio and not gone to see the work himself. JournalismPakistan reported the apology on 13 July 2024. He said he would give the fee to his library project.

Two months later he announced he was switching off, saying the constant travel, meetings and work had burnt him out, Aaj English reported. The channel has been active since.

## By the numbers

- **About 4 years →** from his first viral sketch to his first brand payment
- **1.27 million →** subscribers on his main YouTube channel on 1 December 2026
- **26 →** people on his team in July 2024, by his account
- **13 of about 30 →** formats that survived, as he counted them in May 2024
- **About Rs 1 crore →** what he says the paused education channel cost him
- **At least 4 months →** how long he says brands take to pay

## Our take

We think this is the most honest account of a Pakistani creator's business that exists in public, and it is not a comfortable one.

On paper he has made it: more than a million subscribers, a studio, a team. But listen to what he describes. In 2022 he said only the main channel made money. In 2024 he said more than half of what he runs loses money. Sponsors pay late and will not commit. The things creators abroad lean on, like merchandise, memberships and courses, have not worked for him or he will not sell them. So he runs more adverts than he wants to. And in 2023 he said viewers ask why he is not as outspoken or as funny as he used to be.

There are two lessons in that. The first is about patience. Six years passed between that open mic and the day content could replace his salary. He got through them because he had a job.

The second is about the paid video. By his own account, he hurt his fans by not labelling one piece of paid work. He then said so plainly and took the blame. Label everything. It costs you nothing on the day, and it protects the only thing you are really selling.

## Steal this

1. Before you name a price to a brand, **ask a creator who has done it**. He nearly asked for a fraction of what the brand was ready to pay.
2. Keep your job until brand work is **regular**, not until the first payment.
3. Put a **payment date** in writing. Our guide to [reading a brand contract](/articles/how-to-read-a-brand-contract) shows where.
4. **Label paid work**, every time.
5. Test a new idea against **his three questions** before you spend money on it.
6. Do not assume your followers will come to a second channel. **Test small first.**

## Watch: the longest interview

${SRC.digitales}

## Watch: his own video on sponsors in Pakistan

${SRC.ownClip}

## Sources

- ["King Of YouTube ft. @GanjiSwag"](${SRC.digitales}), DigiTales, 31 May 2024
- ["How Junaid Akram became content creator?"](${SRC.hustle}), Hustle, 20 December 2022
- ["Excuse Me with Ahmad Ali Butt, ft. Junaid Akram"](${SRC.excuseMe}), 24 December 2023
- ["Interesting Conversation with Junaid Akram"](${SRC.ary}), ARY Podcast, 19 November 2026
- ["Influencer Economy Doesn't Work in Pakistan"](${SRC.ownClip}), Junaid Akram Clips, 7 October 2025
- [His response video on the paid promotion](${SRC.response}), 12 July 2024
- [The first episode of his podcast](${SRC.firstPodcast}), 24 October 2018
- [Triple Trouble Podcast, episode 163](${SRC.tripleTrouble}), 8 August 2026, for when he moved back from Dubai
- [Dawn Images](${SRC.dawn2016}), 15 August 2016
- The Express Tribune, [3 April 2017](${SRC.tribune2017}) and [7 June 2022](${SRC.tribune2022})
- [JournalismPakistan](${SRC.journalismPakistan}), 13 July 2024
- [Aaj English](${SRC.aaj}), 18 September 2024
- [His YouTube channel](${SRC.channel}), checked 1 December 2026`,
    content_type: "interview_breakdown",
    category: "monetisation",
    geography: "pakistan",
    creator_type: "youtube",
    is_demo: false,
    why_it_matters:
      "This is a Pakistani creator describing the Pakistani market in his own words: local views that pay little, late payments, one-off deals and fans without bank cards. If you plan to earn from content here, these are the conditions he says to plan for.",
    key_takeaways: [
      "By his account, about four years passed between his first viral video and his first brand payment.",
      "He says brands in Pakistan take at least four months to pay and rarely sign for longer than one video.",
      "Of about 30 formats he tried, he says 13 survived. One failed channel cost about a crore rupees.",
      "He apologised in 2024 for a paid video he had not labelled.",
    ],
    source_name: "DigiTales",
    source_url: SRC.digitales,
    original_published_at: "2024-05-31",
    featured_image: thumb("s_cr66OW05Q"),
    featured_image_alt: "Preview image of Junaid Akram on the DigiTales podcast",
    featured_image_credit: "preview of the video, DigiTales on YouTube",
    published_at: when(2026, 12, 2, 12),
  },
];
