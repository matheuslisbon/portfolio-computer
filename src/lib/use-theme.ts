"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_THEME, THEME_KEY, themeIds, type ThemeId } from "./themes";

const isTheme = (value: string | undefined): value is ThemeId =>
  themeIds.some((id) => id === value);

/** O atributo data-theme do <html> é a única fonte da verdade. */
export function readTheme(): ThemeId {
  const value = document.documentElement.dataset.theme;
  return isTheme(value) ? value : DEFAULT_THEME;
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function useTheme(): ThemeId {
  return useSyncExternalStore(subscribe, readTheme, () => DEFAULT_THEME);
}

export function setTheme(theme: ThemeId) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Sem armazenamento (ex.: modo privado), o tema vale só para esta visita.
  }
}
