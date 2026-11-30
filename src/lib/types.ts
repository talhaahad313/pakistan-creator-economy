import type {
  ArticleStatus,
  CarouselTemplate,
  ContentType,
  CreatorType,
  EditionStatus,
  Geography,
  NewsletterType,
  SlideBackground,
  SlideType,
} from "./constants";

/** Row shapes mirror supabase/migrations. Keep in sync with docs/SCHEMA.md. */

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  sort_order: number;
};

export type Tag = { id: string; name: string; slug: string };

export type Source = {
  id: string;
  name: string;
  website_url: string | null;
  rss_url: string | null;
  geography: Geography | null;
  source_type: string;
  topics: string[];
  priority: "high" | "medium" | "low";
  status: "active" | "paused" | "archived";
  notes: string | null;
  last_checked_at: string | null;
  created_at: string;
  updated_at: string;
};

export type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  featured_image: string | null;
  featured_image_alt: string | null;
  featured_image_credit: string | null;
  content_type: ContentType;
  category_id: string | null;
  geography: Geography;
  creator_type: CreatorType | null;
  status: ArticleStatus;
  is_featured: boolean;
  why_it_matters: string | null;
  key_takeaways: string[];
  source_id: string | null;
  source_name: string | null;
  source_url: string | null;
  source_author: string | null;
  original_published_at: string | null;
  discovered_at: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  approved_by: string | null;
  approved_at: string | null;
  ai_assisted: boolean;
  is_demo: boolean;
};

/** What public pages read. Never includes internal workflow fields. */
export type PublicArticle = Pick<
  Article,
  | "id"
  | "title"
  | "slug"
  | "excerpt"
  | "featured_image"
  | "featured_image_alt"
  | "featured_image_credit"
  | "content_type"
  | "geography"
  | "creator_type"
  | "is_featured"
  | "why_it_matters"
  | "key_takeaways"
  | "source_name"
  | "source_url"
  | "source_author"
  | "original_published_at"
  | "published_at"
  | "updated_at"
  | "is_demo"
> & {
  content?: string | null;
  category: Pick<Category, "name" | "slug"> | null;
  tags?: Pick<Tag, "name" | "slug">[];
};

export type ArticleNote = {
  id: string;
  article_id: string;
  author_email: string | null;
  kind: "note" | "rejection" | "verification";
  body: string;
  created_at: string;
};

export type Subscriber = {
  id: string;
  email: string;
  status: "subscribed" | "unsubscribed";
  consent: boolean;
  consent_text: string | null;
  source: string | null;
  unsubscribe_token: string;
  subscribed_at: string;
  unsubscribed_at: string | null;
};

/** One block inside a newsletter edition (stored as JSON in `content`). */
export type EditionBlock = {
  id: string;
  /** `story` renders headline / summary / why it matters / source link. */
  kind: "story" | "custom";
  /** Optional section label, e.g. "One interview worth watching". */
  label: string;
  article_id: string | null;
  headline: string;
  summary: string;
  why_it_matters: string;
  link_url: string;
  source_name: string;
  source_url: string;
};

export type Edition = {
  id: string;
  title: string;
  slug: string;
  newsletter_type: NewsletterType;
  subject: string | null;
  preview_text: string | null;
  introduction: string | null;
  content: EditionBlock[];
  status: EditionStatus;
  scheduled_at: string | null;
  sent_at: string | null;
  approved_by: string | null;
  approved_at: string | null;
  recipients_count: number;
  delivered_count: number;
  failed_count: number;
  send_error: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  is_demo: boolean;
};

export type CarouselSlide = {
  id: string;
  carousel_id: string;
  slide_number: number;
  slide_type: SlideType;
  headline: string;
  body: string;
  background_style: SlideBackground;
  image_url: string | null;
};

export type CarouselProject = {
  id: string;
  article_id: string | null;
  title: string;
  template: CarouselTemplate;
  caption: string;
  hashtags: string;
  status: "draft" | "approved";
  slide_count: number;
  approved_by: string | null;
  approved_at: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
};

export type StaffRole = "admin" | "editor";

export type StaffUser = {
  id: string;
  email: string;
  full_name: string | null;
  role: StaffRole;
};

export type SiteSettings = {
  contact_email: string | null;
  instagram_url: string | null;
  youtube_url: string | null;
  linkedin_url: string | null;
  x_url: string | null;
  tiktok_url: string | null;
};

export type StaticPage = {
  slug: string;
  title: string;
  content: string;
  updated_at: string | null;
};

export type ActivityEntry = {
  id: string;
  actor_email: string | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  entity_title: string | null;
  created_at: string;
};

/** Standard result returned by server actions to forms. */
export type ActionResult<T = undefined> =
  | { ok: true; message?: string; data?: T }
  | { ok: false; message: string; fieldErrors?: Record<string, string> };
