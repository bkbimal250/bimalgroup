import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_THEME_ID, THEME_STORAGE_KEY, themeMap, themes } from '@/src/data/themes';
import type { ThemeDefinition, ThemeId } from '@/src/types';

interface ThemeContextValue {
  themeId: ThemeId;
  activeTheme: ThemeDefinition;
  allThemes: ThemeDefinition[];
  setThemeId: (id: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function isValidThemeId(value: string | null): value is ThemeId {
  return value !== null && Object.prototype.hasOwnProperty.call(themeMap, value);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeId, setThemeIdState] = useState<ThemeId>(DEFAULT_THEME_ID);
  const [restored, setRestored] = useState(false);
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (isValidThemeId(stored)) setThemeIdState(stored);
    } catch { /* Use the default when storage is unavailable. */ }
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    const active = themeMap[themeId] ?? themeMap[DEFAULT_THEME_ID];
    const root = document.documentElement;
    root.setAttribute('data-theme', active.id);
    if (active.mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const themeColor = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]',
    );
    if (themeColor) {
      themeColor.content = active.tokens.bg;
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, active.id);
    } catch {
      // Storage may be unavailable in restricted contexts
    }
  }, [themeId, restored]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      themeId,
      activeTheme: themeMap[themeId] ?? themeMap[DEFAULT_THEME_ID],
      allThemes: themes,
      setThemeId: (nextId: ThemeId) => {
        if (isValidThemeId(nextId)) {
          setThemeIdState(nextId);
        }
      },
    }),
    [themeId],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return ctx;
}
