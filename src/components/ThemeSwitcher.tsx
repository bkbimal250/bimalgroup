import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { useEffect, useState } from 'react';
import { Check, Palette } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useTheme } from '@/src/context/ThemeContext';

export function ThemeSwitcher() {
  const { themeId, allThemes, setThemeId } = useTheme();
  const { pathname } = useLocation();
  const activeThemeIndex = Math.max(
    0,
    allThemes.findIndex((theme) => theme.id === themeId),
  );
  const [iconThemeIndex, setIconThemeIndex] = useState(activeThemeIndex);
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );
    let intervalId: number | undefined;

    const updateIconAnimation = () => {
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
        intervalId = undefined;
      }

      if (motionPreference.matches || allThemes.length < 2) {
        setIconThemeIndex(activeThemeIndex);
        return;
      }

      setIconThemeIndex(activeThemeIndex);
      intervalId = window.setInterval(() => {
        setIconThemeIndex((currentIndex) => (currentIndex + 1) % allThemes.length);
      }, 2000);
    };

    updateIconAnimation();
    motionPreference.addEventListener('change', updateIconAnimation);

    return () => {
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
      motionPreference.removeEventListener('change', updateIconAnimation);
    };
  }, [activeThemeIndex, allThemes.length]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setShowHint(false), 6000);
    return () => window.clearTimeout(timeoutId);
  }, []);

  if (pathname === '/enquiries') {
    return null;
  }

  const iconTheme = allThemes[iconThemeIndex] ?? allThemes[activeThemeIndex];

  return (
    <DropdownMenu.Root
      onOpenChange={(open) => {
        if (open) setShowHint(false);
      }}
    >
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label="Explore themes"
          title="Explore themes"
          className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-4 z-[45] inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shadow-lg transition-colors hover:border-[var(--accent)] focus-visible:outline"
        >
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] shadow-lg transition-opacity duration-300 motion-reduce:transition-none ${
              showHint ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Explore themes
          </span>
          <Palette
            className="theme-switcher-icon h-5 w-5"
            style={{ color: iconTheme?.tokens.accent }}
            aria-hidden="true"
          />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          side="top"
          sideOffset={12}
          collisionPadding={16}
          className="theme-menu-content z-[60] max-h-[min(70vh,28rem)] w-80 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3 text-[var(--text)] shadow-2xl"
          aria-label="Appearance settings"
        >
          <DropdownMenu.Label className="px-3 pb-0.5 pt-1 text-sm font-semibold">
            Explore themes
          </DropdownMenu.Label>
          <p className="px-3 pb-2 text-xs text-[var(--muted)]">
            Choose a color theme for this site.
          </p>
          <DropdownMenu.RadioGroup
            value={themeId}
            onValueChange={(value) => {
              const selectedTheme = allThemes.find(
                (theme) => theme.id === value,
              );
              if (selectedTheme) {
                setThemeId(selectedTheme.id);
              }
            }}
          >
            {allThemes.map((theme) => {
              const active = theme.id === themeId;
              return (
                <DropdownMenu.RadioItem
                  key={theme.id}
                  value={theme.id}
                  className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm outline-none transition-colors data-[highlighted]:bg-[var(--surface)] data-[state=checked]:bg-[var(--surface)] data-[state=checked]:font-semibold"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-5 w-5 shrink-0 overflow-hidden rounded-full border border-[var(--border)]"
                    >
                      <span
                        className="h-full w-1/2"
                        style={{ backgroundColor: theme.tokens.bg }}
                      />
                      <span
                        className="h-full w-1/2"
                        style={{ backgroundColor: theme.tokens.accent }}
                      />
                    </span>
                    <span className="truncate font-medium">{theme.name}</span>
                  </span>
                  {active && (
                    <Check
                      className="h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                  )}
                </DropdownMenu.RadioItem>
              );
            })}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
