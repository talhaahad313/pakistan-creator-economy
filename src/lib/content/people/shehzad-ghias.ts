import type { FileArticle } from "../../demo/shared";
import { thumb, when, whoBox, yt } from "../helpers";

/**
 * Real story about Shehzad Ghias Shaikh and the business of The Pakistan
 * Experience. Researched 1 to 5 December 2026; the fact sheet is in
 * research/dossiers/shehzad-ghias.md.
 * Most spoken figures come from YouTube's automatic captions, which have no
 * speaker labels and make mistakes with numbers. Figures that may be garbled
 * are marked "check against the audio". Nothing is quoted. No company
 * accounts, sales figures or investors were found, and the story says so.
 * His Patreon and Instagram pages could not be opened, so no figures for them
 * are given. Political content is left out except where it affected the
 * show as a business.
 */

const LINKS = {
  youtube: "https://www.youtube.com/@ThePakistanExperience",
  x: "https://x.com/shehzad89",
  facebook: "https://www.facebook.com/Shehzadghias/",
};

const WHO = whoBox(
  "Who is Shehzad Ghias Shaikh?",
  "Shehzad Ghias Shaikh is a Karachi-based comedian, writer and host of The Pakistan Experience, a long, loose conversation podcast. By his own account, the first episode went up on 30 July 2019. He studied at LUMS and at Brooklyn College in New York, and his book Pakistan Lost came out in 2025. On 1 December 2026 the show's YouTube channel had 353,000 subscribers.",
  [
    ["YouTube", LINKS.youtube],
    ["X", LINKS.x],
    ["Facebook", LINKS.facebook],
  ],
);

const SRC = {
  fiveYear: yt("Y32vJtal98E"),
  sixYear: yt("BnlOh-kRF1E"),
  ep157: yt("5vDEFNtP5Og"),
  hustle: yt("GXei0FTBdW8"),
  rabeea: yt("gq61cCMgOp8"),
  tripleTrouble: yt("iB7E9ci4udY"),
  daniyal: yt("jN80E3z7brs"),
  channelAbout: "https://www.youtube.com/@ThePakistanExperience/about",
  news: "https://www.thenews.pk/magazine/money-matters/1426973-the-system-that-pays-everyone-but-us",
  newsSunday: "https://www.thenews.pk/tns/detail/1419221-shehzad-ghias-takes-pakistani-comedy-to-new-york",
  dawn: "https://www.dawn.com/news/1968836/deconstructing-history-and-idea-of-pakistan",
  fridayTimes: "https://www.thefridaytimes.com/10-Feb-2026/book-review-pakistan-lost-ideas-idea-pakistan-shahzad-ghias",
  tradeChronicle: "https://tradechronicle.com/new-book-pakistan-lost-sparks-dialogue-at-habib-university/",
  academia: "https://academiamag.com/news/habib-university-hosts-launch-of-shehzad-ghias",
  liberty: "https://libertybooks.com/products/pakistan-lost-ideas-on-the-idea-of-pakistan",
  pakistanToday: "https://www.pakistantoday.com.pk/2015/12/27/enter-the-comic-shehzad-ghias-shaikh-takes-on-pakistans-social-issues-one-joke-at-a-time",
  klf: "https://www.karachiliteraturefestival.com/speakers/shehzad-ghias/",
};

