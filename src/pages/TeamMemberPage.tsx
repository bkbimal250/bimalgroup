import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, Linkedin } from 'lucide-react';
import { Breadcrumbs } from '@/src/components/Breadcrumbs';
import { SEOHead } from '@/src/components/SEOHead';
import { TeamCard } from '@/src/components/TeamCard';
import { Button } from '@/src/components/ui/button';
import { teamData } from '@/src/data/team';
import { seoConfig } from '@/src/data/seo';
import { siteConfig } from '@/src/data/site';
import { NotFoundPage } from '@/src/pages/NotFoundPage';

export function TeamMemberPage() {
  const { memberId } = useParams<{ memberId: string }>();
  const member = teamData.find((item) => item.id === memberId);

  if (!member) {
    return <NotFoundPage />;
  }

  const profilePath = `/team/${encodeURIComponent(member.id)}`;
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
        {
          '@type': 'ListItem',
          position: 3,
          name: member.name,
          item: `${seoConfig.siteUrl}${profilePath}`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: `${seoConfig.siteUrl}${profilePath}`,
      name: `${member.name} — ${siteConfig.brandName}`,
      mainEntity: {
        '@type': 'Person',
        name: member.name,
        jobTitle: member.role,
        description: member.biography,
        ...(member.photoPath && {
          image: new URL(member.photoPath, seoConfig.siteUrl).toString(),
        }),
        knowsAbout: member.skills,
        worksFor: {
          '@type': 'Organization',
          name: siteConfig.legalName,
          url: seoConfig.siteUrl,
        },
        sameAs: [member.githubUrl, member.linkedinUrl, member.portfolioUrl].filter(
          (url): url is string => Boolean(url),
        ),
      },
    },
  ];
  const relatedMembers = teamData.filter((item) => item.id !== member.id);

  return (
    <>
      <SEOHead
        title={`${member.name} — ${member.role} | ${seoConfig.siteName}`}
        description={member.biography}
        path={profilePath}
        ogType="article"
        image={member.photoPath}
        structuredData={structuredData}
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Team', href: '/team' },
            { label: member.name },
          ]}
        />

        <article className="grid gap-8 md:grid-cols-5 md:gap-10 lg:gap-14">
          <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] md:col-span-2 md:self-start">
            {member.photoPath ? (
              <img
                src={member.photoPath}
                alt={member.photoAlt}
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-full object-contain"
              />
            ) : (
              <div
                role="img"
                aria-label={member.photoAlt}
                className="flex aspect-[4/5] items-center justify-center bg-gradient-to-br from-[var(--surface)] to-[var(--bg)] text-5xl font-semibold text-[var(--accent)]"
              >
                {member.name
                  .replace(/\(.*?\)/g, '')
                  .trim()
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((part) => part[0]?.toUpperCase() ?? '')
                  .join('')}
              </div>
            )}
          </div>

          <div className="space-y-8 md:col-span-3">
            <header className="border-b border-[var(--border)] pb-7">
              <p className="text-sm font-semibold text-[var(--accent)]">
                Team profile
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                {member.name}
              </h1>
              <p className="mt-2 text-lg font-medium text-[var(--accent)]">
                {member.role}
              </p>
              {member.location && (
                <p className="mt-2 text-sm text-[var(--muted)]">
                  {member.location}
                </p>
              )}
              <div className="mt-6 flex flex-wrap gap-3">
                {member.portfolioUrl && (
                  <Button asChild>
                    <a
                      href={member.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>View portfolio</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </Button>
                )}
                {member.githubUrl && (
                  <Button asChild variant="outline">
                    <a
                      href={member.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on GitHub`}
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  </Button>
                )}
                {member.linkedinUrl && (
                  <Button asChild variant="outline">
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on LinkedIn`}
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                  </Button>
                )}
              </div>
            </header>

            <section aria-labelledby="team-bio-heading" className="space-y-3">
              <h2
                id="team-bio-heading"
                className="text-xl font-semibold text-[var(--text)]"
              >
                About
              </h2>
              <p className="leading-relaxed text-[var(--muted)]">
                {member.biography}
              </p>
            </section>

            <section aria-labelledby="team-experience-heading" className="space-y-3">
              <h2
                id="team-experience-heading"
                className="text-xl font-semibold text-[var(--text)]"
              >
                Experience
              </h2>
              <p className="leading-relaxed text-[var(--muted)]">
                {member.experience}
              </p>
            </section>

            <section aria-labelledby="team-skills-heading" className="space-y-3">
              <h2
                id="team-skills-heading"
                className="text-xl font-semibold text-[var(--text)]"
              >
                Skills & technologies
              </h2>
              <ul className="flex flex-wrap gap-2">
                {member.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--muted)]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </section>

            <Button asChild variant="outline">
              <Link to="/contact">
                <span>Discuss a project</span>
              </Link>
            </Button>
          </div>
        </article>

        {relatedMembers.length > 0 && (
          <section className="mt-16 border-t border-[var(--border)] pt-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[var(--accent)]">
                  The people behind the work
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[var(--text)]">
                  More from our team
                </h2>
              </div>
              <Link
                to="/team"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--text)]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>All team profiles</span>
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedMembers.slice(0, 3).map((relatedMember) => (
                <TeamCard key={relatedMember.id} member={relatedMember} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
