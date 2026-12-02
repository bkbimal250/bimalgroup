# Bimal Global website audit and implementation

Date: 2 December 2026. Changes applied to the existing checkout; no deployment or live enquiry submission was performed. Existing uncommitted work was preserved. No dependencies were added, and no blog image was generated, downloaded, renamed, replaced, or compressed.

## Problems identified before implementation

| Priority | Finding | Resolution |
| --- | --- | --- |
| Critical | None established in the reviewed frontend and regression tests. | This is not a security penetration test. |
| High | Main JavaScript entry was 966.37 KB (303.32 KB gzip); all public pages and the contact form loaded eagerly. | Route splitting and deferred popup loading reduce entry to approximately 633 KB (206 KB gzip). |
| High | Sitemap listed four obsolete template projects instead of the ten current projects. | Sitemap now derives from real public routes, including all articles/categories/projects. |
| High | Non-blog public pages had no static body or route metadata; extensionless requests could receive the home document. | 52 complete static pages plus a noindex 404, clean-URL hosting configuration, and guarded hydration. |
| High | Light theme muted/error colors and some accent colors did not meet normal-text contrast on all supported surfaces. | Existing theme variables/catalog updated; core text, muted, accent pairs checked against all three surfaces. |
| Medium | Empty search action retained the failed query; reading times were stored estimates. | Reset to unfiltered listing; derive reading time at 200 words/minute from body and FAQs. |
| Medium | Duplicate social tags/icons; default image metadata leaked into article pages. | Deduplicated template; route-specific social alt text and metadata. |
| Medium | Blog cover visibility depended on JavaScript load events. | Native visible images, reserved 16:9 space, eager/high-priority lead cover, lazy lower covers, early-failure fallback. |
| Medium | Article reading progress and category-specific service links absent. | Reading indicator, service anchors, prefilled consultation links, portfolio links. |
| Medium | Invalid pages were indexable; disabled pagination remained keyboard-focusable. | Noindex missing pages, proper headings, disabled tab stops removed. |
| Medium | Case-study enquiry CTA used category labels not matching form service choices. | Map project categories to existing service values. |
| Low | Dense tablet header, hidden project focus outline, no active-page accessibility state, generic portfolio implementation copy. | Mobile navigation through tablet sizes, restored focus styling, aria-current, clearer customer-facing copy. |

## Blog-specific improvements

All 30 articles and five categories retain their content, authors, slugs, tags, related links, and cover paths. There are no publication dates in the source records, and none were invented. Existing organization authorship is retained. Reading time is calculated, not copied from the legacy source estimates. The articles are short and currently calculate to approximately one minute each.

Featured cards now use a two-column desktop composition while keeping 16:9 covers. Search, counts, category filtering, pagination, excerpts, and empty states remain. Article pages have readable body contrast and a 70-character maximum content measure, a table of contents before the body on mobile and sticky on desktop, reading progress, visible FAQ affordances, social sharing, related articles, and relevant service/consultation links. Article state resets when changing slugs.

All 30 cover paths exist, including names containing spaces and punctuation. Related slugs resolve. Covers occupy about 52.25 MB in total. The user-managed image files are unchanged.

## SEO and performance

Build prerendering now captures each route's actual SEOHead props rather than maintaining a second metadata catalog. It resolves lazy modules before emitting synchronous complete HTML. All 52 public routes have unique titles, one main H1, canonical URLs, and route descriptions. Existing Organization, WebSite, Service, BlogPosting, CreativeWork, and breadcrumb schemas are retained where applicable. Blog search variants are noindex. No fabricated dates or new business claims were introduced.

