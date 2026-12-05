import type { FileArticle } from "../../demo/shared";
import { thumb, when, whoBox, yt } from "../helpers";

/**
 * Real story about Food Fusion and its founders, Asad Memon and Saima Asad.
 * Researched on 1 and 2 December 2026; the fact sheet is in
 * research/dossiers/food-fusion.md.
 * The interviews are mostly in Urdu and were read from YouTube's automatic
 * captions, which have no speaker labels. Nothing is quoted. No revenue,
 * profit or funding figure for the company has been published anywhere we
 * looked, and the story says so. Details the captions left unclear (the
 * length of the longest contract, the flood years beyond 2020) are left out.
 */

const LINKS = {
  youtube: "https://www.youtube.com/@FoodfusionPk",
  website: "https://foodfusion.com",
  facebook: "https://facebook.com/foodfusionpk",
  instagram: "https://instagram.com/foodfusionpk",
  shop: "https://fusionhomepk.com",
};

const WHO = whoBox(
  "Who is behind Food Fusion?",
  "Food Fusion is a recipe-video brand from Karachi, launched publicly in May 2016 by a married couple, Asad Memon and Saima Asad. Its short videos show hands, a pan and the ingredients, with almost no talking. In December 2026 it had about 5.5 million subscribers on YouTube and 6.4 million followers on Facebook.",
  [
    ["YouTube", LINKS.youtube],
    ["Website", LINKS.website],
    ["Facebook", LINKS.facebook],
    ["Instagram", LINKS.instagram],
    ["Fusion Home shop", LINKS.shop],
  ],
);

const SRC = {
  raftar: yt("qvnvHaOCX28"),
  owaisAli: yt("Wfwl57_8qQk"),
  hustle: yt("6I1v7TVtlNs"),
  grayZone: yt("AM4Gcm6o5oM"),
  fuchsia: yt("Sr6vefO5pWg"),
  ourStory: yt("Xok5jz5QQ-w"),
  aftabBorka: yt("-rejFPbWTkE"),
  friedRice: yt("WTUz9fOVpiI"),
  foilLaunch: yt("lf97pS2XV3U"),
  channel: "https://www.youtube.com/@FoodfusionPk/about",
  dawn2016: "https://www.dawn.com/news/1295807",
  dawnYoutubeReturns: "https://www.dawn.com/news/1233960/youtube-returns-to-pakistan",
  tribune2019: "https://tribune.com.pk/story/1959082/8-meet-hands-behind-food-fusion",
  bradri: "https://bradri.com/blog/exclusive-interview-with-food-fusion-owners/",
  app2022: "https://www.app.com.pk/?p=549633",
  synergyzer: "https://synergyzer.com/?p=10604",
  aaj2022: "https://english.aaj.tv/news/30305043",
};

