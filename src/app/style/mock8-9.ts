/**
 * PREVIEW ONLY. Styles 8 and 9: the Festival look (style 7) toned down at the
 * owner's request. No rays around the logo, no textures or see-through
 * shapes, clearer pictogram icons, calmer type. 8 drops the yellow for a warm
 * sand; 9 keeps a soft butter yellow, used sparingly. Same markup, different
 * modifier class. Static sample content. Delete with the rest of
 * src/app/style once a style has been chosen.
 */
export const MOCK_8 = `<div class="mock fc fc-8">
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="fc-news" viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="60" rx="9" fill="var(--i1)"/><rect x="22" y="30" width="24" height="21" rx="4" fill="var(--i2)"/><g fill="var(--i3)"><rect x="54" y="31" width="24" height="7" rx="3.5"/><rect x="54" y="44" width="24" height="7" rx="3.5"/><rect x="22" y="58" width="56" height="6" rx="3"/><rect x="22" y="68" width="38" height="6" rx="3"/></g></symbol>
<symbol id="fc-mic" viewBox="0 0 100 100"><rect x="36" y="8" width="28" height="48" rx="14" fill="var(--i1)"/><g fill="var(--i2)"><rect x="44" y="22" width="12" height="5" rx="2.5"/><rect x="44" y="32" width="12" height="5" rx="2.5"/></g><g fill="none" stroke="var(--i1)" stroke-width="8" stroke-linecap="round"><path d="M24 44a26 26 0 0 0 52 0"/><path d="M50 70v16M34 88h32"/></g></symbol>
<symbol id="fc-chart" viewBox="0 0 100 100"><g fill="var(--i1)"><rect x="14" y="56" width="18" height="32" rx="5"/><rect x="41" y="38" width="18" height="50" rx="5"/></g><rect x="68" y="14" width="18" height="74" rx="5" fill="var(--i2)"/></symbol>
<symbol id="fc-list" viewBox="0 0 100 100"><g fill="var(--i2)"><circle cx="22" cy="24" r="9"/><circle cx="22" cy="50" r="9"/><circle cx="22" cy="76" r="9"/></g><g fill="var(--i1)"><rect x="40" y="19" width="48" height="10" rx="5"/><rect x="40" y="45" width="48" height="10" rx="5"/><rect x="40" y="71" width="34" height="10" rx="5"/></g></symbol>
</defs></svg>
<div class="fc-nav">
<a class="fc-logo"><i>PCE</i><b>Pakistan<br>Creator <span>Economy</span></b></a>
<div class="fc-links fc-lab"><a>News</a><a>Interviews</a><a>Case Studies</a><a>Guides</a></div>
<a class="fc-btn fc-lab">Subscribe</a>
</div>
<div class="fc-hero">
<div class="fc-claim">
<p class="fc-lab">Pakistan &bull; The creator economy</p>
<h1>Know the business of <span>content</span></h1>
<p>News, interviews, case studies and guides for the people who make content in Pakistan. Short. Sourced. Free.</p>
<div class="fc-cta"><a class="fc-lab">Start reading</a><a class="fc-lab">Get the daily brief</a></div>
</div>
<a class="fc-lead">
<span class="disc" aria-hidden="true"></span>
<span class="fc-lab">News &bull; Top story</span>
<h2>A major video platform rewrites its revenue-share rules</h2>
<small class="fc-lab">30 Nov 2026 &bull; Global &bull; 4 min read</small>
</a>
</div>
<div class="fc-tiles">
<a class="fc-tile"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#fc-news"/></svg><b>News</b><span class="fc-lab">What just changed</span></a>
<a class="fc-tile"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#fc-mic"/></svg><b>Interviews</b><span class="fc-lab">Who to learn from</span></a>
<a class="fc-tile"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#fc-chart"/></svg><b>Case Studies</b><span class="fc-lab">How they did it</span></a>
<a class="fc-tile"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#fc-list"/></svg><b>Guides</b><span class="fc-lab">How you do it</span></a>
</div>
<div class="fc-sec">
<div class="fc-h"><h2>Fresh this week</h2><a class="fc-lab">See everything &rarr;</a></div>
<div class="fc-cards">
<a class="fc-card"><div class="cv"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#fc-mic"/></svg></div><span class="fc-lab">Interview &bull; Podcasts</span><b>How a solo podcaster plans a year of episodes</b><p>Batching, a guest pipeline and a rule for when to skip a week.</p></a>
<a class="fc-card"><div class="cv"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#fc-chart"/></svg></div><span class="fc-lab">Case study &bull; Creator businesses</span><b>From recipe Reels to a packaged spice brand</b><p>The most-asked question in the comments became a product line.</p></a>
<a class="fc-card"><div class="cv"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#fc-list"/></svg></div><span class="fc-lab">Guide &bull; Brand deals</span><b>A rate card brands will actually read</b><p>One page, four sections. What to include and what to leave out.</p></a>
</div>
</div>
<div class="fc-brief">
<i aria-hidden="true">PCE</i>
<div><h2>All four. <span>One email.</span></h2><span class="fc-lab">The Creator Brief &bull; Every weekday &bull; Free</span></div>
<form action="/newsletter"><input type="email" placeholder="Your email address" aria-label="Email"><button class="fc-lab">Subscribe</button></form>
</div>
<div class="fc-foot fc-lab">Pakistan Creator Economy &bull; Original summaries &bull; Every source linked</div>
</div>`;