export const SHEHZAD_GHIAS: FileArticle[] = [
  {
    slug: "shehzad-ghias-case-study-how-a-podcast-is-paid-for",
    title: "Shehzad Ghias and The Pakistan Experience: how a podcast is paid for, by his own account",
    excerpt:
      "A comedian's podcast with 353,000 YouTube subscribers brought in no money in its early years, by his account. Here is how it is paid for now, the costs he names, and the sponsors he says no to.",
    content: `How does a podcast with 353,000 subscribers pay its way, when by its host's own account its early years brought in no money at all?

Shehzad Ghias Shaikh started The Pakistan Experience, a long conversation show on YouTube, with no plan and no income. It is now paid for by a mix of YouTube adverts, patrons on Patreon, and his other work in comedy, writing and television. He has never published a company account or a revenue total, and we found no outside investor. What he has done is talk about the money in his own videos and in interviews, many times and with dates. We have put those statements in date order, with the team, the costs, the mistakes and the advice he gives. Every figure is his own, or a named outlet's, and it carries its date. Where a figure came from captions we could not check, the text says so.

${WHO}

## A note on sources

We read his two videos about the show: "Reflecting on the past 5 years" (30 July 2024) and "The Journey of TPE" (7 August 2025). We also read a long interview on the Talha Ahad Podcast (Episode 157, 2 July 2025), which has the fullest account of his money; an interview on the Hustle channel (3 October 2025); and several other interviews. For the wider picture we used a news column (20 July 2026), news reports and reviews of his book and his talks, the publisher's page for his book, and the channel's own page.

Almost all the spoken figures came from YouTube's automatic captions. Captions have no speaker labels and often get numbers wrong, so every spoken figure we could not confirm is marked "check against the audio". The channel's subscriber and view counts were read on 1 December 2026, and his X and Facebook counts on 5 December 2026. We could not open his Patreon page or his Instagram profile, so we have no patron count and no Instagram figures. Where a figure comes from the news column, we name the columnist, and the column is an opinion piece, not reporting.

## The move

1. **He started with no plan and no income.** By his own account, the first episode went up on 30 July 2019, when Pakistan had almost no podcasts. In a June 2023 interview he put his starting audience at fewer than 1,000 subscribers. Those captions are patchy, so check that figure. His stand-up career began earlier. He dates it to 2009 or 2010, and Pakistan Today gave his first stand-up show as July 2011 at The Second Floor in Karachi (27 December 2015).

2. **He made a long, loose conversation, not an interview.** Episodes usually run two hours or more, with no suit and no TV manner. He calls the style Joe Rogan-inspired, and says it should feel like people talking in your drawing room (six-year video, 7 August 2025). He says many new shows copy the TV format and call it a podcast.

3. **He kept his own name off the show.** He says most famous podcasts carry the host's name, so the host becomes a brand that can sell T-shirts and influencer campaigns. He calls that a valid business and says he does not know how to do it. He also keeps his stand-up audience and his podcast audience apart (five-year video, 30 July 2024).

4. **He built credibility one tier at a time.** His early guests were people he knew. Ali Gul Pir was, by his account, his first big guest, and Zarrar Khuhro came within the first 15 to 20 (Triple Trouble Podcast, 16 September 2024). By his account he needed about 50 episodes before he could invite Tariq Ali, 100 for Pervez Hoodbhoy and 150 for former prime minister Shahid Khaqan Abbasi (six-year video, 7 August 2025). He now books guests by direct message on Instagram, and says his following makes that easier (Triple Trouble, 2024).

5. **He recorded on Zoom before he had a studio.** During the pandemic the episodes were recorded over Zoom. By his account the studio was built in 2022, after three years, and he says you do not need everything on day one (six-year video, 7 August 2025). Patrons paid for it. He says the studio was built entirely with their money, and that Patreon is the reason the show has lasted (five-year video, 30 July 2024).

6. **He leaned on the teacher in him.** He says teaching shaped his on-camera style. His solo videos wander, he admits, because he explains like a teacher who wants every student to follow, unlike creators whose teams script every line (Hustle, 3 October 2025). His editorial rule is to add what a conversation is missing and to send viewers to reporters who know a subject better. He dislikes 60-second videos and instant reaction videos made within hours of an event, because nobody can have real information that fast (five-year video, 30 July 2024).

7. **He let the schedule grow to several long shows a week.** In July 2024 he estimated four to six hours of content a week over five years, about a thousand hours in all. The channel says new episodes come out every week. When we looked on 1 December 2026, the channel showed six uploads in the previous ten days: three long interviews and three solo videos of 12 to 42 minutes.

8. **He spread the audience into other work.** By his account he has written TV drama, adverts and corporate communications work, and he also does occasional consultancy (Talha Ahad Podcast, 2 July 2025). He made a TV cooking show and says he enjoyed it (Hustle, 3 October 2025). He published the book Pakistan Lost, which was launched at Habib University in October 2025 (Trade Chronicle, 20 October 2025). On 15 May 2026 he sold out a solo show at the Broadway Comedy Club in New York (The News on Sunday, 7 June 2026).

## The part nobody tells you

**A long run with no money.** By his account, from July 2019 to about May 2021 he put out more than 100 episodes, roughly weekly and two hours each, with no income, no real audience and no sign of growth. The captions cut off the year, so check the end date. When people ask him how to start a podcast, he says, they usually mean how to get popular or make money, and he never thought about that in those years (six-year video, 7 August 2025).

**The studio came after the audience.** He built the studio in 2022. Others assume it cost more than Rs 15 lakh, plus electricity and monthly rent; he did not confirm a figure (five-year video, 30 July 2024). That money came from patrons, and the show had been running for three years by then.

**The show cost him other work.** In July 2024 he said his TV-channel and corporate work had largely dried up, because clients see him as controversial. He presents this as the price of the podcast (five-year video, 30 July 2024).

**Patrons got nothing back.** In the same video he apologised to patrons. Everything on the show is free, and he has never given them exclusive content or merchandise. He says they are the reason the show has survived.

**Doing it all himself was, in his word, untenable.** In July 2024 one editor cut the show. He read up on each guest, checked each edit, uploaded it, chose the clips and reels, and answered the comments himself. He called that untenable (five-year video, 30 July 2024). In July 2025 he was still trying to hire someone to run social media, and he admitted he had become ruder in replies after the campaigns against him (Talha Ahad Podcast, 2 July 2025).

**Comments.** In October 2025 he told creators that the comment section will be the death of them, and then admitted that he reads and replies to comments anyway, which he calls his weakness (Hustle, 3 October 2025). In January 2026, at a Lahore session reported by Dawn on 25 January 2026, he said he had stopped engaging with his followers on social media because of what he called fake narratives. The two accounts are a year apart, so this may be a change of habit, or two ways of saying the same thing. We cannot tell which.

**Threats, and what they do to the business.** In July 2025 he said home addresses had been leaked online, and that his name had appeared on a list of people to target after an attack on a fellow podcaster's family home. The effect on the business, as he describes it: he avoids going out, avoids meeting new people, and is wary of strangers who recognise him (Talha Ahad Podcast, 2 July 2025). We found no news report that confirms the incident as he described it. We record it only for what it does to the show.

**Shows that do not happen.** In August 2024 he said a show he had paid his own money to stage in Islamabad was cancelled on the day because of a protest. He said that the market and the money for stand-up are not there (Rabeea Khan, 20 August 2024).

**The book was late.** In July 2024 he listed the book among the things the podcast had pushed aside, and said that he had missed publisher deadlines. The captions say it had been due in February 2025. In August 2025 he said it was delayed and expected at the end of September 2025. It was launched at Habib University in October 2025, and the Friday Times reviewed it on 10 February 2026.

**Rest.** In 2018, by his account, he left all his jobs after doing seven at once and burning out. His lesson for creative people is that rest is not wasted time, and that you need it to keep working (Daniyal Sheikh Podcast, June 2023; the captions for this part are patchy).

## The business model

By his own account, the show is paid for by YouTube advertising, a Patreon and, most of all, his other work. He has never published a company account or a revenue total. We read no evidence of company registration, a funding round or an outside investor. Below, we set out the money in date order, then each income stream, then the costs and the team.

**The money, in date order**

- **July 2019 to about 2021:** no income from the show, and the channel was not monetised. This is his account, from two interviews and his six-year video (August 2024 and August 2025).
- **2022:** the studio is built with patrons' money. Others assume it cost more than Rs 15 lakh; he did not confirm a figure (five-year video, July 2024).
- **July 2024:** Patreon pledges of $10, $20 or $25 a month. One patron, for a long time, gave $50 (his claim, five-year video). He also says the show took no sponsor in the five years before that video. This is a claim we have not checked, and it sits oddly with a 2025 remark about sponsored episodes (see below).
- **August 2024:** YouTube earnings of a sum around $1,000, a figure the captions garble, with the period unclear (his claim, Rabeea Khan interview; check against the audio). He gives the cost of an editor and a graphic designer at Rs 40,000 each, which we read as monthly (his figures). He says the channel is doing well, and that new cameras at Rs 4 lakh each and lenses at Rs 2 lakh each went back into it (his figures).
- **2 July 2025:** the fullest account of money, in the Talha Ahad Podcast interview. He says YouTube is one part of his income, and that $2,000 is a good figure to start from. It goes up and down, and he puts $2,000 at about Rs 6 lakh (his figures; check against the audio). He also says paid podcast episodes are rare, about three a year, usually for someone who wants personal publicity (his claim).
- **July 2025:** Instagram brand deals, which he says pay well and are labelled as paid partnerships (his claim, Talha Ahad Podcast).
- **October 2025:** the book Pakistan Lost is launched at Habib University (Trade Chronicle, 20 October 2025; Academia Magazine, 21 October 2025). The publisher's page lists a Rs 1,295 price, checked on 5 December 2026. No sales figures were found.
- **15 May 2026:** a sold-out solo show at the Broadway Comedy Club, New York (The News on Sunday, 7 June 2026). No ticket or income figure was given.
- **20 July 2026:** a news column by Farhad Ahmed Jarral says he posted his own YouTube analytics, showing about 11 million views in 28 days and earnings of $359.40, which the column puts at roughly one lakh rupees. We have not seen his post, so this is the columnist's report of it.

**Where the money comes from**

- **YouTube advertising.** The figures do not agree. He gave around $1,000 in August 2024 (garbled), $2,000 as a working figure in July 2025 (check against the audio), and the column gives $359.40 for 28 days in July 2026. We cannot explain the gap from the sources. An editor should listen to the July 2025 interview from about 33:54, and find his original analytics post. The column also says Pakistani audiences earn well under $1 per thousand views on YouTube. That is the columnist's claim, and we have not checked it.
- **Patreon.** Pledges of $10 to $25 a month, with one patron at $50 for a long time (July 2024). Patrons get nothing extra. We could not open the page, so the patron count and the monthly total are unknown.
- **Channel memberships and mobile-wallet support.** Both are offered in the episode descriptions. No figures were given.
- **Spotify.** The News column says the show has passed 2.8 million plays and downloads on Spotify, and that Spotify pays nothing for podcasts in Pakistan (20 July 2026). The 2.8 million figure is the columnist's, and we did not see Spotify's own data.
- **Sponsors.** Two statements do not match. In July 2024 he said the show had taken no sponsor in five years. In July 2025 he said sponsored episodes come about three times a year, for individuals who want publicity. He also says businesses could come on, except betting apps, but that such enquiries do not come (Talha Ahad Podcast, 2 July 2025). Either the practice changed, or the 2024 remark meant show-level sponsorship. We cannot tell which.
- **Brand work on Instagram.** He says it pays well and is labelled as paid partnership (July 2025). No figures.
- **Writing, consultancy and a film script.** He lists TV drama, adverts, communications projects, occasional consultancy and a film script. He says the fee he quoted for the script is larger than all the other numbers he gave. No figure is in our sources.
- **Television.** He made a TV cooking show and calls TV good money for a creator his size (Hustle, 3 October 2025). He also says that for big stars, adverts pay more than dramas.
- **Live comedy.** Public shows, corporate shows and shows abroad, including the 15 May 2026 Broadway show. No ticket figures.
- **What he refuses.** He will not take money from political parties, government bodies or state institutions. He also refuses real estate, betting, brands on boycott lists, and Pakistani brands that want to tie a product to his advocacy on Palestine (Talha Ahad Podcast, 2 July 2025). He says real estate companies are the biggest sponsors in Pakistan's digital space (five-year video, July 2024). He puts the work he turns down at around Rs 20 to 25 lakh a month, and says that in many months he does not earn that much himself. The captions print "2025 lakh", so check against the audio. He also says sums of Rs 1 to 5 lakh are not amounts a YouTuber of decent size would sell out for (same interview). In August 2024 he gave a sponsored podcast on real estate at Rs 5 to 10 lakh, and said a channel with his numbers covering ordinary subjects would make Rs 20 to 30 lakh a month. The captions print "203 lakh", so check that figure too.

**Costs and team**

- **Studio:** built in 2022 (his account, August 2025). Others assume it cost more than Rs 15 lakh, plus electricity and monthly rent; he did not confirm a figure.
- **Cameras:** he praised his Sony camcorders for lasting (July 2024). He later bought new cameras at Rs 4 lakh each and lenses at Rs 2 lakh each, with two bought and a third planned (August 2024).
- **Staff:** an editor and a graphic designer at Rs 40,000 each, which we read as monthly (his figures, August 2024).
- **The team over time:** Nabhan Karim produced and directed the early episodes, and he says there would be no show without him (five-year video, July 2024). By July 2024 there was one editor and a clip editor, and no researcher. He did the booking, research, review, uploading, posting and comment replies himself. He had just hired one or two people, with one or two more to come. In July 2025 he was still trying to hire help for social media. By October 2025 he had a manager, whose name the captions give with an unconfirmed spelling, who pushes him to use LinkedIn. He says he has never had a content writer or a researcher, and that whatever goes out under his name is his own (Hustle, 3 October 2025). He takes no interns, although in July 2024 he had invited students to propose remote internships.
- **Funding:** he describes the show as paid for by patrons, YouTube and his other work (2024 and 2025). We found no investor.

**How an episode is made**

He books the guest himself, usually by Instagram message. He reads the guest's own work, and for history he reads the books, not summaries (Triple Trouble, 2024). He does not write questions in advance. Audience questions come to his phone. The conversation is long and unstructured, usually two hours or more (five-year video, July 2024). One editor cuts the episode. He checks the edit, uploads it, and decides which clips and reels to cut. Someone else edits those, and he posts them everywhere. In October 2025 he said he has no producer to look things up mid-conversation, and that a chatbot cannot do the reading for him (Hustle, 3 October 2025). He counted about 500 podcasts done by that autumn, and says guests have been late about five times (Hustle, 3 October 2025). Hustle's upload date may be a re-upload of an earlier recording, so treat that date with care.

## The scoreboard

- **353,000 subscribers** on the main YouTube channel. The channel's About page, read 1 December 2026.
- **93,699,642 total views** on that channel. The About page, 1 December 2026.
- **3,791 videos**, including Shorts. The About page, 1 December 2026.
- **13,500 subscribers** on the clips channel and **12,700** on his personal channel. The channel's home page, 1 December 2026.
- **1.8 million views** on the top video on the home page, an episode with Salman Rashid (#TPE 310), about three years old. The home page, 1 December 2026.
- **About 1,000 hours of content.** His own estimate, four to six hours a week for five years (his sum is 52 weeks times five years times four hours, about 1,040). Five-year video, 30 July 2024.
- **More than 100 episodes with no income,** from July 2019 to about 2021. His account, six-year video, 7 August 2025. The captions cut off the year.
- **About 500 podcasts** done by his count. Hustle, published 3 October 2025.
- **A guest ladder of 50, 100 and 150 episodes** before three named guests. His account, six-year video, 7 August 2025.
- **Patreon pledges of $10 to $25 a month,** and one patron at $50 for a long time. His claim, five-year video, 30 July 2024. Patron count unknown.
- **Studio: cost not confirmed.** Others assume more than Rs 15 lakh, plus rent and electricity (five-year video, 30 July 2024).
- **Cameras at Rs 4 lakh each, lenses at Rs 2 lakh each.** His figures, Rabeea Khan interview, 20 August 2024.
- **An editor and a graphic designer at Rs 40,000 each.** His figures, Rabeea Khan interview, 20 August 2024.
- **A sum around $1,000 from YouTube.** His claim, Rabeea Khan interview, 20 August 2024. The captions garble it; check against the audio.
- **$2,000 as a working figure from YouTube,** about Rs 6 lakh. His claim, Talha Ahad Podcast, 2 July 2025. Check against the audio.
- **About 11 million views in 28 days, earning $359.40.** The News column, 20 July 2026, reporting his analytics. We have not seen his post.
- **2.8 million plays and downloads on Spotify.** The News column's figure, 20 July 2026. It does not come from Spotify.
- **About Rs 20 to 25 lakh a month of work turned down.** His estimate, Talha Ahad Podcast, 2 July 2025. The captions print "2025 lakh"; check against the audio.
- **Around Rs 20 to 30 lakh a month for a normal channel with his numbers.** His estimate, Rabeea Khan interview, 20 August 2024. The captions print "203 lakh"; check against the audio.
- **About three paid episodes a year,** for people who want publicity. His claim, Talha Ahad Podcast, 2 July 2025.
- **A sold-out solo show** at the Broadway Comedy Club, New York, on 15 May 2026. The News on Sunday, 7 June 2026. No ticket figures.
- **Rs 1,295 list price** for Pakistan Lost. The publisher's page, checked 5 December 2026. This is a price, not a sales figure.
- **82,300 followers on X** (5 December 2026) and **about 178,000 followers on his Facebook page** (5 December 2026). Read from the pages themselves.

## Our take

The most useful thing about this show is not its income, which nobody outside can check. It is its shape. One host, one editor in the years we can see, a studio that came late, and a list of sponsors he says no to. Each of those is a choice, and he can name what each one costs.

The numbers are the weak point, and we want to be plain about that. A channel with 353,000 subscribers has no published income statement. The spoken figures are garbled in the captions in places, and the YouTube figures disagree across two years. The one recent figure we have comes from a column, not from YouTube. We have printed only what he said and when he said it, and we have marked each figure that needs an audio check. Anyone who uses this show as a yardstick for what a Pakistani podcast earns should wait for those checks.

We think the refusal list is the most important business decision in the story. By his estimate he turns down about Rs 20 to 25 lakh of work a month, and he says he also earns from other work. The patron model is in the same spirit. It paid for the studio, but he admits it gave patrons nothing back. Any creator who asks people for money should close that gap, and do it before the money comes in.

The name is the third lesson. He chose not to put his name on the show, and says he never learned how to sell himself as a brand. That protects the show's identity. It also means the business rests with one man, who says that doing everything himself was untenable. We would not build a business on one host without a plan for what happens if that host steps back.

Finally, there is a contradiction in his advice. He tells creators to stay out of the comments, and admits he cannot. We think that is the most honest line in his interviews, and the one to take most seriously. Decide now who answers the comments, and what you will not answer, before the first wave of abuse arrives. Learning it after the wave arrives is the hard way.

## Run the play

1. **Record before you have a studio.** He used Zoom through the pandemic, and the studio came in 2022, after three years (his account, August 2025).
2. **Plan for a long unpaid run.** By his account he made more than 100 episodes with no income. Decide before you start how long you can keep going.
3. **Build a guest ladder.** Book the people you know first. Then let each batch of episodes earn you the next tier, in his order: about 50, 100, then 150 episodes.
4. **Write your red lines down before the first offer.** His are political parties, government bodies, real estate, betting, and brands on boycott lists. He says he accepts what each one costs him (Talha Ahad Podcast, 2 July 2025, and Rabeea Khan, 20 August 2024).
5. **If you ask for money, give something back.** He says patrons got nothing extra, and he apologised for it (five-year video, July 2024).
6. **Hire before the load breaks you.** He called doing everything himself untenable in July 2024, and a year later he was still looking for help.
7. **Do not chase the reaction video.** He dislikes instant reaction videos made within hours of an event, and prefers to add what the conversation is missing (five-year video, July 2024).
8. **Decide who answers the comments.** He tells creators to stay out, and says he cannot. Choose your rule before you need it.
9. **Rest.** He left seven jobs in 2018 after burning out, and says rest is part of the work (Daniyal Sheikh Podcast, June 2023; captions patchy).

## Watch

His interview on the Talha Ahad Podcast (2 July 2025) is the fullest account of the money. The money section starts at about 30:50.

${SRC.ep157}

## Sources

- [The Pakistan Experience, channel About page](${SRC.channelAbout}), read 1 December 2026
- [Reflecting on the past 5 years and the future of The Pakistan Experience](${SRC.fiveYear}), his video, 30 July 2024
- [The Journey of TPE: The First 100 Episodes](${SRC.sixYear}), his video, 7 August 2025
- [Dealing With Hate, Trolls, and Pressure, Episode 157](${SRC.ep157}), Talha Ahad Podcast, 2 July 2025
- [Shehzad Ghias Opens Up on Controversies, Comedy & Freedom of Speech](${SRC.hustle}), Hustle EP 143, 3 October 2025
- [Let's Talk with Rabeea Khan, Episode 12](${SRC.rabeea}), 20 August 2024
- [The Other Side of Shehzad Ghias](${SRC.tripleTrouble}), Triple Trouble Podcast, 16 September 2024
- [Unlearning Racism and Untold History](${SRC.daniyal}), Daniyal Sheikh Podcast #51, 5 June 2023
- [Enter the Comic](${SRC.pakistanToday}), Pakistan Today, 27 December 2015
- [Karachi Literature Festival 2026 speaker page](${SRC.klf}), undated
- ["The system that pays everyone but us"](${SRC.news}), The News, Money Matters column by Farhad Ahmed Jarral, 20 July 2026
- [Shehzad Ghias takes Pakistani comedy to New York](${SRC.newsSunday}), The News on Sunday, 7 June 2026
- [Deconstructing history and idea of Pakistan](${SRC.dawn}), Dawn, 25 January 2026
- [Book review: Pakistan Lost](${SRC.fridayTimes}), The Friday Times, 10 February 2026
- [New Book 'Pakistan Lost' sparks dialogue at Habib University](${SRC.tradeChronicle}), Trade Chronicle, 20 October 2025
- [Habib University Hosts Launch of Shehzad Ghias' 'Pakistan Lost'](${SRC.academia}), Academia Magazine, 21 October 2025
- [Pakistan Lost, publisher's product page](${SRC.liberty}), Liberty Books, checked 5 December 2026
- [His X profile](${LINKS.x}), checked 5 December 2026
- [His Facebook page](${LINKS.facebook}), checked 5 December 2026`,
    content_type: "case_study",
    category: "creator-businesses",
    geography: "pakistan",
    creator_type: "podcast",
    is_demo: false,
    why_it_matters:
      "If you make a podcast, this case shows what the early years can look like: no income for a long time, a loose format, patrons, a small team and a list of sponsors you say no to. If you ask people to pay you, the lesson is to give them something back.",
    key_takeaways: [
      "By his own account, he made more than 100 episodes with no income before the show earned anything.",
      "Patrons paid for the studio, but he says they got nothing extra back, and he apologised for it.",
      "He refuses political money, real estate, betting and boycott-list brands. By his estimate he turns down about Rs 20 to 25 lakh of work a month, which needs an audio check.",
      "No company accounts or revenue totals are public. Every figure here is his own, or a named outlet's, with its date.",
    ],
    source_name: "Talha Ahad Podcast, Episode 157",
    source_url: SRC.ep157,
    original_published_at: "2025-07-02",
    featured_image: thumb("5vDEFNtP5Og"),
    featured_image_alt: "Preview image of the video Dealing With Hate, Trolls, and Pressure, Talha Ahad Podcast Episode 157",
    featured_image_credit: "preview of the video, Talha Ahad Podcast on YouTube",
    published_at: when(2026, 12, 5, 10),
  },
];
