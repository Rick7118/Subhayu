"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_MODE,
  MODE_STORAGE_KEY,
  isValidMode,
  syncThemeColorMeta,
  type ColorMode,
} from "@/lib/theme";

function ModeIcon({ mode }: { mode: ColorMode }) {
  if (mode === "dark") {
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
  }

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
      <path d="M12.6 9.8A5.2 5.2 0 0 1 6.2 3.4a5.25 5.25 0 1 0 6.4 6.4Z" />
    </svg>
  );
}

/**
 * Compact day/night mode toggle persisted in localStorage and `html[data-mode]`.
 */
export function ModeToggle() {
  const [mode, setMode] = useState<ColorMode>(DEFAULT_MODE);

  const applyMode = (next: ColorMode, shouldPersist: boolean) => {
    setMode(next);
    document.documentElement.setAttribute("data-mode", next);
    syncThemeColorMeta(undefined, next);

    if (shouldPersist) {
      try {
        window.localStorage.setItem(MODE_STORAGE_KEY, next);
      } catch {
        // Ignore storage failures in private browsing or restricted contexts.
      }
    }
  };

  useEffect(() => {
    let initial: ColorMode = DEFAULT_MODE;
    const attrMode = document.documentElement.getAttribute("data-mode");

    if (isValidMode(attrMode)) {
      initial = attrMode;
    } else {
      try {
        const saved = window.localStorage.getItem(MODE_STORAGE_KEY);
        if (isValidMode(saved)) initial = saved;
      } catch {
        initial = DEFAULT_MODE;
      }
    }

    document.documentElement.setAttribute("data-mode", initial);
    syncThemeColorMeta(undefined, initial);
    const raf = window.requestAnimationFrame(() => {
      setMode(initial);
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const isDark = mode === "dark";
  const label = isDark ? "Switch to day mode" : "Switch to night mode";

  return (
    <button
      type="button"
      className="mode-toggle"
      aria-label={label}
      title={label}
      aria-pressed={isDark}
      onClick={() => applyMode(isDark ? "light" : "dark", true)}
    >
      <ModeIcon mode={mode} />
    </button>
  );
}
