import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Clock3, Copy, ExternalLink } from 'lucide-react';
import { ReadingProgress } from '@/src/components/ReadingProgress';
import { servicesData } from '@/src/data/services';
import { BlogCard } from '@/src/components/BlogCard';
import { BlogCoverImage } from '@/src/components/BlogCoverImage';
import { Breadcrumbs } from '@/src/components/Breadcrumbs';
import { CTASection } from '@/src/components/CTASection';
import { Button } from '@/src/components/ui/button';
import { SEOHead } from '@/src/components/SEOHead';
import { blogCategories, getBlogBySlug, getRelatedBlogs } from '@/src/data/blogs';
import { seoConfig } from '@/src/data/seo';
import { getBlogArticleSeo } from '@/src/lib/blogSeo';
import { NotFoundPage } from '@/src/pages/NotFoundPage';
import type { BlogContentBlock, BlogItem } from '@/src/types/blog';

function formatDate(date?: string) {
  if (!date) return null;
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsed);
}

function slugifyHeading(value: string) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function getHeadings(content: BlogContentBlock[]) {
  return content.flatMap((block, index) =>
    block.type === 'heading'
      ? [
          {
            index,
            id: `section-${index}-${slugifyHeading(block.text) || 'topic'}`,
            level: block.level,
            text: block.text,
          },
        ]
      : [],
  );
}

