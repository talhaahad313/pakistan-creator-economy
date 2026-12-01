import type { FileArticle } from "../demo/shared";
import { when, whoBox } from "./helpers";

/**
 * Real news, researched on 1 December 2026 from pages that were opened, then
 * checked a second time against those pages. Each story says whose claim a
 * figure is and what could not be confirmed. Nothing is quoted: statements
 * are paraphrased. These stories have no photo, so cards use the generated
 * cover and the article shows no header picture.
 */

const SRC = {
  // Instagram "Features"
  featuresNational: "https://www.thenationalnews.com/future/technology/2026/10/26/instagram-long-videos-features-mosseri/",
  featuresSmt: "https://socialmediatoday.com/news/instagram-rolls-out-limited-features-test-in-the-us/872825",
  featuresTubefilter: "https://www.tubefilter.com/2026/10/26/instagram-features-longer-uploads-clips-as-reels/",
  featuresDexerto: "https://www.dexerto.com/entertainment/instagram-takes-aim-at-youtube-with-new-90-minute-video-test-3422003/",
  // YouTube experiments thread (clean-up window and payout threshold)
  ytExperiments: "https://support.google.com/youtube/thread/18138167?hl=en",
  cleanupDexerto:
    "https://www.dexerto.com/youtube/youtube-tests-new-policy-letting-creators-delete-videos-to-avoid-permanent-bans-3423181/",
  thresholdTubefilter: "https://www.tubefilter.com/2026/10/28/youtube-partner-program-lower-payout-threshold-test/",
  // YouTube Replace song
  replaceSong:
    "https://support.google.com/youtube/blog/476172346/new-music-creation-tool-to-help-resolve-copyright-claims?hl=en-gb",
  replaceSongContentGrip: "https://www.contentgrip.com/youtube-ai-music-claim-repair/",
  replaceSongHelp: "https://support.google.com/youtube/answer/2902117",
  // Instagram Edits
  editsPage: "https://edits.instagram.com/desktop/",
  editsTnw: "https://thenextweb.com/news/instagram-launches-free-edits-video-editor-for-mac-with-4k-exports",
  // PTA
  ptaTribune: "https://tribune.com.pk/story/2638811/pta-rejects-misleading-notification-claiming-tiktok-ban-in-pakistan",
  ptaProPakistani: "https://propakistani.pk/2026/11/05/pta-gives-statement-on-tiktok-ban-in-pakistan/",
  ptaSite: "https://www.pta.gov.pk/",
  ptaDawn: "https://www.dawn.com/news/1659025",
  ptaReleases: "https://www.pta.gov.pk/category/press-releases",
  // Pakistan Influencer Awards
  awardsArabNews:
    "https://www.arabnews.pk/pakistan/serious-industry-huge-potential-content-creators-bag-awards-at-first-pakistan-influencer-awards-3006463",
  awardsMinuteMirror: "https://minutemirror.com.pk/pakistans-top-digital-creators-shine-at-inaugural-awards-658191/",
  // FBR
  fbrMinuteMirror:
    "https://minutemirror.com.pk/fbr-introduces-new-tax-procedure-for-social-media-creators-based-on-views-634973/",
  fbrKhaleej: "https://www.khaleejtimes.com/business/pakistan-to-tax-overseas-content-creators-who-earn-from-local-audiences",
  fbrTribune: "https://tribune.com.pk/story/2632868/content-creators-influencers-seek-tax-concessions",
  fbrSite: "https://www.fbr.gov.pk/",
  fbrSro1641: "https://download1.fbr.gov.pk/SROs/20269231394838697SRO1641.pdf",
  fbrSro1642: "https://download1.fbr.gov.pk/SROs/20269231394538668SRO1642.pdf",
  // Egypt
  egyptStreets: "https://egyptianstreets.com/2026/11/02/egypt-moves-to-regulate-social-media-content-creators/",
  egyptGazette: "https://egyptian-gazette.com/egypt/egypts-information-minister-pledges-support-for-digital-content-creators",
  // TikTok Awards Southeast Asia
  tiktokHive: "https://www.thehive.asia/2026/11/meet-the-winners-of-the-first-tiktok-awards-southeast-asia.html",
  tiktokBernama: "https://bernama.com/en/news.php?id=2633134",
  tiktokFmt:
    "https://www.freemalaysiatoday.com/category/leisure/2026/12/01/4-malaysians-honoured-at-southeast-asia-s-tiktok-awards",
};

