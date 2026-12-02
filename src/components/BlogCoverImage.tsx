import { useEffect, useRef, useState } from 'react';
import { ImageOff } from 'lucide-react';
import type { BlogItem } from '@/src/types/blog';
import { cn } from '@/src/lib/utils';

interface BlogCoverImageProps {
  blog: BlogItem;
  eager?: boolean;
  className?: string;
}

export function BlogCoverImage({
  blog,
  eager = false,
  className,
}: BlogCoverImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const image = imageRef.current;
    setFailed(Boolean(image?.complete && image.naturalWidth === 0));
  }, [blog.coverImage]);

  return (
    <div
      role={failed ? 'img' : undefined}
      aria-label={failed ? `${blog.title}: cover unavailable` : undefined}
      className={cn(
        'relative aspect-[16/9] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--surface)] via-[var(--surface-elevated)] to-[var(--bg)] text-[var(--accent)]"
      >
        <ImageOff className="h-8 w-8 opacity-75" aria-hidden="true" />
      </div>
      {blog.coverImage && !failed && (
        <img
          ref={imageRef}
          src={blog.coverImage}
          alt={blog.coverImageAlt}
          width={1600}
          height={900}
          fetchPriority={eager ? 'high' : 'auto'}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}
