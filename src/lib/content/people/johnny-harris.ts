import type { FileArticle } from "../../demo/shared";
import { thumb, when, whoBox, yt } from "../helpers";

/**
 * Real stories about Johnny Harris. Researched on 1 December 2026.
 * The interview breakdown rests on a caption transcript with no reliable
 * speaker labels. Johnny and Iz Harris were both guests, so a point is given
 * to one of them only where the context is clear, and to "they" otherwise.
 * Nothing is quoted.
 */

const LINKS = {
  youtube: "https://www.youtube.com/@johnnyharris",
  newpress: "https://newpress.com/",
  instagram: "https://www.instagram.com/johnny.harris/",
  tiktok: "https://www.tiktok.com/@johnny.harris",
};

const WHO = whoBox(
  "Who is Johnny Harris?",
  "Johnny Harris is an American video journalist with about 8 million subscribers on YouTube in December 2026. He made the series Borders at the news site Vox, left in 2020 and now runs the media company Newpress with his wife, Iz Harris. He is known for explaining world news with maps.",
  [
    ["YouTube", LINKS.youtube],
    ["Newpress", LINKS.newpress],
    ["Instagram", LINKS.instagram],
    ["TikTok", LINKS.tiktok],
  ],
);

const SRC = {
  csInterview: yt("mFRMvhY9ajE"),
  csTranscript: "https://rosetta.to/u/colinandsamir/an-honest-conversation-with-johnny-harris",
  niemanLab:
    "https://www.niemanlab.org/2026/03/with-newpress-iz-and-johnny-harris-incubate-video-journalism-for-the-creator-era/",
  icfj: "https://www.icfj.org/news/creators-johnny-harris-and-iz-harris-receive-2026-icfj-founders-award",
  editorAndPublisher:
    "https://www.editorandpublisher.com/stories/former-60-minutes-chief-bill-owens-joins-creator-led-newpress,264168",
  journalismCoUk:
    "https://www.journalism.co.uk/youtube-content-creator-johnny-harris-shows-how-independent-journalism-can-thrive/",
  searchParty: "https://rosetta.to/u/johnnyharris/i-m-starting-a-new-channel",
  mcgill: "https://www.mcgill.ca/oss/node/10015",
  colinAndSamir: "https://www.youtube.com/@ColinandSamir",
};

