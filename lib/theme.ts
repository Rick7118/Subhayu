export type SeasonTheme = "spring" | "summer" | "autumn" | "winter";
export type ColorMode = "light" | "dark";

export const THEME_STORAGE_KEY = "portfolio-theme";
export const MODE_STORAGE_KEY = "portfolio-mode";
export const DEFAULT_THEME: SeasonTheme = "winter";
export const DEFAULT_MODE: ColorMode = "dark";

export const THEME_COLORS: Record<ColorMode, Record<SeasonTheme, string>> = {
  light: {
    winter: "#f7f9fc",
    summer: "#fcf9f0",
    autumn: "#fbf8f4",
    spring: "#f7faf7",
  },
  dark: {
    winter: "#0c121c",
    summer: "#15120e",
    autumn: "#160f0d",
    spring: "#0c1610",
  },
};

export function isValidTheme(value: string | null | undefined): value is SeasonTheme {
  return (
    value === "winter" ||
    value === "summer" ||
    value === "autumn" ||
    value === "spring"
  );
}

export function isValidMode(value: string | null | undefined): value is ColorMode {
  return value === "light" || value === "dark";
}

/**
 * Syncs `<meta name="theme-color">` with the active seasonal theme and day/night mode.
 */
export function syncThemeColorMeta(theme?: SeasonTheme, mode?: ColorMode): void {
  const root = document.documentElement;
  const attrTheme = root.getAttribute("data-theme");
  const attrMode = root.getAttribute("data-mode");
  const resolvedTheme = theme ?? (isValidTheme(attrTheme) ? attrTheme : DEFAULT_THEME);
  const resolvedMode = mode ?? (isValidMode(attrMode) ? attrMode : DEFAULT_MODE);

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute("content", THEME_COLORS[resolvedMode][resolvedTheme]);
  }
}
