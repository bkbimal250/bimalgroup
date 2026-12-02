export type BlogCategoryId =
  | 'ai-automation'
  | 'website-design-development'
  | 'mobile-app-development'
  | 'domain-hosting'
  | 'website-lead-generation';

export interface BlogCategory {
  id: BlogCategoryId;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  seoTitle: string;
  seoDescription: string;
}

export type BlogContentBlock =
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'callout'; text: string };

export interface BlogFAQ {
  question: string;
  answer: string;
}

export interface BlogItem {
  id: string;
  slug: string;
  categoryId: BlogCategoryId;
  title: string;
  excerpt: string;
  coverImage?: string;
  coverImageAlt: string;
  author: string;
  publishedAt?: string;
  updatedAt?: string;
  readingTime: number;
  featured: boolean;
  tags: string[];
  seoTitle: string;
  seoDescription: string;
  content: BlogContentBlock[];
  faqs: BlogFAQ[];
  relatedBlogSlugs: string[];
}