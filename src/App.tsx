import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ThemeProvider } from '@/src/context/ThemeContext';
import { Header } from '@/src/components/Header';
import { Footer } from '@/src/components/Footer';
import { DeferredEnquiryPopup } from '@/src/components/DeferredEnquiryPopup';
import { ThemeSwitcher } from '@/src/components/ThemeSwitcher';
import { FloatingWhatsAppButton } from '@/src/components/FloatingWhatsAppButton';
import { HomePage } from '@/src/pages/HomePage';
const WorkPage = lazy(() => import('@/src/pages/WorkPage').then((module) => ({ default: module.WorkPage })));
const CaseStudyPage = lazy(() => import('@/src/pages/CaseStudyPage').then((module) => ({ default: module.CaseStudyPage })));
const AboutPage = lazy(() => import('@/src/pages/AboutPage').then((module) => ({ default: module.AboutPage })));
const TeamPage = lazy(() => import('@/src/pages/TeamPage').then((module) => ({ default: module.TeamPage })));
const TeamMemberPage = lazy(() => import('@/src/pages/TeamMemberPage').then((module) => ({ default: module.TeamMemberPage })));
const ContactPage = lazy(() => import('@/src/pages/ContactPage').then((module) => ({ default: module.ContactPage })));
const PrivacyPage = lazy(() => import('@/src/pages/PrivacyPage').then((module) => ({ default: module.PrivacyPage })));
const TermsPage = lazy(() => import('@/src/pages/TermsPage').then((module) => ({ default: module.TermsPage })));
import { NotFoundPage } from '@/src/pages/NotFoundPage';
const BlogsPage = lazy(() => import('@/src/pages/BlogsPage').then((module) => ({ default: module.BlogsPage })));
const BlogArticlePage = lazy(() => import('@/src/pages/BlogArticlePage').then((module) => ({ default: module.BlogArticlePage })));
import { navigationConfig } from '@/src/data/navigation';
import { siteConfig } from '@/src/data/site';

const AdminEnquiriesRoute = lazy(
  () => import('@/src/pages/AdminEnquiriesRoute'),
);

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      let id = hash.slice(1);
      try { id = decodeURIComponent(id); } catch { /* Keep malformed fragments harmless. */ }
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView();
        return;
      }
      const observer = new MutationObserver(() => {
        const anchor = document.getElementById(id);
        if (anchor) { anchor.scrollIntoView(); observer.disconnect(); }
      });
      observer.observe(document.getElementById('main-content')!, { childList: true, subtree: true });
      const timer = window.setTimeout(() => observer.disconnect(), 5000);
      return () => { observer.disconnect(); window.clearTimeout(timer); };
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export function AppContent() {
  return (
    <>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-foreground)]"
        >
          Skip to main content
        </a>

        <Header
          brandName={siteConfig.brandName}
          links={navigationConfig.mainNav}
          primaryCta={navigationConfig.primaryCta}
        />

        <main id="main-content" tabIndex={-1} className="flex-1">
          <Suspense fallback={<p role="status" className="min-h-[60vh] p-8">Loading page…</p>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/work/:slug" element={<CaseStudyPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/team/:memberId" element={<TeamMemberPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route
              path="/blogs/category/:categorySlug"
              element={<BlogsPage />}
            />
            <Route path="/blogs/:slug" element={<BlogArticlePage />} />
            <Route
              path="/enquiries"
              element={
                <Suspense
                  fallback={
                    <p className="p-8 text-sm text-[var(--muted)]">
                      Loading admin tools...
                    </p>
                  }
                >
                  <AdminEnquiriesRoute />
                </Suspense>
              }
            />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          </Suspense>
        </main>

        <Footer
          brandName={siteConfig.brandName}
          legalName={siteConfig.legalName}
          description={siteConfig.description}
          locationLabel={siteConfig.locationLabel}
          primaryEmail={siteConfig.primaryEmail}
          primaryPhone={siteConfig.primaryPhone}
          primaryPhoneHref={siteConfig.primaryPhoneHref}
          columns={navigationConfig.footerColumns}
          legalLinks={navigationConfig.legalLinks}
        />
      </div>
      <FloatingWhatsAppButton />
      <ThemeSwitcher />
      <DeferredEnquiryPopup />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
}
