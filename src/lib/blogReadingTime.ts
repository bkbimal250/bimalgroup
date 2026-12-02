import type { BlogItem } from '../types/blog';

/** Includes the article body and FAQs, at 200 words per minute. */
export function calculateReadingTime(blog: Pick<BlogItem, 'content' | 'faqs'>): number {
  const text = [
    ...blog.content.map((block) => block.type === 'list' ? block.items.join(' ') : block.text),
    ...blog.faqs.map((faq) => `${faq.question} ${faq.answer}`),
  ].join(' ');
  return Math.max(1, Math.ceil((text.match(/\S+/g)?.length ?? 0) / 200));
}
