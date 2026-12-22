import { en } from "./en";
import type { Locale } from "./locales";
import { pt } from "./pt";
import type { Content } from "./types";

export { hasLocale, locales } from "./locales";
export type { Locale } from "./locales";
export type { Content } from "./types";

const contents: Record<Locale, Content> = { pt, en };

export function getContent(locale: Locale): Content {
  return contents[locale];
}
