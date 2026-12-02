import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/src/components/Breadcrumbs';
import { SEOHead } from '@/src/components/SEOHead';
import { TeamCard } from '@/src/components/TeamCard';
import { Button } from '@/src/components/ui/button';
import { teamData } from '@/src/data/team';
import { seoConfig } from '@/src/data/seo';

export function TeamPage() {
  const seo = seoConfig.pages.team;
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${seoConfig.siteUrl}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Team',
          item: `${seoConfig.siteUrl}/team`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: seo.title,
      description: seo.description,
      url: `${seoConfig.siteUrl}/team`,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: teamData.map((member, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: member.name,
          url: `${seoConfig.siteUrl}/team/${encodeURIComponent(member.id)}`,
        })),
      },
    },
  ];

  return (
    <>
      <SEOHead
        title={seo.title}
        description={seo.description}
        path={seo.path}
        structuredData={structuredData}
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Team' },
          ]}
        />
        <header className="max-w-3xl">
          <p className="text-sm font-semibold text-[var(--accent)]">
            The people behind the work
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
            Meet our team
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
            Get to know the engineers and designers who turn complex ideas into
            practical digital products.
          </p>
        </header>

        <section
          aria-label="Team members"
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {teamData.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </section>

        <div className="mt-12 border-t border-[var(--border)] pt-8">
          <Button asChild variant="outline">
            <Link to="/contact">
              <span>Work with our team</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </>
  );
}
