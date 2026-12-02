import type {
  BlogItem,
  BlogCategoryId,
} from '@/src/types/blog';

import { calculateReadingTime } from '../../lib/blogReadingTime';
import { blogCategories } from './categories';
import { aiAutomationBlogs } from './aiAutomation';
import { websiteDevelopmentBlogs } from './websiteDevelopment';
import { mobileDevelopmentBlogs } from './mobileDevelopment';
import { domainHostingBlogs } from './domainHosting';
import { leadGenerationBlogs } from './leadGeneration';

/* =========================================
   EXPORT ALL CATEGORIES
========================================= */

export { blogCategories };

/* =========================================
   EXPORT INDIVIDUAL BLOG COLLECTIONS
========================================= */

export {
  aiAutomationBlogs,
  websiteDevelopmentBlogs,
  mobileDevelopmentBlogs,
  domainHostingBlogs,
  leadGenerationBlogs,
};

/* =========================================
   MASTER BLOG COLLECTION
========================================= */

export const blogsData: BlogItem[] = [
  ...aiAutomationBlogs,
  ...websiteDevelopmentBlogs,
  ...mobileDevelopmentBlogs,
  ...domainHostingBlogs,
  ...leadGenerationBlogs,
].map((blog) => ({ ...blog, readingTime: calculateReadingTime(blog) }));

/* =========================================
   GET ALL BLOGS
========================================= */

export const getAllBlogs = (): BlogItem[] => {
  return blogsData;
};

/* =========================================
   GET BLOG BY SLUG
========================================= */

export const getBlogBySlug = (
  slug: string
): BlogItem | undefined => {
  return blogsData.find((blog) => blog.slug === slug);
};

/* =========================================
   GET BLOGS BY CATEGORY
========================================= */

export const getBlogsByCategory = (
  categoryId: BlogCategoryId
): BlogItem[] => {
  return blogsData.filter(
    (blog) => blog.categoryId === categoryId
  );
};

/* =========================================
   GET CATEGORY BY SLUG
========================================= */

export const getCategoryBySlug = (slug: string) => {
  return blogCategories.find(
    (category) => category.slug === slug
  );
};

/* =========================================
   GET FEATURED BLOGS
========================================= */

export const getFeaturedBlogs = (
  limit = 6
): BlogItem[] => {
  return blogsData
    .filter((blog) => blog.featured)
    .slice(0, limit);
};

/* =========================================
   GET RELATED BLOGS
========================================= */

export const getRelatedBlogs = (
  slug: string,
  limit = 3
): BlogItem[] => {
  const currentBlog = getBlogBySlug(slug);

  if (!currentBlog) {
    return [];
  }

  const explicitRelated = currentBlog.relatedBlogSlugs
    .map((relatedSlug) => getBlogBySlug(relatedSlug))
    .filter(
      (blog): blog is BlogItem =>
        Boolean(blog) && blog?.slug !== slug
    );

  const uniqueRelated = Array.from(
    new Map(
      explicitRelated.map((blog) => [blog.slug, blog])
    ).values()
  );

  const selectedSlugs = new Set(
    uniqueRelated.map((blog) => blog.slug)
  );

  const categoryRelated = blogsData.filter(
    (blog) =>
      blog.categoryId === currentBlog.categoryId &&
      blog.slug !== currentBlog.slug &&
      !selectedSlugs.has(blog.slug)
  );

  return [
    ...uniqueRelated,
    ...categoryRelated,
  ].slice(0, limit);
};

/* =========================================
   SEARCH BLOGS
========================================= */

export const searchBlogs = (
  query: string,
  source: BlogItem[] = blogsData
): BlogItem[] => {
  const searchTerm = query.trim().toLowerCase();

  if (!searchTerm) {
    return source;
  }

  return source.filter((blog) => {
    const category = blogCategories.find(
      (item) => item.id === blog.categoryId
    );

    const searchableText = [
      blog.title,
      blog.excerpt,
      ...blog.tags,
      category?.name ?? '',
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(searchTerm);
  });
};

/* =========================================
   CATEGORY ARTICLE COUNTS
========================================= */

export const getCategoriesWithCount = () => {
  return blogCategories.map((category) => ({
    ...category,
    articleCount: blogsData.filter(
      (blog) => blog.categoryId === category.id
    ).length,
  }));
};

/* =========================================
   BLOG STATISTICS
========================================= */

export const getBlogStats = () => ({
  totalBlogs: blogsData.length,
  totalCategories: blogCategories.length,
  featuredBlogs: blogsData.filter(
    (blog) => blog.featured
  ).length,
});