Vercel clean URLs serve extensionless HTML pages; only the enquiry admin route uses an SPA rewrite. Unknown routes can receive the static 404 instead of a blanket successful homepage response. The local client also avoids hydrating the wrong route document or query-dependent markup. Hosting behavior still needs verification after deployment. Routing configuration follows [Vercel's configuration documentation](https://vercel.com/docs/project-configuration/vercel-json).

The entry bundle shrank about 34.5% uncompressed and 32% gzipped. The build still warns that the entry exceeds 500 KB; this is reported, not hidden. The existing detailed inline branding SVG contributes about 124 KB of source text, and React/Motion/Radix plus homepage components remain in the shared shell. Fonts retain display=swap and preconnects. No dependency was added.

## TypeScript and lint checks

`npm run lint` uses `tsc --noEmit`; there is no separate ESLint configuration. Final results are recorded with the delivery summary. `git diff --check` was also run. A concurrent empty project screenshot object was removed because it supplied no data and broke the ProjectScreenshot type.

## Regression and build checks

`npm test`: 20 existing enquiry, API, Apps Script, and SheetDB tests pass. `npm run test:audit`: three additional data/reading-time/static-output regression tests cover all 30 blogs, image and related paths, current sitemap projects, and fully resolved single-H1 blog HTML. Run `npm run build` before `npm run test:audit`.

Production build emits 52 public pages and 404.html. Build warnings are limited to the remaining main chunk size.

## Responsive and theme checks

Chromium automated matrix: 52 public routes × seven widths (320, 375, 425, 768, 1024, 1440, 1920) × five themes = 1,820 document-overflow checks. See browser-results.json for failures and browser errors. This automated geometry sweep is not a claim of exhaustive manual accessibility certification.

Screenshots cover home, listing, article, and contact at 375 and 1440 across every theme (40 after images), with five baseline captures. Representative desktop and mobile screenshots were visually inspected. Before/after examples:

- [Blog listing before](before-blogs.png) and [after, Midnight Tech desktop](after-blogs-midnight-tech-1440.png).
- [Article before](before-article.png) and [after, Warm Editorial mobile](after-article-warm-editorial-375.png).
- [Contact before, 320px](before-contact-mobile.png) and [after, 375px](after-contact-midnight-tech-375.png). These differ in viewport width and are labeled accordingly.

## Functional browser checks

See functional-results.json for the final checks: menu Escape/focus return, theme persistence, empty search reset, pagination reload, direct query handling, TOC/service anchors, prefilled service selection, invalid form blocking, one mocked successful submission, missing cover fallback, invalid route noindex, reduced-motion marquee, and article body/image visibility with JavaScript disabled. No live lead was created. External share links and business WhatsApp destinations were inspected without sending messages.

## Performance measurement limits

local-vitals.json contains illustrative unthrottled local Chromium results at 375px: LCP was approximately 120–540 ms across home/listing/article/contact, CLS 0 to 0.000011. These are local lab observations, not production Core Web Vitals. INP and real-user percentile measurements were not established. Production image transfer, remote fonts, real devices, and user networks require post-deployment measurement.

## Files created or modified in this audit

- App.tsx, main.tsx: route splitting, safe fragments, delayed-anchor handling, hydration guard.
- BlogCard.tsx, BlogCoverImage.tsx, BlogsPage.tsx, BlogArticlePage.tsx, data/blogs/index.ts: editorial layout, search recovery, calculated reading time, image behavior, service links.
- New lib/blogReadingTime.ts, components/ReadingProgress.tsx, components/DeferredEnquiryPopup.tsx.
- SEOHead.tsx, index.html, scripts/prerenderBlogs.ts, vercel.json, vite.config.ts: metadata capture, deduplication, complete static output, current sitemap, clean routes, portable config paths.
- Header.tsx, MobileNav.tsx, Footer.tsx, Hero.tsx, ServiceCard.tsx, ProjectCard.tsx, ProjectCaseStudy.tsx, EmptyState.tsx, ContactForm.tsx, ui/dialog.tsx, ui/select.tsx: navigation, focus, layout, correct enquiry service values, semantic headings, theme-aware errors.
- context/ThemeContext.tsx, data/themes.ts, index.css: hydration-safe theme restore, contrast, reading and reduced-motion styles.
- HomePage.tsx, WorkPage.tsx, CaseStudyPage.tsx, NotFoundPage.tsx: visitor-focused copy and noindex missing routes.
- package.json, tests/blog.test.ts, scripts/auditData.ts, scripts/auditContrast.ts, docs/audit/: audit tests, repeatable data checks, report, screenshots and browser evidence.

The working tree also contains files changed before this task; git status alone must not be interpreted as an audit-only change list. Existing business and blog data, assets, and functionality were preserved.

## Remaining issues and recommendations

1. User-managed blog covers are large PNGs (52.25 MB combined). Optimize them manually at the same paths if desired. The application reserves geometry but cannot eliminate their transfer cost without changing the assets.
2. Team profiles, sample resumes and some image paths remain explicit placeholders in existing data. Replace them with verified business material; no people, credentials, photos, testimonials, or outcomes were invented. Missing team images use existing initials fallbacks.
3. The 30 articles are concise introductory notes. Expand them with verified examples and useful original detail if long-form editorial depth is desired; titles mentioning guides/costs should match that depth.
4. The existing timed promotional enquiry popup and discount copy are retained. It can interrupt reading; consider a user-triggered consultation prompt and confirm offer validity with the business.
5. Verify deployed clean URLs, true HTTP 404s, sitemap availability, social previews, and the real contact integration after release. Google/SheetDB authentication and actual writes were not exercised against production.
6. Further reduce the shared bundle only with measured benefit and careful branding preservation. Validate real mobile LCP/INP/CLS, external links, and full assistive-technology behavior after deployment. No field SEO ranking or WCAG conformance guarantee is implied.

## Final validation results

- TypeScript (`npm run lint`): PASS.
- Existing tests (`npm test`): 20/20 PASS.
- Blog/static-output tests (`npm run test:audit`): 3/3 PASS.
- Production build: PASS; 52 public pages + 404.html. Remaining >500 KB entry warning disclosed above.
- Responsive/theme sweep: 1,820 checks, zero overflow failures and zero recorded browser errors. The final image-fallback-only refinement was then checked by the functional browser suite.
- Functional browser suite: 12/12 PASS, zero browser errors, including JavaScript-disabled article visibility and simulated missing image recovery.
- Core theme text/muted/accent contrast against bg/surface/elevated surfaces: no ratio below 4.5 in the token audit. This does not certify every composited/disabled/transparent element.
- Internal rendered link audit: zero unresolved local page/file destinations; 52 unique public titles.
- Diff whitespace check: PASS. Git prints existing line-ending normalization warnings.
- Source public/sitemap.xml synchronized with generated sitemap; build still derives authoritative routes from data.

Browser scripts use the available host Playwright installation and Chromium executable explicitly; adjust those two absolute paths when running on another machine. No package install is needed on this host. Evidence files are local and are not included in the Vite public bundle.
