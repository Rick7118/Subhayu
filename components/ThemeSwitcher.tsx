"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  isValidTheme,
  syncThemeColorMeta,
  type SeasonTheme,
} from "@/lib/theme";

export type { SeasonTheme };

const SEASONS: { id: SeasonTheme; label: string }[] = [
  { id: "spring", label: "Spring" },
  { id: "summer", label: "Summer" },
  { id: "autumn", label: "Autumn" },
  { id: "winter", label: "Winter" },
];

function SeasonIcon({ season }: { season: SeasonTheme }) {
  switch (season) {
    case "spring":
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="8" cy="8" r="1.4" />
          <path d="M8 2.2c1.1 0 1.8 1.2 1.8 2.3S8.9 6.5 8 6.5 6.2 5.6 6.2 4.5 6.9 2.2 8 2.2Z" />
          <path d="M13.5 6.2c.3 1-.5 2.1-1.6 2.5s-2.2-.1-2.5-.9.5-1.9 1.6-2.3 2.2-.3 2.5.7Z" />
          <path d="M11.4 12.8c-.9.6-2.1.1-2.8-.8s-.7-2.1 0-2.6 1.9.1 2.6 1 .9 1.8.2 2.4Z" />
          <path d="M4.6 12.8c-.7-.6-.5-1.5.2-2.4s1.9-1.5 2.6-1 .7 1.7 0 2.6-1.9 1.4-2.8.8Z" />
          <path d="M2.5 6.2c.3-1 1.4-1.1 2.5-.7s1.9 1.5 1.6 2.3-1.4 1.3-2.5.9-1.9-1.5-1.6-2.5Z" />
        </svg>
      );
    case "summer":
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="8" cy="8" r="2.75" />
          <path d="M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.58 3.58l1.06 1.06M11.36 11.36l1.06 1.06M12.42 3.58l-1.06 1.06M4.64 11.36l-1.06 1.06" />
        </svg>
      );
    case "autumn":
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12.8 3.2C8.4 3.2 4.6 5.6 4.2 10.6c2.8.4 6.6-.8 8.6-7.4Z" />
          <path d="M3.2 12.8 9.8 6.2" />
        </svg>
      );
    case "winter":
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M8 1.75v12.5M2.59 4.88l10.82 6.24M13.41 4.88 2.59 11.12" />
          <path d="m6.4 3.1 1.6 1.25L9.6 3.1M6.4 12.9l1.6-1.25 1.6 1.25" />
        </svg>
      );
  }
}

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<SeasonTheme>(DEFAULT_THEME);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const applyTheme = (next: SeasonTheme, shouldPersist: boolean) => {
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    syncThemeColorMeta(next);

    if (shouldPersist) {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage failures in private browsing or restricted contexts.
      }
    }
  };

  useEffect(() => {
    let initial: SeasonTheme = DEFAULT_THEME;
    const attrTheme = document.documentElement.getAttribute("data-theme");

    if (isValidTheme(attrTheme)) {
      initial = attrTheme;
    } else {
      try {
        const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (isValidTheme(saved)) initial = saved;
      } catch {
        initial = DEFAULT_THEME;
      }
    }

    document.documentElement.setAttribute("data-theme", initial);
    syncThemeColorMeta(initial);
    const raf = window.requestAnimationFrame(() => {
      setTheme(initial);
      document.documentElement.classList.add("theme-ready");
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let targetIndex = -1;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      targetIndex = (index + 1) % SEASONS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      targetIndex = (index - 1 + SEASONS.length) % SEASONS.length;
    } else if (event.key === "Home") {
      targetIndex = 0;
    } else if (event.key === "End") {
      targetIndex = SEASONS.length - 1;
    }

    if (targetIndex !== -1) {
      event.preventDefault();
      const target = SEASONS[targetIndex];
      applyTheme(target.id, true);
      buttonRefs.current[targetIndex]?.focus();
    }
  };

  return (
    <div className="theme-switcher" role="radiogroup" aria-label="Seasonal theme">
      {SEASONS.map((season, index) => {
        const active = theme === season.id;
        return (
          <button
            key={season.id}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            type="button"
            className="theme-option"
            role="radio"
            aria-checked={active}
            aria-label={season.label}
            title={season.label}
            tabIndex={active ? 0 : -1}
            onClick={() => applyTheme(season.id, true)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          >
            <SeasonIcon season={season.id} />
          </button>
        );
      })}
    </div>
  );
}