export const NEWS_ARTICLES: FileArticle[] = [
  {
    slug: "instagram-tests-features-90-minute-horizontal-videos",
    title: "Instagram is testing 90-minute horizontal videos, and calls them Features",
    excerpt:
      "The test reached a small group of creators in the United States on 26 October 2026, after starting in Brazil. There is no plan yet for how these videos will pay.",
    content: `Would you post a full podcast episode on Instagram?

On 26 October 2026, Instagram brought a test of that idea to the United States. Adam Mosseri, who runs Instagram, announced it. The test is called Features: horizontal videos that can be up to 90 minutes long.

According to Social Media Today, the test ran in Brazil first and opened to a selected group of creators in the United States on 26 October. Tubefilter, citing The Hollywood Reporter, said Instagram plans to widen it to tens of thousands of US creators over the coming months.

A second test goes with it, called Clips as Reels. It lets you link up to eight Reels to one long video, so a short clip can send people to the full episode.

## What about money?

There is no payment plan yet. Meta, the company that owns Instagram, told the news site TechCrunch it is too early to describe how these videos will earn, Tubefilter reported. Meta says it is looking at money from brands, from fans and from Instagram itself.

Dexerto reported that the videos do not have to be exclusive to Instagram, and that creators can keep their own advertising deals.

## By the numbers

- **90 minutes →** the longest video allowed in the test
- **8 →** Reels you can link to one long video
- **2 →** countries in the test so far: Brazil and the United States
- **2022 →** the year Instagram closed IGTV, its earlier home for long videos, according to Social Media Today

## Our take

We think this is Instagram going after the interviews and podcasts that people now watch on YouTube.

Be careful, though. Instagram has tried long video before and shut it down. And a platform with no payment plan is asking you to work for reach alone.

So we would not move anything. What is worth copying is the shape: short clips that lead to one long video. That works on any platform.

## Your move

1. There is nothing to switch on. **Pakistan is not in the test.**
2. Keep your full episodes **where they already earn**.
3. Practise cutting clips that point somewhere, with our guide to [turning one long video into ten short clips](/articles/one-long-video-into-ten-short-clips).

## Sources

- [The National](${SRC.featuresNational}), 26 October 2026
- [Social Media Today](${SRC.featuresSmt}), 26 October 2026
- [Tubefilter](${SRC.featuresTubefilter}), 26 October 2026
- [Dexerto](${SRC.featuresDexerto}), 26 October 2026`,
    content_type: "news",
    category: "platforms",
    geography: "global",
    creator_type: "podcast",
    is_demo: false,
    why_it_matters:
      "If long video arrives on Instagram with a way to earn, an interview show or podcast could live on two platforms. For now it is a test in two countries with no payment plan.",
    key_takeaways: [
      "Instagram is testing horizontal videos up to 90 minutes long.",
      "The test is in Brazil and the United States only.",
      "No payment plan has been announced.",
      "A second test links short Reels to the full video.",
    ],
    source_name: "Social Media Today",
    source_url: SRC.featuresSmt,
    original_published_at: "2026-10-26",
    published_at: when(2026, 12, 1, 12),
  },
  {
    slug: "pta-says-tiktok-ban-notice-is-fake",
    title: "The PTA says a notice announcing a TikTok ban in Pakistan is fake",
    excerpt:
      "A document with the regulator's name and logo spread online in early November 2026. The PTA said it had issued no such order.",
    content: `Did you see the notice saying TikTok was banned again?

It was fake. On 5 November 2026, the Pakistan Telecommunication Authority said it had issued no notification banning TikTok, and that the document going around was false. The Express Tribune and ProPakistani both reported the statement, which the PTA made on X.

${whoBox(
  "What is the PTA?",
  "The Pakistan Telecommunication Authority is the government body that regulates phone and internet services in Pakistan. When a platform is blocked in the country, the PTA is the body that tells internet providers to block it, sometimes on a court's order.",
  [["PTA website", SRC.ptaSite]],
)}

According to ProPakistani, the fake document was dated 4 November 2026 and carried the PTA's name and logo. It claimed internet providers had been told to block TikTok at once.

The PTA asked people to rely only on its website and its verified accounts.

Neither report says who made the fake notice.

## By the numbers

- **5 November 2026 →** the day the PTA said the notice was fake
- **About 4 months →** how long TikTok was blocked before the PTA restored it on 19 November 2021. Dawn dates that block to 20 July 2021. The Express Tribune calls it nearly five months.
- **0 →** press releases about a TikTok ban on the PTA's website when we checked on 1 December 2026. The denial itself was posted on X.

## Our take

We think this rumour spread because it sounded possible. TikTok really has been blocked in Pakistan before, so people believed it and shared it.

For a creator, the fake notice is a useful scare. If one platform is your whole business, one order can switch it off. That is true whether the order is real or not.

## Your move

1. Before you share a ban notice, **check the PTA's verified accounts** and its website.
2. Do not post a panic video. **Wrong news costs you trust.**
3. Build one audience you own. Start with our guide to [what an email list is](/articles/what-an-email-list-is-and-why-to-start-one).

## Sources

- [The Express Tribune](${SRC.ptaTribune}), 5 November 2026
- [ProPakistani](${SRC.ptaProPakistani}), 5 November 2026
- [Dawn on the 2021 block](${SRC.ptaDawn}), 19 November 2021
- [PTA press releases](${SRC.ptaReleases}), checked 1 December 2026`,
    content_type: "news",
    category: "policy-industry",
    geography: "pakistan",
    creator_type: "short_form",
    is_demo: false,
    why_it_matters:
      "TikTok is not banned. The scare is a reminder that a creator whose whole audience sits on one app can lose it overnight.",
    key_takeaways: [
      "The PTA says it issued no order banning TikTok.",
      "The fake document carried the PTA's name and logo.",
      "Check the regulator's verified accounts and website before sharing a ban notice.",
    ],
    source_name: "The Express Tribune",
    source_url: SRC.ptaTribune,
    original_published_at: "2026-11-05",
    published_at: when(2026, 12, 1, 10),
  },
  {
    slug: "youtube-ai-music-replace-song-copyright-claims-more-countries",
    title: "YouTube lets more creators swap a claimed song for AI-made music",
    excerpt:
      "The tool was only in the United States. On 3 November 2026 YouTube opened it to most countries outside the European Economic Area.",
    content: `Has a song in the background ever got your video claimed?

On 3 November 2026, YouTube widened a tool built for that problem. Inside YouTube Studio, you can now replace a claimed song with new music made by AI. The tool was only available in the United States before. YouTube says it is now open to creators in most countries outside the European Economic Area, which is the European Union plus Iceland, Liechtenstein and Norway.

${whoBox(
  "What is a Content ID claim?",
  "Content ID is YouTube's system for spotting music and video that belongs to someone else. When it finds a match in your upload, the owner can claim the video. That can mean the ad money goes to them, or the video is blocked.",
  [["YouTube's announcement", SRC.replaceSong]],
)}

## How it works

According to YouTube's post, you open the Replace song tool in YouTube Studio and press Create under Suggestions. The tool makes four instrumental tracks, each three minutes long. You can loop a track and change its volume.

When the claimed audio is fully replaced, YouTube says the claim is removed automatically.

## The limits

- The music is **instrumental only**. No singing.
- It is **not in the Studio mobile app** yet.
- YouTube says the music is meant only for videos made on YouTube.
- YouTube says that once you save the edited video, you **cannot undo it**.
- The trade site ContentGrip points out that nothing guarantees a video's earnings come back.

YouTube has not published a list of countries. Pakistan is outside the European Economic Area, so it should be included, but we have not been able to confirm that. Look in your own Studio.

## By the numbers

- **4 →** tracks the tool makes each time
- **3 minutes →** the length of each track
- **3 November 2026 →** the date YouTube announced the wider release

## Our take

We like this one. YouTube already let you cut the claimed part out, mute the song or swap in a track from its own library. Now it can also make a new track for you.

But it is a repair, not a plan. The better habit is to use music you are allowed to use in the first place.

## Your move

1. Open YouTube Studio on a computer and look for **videos with a copyright claim**.
2. **Keep a copy** of the original video before you replace anything. The edit cannot be undone.
3. For new videos, choose music you have the right to use **before you edit**.

## Sources

- [YouTube's announcement](${SRC.replaceSong}), 3 November 2026
- [YouTube Help: remove claimed content from a video](${SRC.replaceSongHelp})
- [ContentGrip](${SRC.replaceSongContentGrip}), 5 November 2026`,
    content_type: "news",
    category: "tools-ai",
    geography: "global",
    creator_type: "youtube",
    is_demo: false,
    why_it_matters:
      "Vlogs and edits with background music are a common reason for claims. If the tool is live in Pakistan, an old claimed video can be repaired without deleting it and losing its views.",
    key_takeaways: [
      "YouTube can replace a claimed song with AI-made instrumental music.",
      "It is now open to most countries outside the European Economic Area.",
      "The edit cannot be undone, so keep your original file.",
      "YouTube has not published a list of countries.",
    ],
    source_name: "YouTube Help",
    source_url: SRC.replaceSong,
    original_published_at: "2026-11-03",
    published_at: when(2026, 12, 1, 9),
  },
  {
    slug: "fbr-tax-rules-social-media-earnings-views",
    title: "The FBR has set out how it will tax social media earnings, and views may count",
    excerpt:
      "The new procedure treats every 1,000 YouTube views as at least Rs195 of earnings before costs. Some important details are still unclear.",
    content: `What if the tax office worked out your income from your views, not your bank account?

That is the idea behind a new tax procedure for people in Pakistan who earn from social media. The Federal Board of Revenue issued the notification, numbered SRO 1641(I)/2026, on 23 September 2026.

${whoBox(
  "What is the FBR?",
  "The Federal Board of Revenue is Pakistan's national tax authority. It collects income tax and writes the rules for how income is reported.",
  [["FBR website", SRC.fbrSite]],
)}

We read the notification on the FBR's website and checked the points below against it. Where something comes from a news report, we name the outlet.

## What the notification says

1. **Views have a minimum value.** Your earnings before costs are treated as at least Rs195 for every 1,000 views on YouTube videos. The notification says the figure can be revised. By that sum, one million views count as Rs195,000. Minute Mirror reported that this applies even if YouTube paid you less, unless you can prove your real figure to the tax office.
2. **Expenses are capped.** You can claim costs of up to 30% of your total revenue.
3. **Tax is paid through the year.** Advance tax is worked out each quarter, and this income goes in its own part of your annual tax return.
4. **Creators abroad are covered too.** A second notification, SRO 1642(I)/2026, covers people outside Pakistan who have more than 50,000 users in Pakistan in a tax year, or 12,250 in a quarter.

## What creators said

On 4 October 2026, The Express Tribune reported that creators asked the government to review the rules. One industry executive, Dr Noman Ahmed Said of SI Global Solutions, asked for the 30% cap to be reconsidered, for relief for new creators and for a published study of what the rules will do. The article also says there is no reliable national figure for how much creators earn.

## What is still unclear

- The **date the rules take effect**. The notification is dated 23 September 2026 and gives no separate start date.
- The **tax rate**. The notification does not set one. The Express Tribune also describes a separate tax that banks take when platform money arrives, and gives no rate for it.
- **Other platforms.** The Rs195 figure is defined only for YouTube videos.
- **Which views count.** The formula uses your total number of views. It does not say whether that means all views or only views from Pakistan.

## By the numbers

- **Rs195 →** the minimum earnings counted per 1,000 YouTube views, before costs
- **30% →** the most you can claim as costs, as a share of total revenue
- **23 September 2026 →** the date on the notification

## Our take

We think the important change here is the direction. The tax office is now treating content as a normal business, with its own rules.

The views rule is the part to watch. Look up what your own channel earns per 1,000 views. If it is less than Rs195, you would need records to prove it.

This is not tax advice. The details matter, and some are still unclear.

## Your move

1. **Keep records from today:** every payment you receive and every cost, with dates.
2. Download your **earnings reports** from each platform every month.
3. **Speak to a tax adviser** before you file. Take this article's sources with you.

## Sources

- [FBR notification SRO 1641(I)/2026](${SRC.fbrSro1641}), 23 September 2026, for people living in Pakistan
- [FBR notification SRO 1642(I)/2026](${SRC.fbrSro1642}), for people outside Pakistan
- [Minute Mirror](${SRC.fbrMinuteMirror}), 24 September 2026
- [Khaleej Times](${SRC.fbrKhaleej}), 25 September 2026
- [The Express Tribune](${SRC.fbrTribune}), 4 October 2026`,
    content_type: "news",
    category: "policy-industry",
    geography: "pakistan",
    creator_type: null,
    is_demo: false,
    why_it_matters:
      "A Pakistani creator's tax can now be worked out from views, not only from money received. Good records are your best protection.",
    key_takeaways: [
      "Earnings before costs are counted as at least Rs195 per 1,000 YouTube views.",
      "Costs are capped at 30% of total revenue.",
      "The notification gives no separate start date and sets no tax rate.",
      "Keep records and speak to a tax adviser.",
    ],
    source_name: "Federal Board of Revenue",
    source_url: SRC.fbrSro1641,
    original_published_at: "2026-09-23",
    published_at: when(2026, 12, 1, 8),
  },
  {
    slug: "youtube-tests-30-day-clean-up-instead-of-channel-termination",
    title: "YouTube is testing a 30-day chance to fix a channel before deleting it",
    excerpt:
      "In the test, some channels that would have been removed for spam are locked for 30 days and given three ways out.",
    content: `What happens if YouTube decides your channel broke its spam rules?

Until now, the answer could be instant removal. On 29 October 2026, YouTube described a test that changes that for some channels. It posted the details in its official thread about experiments.

## How the test works

According to YouTube's post, a channel in the test is **locked for 30 days** where it would have been removed at once. YouTube tells the owner by email and in YouTube Studio on a computer. While locked, the channel cannot upload or comment.

The owner then has three choices:

1. **Fix or delete the videos** that break the rules. They are then reviewed.
2. **Delete every video.** YouTube says this unlocks the channel immediately.
3. **Appeal.**

If nothing is done in 30 days, the channel is removed.

YouTube also says that if the review rejects your fixes, you can still delete everything within the 30 days and keep your subscribers, your handle and your place in the Partner Programme, which is the scheme that lets channels earn.

## What YouTube has not said

YouTube's post says only that certain spam violations qualify, and it names no countries. So we cannot say whether channels in Pakistan are included. Dexerto adds that YouTube has not said whether the test will be widened, or whether other rule-breaking will ever be covered.

## By the numbers

- **30 days →** how long a channel in the test stays locked
- **3 →** choices the owner has
- **29 October 2026 →** the date of YouTube's post

## Our take

We think this is fair, and overdue. Years of work should not vanish in one automated decision with no chance to respond.

But read option two again. The quickest way out is to delete every video you have made. You keep the subscribers and lose the library. And it is only a test, so do not treat it as a safety net.

## Your move

1. Keep **your original video files** somewhere other than YouTube.
2. Check the email address on your channel. **That is where the warning arrives.**
3. Open YouTube Studio on a computer now and then. YouTube says the notice appears there. It does not mention the phone app.

## Sources

- [YouTube's experiments thread](${SRC.ytExperiments}), entry dated 29 October 2026
- [Dexerto](${SRC.cleanupDexerto}), 30 October 2026`,
    content_type: "news",
    category: "platforms",
    geography: "global",
    creator_type: "youtube",
    is_demo: false,
    why_it_matters:
      "A channel is often a creator's whole business. A warning period is better than instant removal, but the fastest way out is deleting every video, so keep your own copies.",
    key_takeaways: [
      "Some channels facing removal for spam get a 30-day lock instead.",
      "The owner can fix the videos, delete everything or appeal.",
      "YouTube has not said which countries or which violations are covered.",
    ],
    source_name: "YouTube Help",
    source_url: SRC.ytExperiments,
    original_published_at: "2026-10-29",
    published_at: when(2026, 12, 1, 7),
  },
  {
    slug: "youtube-tests-20-dollar-payout-threshold-india-indonesia",
    title: "YouTube is testing a $20 payout minimum in India, Indonesia and the United States",
    excerpt:
      "Creators in the test get paid once they have earned $20, not $100. Pakistan is not included.",
    content: `How long does it take your channel to earn $100?

For a small channel, it can be a long wait, and YouTube does not pay until you get there. In late October 2026, YouTube said it is testing a lower bar.

${whoBox(
  "What is the payout minimum?",
  "YouTube pays creators through AdSense for YouTube, the Google account where your earnings collect. They build up until they reach a set amount, and only then is the money sent. That amount has been $100.",
  [["YouTube's experiments thread", SRC.ytExperiments]],
)}

## What is being tested

According to YouTube's post, the test lowers the minimum from $100 to $20, or the same value in local currency. It applies from the October 2026 payments, to a **randomly chosen** group of creators in the United States, India and Indonesia.

Creators who are picked get a notification. YouTube says they can set a higher minimum for themselves if they prefer.

YouTube calls the test temporary. Its post does not say how long it will run or whether other countries will be added.

## By the numbers

- **$20 →** the minimum in the test
- **$100 →** the usual minimum
- **3 →** countries in the test

## Our take

We think this is a small change that would matter a lot here. It does not make anyone earn more. It makes the money arrive sooner.

When a channel is new, that first payment is proof that the work can pay. Waiting many months for it is one reason people give up.

Two of the three test countries are in South and Southeast Asia. That gives us some hope it comes to Pakistan, but YouTube has promised nothing.

## Your move

1. Nothing to switch on. **Pakistan is not in the test.**
2. Open AdSense for YouTube and check **how close you are** to your next payment.
3. To understand what your views really earn, read our guide to [CPM and RPM](/articles/cpm-rpm-why-earnings-do-not-match-views).

## Sources

- [YouTube's experiments thread](${SRC.ytExperiments}), entry dated 26 October 2026
- [Tubefilter](${SRC.thresholdTubefilter}), 28 October 2026`,
    content_type: "news",
    category: "monetisation",
    geography: "south_asia",
    creator_type: "youtube",
    is_demo: false,
    why_it_matters:
      "A small channel can wait a long time to reach $100. A lower minimum would get the first payment to new creators much sooner, if YouTube brings the test here.",
    key_takeaways: [
      "YouTube is testing a $20 payout minimum, down from $100.",
      "The test covers a random group in the United States, India and Indonesia.",
      "It changes when you are paid, not how much you earn.",
    ],
    source_name: "YouTube Help",
    source_url: SRC.ytExperiments,
    original_published_at: "2026-10-26",
    published_at: when(2026, 12, 1, 5),
  },
  {
    slug: "first-pakistan-influencer-awards-karachi",
    title: "Pakistan holds its first Influencer Awards, in Karachi",
    excerpt:
      "More than 30 categories, a jury of brand and agency people and a public vote. The organisers' numbers have not been checked independently.",
    content: `Is making content now a real industry in Pakistan?

The people behind the first Pakistan Influencer Awards say yes. The ceremony was held at the Expo Centre in Karachi on Saturday 7 November 2026, with more than 30 categories across YouTube, TikTok and Instagram, according to Arab News.

## How winners were picked

The awards' curator, Talha Aslam, described four steps to Arab News. Data was used to find the top 20 creators in each category. A creative jury cut that to 10. A second jury of people from brands and agencies scored them. Then the public voted.

He said four million votes came in over 15 days. That is the organisers' own figure, and we found no independent check of it.

## Who won Creator of the Year

According to Minute Mirror, which published the list of winners:

- **Instagram:** Aroob Jatoi and Hassan Asghar
- **TikTok:** Romaisa Khan and Zulqarnain Sikandar
- **YouTube:** DHA Wali Maid and Sharum ki Sketchbook

## By the numbers

- **More than 30 →** award categories, according to Arab News
- **4 million →** votes in 15 days, according to the curator
- **135,000 →** YouTube accounts in Pakistan that earn money, according to the awards' curator, Talha Aslam, speaking to Arab News. We could not check this figure.

## Our take

We think the trophy matters less than the jury.

People from brands and agencies sat down and scored creators. Those are the same people who decide where sponsorship money goes. An awards night is one more sign that they now look at creators as a business to buy from.

A word of caution about the numbers. They all come from the organisers, and Pakistan still has no trusted public figure for how many creators earn or how much.

## Your move

1. Look up the winners **in your own category**. Study what they post and how often.
2. Assume brand people are watching. Keep a **rate card** ready, with our guide to [a rate card brands will actually read](/articles/rate-card-brands-will-actually-read).

## Sources

- [Arab News](${SRC.awardsArabNews}), 8 November 2026
- [Minute Mirror](${SRC.awardsMinuteMirror}), 9 November 2026`,
    content_type: "news",
    category: "policy-industry",
    geography: "pakistan",
    creator_type: null,
    is_demo: false,
    why_it_matters:
      "Brand and agency people judged the awards. That is a sign that sponsorship buyers in Pakistan are paying closer attention to creators.",
    key_takeaways: [
      "The first Pakistan Influencer Awards were held in Karachi in November 2026.",
      "A jury from brands and agencies scored the finalists before a public vote.",
      "The vote count and industry figures come from the organisers alone.",
    ],
    source_name: "Arab News",
    source_url: SRC.awardsArabNews,
    original_published_at: "2026-11-08",
    published_at: when(2026, 12, 1, 4),
  },
  {
    slug: "instagram-edits-free-video-editor-mac",
    title: "Instagram's free video editor, Edits, is now on Mac",
    excerpt:
      "It exports in 4K with no watermark. It only runs on newer Macs, and there is no Windows version.",
    content: `Do you pay for a video editor on your laptop?

On 5 November 2026, Instagram released a Mac version of Edits, its video editing app, according to The Next Web. It is free. The phone version has been out since April 2025.

## What you get

Instagram's own page for the app lists the features:

- a timeline with **several tracks**
- **automatic captions**, with no limit
- colour tools, your own fonts and licensed music
- export in **4K with no watermark**
- posting straight to Instagram

## The limits

- It needs a Mac with one of Apple's own chips, the **M1 or newer**, and an Instagram account.
- The Next Web reports that it works only on Macs with Apple's own chips, which leaves out older Intel Macs, and that there is **no Windows version** yet.
- You cannot yet start a project on your phone and finish it on the Mac, the same report says.

## By the numbers

- **Rs0 →** the price
- **4K →** the top export quality
- **M1 →** the oldest Apple chip it runs on

## Our take

We think the app is good and the audience for it here is small. Our guess is that most creators in Pakistan edit on a phone or a Windows laptop, and this helps neither.

The bigger story is what Instagram is doing. It gave away an editor, and it is testing long videos. It wants you to make the whole video inside its world, not only post it there.

## Your move

1. If you have a newer Mac, **try it on one video** before you renew a paid editor.
2. If you edit on a phone, the **phone version of Edits** is the one to try.
3. Keep your project files in a format you can **open elsewhere**.

## Sources

- [Instagram's page for Edits on Mac](${SRC.editsPage}), read 1 December 2026
- [The Next Web](${SRC.editsTnw}), 5 November 2026`,
    content_type: "news",
    category: "tools-ai",
    geography: "global",
    creator_type: "short_form",
    is_demo: false,
    why_it_matters:
      "A free editor with no watermark removes one cost for creators. But it needs a newer Mac, and there is no Windows version.",
    key_takeaways: [
      "Instagram released a free Mac version of its Edits video editor.",
      "It exports in 4K with no watermark.",
      "It needs an M1 Mac or newer. There is no Windows version.",
    ],
    source_name: "Instagram",
    source_url: SRC.editsPage,
    original_published_at: "2026-11-05",
    published_at: when(2026, 12, 1, 3),
  },
  {
    slug: "egypt-minister-meets-creators-rules-out-state-syndicate",
    title: "Egypt's information minister meets about 70 creators and rules out a state-run union",
    excerpt:
      "Creators asked for filming permits, copyright protection and a clear definition of their job. The reports mention no new rule.",
    content: `What would you ask for if a government minister invited 70 creators into one room?

In Egypt, it happened. On 1 November 2026, Diaa Rashwan, Egypt's Minister of State for Information, met about 70 creators and influencers, according to Egyptian Streets. According to a ministry statement reported by The Egyptian Gazette, the meeting ran for more than four hours and more than 40 people spoke.

## What was said

1. **No state-run union.** Egyptian Streets reported that the government will not set up a syndicate, meaning an official union, for influencers. Creators are free to form their own association within the law.
2. **A national forum.** Egyptian Streets reported that a first national forum for creators is planned for early 2027.
3. **What creators asked for.** According to Egyptian Streets: filming permits, copyright protection, identification cards, training and a clear definition of what a content creator is.

## The other side of it

The meeting did not happen in a relaxed setting. Egyptian Streets noted that a few days earlier, on 28 October 2026, Egypt's Cabinet reviewed a report that includes proposals to raise fines for publishing false news. It also noted that under a law from 2018, accounts with 5,000 or more followers must not publish false news and can be blocked.

Neither report mentions any licence, registration or tax rule for creators.

## By the numbers

- **About 70 →** creators at the meeting
- **More than 4 hours →** how long it lasted, according to the ministry
- **5,000 →** followers at which Egypt's 2018 law applies to an account
- **Early 2027 →** when the first national forum is planned

## Our take

We think the list of requests is the interesting part, because it could have been written in Karachi or Lahore. Permission to film in public. Protection when your work is copied. A way to prove this is your job.

Governments across the region are working out what to do about creators. The choice is usually between support and control, and most try a little of both. A meeting is not a policy, so we will judge this one by what follows.

## Your move

1. Write down **the three things you would ask for** if you were in that room.
2. If you are part of a creator group in Pakistan, ask whether it speaks for you **with one voice**.

## Sources

- [Egyptian Streets](${SRC.egyptStreets}), 2 November 2026
- [The Egyptian Gazette](${SRC.egyptGazette}), 2 November 2026`,
    content_type: "news",
    category: "policy-industry",
    geography: "middle_east",
    creator_type: null,
    is_demo: false,
    why_it_matters:
      "Pakistan is also deciding how to treat creators, through tax and platform rules. Egypt shows what creators ask for when a government gives them the floor.",
    key_takeaways: [
      "Egypt's information minister met about 70 creators on 1 November 2026.",
      "The government ruled out a state-run union for influencers.",
      "Creators asked for filming permits, copyright protection and a clear definition of their work.",
    ],
    source_name: "Egyptian Streets",
    source_url: SRC.egyptStreets,
    original_published_at: "2026-11-02",
    published_at: when(2026, 12, 1, 2),
  },
  {
    slug: "first-tiktok-awards-southeast-asia-bali",
    title: "TikTok holds its first Southeast Asia awards, in Bali",
    excerpt:
      "Creators from six countries competed. The categories include live streaming and selling through TikTok Shop, which says a lot about where TikTok earns.",
    content: `What does TikTok reward when it hands out its own prizes?

On 27 November 2026, TikTok held the final of its first TikTok Awards Southeast Asia in Bali, Indonesia. Creators came from six countries: Indonesia, Malaysia, the Philippines, Singapore, Thailand and Vietnam, according to the Malaysian news agency Bernama.

## Who won

The Hive Asia, which published the winners, reported eleven category awards and six Changemaker awards, one for each country. Creator of the Year went to Erika Richardo of Indonesia.

The categories tell their own story. Next to Education, Food and Sports, there are awards for **TikTok LIVE** and for **TikTok Shop** creators.

## How it was judged

In Malaysia, the finalists were chosen by a public vote. TikTok says it ran from 12 to 26 October and drew more than 5.3 million votes, Bernama reported. Before the final, TikTok said the regional finalists would be assessed by a panel including people from the ASEAN Secretariat, the advertising group WPP and TikTok, according to the same report.

## By the numbers

- **6 →** countries taking part
- **17 →** awards in total: eleven categories and six Changemaker awards
- **More than 5.3 million →** votes in Malaysia alone, according to TikTok
- **More than 460 million →** TikTok users in Southeast Asia, according to the company. The figure is undated.

## Our take

We think you learn what a platform values by looking at what it gives prizes for.

Here, selling and live streaming get their own trophies beside education and food. In Southeast Asia, TikTok is a shop as well as a video app, and creators there are paid to sell.

We did not find the same awards, or the same tools for earning, announced for Pakistan. So read this as a preview of a model, not as something you can use today.

## Your move

1. Watch a few of the winners in **the category closest to yours**. Notice how they open a video.
2. If you sell a product, notice how the shop creators **show it in use**. That works on any platform.

## Sources

- [The Hive Asia](${SRC.tiktokHive}), 29 November 2026
- [Bernama](${SRC.tiktokBernama}), 12 November 2026
- [Bernama, published by Free Malaysia Today](${SRC.tiktokFmt}), 1 December 2026`,
    content_type: "news",
    category: "platforms",
    geography: "southeast_asia",
    creator_type: "short_form",
    is_demo: false,
    why_it_matters:
      "It shows what TikTok rewards in markets where creators can sell and go live for money: a preview of a model that has not been announced for Pakistan.",
    key_takeaways: [
      "TikTok held its first Southeast Asia awards in Bali on 27 November 2026.",
      "Six countries took part.",
      "Live streaming and shop creators have their own award categories.",
    ],
    source_name: "The Hive Asia",
    source_url: SRC.tiktokHive,
    original_published_at: "2026-11-29",
    published_at: when(2026, 12, 1, 1),
  },
];