export const FOOD_FUSION: FileArticle[] = [
  {
    slug: "food-fusion-case-study-every-brand-said-no-then-one-called",
    title: "Every brand said no to Food Fusion before it launched. Nine days later, one called.",
    excerpt:
      "A Karachi couple built a recipe channel with 5.5 million YouTube subscribers, on six months of savings and one strict rule about sponsors. Ten years on, they are making their own kitchen tools.",
    content: `What do you do when every brand you pitch says no?

Asad Memon and Saima Asad launched anyway. Their recipe videos, with no faces and almost no talking, became [Food Fusion](${LINKS.youtube}). It has about 5.5 million YouTube subscribers, and it is run like a company, not like a personality. We went through ten years of their interviews and press coverage to work out how. Let's break it down.

${WHO}

## The move

1. **They started with a problem of their own.** As a newly married couple with jobs, Asad has said, they tried to learn dishes from TV cooking shows. A show took an hour to teach four dishes. Look away and you missed how much spice went in. So they began measuring their own cooking until a dish came out the same every time.
2. **Their first business stalled.** They sold home-baked cake slices under the name Little Chef. When Asad left his agency job to do it properly, shopkeepers who did not know him would not stock the cakes. His lesson, as he tells it: he had a product but no brand.
3. **Plan B was video.** Asad taught himself the camera from YouTube tutorials. Saima took a course in editing, because they could not afford to hire anyone. They shot at night, after their children were asleep.
4. **They gave themselves six months.** By Asad's account they had six months of savings. If it did not work, he would go back to a job.
5. **They timed it to YouTube's return.** YouTube was blocked in Pakistan from September 2012 and came back in January 2016, according to Dawn. The Food Fusion channel was created on 29 January 2016.
6. **They pitched brands first, and every one said no.** Asad has said he even offered to be paid only if the views came. Nobody agreed.
7. **They launched with a bank of videos.** On 9 May 2016 they went live on Facebook, Instagram and YouTube at once, with about 15 finished videos and one new release a day.
8. **Then it took off.** By their account they passed 50,000 followers on Facebook within a week. On day nine, an agency rang on behalf of a detergent brand. A 2019 interview with the site Bradri says the first campaign, after a request on the ninth day, was for Surf Excel.

## The system

This is the part worth studying. Food Fusion is a factory for recipe videos, and the founders have described how it runs.

- **Two videos are shot every day.** A video you watch today was probably shot about five months ago, Asad said in April 2026. For Ramadan 2026 they released 150 new videos, filmed between October and January.
- **Every recipe is tested first.** There are at least two kitchen trials behind each video on average, he said. The most was ten, and that idea was dropped.
- **Three rules for a recipe.** It must be halal, it must taste good, and the ingredients must be easy to find in Pakistan. Asad adds a fourth test: would he pay for this dish in a restaurant?
- **Two people, two jobs.** Saima decides what gets cooked, runs the test kitchen, plans the schedule and approves every video. Asad agrees that Saima approves every video and has the veto. He decides how it is filmed and handles the brands.
- **One video, every platform.** Each video goes out in full on YouTube, Facebook, Instagram, TikTok and WhatsApp at the same time.
- **No faces, on purpose.** Asad has said they kept the name Food Fusion in front, not their own names, so the brand can outlast them.

## The business model

Asad summed it up in an interview in August 2026. There are two main sources of money.

**Sponsors.** A food or household brand's product appears as an ingredient or a tool inside a normal recipe. Asad has said deals usually run 12 or 24 months, and in 2026 he calls them long-term contracts.

**YouTube's adverts.** He calls this significant, with a catch. YouTube's mid-roll adverts need videos of about eight minutes, and Food Fusion's recipes are shorter. A long-form channel with 500,000 subscribers, he said, would earn more from YouTube than Food Fusion does with 5 million. Food Fusion makes up for it with volume.

After that come smaller things: licensing their videos, and, in 2023, designing menus for a very small number of restaurants in return for a share. In August 2026 he named licensing and his own shop, Fusion Home, as the newest streams.

No income figure for the company has been published anywhere we looked. Asad says he and Saima own it outright, and we found no report of outside investors.

## The rule about brands

They only show a product they have used themselves. They learned that the hard way.

Around the end of 2017, by Asad's account, a rice brand signed for a full year. During the shoot the grains kept breaking. He paid for a laboratory test himself, and the result did not match what the packet claimed. He told the brand he could not make the videos.

The brand sent the year's cheque anyway. Salaries were due and depended on that money. He sent the cheque back and sold a car to pay his team on time.

They have said that, perhaps, it was their mistake to sign before testing. So the order changed. Food products are used in their own kitchen first. Kitchen appliances get three months, because a viewer might spend Rs 50,000 on their word. Only then do they sign.

## The part nobody tells you

**The best advert is one people search for.** The most-watched video on the channel is a chicken fried rice recipe from January 2020, tagged with the brand Knorr. In November 2022 the news site Aaj reported that Food Fusion's top video was a sponsored one with 11 million views. On 2 December 2026 it had 17.3 million. Asad's point is that brands still plan in short campaigns, like television, while a recipe keeps being found for years. He says most of their traffic comes from search.

**It nearly ended in a flood.** By his account, floodwater hit their studio and the new stock for a planned shop two days before its launch, in 2019 or 2020; his accounts differ on the year. In another telling, rain wrecked their new basement office. He has said he thought about selling after the flood, though the captions do not make clear whether he meant the company or the shop.

**Profit took years.** The Express Tribune reported in April 2019 that the business had reached break-even by then, after years of the founders putting their savings in. That was three years after launch.

## The scoreboard

- **5.48 million →** YouTube subscribers on 1 December 2026
- **2.16 billion →** views on YouTube alone. The founders' own figure of 8 billion counts every platform.
- **6.44 million →** Facebook followers on 2 December 2026
- **More than 5,300 →** videos on the YouTube channel
- **About 20 to 25 →** people on the video team, by Asad's account in 2026
- **17.3 million →** views on the most-watched video, which carries a sponsor's tag

## The second act: their own products

Ten years after shops refused their cakes, they are selling products again. This time they have the brand.

In May 2024 they launched kitchen foil and cling wrap under the Food Fusion name. They now run a shop called Fusion Home, which sells kitchen tools: cutting boards, skewers, a barbecue grill, and a pink salt priced at Rs 225 when we checked. Asad says the tools are made in Pakistan in their own small factory, and that Fusion Home employs at least 30 people.

He is clear that this may not pay yet. In an interview in May 2026 he said he is willing to lose money on a product he believes in. The shop's own website describes itself as still in testing.

## Our take

We think Food Fusion is the best lesson in Pakistan on the difference between a creator and a company.

Look at what does not depend on one person. The format is fixed. The recipes are tested by a team. The schedule usually runs about five months ahead. Most videos show no faces. Asad says the team shoots two videos every day, 365 days a year, so the schedule is planned well ahead.

The second lesson is about saying no. In our [breakdown of Junaid Akram's interviews](/articles/junaid-akram-what-he-says-about-money-brands-and-failed-channels), he says brands in Pakistan will not commit beyond one video. Food Fusion says it signs for a year or two. We think the testing rule is the reason. A brand that has waited three months to be approved knows it is buying something other sponsors could not get.

And the third is the order. They tried to sell a product before they had an audience, and it stalled. They built the audience first, and came back to products a decade later. [MrBeast makes the same point](/articles/mrbeast-colin-and-samir-beast-games-lost-money-why-he-did-it) about how hard products are.

## Run the play

1. Start from **a problem you have yourself**. Theirs was not knowing what to cook.
2. Before you quit a job, set **a fixed number of months** of savings and a plan for what happens if it fails.
3. **Bank your first 15 videos** before you publish one. Then you can post every day from the start.
4. Build **a format that is not your face**, if you want something that can run without you.
5. **Use a product before you promote it.** Sign afterwards.
6. Pay your team **on time, every time**. They sold a car to do it.
7. Sell your own product **after** people trust you, not before.

## Watch: the founder's longest interview

${SRC.raftar}

## Watch: their most-viewed recipe, made with a sponsor

${SRC.friedRice}

## Sources

- ["From Quitting Job to 8 Billion Views"](${SRC.raftar}), Raftar Now, 14 August 2026
- ["Story behind Food Fusion"](${SRC.owaisAli}), Syed Owais Ali, 15 April 2026
- ["Story of Food Fusion: founders' interview"](${SRC.hustle}), Hustle, 10 June 2023
- ["The Fusion Effect"](${SRC.grayZone}), The Gray Zone with Ali Manzoor, 18 May 2026
- ["Food Fusion creators Asad and Saima"](${SRC.fuchsia}), FUCHSIA Magazine, 14 February 2019
- ["Our Story: 5 Years of Food Fusion"](${SRC.ourStory}), Food Fusion on YouTube, 7 July 2021
- [Aftab Borka Ki Podcast](${SRC.aftabBorka}), 16 February 2023
- [Food Fusion's video announcing its foil and cling wrap](${SRC.foilLaunch}), 2 May 2024
- [Dawn, "The online chef"](${SRC.dawn2016}), 13 November 2016, and [Dawn on YouTube's return](${SRC.dawnYoutubeReturns}), 19 January 2016
- [The Express Tribune](${SRC.tribune2019}), 26 April 2019
- [Bradri's interview with the founders](${SRC.bradri}), 6 November 2019
- [Associated Press of Pakistan](${SRC.app2022}), January 2022
- [Synergyzer](${SRC.synergyzer}), 16 September 2024
- [Aaj English](${SRC.aaj2022}), 25 November 2022
- [Food Fusion's YouTube channel](${SRC.channel}), [Fusion Home](${LINKS.shop}) and the most-viewed video's page, checked 1 and 2 December 2026`,
    content_type: "case_study",
    category: "creator-businesses",
    geography: "pakistan",
    creator_type: "creator_business",
    is_demo: false,
    why_it_matters:
      "Food Fusion was built in Karachi, on savings, with brands in Pakistan, including global food and household brands, as its sponsors. If you want a channel that earns from sponsors here and does not depend on your face, this is the model to study.",
    key_takeaways: [
      "They launched on six months of savings after every brand they pitched said no.",
      "They shoot two videos a day and test every recipe before filming.",
      "They only promote products they have used, and sign brands for a year or two.",
      "By the founder's account, sponsors and YouTube adverts are the two main incomes. No figures are public.",
    ],
    source_name: "Raftar Now",
    source_url: SRC.raftar,
    original_published_at: "2026-08-14",
    featured_image: thumb("WTUz9fOVpiI"),
    featured_image_alt: "Preview image of the video Restaurant Style Chicken Fried Rice Recipe by Food Fusion",
    featured_image_credit: "preview of the video, Food Fusion on YouTube",
    published_at: when(2026, 12, 2, 11),
  },
];
