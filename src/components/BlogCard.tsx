import { ArrowUpRight, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BlogCoverImage } from '@/src/components/BlogCoverImage';
import { blogCategories } from '@/src/data/blogs';
import type { BlogItem } from '@/src/types/blog';

interface BlogCardProps {
  blog: BlogItem;
  featured?: boolean;
}

function formatDate(date?: string) {
  if (!date) return null;
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}

export function BlogCard({ blog, featured = false }: BlogCardProps) {
  const category = blogCategories.find((item) => item.id === blog.categoryId);
  const publishedDate = formatDate(blog.publishedAt);

  return (
    <article className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)]/60 ${featured ? 'md:grid md:grid-cols-2 md:items-center' : ''}`}>
      <Link
        to={`/blogs/${blog.slug}`}
        className="block p-3 pb-0 focus-visible:rounded-xl"
        aria-label={`Read article: ${blog.title}`}
      >
        <BlogCoverImage
          blog={blog}
          eager={featured}
          className="transition-colors group-hover:border-[var(--accent)]/40"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[var(--muted)]">
          {category && (
            <Link
              to={`/blogs/category/${category.slug}`}
              className="font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)]"
            >
              {category.name}
            </Link>
          )}
          {featured && (
            <span className="rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-2.5 py-1 font-medium text-[var(--accent)]">
              Featured
            </span>
          )}
        </div>

        <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-[var(--text)] sm:text-xl">
          <Link
            to={`/blogs/${blog.slug}`}
            className="transition-colors hover:text-[var(--accent)]"
          >
            {blog.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">
          {blog.excerpt}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5 text-xs text-[var(--muted)]">
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
            {blog.readingTime} min read
          </span>
          {publishedDate && <time dateTime={blog.publishedAt}>{publishedDate}</time>}
          <Link
            to={`/blogs/${blog.slug}`}
            className="inline-flex items-center gap-1 font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent)]"
            aria-label={`Read ${blog.title}`}
          >
            Read article
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
