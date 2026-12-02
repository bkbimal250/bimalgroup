import { useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { useTheme } from '@/src/context/ThemeContext';
import type { PartnerItem } from '@/src/types';

interface PartnerLogoProps {
  partners: PartnerItem[];
}

export function PartnerLogo({ partners }: PartnerLogoProps) {
  const { activeTheme } = useTheme();
  const viewportRef = useRef<HTMLDivElement>(null);
  const sequenceRef = useRef<HTMLDivElement>(null);
  const [repeatCount, setRepeatCount] = useState(1);
  const logoPartners = partners.filter(
    (partner) => partner.logoPath && partner.website,
  );

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const sequence = sequenceRef.current;
    if (!viewport || !sequence) return;

    const updateRepeatCount = () => {
      const baseSequenceWidth =
        sequence.getBoundingClientRect().width / repeatCount;
      if (baseSequenceWidth <= 0) return;

      const nextRepeatCount = Math.max(
        1,
        Math.ceil(viewport.clientWidth / baseSequenceWidth),
      );
      setRepeatCount((current) =>
        current === nextRepeatCount ? current : nextRepeatCount,
      );
    };

    updateRepeatCount();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateRepeatCount);
      return () => window.removeEventListener('resize', updateRepeatCount);
    }

    const observer = new ResizeObserver(updateRepeatCount);
    observer.observe(viewport);
    observer.observe(sequence);
    return () => observer.disconnect();
  }, [logoPartners.length, repeatCount]);

  if (logoPartners.length === 0) return null;

  const durationSeconds = Math.max(
    14,
    repeatCount * logoPartners.length * 4,
  );

  return (
    <section
      aria-labelledby="partner-logos-heading"
      className="border-y border-[var(--border)] bg-[var(--bg)] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2
          id="partner-logos-heading"
          className="text-center text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl"
        >
          Trusted by Businesses Across Industries
        </h2>

        <div
          ref={viewportRef}
          className="partner-marquee relative mt-8 overflow-hidden sm:mt-10"
        >
          <style>{`
            @keyframes partner-logo-marquee {
              to { transform: translateX(-50%); }
            }
            .partner-marquee-track {
              animation: partner-logo-marquee var(--partner-marquee-duration) linear infinite;
            }
            .partner-marquee:hover .partner-marquee-track,
            .partner-marquee:focus-within .partner-marquee-track {
              animation-play-state: paused;
            }
            @media (prefers-reduced-motion: reduce) {
              .partner-marquee-track {
                animation: none;
                transform: none;
              }
            }
          `}</style>

          <div
            className="partner-marquee-track flex w-max will-change-transform"
            style={
              {
                '--partner-marquee-duration': `${durationSeconds}s`,
              } as CSSProperties
            }
          >
            {[0, 1].map((groupIndex) => {
              const isDuplicate = groupIndex === 1;
              return (
                <div
                  key={groupIndex}
                  ref={isDuplicate ? undefined : sequenceRef}
                  role="list"
                  aria-label={isDuplicate ? undefined : 'Partner websites'}
                  aria-hidden={isDuplicate}
                  className="flex w-max flex-none"
                >
                  {Array.from(
                    { length: repeatCount * logoPartners.length },
                    (_, index) => {
                      const partner = logoPartners[index % logoPartners.length];
                      return (
                        <a
                          key={`${groupIndex}-${index}-${partner.id}`}
                          role="listitem"
                          href={partner.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${partner.companyName} official website`}
                          tabIndex={isDuplicate ? -1 : undefined}
                          className="mr-12 flex h-16 w-36 shrink-0 items-center justify-center sm:h-20"
                        >
                          <img
                            src={partner.logoPath}
                            alt={isDuplicate ? '' : partner.logoAlt}
                            loading="lazy"
                            decoding="async"
                            draggable="false"
                            style={
                              partner.invertLogoOnDark &&
                              activeTheme.mode === 'dark'
                                ? { filter: 'brightness(0) invert(1)' }
                                : undefined
                            }
                            className="h-10 w-full object-contain sm:h-12"
                          />
                        </a>
                      );
                    },
                  )}
                </div>
              );
            })}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[var(--bg)] to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[var(--bg)] to-transparent sm:w-20"
          />
        </div>
      </div>
    </section>
  );
}