function BlogPosting({ blog }: { blog: BlogItem }) {
  const serviceId = { 'ai-automation': 'whatsapp-ai-automation', 'website-design-development': 'business-websites', 'mobile-app-development': 'mobile-apps', 'domain-hosting': 'cloud-infrastructure', 'website-lead-generation': 'lead-management-websites' }[blog.categoryId];
  const service = servicesData.find((item) => item.id === serviceId);
  const [shareMessage, setShareMessage] = useState('');
  const category = blogCategories.find((item) => item.id === blog.categoryId);
  const seo = useMemo(() => getBlogArticleSeo(blog), [blog]);
  const canonicalUrl = new URL(seo.path, seoConfig.siteUrl).toString();
  const relatedBlogs = getRelatedBlogs(blog.slug, 3);
  const headings = getHeadings(blog.content);
  const headingIds = new Map(headings.map((heading) => [heading.index, heading.id]));
  const publishedDate = formatDate(blog.publishedAt);
  const modifiedDate = formatDate(blog.updatedAt);
  const breadcrumbItems = [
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
    { label: blog.title },
  ];
  const shareOnLinkedIn = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonicalUrl)}`;
  const shareOnWhatsApp = `https://wa.me/?text=${encodeURIComponent(`${blog.title} ${canonicalUrl}`)}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      setShareMessage('Article link copied.');
    } catch {
      setShareMessage(
        'Clipboard access is unavailable. Use one of the share links instead.',
      );
    }
  };

  const renderContentBlock = (block: BlogContentBlock, index: number) => {
    if (block.type === 'heading') {
      const id = headingIds.get(index);
      return block.level === 2 ? (
        <h2
          key={`${id}-${index}`}
          id={id}
          className="scroll-mt-24 pt-8 text-2xl font-bold tracking-tight text-[var(--text)]"
        >
          {block.text}
        </h2>
      ) : (
        <h3
          key={`${id}-${index}`}
          id={id}
          className="scroll-mt-24 pt-6 text-xl font-semibold tracking-tight text-[var(--text)]"
        >
          {block.text}
        </h3>
      );
    }
    if (block.type === 'paragraph') {
      return (
        <p
          key={index}
          className="text-base leading-8 text-[var(--muted)]"
        >
          {block.text}
        </p>
      );
    }
    if (block.type === 'list') {
      return (
        <ul
          key={index}
          className="list-disc space-y-2 pl-6 text-base leading-7 text-[var(--muted)] marker:text-[var(--accent)]"
        >
          {block.items.map((item, itemIndex) => (
            <li key={`${itemIndex}-${item}`}>{item}</li>
          ))}
        </ul>
      );
    }
    return (
      <aside
        key={index}
        className="rounded-xl border-l-4 border-[var(--accent)] bg-[var(--surface)] px-5 py-4 text-base leading-7 text-[var(--text)]"
      >
        {block.text}
      </aside>
    );
  };

  return (
    <>
      <SEOHead
        title={seo.title}
        description={seo.description}
        path={seo.path}
        ogType="article"
        image={seo.image}
        structuredData={seo.structuredData}
      />
      <ReadingProgress />
      <article className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbItems} />
          <header className="mx-auto max-w-4xl">
            {category && (
              <Link
                to={`/blogs/category/${category.slug}`}
                className="text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)]"
              >
                {category.name}
              </Link>
            )}
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl lg:text-5xl">
              {blog.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[var(--muted)]">
              {blog.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-[var(--muted)]">
              <span className="font-medium text-[var(--text)]">
                {blog.author}
              </span>
              {publishedDate && (
                <time dateTime={blog.publishedAt}>{publishedDate}</time>
              )}
              {modifiedDate && blog.updatedAt !== blog.publishedAt && (
                <span>Updated {modifiedDate}</span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-4 w-4" aria-hidden="true" />
                {blog.readingTime} min read
              </span>
            </div>
          </header>

          <div className="mx-auto mt-8 max-w-5xl">
            <BlogCoverImage
              blog={blog}
              eager
              className="rounded-2xl"
            />
          </div>

          <div className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center gap-2">
            <span className="mr-1 text-sm font-medium text-[var(--muted)]">
              Share:
            </span>
            <Button asChild size="sm" variant="outline">
              <a href={shareOnLinkedIn} target="_blank" rel="noopener noreferrer">
                LinkedIn
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild size="sm" variant="outline">
              <a href={shareOnWhatsApp} target="_blank" rel="noopener noreferrer">
                WhatsApp
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={copyLink}
              aria-label="Copy article link"
            >
              {shareMessage === 'Article link copied.' ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              Copy link
            </Button>
            <span className="sr-only" aria-live="polite">
              {shareMessage}
            </span>
          </div>

          <div className="mx-auto mt-10 grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-14">
            <div id="article-reading-content" className="article-copy min-w-0 lg:col-start-1 lg:row-start-1">
              <div className="space-y-5">
                {blog.content.map(renderContentBlock)}
              </div>

              {blog.tags.length > 0 && (
                <div className="mt-10 flex flex-wrap gap-2 border-t border-[var(--border)] pt-6">
                  {blog.tags.map((tag) => (
                    <Link
                      key={tag}
                      to={`/blogs?q=${encodeURIComponent(tag)}`}
                      className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              )}

              {blog.faqs.length > 0 && (
                <section
                  aria-labelledby="article-faq-heading"
                  className="article-faq mt-12 border-t border-[var(--border)] pt-8"
                >
                  <h2
                    id="article-faq-heading"
                    className="text-2xl font-bold tracking-tight text-[var(--text)]"
                  >
                    Frequently asked questions
                  </h2>
                  <div className="mt-5 divide-y divide-[var(--border)]">
                    {blog.faqs.map((faq) => (
                      <details key={faq.question} className="group py-4">
                        <summary className="cursor-pointer list-none pr-6 text-base font-semibold text-[var(--text)] marker:hidden focus-visible:outline">
                          {faq.question}
                        </summary>
                        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                          {faq.answer}
                        </p>
                      </details>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {headings.length > 0 && (
              <aside className="row-start-1 lg:col-start-2 lg:sticky lg:top-24 lg:self-start lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
                <nav
                  aria-label="Table of contents"
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <h2 className="text-sm font-semibold text-[var(--text)]">
                    In this article
                  </h2>
                  <ol className="mt-4 space-y-3">
                    {headings.map((heading) => (
                      <li
                        key={heading.id}
                        className={heading.level === 3 ? 'pl-3' : undefined}
                      >
                        <a
                          href={`#${heading.id}`}
                          className="text-sm leading-relaxed text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                        >
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
                {service && <div className="mt-5 rounded-xl border border-[var(--border)] p-5">
                  <h2 className="text-sm font-semibold">Put this into practice</h2>
                  <Link className="mt-3 block text-sm text-[var(--accent)] underline underline-offset-4" to={`/#${service.slug}`}>{service.title}</Link>
                  <Link className="mt-3 block text-sm text-[var(--text)] underline underline-offset-4" to={`/contact?service=${encodeURIComponent(service.ctaServiceParam)}`}>Discuss your requirements</Link>
                  <Link className="mt-3 block text-sm text-[var(--muted)] underline underline-offset-4" to="/work">Explore our projects</Link>
                </div>}
              </aside>
            )}
          </div>
        </div>
      </article>

      {relatedBlogs.length > 0 && (
        <section className="border-t border-[var(--border)] bg-[var(--surface)]/20 py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-6 text-2xl font-bold tracking-tight text-[var(--text)]">
              Related insights
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {relatedBlogs.map((relatedBlog) => (
                <BlogCard key={relatedBlog.id} blog={relatedBlog} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        eyebrow="Build what’s next"
        title="Have a project in mind?"
        description="Talk with Bimal Global about websites, applications, automation, and the next step for your business."
        primaryCtaLabel="Discuss your project"
        primaryCtaHref="/contact"
        secondaryCtaLabel="Explore all insights"
        secondaryCtaHref="/blogs"
      />
    </>
  );
}

export function BlogArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const blog = getBlogBySlug(slug ?? '');

  return blog ? <BlogPosting key={blog.slug} blog={blog} /> : <NotFoundPage />;
}
