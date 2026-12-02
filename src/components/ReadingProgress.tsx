import { useEffect, useRef } from 'react';

/** Updates only the indicator, without re-rendering the article on scroll. */
export function ReadingProgress() {
  const indicator = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const article = document.getElementById('article-reading-content');
      if (!article || !indicator.current) return;
      const rect = article.getBoundingClientRect();
      const distance = Math.max(1, rect.height - window.innerHeight + 80);
      const progress = Math.min(1, Math.max(0, (80 - rect.top) / distance));
      indicator.current.style.transform = `scaleX(${progress})`;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    const article = document.getElementById('article-reading-content');
    if (article) observer.observe(article);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
  return <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-16 z-40 h-0.5"><div ref={indicator} className="h-full origin-left scale-x-0 bg-[var(--accent)]" /></div>;
}
