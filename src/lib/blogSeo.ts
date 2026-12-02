import { blogCategories } from '../data/blogs/categories';
import { seoConfig } from '../data/seo';
import type { BlogCategory, BlogItem } from '../types/blog';

export interface BlogPageSeo {
  title: string;
  description: string;
  path: string;
  image?: string;
  ogType: 'website' | 'article';
  structuredData: Record<string, unknown>[];
}

function absoluteUrl(path: string) {
  return new URL(path, seoConfig.siteUrl).toString();
}

function createBreadcrumbSchema(
  items: Array<{ label: string; href: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };
}

export function getBlogListingSeo(category?: BlogCategory): BlogPageSeo {
  const path = category ? `/blogs/category/${category.slug}` : '/blogs';
  const title = category?.seoTitle ?? 'Blogs & Insights | Bimal Global';
  const description =
    category?.seoDescription ??
    'Practical insights on AI automation, website development, mobile apps, hosting, and lead generation from Bimal Global.';
  const breadcrumbs = category
    ? [
        { label: 'Home', href: '/' },
        { label: 'Blogs & Insights', href: '/blogs' },
        { label: category.name, href: path },
      ]
    : [
        { label: 'Home', href: '/' },
        { label: 'Blogs & Insights', href: '/blogs' },
      ];

  return {
    title,
    description,
    path,
    ogType: 'website',
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: category?.name ?? 'Blogs & Insights',
        description,
        url: absoluteUrl(path),
      },
      createBreadcrumbSchema(breadcrumbs),
    ],
  };
}

export function getBlogArticleSeo(blog: BlogItem): BlogPageSeo {
  const category = blogCategories.find((item) => item.id === blog.categoryId);
  const path = `/blogs/${blog.slug}`;
  const image = blog.coverImage || '/images/og-image.png';
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Blogs & Insights', href: '/blogs' },
    ...(category
      ? [
          {
            label: category.name,
            href: `/blogs/category/${category.slug}`,
          },
        ]
      : []),
    { label: blog.title, href: path },
  ];

  return {
    title: blog.seoTitle,
    description: blog.seoDescription,
    path,
    image,
    ogType: 'article',
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: blog.title,
        description: blog.seoDescription,
        image: absoluteUrl(image),
        datePublished: blog.publishedAt,
        dateModified: blog.updatedAt ?? blog.publishedAt,
        author: {
          '@type': 'Organization',
          name: blog.author || seoConfig.siteName,
        },
        publisher: {
          '@type': 'Organization',
          name: seoConfig.siteName,
          logo: {
            '@type': 'ImageObject',
            url: absoluteUrl('/images/logo.png'),
          },
        },
        articleSection: category?.name ?? blog.categoryId,
        keywords: blog.tags.join(', '),
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': absoluteUrl(path),
        },
      },
      createBreadcrumbSchema(breadcrumbs),
    ],
  };
}
