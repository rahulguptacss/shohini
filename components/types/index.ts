import data from "../data/data.json";

export interface LinkType {
  name: string;
  href: string;
  has_dropdown?: boolean;
}

export interface HeaderData {
  logo: string;
  logo_text: string;
  logo_subtext: string;
  links: LinkType[];
  search_aria: string;
  search_placeholder: string;
  search_empty: string;
  menu_toggle_aria: string;
  close_aria: string;
}

export interface FooterData {
  logo: string;
  logo_text: string;
  logo_subtext: string;
  links: LinkType[];
  socials: LinkType[];
  copyright: string;
  powered_by: LinkType;
  disclaimer: string;
  privacy_title: string;
  privacy_body: string;
  disclaimer_title: string;
}

export interface BackToTopData {
  aria_label: string;
}

export interface BreadcrumbData {
  home_label: string;
}

export interface HeroSectionData {
  id: string;
  eyebrow: string;
  title_line_1: string;
  title_line_2: string;
  description: string;
  button_text: string;
  button_href: string;
  image: string;
  image_alt: string;
}

export interface CategoryItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface CategoriesSectionData {
  id: string;
  eyebrow: string;
  page_title: string;
  page_title_highlight: string;
  page_subtitle: string;
  all_label: string;
  items: CategoryItem[];
}

export interface ArticleData {
  slug: string;
  title: string;
  category: string;
  author: string;
  read_time: string;
  date: string;
  image: string;
  image_alt: string;
  excerpt?: string;
  description?: string;
  lead_quote: string;
  full_content: string[];
  callout_title: string;
  callout_text: string;
}

export interface FeaturedArticleSectionData {
  id: string;
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  button_text: string;
  category: string;
  author: string;
  read_time: string;
  date: string;
  image: string;
  image_alt: string;
  lead_quote: string;
  full_content: string[];
  callout_title: string;
  callout_text: string;
}

export interface BlogDetailLabels {
  by_prefix: string;
  about_author_label: string;
  author_name: string;
  author_degree: string;
  categories_title: string;
  popular_posts_title: string;
  related_articles_title: string;
  share_aria: string;
  copied_label: string;
  bookmark_aria: string;
}

export interface BlogListLabels {
  articles_word: string;
  in_category_suffix: string;
  all_categories_suffix: string;
  sort_label: string;
  sort_latest: string;
  sort_oldest: string;
  sort_title: string;
  all_categories_title: string;
  popular_category_title: string;
}

export interface LatestBlogSectionData {
  id: string;
  eyebrow: string;
  page_title: string;
  page_title_highlight: string;
  page_subtitle: string;
  read_more_text: string;
  back_to_blog: string;
  autoplay_ms: number;
  prev_aria: string;
  next_aria: string;
  detail_labels: BlogDetailLabels;
  list_labels: BlogListLabels;
  items: ArticleData[];
}

export interface MeetShohiniSectionData {
  id: string;
  eyebrow: string;
  doctor_name: string;
  doctor_degree: string;
  title: string;
  description: string;
  button_text: string;
  button_href: string;
  image: string;
  image_alt: string;
  extended_bio: string[];
  highlights: string[];
  pillars_eyebrow: string;
  pillars_title: string;
  pillars_subtitle: string;
  pillars: { icon: string; title: string; description: string }[];
}

export interface ContactSectionData {
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  email_label: string;
  email: string;
  phone_label: string;
  phone: string;
  phone_href: string;
  location_label: string;
  location: string;
  name_placeholder: string;
  email_placeholder: string;
  phone_placeholder: string;
  topic_placeholder: string;
  inquiry_placeholder: string;
  inquiry_options: string[];
  message_placeholder: string;
  submit_button: string;
  error_required: string;
  success_title: string;
  success_message: string;
  reset_button: string;
}

export interface FaqSectionData {
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  items: { question: string; answer: string }[];
}

export const siteJson = data;
export const common = data.common;
export const template =
  data.categories.Healthcare.templateComponents["template-1"];
export const pages = template.pages;
export const sections = template.sections;

export const allArticles: ArticleData[] = [
  {
    slug: sections.featured_article.slug,
    title: sections.featured_article.title,
    category: sections.featured_article.category,
    author: sections.featured_article.author,
    read_time: sections.featured_article.read_time,
    date: sections.featured_article.date,
    image: sections.featured_article.image,
    image_alt: sections.featured_article.image_alt,
    excerpt: sections.featured_article.description,
    lead_quote: sections.featured_article.lead_quote,
    full_content: sections.featured_article.full_content,
    callout_title: sections.featured_article.callout_title,
    callout_text: sections.featured_article.callout_text,
  },
  ...sections.latest_blog.items,
];
