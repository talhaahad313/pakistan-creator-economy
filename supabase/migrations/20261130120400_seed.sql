-- ============================================================================
-- Pakistan Creator Economy — 5/5: starting data
-- ----------------------------------------------------------------------------
-- Real configuration, not demonstration content: the topic list used by the
-- public filters and the single settings row. Both are editable in
-- /admin/settings. Demonstration articles are loaded separately from the
-- dashboard and can be removed there in one click.
-- ============================================================================

insert into public.categories (name, slug, description, sort_order) values
  ('Monetisation',       'monetisation',       'How creators earn: ads, sponsorships, memberships, products and services.', 10),
  ('Platforms',          'platforms',          'Product, policy and payout changes at the platforms creators build on.',    20),
  ('Brand Partnerships', 'brand-partnerships', 'Influencer marketing, sponsorship deals and working with agencies.',        30),
  ('Creator Businesses', 'creator-businesses', 'Creators building companies, products and teams.',                          40),
  ('Growth & Audience',  'growth-audience',    'Formats, distribution and audience building.',                              50),
  ('Tools & AI',         'tools-ai',           'Software and AI that change how content is made and sold.',                 60),
  ('Policy & Industry',  'policy-industry',    'Regulation, payments and the wider industry.',                              70)
on conflict (slug) do nothing;

insert into public.site_settings (id) values (1) on conflict (id) do nothing;
