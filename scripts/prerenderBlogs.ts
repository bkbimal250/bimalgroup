import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { prerenderToNodeStream } from 'react-dom/static';
import { MotionConfig } from 'motion/react';
import { StaticRouter } from 'react-router-dom';
import { createServer } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { ReactNode } from 'react';
import type { SEOHeadProps } from '../src/components/SEOHead';
import { projectsData } from '../src/data/projects';
import { teamData } from '../src/data/team';
import { blogsData, blogCategories } from '../src/data/blogs/index.ts';
import { seoConfig } from '../src/data/seo.ts';
async function renderApp(app: ReactNode): Promise<string> {
  const { prelude } = await prerenderToNodeStream(app);
  let html = '';
  for await (const chunk of prelude) html += chunk.toString();
  // The first pass resolves lazy modules. A second synchronous pass emits no streamed fallbacks.
  return renderToString(app);
}

const outputDirectory = path.resolve('dist');

function escapeAttribute(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function upsertMeta(
  html: string,
  attribute: 'name' | 'property',
  key: string,
  content: string,
) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const matcher = new RegExp(
    `<meta\\s+${attribute}=["']${escapedKey}["'][^>]*>`,
    'gi',
  );
  const tag = `<meta ${attribute}="${escapeAttribute(key)}" content="${escapeAttribute(content)}" />`;
  const withoutDuplicates = html.replace(matcher, '');
  return withoutDuplicates.replace('</head>', `  ${tag}\n</head>`);
}

function createDocument(
  template: string,
  routePath: string,
  title: string,
  description: string,
  image: string,
  ogType: 'website' | 'article',
  structuredData: Record<string, unknown>[],
  renderedApp: string,
  noIndex = false,
) {
  let html = template.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeAttribute(title)}</title>`,
  );
  html = upsertMeta(html, 'name', 'description', description);
  html = upsertMeta(html, 'name', 'robots', noIndex ? 'noindex, follow' : 'index, follow');
  html = upsertMeta(html, 'property', 'og:type', ogType);
  html = upsertMeta(html, 'property', 'og:title', title);
  html = upsertMeta(html, 'property', 'og:description', description);
  html = upsertMeta(
    html,
    'property',
    'og:url',
    new URL(routePath, seoConfig.siteUrl).toString(),
  );
  html = upsertMeta(html, 'property', 'og:site_name', seoConfig.siteName);
  html = upsertMeta(html, 'property', 'og:image:alt', title);
  html = upsertMeta(html, 'name', 'twitter:image:alt', title);
  html = upsertMeta(
    html,
    'property',
    'og:image',
    new URL(image, seoConfig.siteUrl).toString(),
  );
  html = upsertMeta(html, 'name', 'twitter:card', 'summary_large_image');
  html = upsertMeta(html, 'name', 'twitter:title', title);
  html = upsertMeta(html, 'name', 'twitter:description', description);
  html = upsertMeta(
    html,
    'name',
    'twitter:image',
    new URL(image, seoConfig.siteUrl).toString(),
  );
  const canonicalTag = `<link rel="canonical" href="${escapeAttribute(new URL(routePath, seoConfig.siteUrl).toString())}" />`;
  html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/gi, '');
  html = html.replace('</head>', `  ${canonicalTag}\n</head>`);

  const jsonLd = structuredData
    .map(
      (schema) =>
        `<script type="application/ld+json" data-bimal-jsonld="true">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`,
    )
    .join('\n');
  html = html.replace('</head>', `${jsonLd}\n</head>`);

  if (!html.includes('<div id="root"></div>')) {
    throw new Error('Could not find the empty application root in dist/index.html.');
  }
  return html.replace(
    '<div id="root"></div>',
    () => `<div id="root" data-prerendered-path="${escapeAttribute(routePath)}">${renderedApp}</div>`,
  );
}

function validateSlug(slug: string) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`Invalid blog route slug: ${slug}`);
  }
}

async function main() {
  const template = await readFile(
    path.join(outputDirectory, 'index.html'),
    'utf8',
  );
  const vite = await createServer({
    appType: 'custom',
    logLevel: 'error',
    server: { middlewareMode: true },
  });

  try {
    const [{ AppContent }, { ThemeProvider }, { SeoCaptureContext }] = await Promise.all([
      vite.ssrLoadModule('/src/App.tsx'),
      vite.ssrLoadModule('/src/context/ThemeContext.tsx'),
      vite.ssrLoadModule('/src/components/SEOHead.tsx'),
    ]);
    for (const item of [...blogsData, ...blogCategories, ...projectsData]) validateSlug(item.slug);
    for (const member of teamData) validateSlug(member.id);
    const paths = [
      ...Object.values(seoConfig.pages).filter((page) => !page.noIndex).map((page) => page.path),
      ...projectsData.map((project) => `/work/${project.slug}`),
      ...teamData.map((member) => `/team/${encodeURIComponent(member.id)}`),
      '/blogs',
      ...blogCategories.map((category) => `/blogs/category/${category.slug}`),
      ...blogsData.map((blog) => `/blogs/${blog.slug}`),
    ];
    if (new Set(paths).size !== paths.length) throw new Error('Duplicate public routes');
    for (const routePath of [...paths, '/404']) {
      let captured: SEOHeadProps | undefined;
      const renderedApp = await renderApp(
        createElement(SeoCaptureContext.Provider, { value: (seo: SEOHeadProps) => { captured = seo; } },
          createElement(MotionConfig, { reducedMotion: 'user' },
            createElement(ThemeProvider, null,
              createElement(StaticRouter, { location: routePath }, createElement(AppContent)),
            ),
          ),
        ),
      );
      if (!captured) throw new Error(`Missing SEO metadata: ${routePath}`);
      const seo = captured as SEOHeadProps;
      const filePath = routePath === '/' ? path.join(outputDirectory, 'index.html') : path.join(outputDirectory, `${routePath.slice(1)}.html`);
      await mkdir(path.dirname(filePath), { recursive: true });
      await writeFile(filePath, createDocument(template, routePath, seo.title, seo.description,
        seo.image ?? '/images/og-image.png', seo.ogType ?? 'website', seo.structuredData ?? [], renderedApp, seo.noIndex), 'utf8');
    }

    const sitemapPath = path.join(outputDirectory, 'sitemap.xml');
    const urls = paths.map((routePath) => new URL(routePath, seoConfig.siteUrl).toString());
    const sitemap = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls.map((url) => `  <url><loc>${escapeAttribute(url)}</loc></url>`),
      '</urlset>',
      '',
    ].join('\n');
    await writeFile(sitemapPath, sitemap, 'utf8');
    console.log(`Prerendered ${paths.length} public routes and a noindex 404 page.`);
  } finally {
    await vite.close();
  }
}

main().catch((error: unknown) => {
  console.error('Public route prerendering failed:', error);
  process.exitCode = 1;
});