export const JOHNNY_HARRIS: FileArticle[] = [
  {
    slug: "johnny-harris-colin-and-samir-adverts-pay-for-journalism",
    title: "Johnny Harris pays for his journalism with adverts. He and Iz Harris told Colin and Samir where they draw the line.",
    excerpt:
      "In a long conversation published in March 2025, the couple explained which money they refuse, why they make fewer videos now, and how they pick a story.",
    content: `Can you take a sponsor's money and still be trusted to tell the truth?

[Johnny Harris](${LINKS.youtube}) has to answer that question in public. He explains world news on YouTube, and adverts pay for it. In a conversation published in March 2025, he and his wife and business partner, Iz Harris, explained to [Colin and Samir](${SRC.colinAndSamir}) how they handle it.

${WHO}

## The conversation

The episode is called "An Honest Conversation with Johnny Harris". It went up on Colin and Samir's channel on 4 March 2025 and runs for about 1 hour 40 minutes.

Both Johnny and Iz speak throughout. We worked from a transcript made from the video's captions, which does not always show who is talking. Where we are sure, we name the speaker. Where we are not, we say "they". Everything is paraphrased. These are not their exact words.

## What they said

1. **They explain. They do not chase.** Johnny said he hopes the channel counts as news in a wider sense. They do not race to be first on a breaking story. They try to explain why it happened, and to be the best version of that.
2. **The title has to keep its promise.** They take titles and thumbnails seriously, because a video nobody clicks on helps no one. Their test is whether the video delivers what the title promises.
3. **There is a wall between the deals and the journalism.** They said Iz runs the business side, and their talent agency handles sponsors. Sponsors get no say in what a video says. A sponsor can choose not to appear on a particular video.
4. **Some money they refuse.** They said they do not take money from governments, including government tourism boards, and they are careful about any company they might report on later.
5. **Adverts are the business, for now.** They said advertising is what pays for the work today. Johnny admires newspapers paid for by subscribers, but adverts mean anyone can watch for free.
6. **He has to see the video before he makes it.** Johnny's last test for a story is visual. He needs to be able to picture the opening, a map or a chart. Iz added her own test: the story must be worth asking millions of people for half an hour.
7. **They slowed down on purpose.** They said the channel went from about four videos a month to about two and a half, after Johnny found himself approving stories he did not care about.
8. **One channel should not carry everything.** They described Newpress as a home for several channels, each led by its own creator. The comparison they used was a newspaper, where the popular pages pay for the long investigation.

## By the numbers

Their own figures, as given in the conversation, which was published in March 2025.

- **25 →** people on the payroll
- **2 to 4 million →** views a video needs, regularly, for sponsors to keep paying rates that cover salaries, by Johnny's account
- **36 →** videos planned for his own channel for the year after recording, or three a month
- **About 2.5 →** videos a month, down from about four

## Our take

We think point four is the one every creator can use tomorrow, whatever they make.

Most creators decide which money to refuse at the worst possible moment: when the offer is on the table and the rent is due. They have a rule: no governments. So when a government tourism board came with an offer far above a normal brand deal, the answer was no.

You do not have to be a journalist for this to matter. Your audience trusts you for a reason. Work out what would break that trust, and write it down before anyone offers to pay you for it.

We also like point seven. Making fewer videos you care about is a business decision, not a luxury.

## Steal this

1. Write **your own list of money you will not take**. Do it before the offer comes.
2. Before you start a video, check that you can **picture the first ten seconds**.
3. If you are saying yes to ideas you do not care about, **make fewer videos**.

## Watch the full interview

${SRC.csInterview}

## Sources

- ["An Honest Conversation with Johnny Harris"](${SRC.csInterview}), The Colin and Samir Show, 4 March 2025
- [Transcript of the episode](${SRC.csTranscript}), made from the video's captions
- [His YouTube channel](${LINKS.youtube}), checked 1 December 2026`,
    content_type: "interview_breakdown",
    category: "brand-partnerships",
    geography: "global",
    creator_type: "youtube",
    is_demo: false,
    why_it_matters:
      "If you cover news, politics or money in Pakistan and rely on sponsors, this is a working example of how to take brand money and keep your audience's trust.",
    key_takeaways: [
      "They keep the business side and the journalism separate.",
      "They refuse money from governments, including government tourism boards.",
      "They cut output from about four videos a month to about two and a half.",
      "A story is only made if Johnny can picture how it will look.",
    ],
    source_name: "The Colin and Samir Show",
    source_url: SRC.csInterview,
    original_published_at: "2025-03-04",
    featured_image: thumb("mFRMvhY9ajE"),
    featured_image_alt: "Preview image of Johnny Harris on The Colin and Samir Show",
    featured_image_credit: "preview of the video, Colin and Samir on YouTube",
    published_at: when(2026, 12, 1, 3),
  },
  {
    slug: "johnny-harris-case-study-left-vox-built-newpress",
    title: "Johnny Harris left a newsroom, built a YouTube channel, then built a newsroom of his own. Here is how.",
    excerpt:
      "He spent five years at Vox, went independent in 2020 and in 2026 was reported to have raised $12 million for Newpress, a company that houses other creators' channels.",
    content: `What do you do when your show draws a huge audience, and there is no way for you to share in it?

[Johnny Harris](${LINKS.youtube}) left and built his own channel. Six years later he is doing something unusual: using what he learned to build the kind of company he left. Let's break it down.

${WHO}

## The move

1. **He learned the craft inside a newsroom.** He spent five years at the news site Vox, according to Nieman Lab, and created and hosted its documentary series Borders, filmed on location around the world.
2. **He went independent in 2020.** Vox cancelled Borders during the pandemic, according to an account by McGill University's Office for Science and Society. He took the style he had built, maps, motion graphics and reporting on location, to his own YouTube channel.
3. **He treated it as a company early.** In the interview published in March 2025, he and his wife Iz Harris said they had 25 people on the payroll, many of them editors and animators. A report by Journalism.co.uk a month later put the team at 17.
4. **He added a second channel.** In July 2023 he announced Search Party, a channel led by Sam Ellis, who had also worked at Vox.
5. **He turned the group into Newpress.** The company launched publicly in February 2026 with a paid membership. Its website lists four journalists with their own shows.
6. **He raised money.** In October 2026 it was reported that Newpress had raised $12 million in a round led by Emerson Collective and Glick Family Investments. The report was by TheWrap, summarised by Editor and Publisher. It also says Bill Owens, a former executive producer of the American news programme 60 Minutes, joins in March 2027.

## The part nobody tells you

Being independent did not free him from a business model. It gave him a different one.

Nieman Lab reported in March 2026 that about 95% of Newpress's income came from advertising and sponsorship. In the Colin and Samir interview, Johnny said a video needs two to four million views, regularly, for the sums to work.

That pressure shows. In the same interview they said they had cut the number of videos from about four a month to about two and a half, because Johnny was approving stories he did not care about.

The work has also been criticised. In August 2024, a writer at McGill University's Office for Science and Society argued that several of his videos put style ahead of accuracy. In the Colin and Samir conversation, they said they had been called out at one point, that the videos had always been fact-checked, and that the checks are stronger now.

## The scoreboard

- **About 8 million →** subscribers on his YouTube channel on 1 December 2026
- **$12 million →** raised by Newpress, as reported in October 2026 by TheWrap and Editor and Publisher
- **About 95% →** share of Newpress income from adverts and sponsors, according to Nieman Lab in March 2026
- **$60 a year →** price of a Founding Member subscription, on the Newpress website on 1 December 2026
- **4 →** channels Newpress supports, according to the International Center for Journalists in September 2026

We found no public figure for the company's income or profit.

## The business model

There are three layers.

**Sponsors pay for the videos.** This is nearly all of the income. In the interview they said every long video has a sponsor.

**Members pay to be closer.** A paid membership gives early videos without adverts. Johnny has said he wants to rely less on advertising over time, according to Journalism.co.uk.

**Other creators share the house.** Nieman Lab reported that Newpress owns each show and that each journalist has a different deal. Some get a guaranteed salary, and a share of the money once their channel covers its costs.

That last part comes straight from his own experience. In the interview he said that Borders drew very large audiences, that Vox was not making money from the show, that he was on a salary with no share in it, and that building his own name there was never a priority. At Newpress, they said, the creator's name goes above the company's.

## Our take

We think the lesson is in the order he did things.

He did not leave to start a media company. He left to make videos. The company came years later, once one channel was strong enough to pay for a second.

He also kept what worked from the place he left. By his account, the craft came from a newsroom. In the interview they credit Iz with the way the team is organised. He changed the part he thought was broken: who gets the credit and who shares the money.

If you work for a media company or an agency today, that is a useful way to look at your job. You are being paid to learn a craft. Notice what works. Notice what you would change.

## Run the play

1. If you have a job in media, **write down what your employer does well**. That is your training.
2. Build **one strong channel** before you start a second.
3. When you bring in other people, decide early **how they share in what they bring in**.
4. Check how much of your income depends on **one source**. His is about 95% adverts, and he is trying to change that.

## Watch: one of his videos

${yt("rPckDuTaSnw")}

## Sources

- [Nieman Lab on Newpress](${SRC.niemanLab}), 11 March 2026
- [Editor and Publisher on the funding and Bill Owens](${SRC.editorAndPublisher}), 26 October 2026
- [International Center for Journalists](${SRC.icfj}), 9 September 2026
- ["An Honest Conversation with Johnny Harris"](${SRC.csInterview}), The Colin and Samir Show, 4 March 2025
- [His announcement of Search Party](${SRC.searchParty}), 25 July 2023
- [Journalism.co.uk](${SRC.journalismCoUk}), 14 April 2025
- [McGill Office for Science and Society](${SRC.mcgill}), 2 August 2024
- [Newpress](${LINKS.newpress}) and [his YouTube channel](${LINKS.youtube}), checked 1 December 2026`,
    content_type: "case_study",
    category: "creator-businesses",
    geography: "global",
    creator_type: "youtube",
    is_demo: false,
    why_it_matters:
      "If you make videos inside a TV channel or a digital newsroom, this is one route from employee to owner, with the costs shown as clearly as the wins.",
    key_takeaways: [
      "He spent five years at Vox before going independent in 2020.",
      "About 95% of his company's income came from adverts and sponsors in early 2026.",
      "Newpress was reported in October 2026 to have raised $12 million.",
      "Some of its creators get a salary and a share of what their channel earns.",
    ],
    source_name: "Nieman Lab",
    source_url: SRC.niemanLab,
    original_published_at: "2026-03-11",
    featured_image: thumb("rPckDuTaSnw"),
    featured_image_alt: "Preview image of the video India vs China, Explained by Johnny Harris",
    featured_image_credit: "preview of the video, Johnny Harris on YouTube",
    published_at: when(2026, 12, 1, 2),
  },
];
