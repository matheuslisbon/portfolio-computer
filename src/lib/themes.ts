/**
 * As cores da interface ficam em globals.css, em [data-theme="..."], e as da paisagem em
 * components/wallpaper/palettes.ts.
 */
export const themeIds = ["nebula", "aurora", "sunset", "black", "light"] as const;
export type ThemeId = (typeof themeIds)[number];

export const DEFAULT_THEME: ThemeId = "nebula";
export const THEME_KEY = "theme";
