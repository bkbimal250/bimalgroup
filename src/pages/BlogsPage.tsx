import { useMemo } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { BlogCard } from '@/src/components/BlogCard';
import { Breadcrumbs } from '@/src/components/Breadcrumbs';
import { Button } from '@/src/components/ui/button';
import { EmptyState } from '@/src/components/EmptyState';
import { SEOHead } from '@/src/components/SEOHead';
import {
  blogCategories,
  blogsData,
  getBlogsByCategory,
  getCategoriesWithCount,
  getCategoryBySlug,
  getFeaturedBlogs,
  searchBlogs,
} from '@/src/data/blogs';
import { getBlogListingSeo } from '@/src/lib/blogSeo';
import { siteConfig } from '@/src/data/site';
import { NotFoundPage } from '@/src/pages/NotFoundPage';

const PAGE_SIZE = 6;

export function BlogsPage() {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const category = categorySlug ? getCategoryBySlug(categorySlug) : undefined;
  const query = searchParams.get('q') ?? '';
  const requestedPage = Number.parseInt(searchParams.get('page') ?? '1', 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0
    ? requestedPage
    : 1;

  const categoryBlogs = category
    ? getBlogsByCategory(category.id)
    : blogsData;
  const filteredBlogs = useMemo(
    () => searchBlogs(query, categoryBlogs),
    [query, categoryBlogs],
  );
  const featuredSlugs = useMemo(
    () => new Set(getFeaturedBlogs(blogsData.length).map((blog) => blog.slug)),
    [],
  );
  const featuredCandidate = filteredBlogs.find((blog) =>
    featuredSlugs.has(blog.slug),
  );
  const articleBlogs = featuredCandidate
    ? filteredBlogs.filter((blog) => blog.slug !== featuredCandidate.slug)
    : filteredBlogs;
  const pageCount = Math.max(1, Math.ceil(articleBlogs.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const featuredBlog = currentPage === 1 ? featuredCandidate : undefined;
  const visibleBlogs = articleBlogs.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );
  const seo = getBlogListingSeo(category);
  const basePath = seo.path;
  const pageTitle = seo.title;
  const pageDescription = seo.description;
  const breadcrumbItems = category
    ? [
        { label: 'Home', href: '/' },
        { label: 'Blogs & Insights', href: '/blogs' },
        { label: category.name, href: basePath },
      ]
    : [
        { label: 'Home', href: '/' },
        { label: 'Blogs & Insights', href: '/blogs' },
      ];
  if (categorySlug && !category) {
    return <NotFoundPage />;
  }

  const updateQuery = (value: string) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value.trim()) {
      nextParams.set('q', value);
    } else {
      nextParams.delete('q');
    }
    nextParams.delete('page');
    setSearchParams(nextParams, { replace: true });
  };

  const pageLink = (targetPage: number) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('page', String(targetPage));
    const search = nextParams.toString();
    return search ? `${basePath}?${search}` : basePath;
  };

  const categoryFilters = getCategoriesWithCount();
  const allBlogsHref = query
    ? `/blogs?q=${encodeURIComponent(query)}`
    : '/blogs';

  return (
    <>
      <SEOHead
        title={pageTitle}
        description={pageDescription}
        path={basePath}
        structuredData={seo.structuredData}
        noIndex={Boolean(query)}
      />
      <section className="border-b border-[var(--border)] bg-[var(--surface)]/30 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {category && <Breadcrumbs items={breadcrumbItems} />}
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[var(--accent)]">
              Bimal Global Journal
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              {category?.name ?? 'Blogs & Insights'}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
              {category?.description ??
                `Explore ${blogsData.length} practical articles across ${blogCategories.length} topics, written to help you make confident digital decisions.`}
            </p>
          </div>

          <form
            role="search"
            className="mt-8 max-w-xl"
            onSubmit={(event) => event.preventDefault()}
          >
            <label htmlFor="blog-search" className="sr-only">
              Search blogs and insights
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]"
                aria-hidden="true"
              />
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(event) => updateQuery(event.target.value)}
                placeholder="Search articles, topics, or tags"
                className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] pl-11 pr-4 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              />
            </div>
          </form>

          <nav aria-label="Filter blogs by category" className="mt-6">
            <ul className="flex flex-wrap gap-2">
              <li>
                <Link
                  to={allBlogsHref}
                  aria-current={!category ? 'page' : undefined}
                  className={`inline-flex min-h-10 items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    !category
                      ? 'border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--text)]'
                      : 'border-[var(--border)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  All articles
                  <span className="ml-2 text-xs text-[var(--muted)]">
                    {blogsData.length}
                  </span>
                </Link>
              </li>
              {categoryFilters.map((item) => {
                const active = category?.id === item.id;
                const href = `/blogs/category/${item.slug}${
                  query ? `?q=${encodeURIComponent(query)}` : ''
                }`;
                return (
                  <li key={item.id}>
                    <Link
                      to={href}
                      aria-current={active ? 'page' : undefined}
                      className={`inline-flex min-h-10 items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--text)]'
                          : 'border-[var(--border)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--text)]'
                      }`}
                    >
                      {item.name}
                      <span className="ml-2 text-xs text-[var(--muted)]">
                        {item.articleCount}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="mb-6 text-sm text-[var(--muted)]" aria-live="polite">
            {filteredBlogs.length} article{filteredBlogs.length === 1 ? '' : 's'}
            {query ? ` matching “${query}”` : ''}
            {category ? ` in ${category.name}` : ''}
          </p>

          {filteredBlogs.length === 0 ? (
            <EmptyState
              title="No articles found"
              description="Try a different search term or browse all insights."
              action={
                <Button asChild variant="outline">
                  <Link to="/blogs">View all articles</Link>
                </Button>
              }
            />
          ) : (
            <>
              {featuredBlog && (
                <section aria-labelledby="featured-article-heading">
                  <h2
                    id="featured-article-heading"
                    className="mb-5 text-xl font-bold tracking-tight text-[var(--text)]"
                  >
                    Featured insight
                  </h2>
                  <div>
                    <BlogCard blog={featuredBlog} featured />
                  </div>
                </section>
              )}

              {visibleBlogs.length > 0 && (
                <section
                  aria-labelledby="all-articles-heading"
                  className={featuredBlog ? 'mt-12' : undefined}
                >
                  <h2
                    id="all-articles-heading"
                    className="mb-5 text-xl font-bold tracking-tight text-[var(--text)]"
                  >
                    {query || category ? 'Articles' : 'Latest insights'}
                  </h2>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {visibleBlogs.map((blog) => (
                      <BlogCard key={blog.id} blog={blog} />
                    ))}
                  </div>
                </section>
              )}

              {pageCount > 1 && (
                <nav
                  aria-label="Blog pagination"
                  className="mt-10 flex flex-wrap items-center justify-center gap-2"
                >
                  <Link
                    to={pageLink(Math.max(1, currentPage - 1))}
                    aria-disabled={currentPage === 1}
                    tabIndex={currentPage === 1 ? -1 : undefined}
                    className={`inline-flex h-10 items-center gap-1 rounded-lg border border-[var(--border)] px-3 text-sm ${
                      currentPage === 1
                        ? 'pointer-events-none opacity-50'
                        : 'hover:bg-[var(--surface)]'
                    }`}
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Previous
                  </Link>
                  {Array.from({ length: pageCount }, (_, index) => {
                    const targetPage = index + 1;
                    return (
                      <Link
                        key={targetPage}
                        to={pageLink(targetPage)}
                        aria-current={
                          targetPage === currentPage ? 'page' : undefined
                        }
                        aria-label={`Page ${targetPage}`}
                        className={`inline-flex h-10 min-w-10 items-center justify-center rounded-lg border px-3 text-sm ${
                          targetPage === currentPage
                            ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]'
                            : 'border-[var(--border)] hover:bg-[var(--surface)]'
                        }`}
                      >
                        {targetPage}
                      </Link>
                    );
                  })}
                  <Link
                    to={pageLink(Math.min(pageCount, currentPage + 1))}
                    aria-disabled={currentPage === pageCount}
                    tabIndex={currentPage === pageCount ? -1 : undefined}
                    className={`inline-flex h-10 items-center gap-1 rounded-lg border border-[var(--border)] px-3 text-sm ${
                      currentPage === pageCount
                        ? 'pointer-events-none opacity-50'
                        : 'hover:bg-[var(--surface)]'
                    }`}
                  >
                    Next
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </nav>
              )}
            </>
          )}
        </div>
      </section>

      <section className="pb-14 text-center text-xs text-[var(--muted)]">
        <p>
          Practical perspectives from the team at {siteConfig.brandName}.
        </p>
      </section>
    </>
  );
}
