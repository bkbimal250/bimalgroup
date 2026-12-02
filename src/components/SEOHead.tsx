import { createContext, useContext, useEffect } from 'react';
import { seoConfig } from '@/src/data/seo';

export interface SEOHeadProps {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  image?: string;
  noIndex?: boolean;
  structuredData?: Record<string, unknown>[];
}

export const SeoCaptureContext = createContext<((seo: SEOHeadProps) => void) | null>(null);

function upsertMeta(attrName: 'name' | 'property', key: string, content: string) {
  const selector = `meta[${attrName}="${key}"]`;
  let tag = document.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
  document.querySelectorAll(selector).forEach((duplicate) => {
    if (duplicate !== tag) duplicate.remove();
  });
}

export function SEOHead({
  title,
  description,
  path,
  ogType = 'website',
  image,
  noIndex = false,
  structuredData = [],
}: SEOHeadProps) {
  const capture = useContext(SeoCaptureContext);
  if (capture) capture({ title, description, path, ogType, image, noIndex, structuredData });
  useEffect(() => {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${seoConfig.siteUrl}${normalizedPath === '/' ? '/' : normalizedPath}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', seoConfig.siteName);
    const socialImage = image
      ? new URL(image, seoConfig.siteUrl).toString()
      : `${seoConfig.siteUrl}/images/og-image.png`;
    upsertMeta('property', 'og:image', socialImage);
    upsertMeta('property', 'og:image:alt', title);
    upsertMeta('name', 'twitter:image:alt', title);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', socialImage);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const existingScripts = document.querySelectorAll('script[data-bimal-jsonld="true"]');
    existingScripts.forEach((node) => node.remove());

    for (const schema of structuredData) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-bimal-jsonld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [title, description, path, ogType, image, noIndex, structuredData]);

  return null;
}
