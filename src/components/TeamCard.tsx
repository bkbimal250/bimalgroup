import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { TeamMember } from '@/src/types';

interface TeamCardProps {
  member: TeamMember;
}

function getInitials(name: string): string {
  return name
    .replace(/\(.*?\)/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function TeamCard({ member }: TeamCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="h-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)]/50">
      <Link
        to={`/team/${encodeURIComponent(member.id)}`}
        aria-label={`View ${member.name}'s team profile`}
        className="group flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        <div className="aspect-[4/5] w-full overflow-hidden bg-[var(--surface-elevated)]">
          {member.photoPath && !imgError ? (
            <img
              src={member.photoPath}
              alt={member.photoAlt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
            />
          ) : (
            <div
              role="img"
              aria-label={member.photoAlt}
              className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[var(--surface)] to-[var(--bg)]"
            >
              <span className="flex h-24 w-24 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] font-mono text-2xl font-semibold text-[var(--accent)]">
                {getInitials(member.name)}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h2 className="text-xl font-semibold tracking-tight text-[var(--text)]">
            {member.name}
          </h2>
          <p className="mt-1 text-sm font-medium text-[var(--accent)]">
            {member.role}
          </p>
          {member.location && (
            <p className="mt-2 text-xs text-[var(--muted)]">
              {member.location}
            </p>
          )}
        </div>
      </Link>
    </article>
  );
}