export const MOCK_9 = `<div class="mock fc fc-9">
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="fc-news" viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="60" rx="9" fill="var(--i1)"/><rect x="22" y="30" width="24" height="21" rx="4" fill="var(--i2)"/><g fill="var(--i3)"><rect x="54" y="31" width="24" height="7" rx="3.5"/><rect x="54" y="44" width="24" height="7" rx="3.5"/><rect x="22" y="58" width="56" height="6" rx="3"/><rect x="22" y="68" width="38" height="6" rx="3"/></g></symbol>
<symbol id="fc-mic" viewBox="0 0 100 100"><rect x="36" y="8" width="28" height="48" rx="14" fill="var(--i1)"/><g fill="var(--i2)"><rect x="44" y="22" width="12" height="5" rx="2.5"/><rect x="44" y="32" width="12" height="5" rx="2.5"/></g><g fill="none" stroke="var(--i1)" stroke-width="8" stroke-linecap="round"><path d="M24 44a26 26 0 0 0 52 0"/><path d="M50 70v16M34 88h32"/></g></symbol>
<symbol id="fc-chart" viewBox="0 0 100 100"><g fill="var(--i1)"><rect x="14" y="56" width="18" height="32" rx="5"/><rect x="41" y="38" width="18" height="50" rx="5"/></g><rect x="68" y="14" width="18" height="74" rx="5" fill="var(--i2)"/></symbol>
<symbol id="fc-list" viewBox="0 0 100 100"><g fill="var(--i2)"><circle cx="22" cy="24" r="9"/><circle cx="22" cy="50" r="9"/><circle cx="22" cy="76" r="9"/></g><g fill="var(--i1)"><rect x="40" y="19" width="48" height="10" rx="5"/><rect x="40" y="45" width="48" height="10" rx="5"/><rect x="40" y="71" width="34" height="10" rx="5"/></g></symbol>
</defs></svg>
<div class="fc-nav">
<a class="fc-logo"><i>PCE</i><b>Pakistan<br>Creator <span>Economy</span></b></a>
<div class="fc-links fc-lab"><a>News</a><a>Interviews</a><a>Case Studies</a><a>Guides</a></div>
<a class="fc-btn fc-lab">Subscribe</a>
</div>
<div class="fc-hero">
<div class="fc-claim">
<p class="fc-lab">Pakistan &bull; The creator economy</p>
<h1>Know the business of <span>content</span></h1>
<p>News, interviews, case studies and guides for the people who make content in Pakistan. Short. Sourced. Free.</p>
<div class="fc-cta"><a class="fc-lab">Start reading</a><a class="fc-lab">Get the daily brief</a></div>
</div>
<a class="fc-lead">
<span class="disc" aria-hidden="true"></span>
<span class="fc-lab">News &bull; Top story</span>
<h2>A major video platform rewrites its revenue-share rules</h2>
<small class="fc-lab">30 Nov 2026 &bull; Global &bull; 4 min read</small>
</a>
</div>
<div class="fc-tiles">
<a class="fc-tile"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#fc-news"/></svg><b>News</b><span class="fc-lab">What just changed</span></a>
<a class="fc-tile"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#fc-mic"/></svg><b>Interviews</b><span class="fc-lab">Who to learn from</span></a>
<a class="fc-tile"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#fc-chart"/></svg><b>Case Studies</b><span class="fc-lab">How they did it</span></a>
<a class="fc-tile"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#fc-list"/></svg><b>Guides</b><span class="fc-lab">How you do it</span></a>
</div>
<div class="fc-sec">
<div class="fc-h"><h2>Fresh this week</h2><a class="fc-lab">See everything &rarr;</a></div>
<div class="fc-cards">
<a class="fc-card"><div class="cv"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#fc-mic"/></svg></div><span class="fc-lab">Interview &bull; Podcasts</span><b>How a solo podcaster plans a year of episodes</b><p>Batching, a guest pipeline and a rule for when to skip a week.</p></a>
<a class="fc-card"><div class="cv"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#fc-chart"/></svg></div><span class="fc-lab">Case study &bull; Creator businesses</span><b>From recipe Reels to a packaged spice brand</b><p>The most-asked question in the comments became a product line.</p></a>
<a class="fc-card"><div class="cv"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#fc-list"/></svg></div><span class="fc-lab">Guide &bull; Brand deals</span><b>A rate card brands will actually read</b><p>One page, four sections. What to include and what to leave out.</p></a>
</div>
</div>
<div class="fc-brief">
<i aria-hidden="true">PCE</i>
<div><h2>All four. <span>One email.</span></h2><span class="fc-lab">The Creator Brief &bull; Every weekday &bull; Free</span></div>
<form action="/newsletter"><input type="email" placeholder="Your email address" aria-label="Email"><button class="fc-lab">Subscribe</button></form>
</div>
<div class="fc-foot fc-lab">Pakistan Creator Economy &bull; Original summaries &bull; Every source linked</div>
</div>`;
