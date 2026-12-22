import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, hasLocale, locales, type Locale } from "@/content/locales";

function localeFromHeader(header: string | null): Locale {
  const languages = (header ?? "")
    .split(",")
    .map((entry) => {
      const [tag, ...params] = entry.trim().toLowerCase().split(";");
      const q = params.map((param) => param.trim()).find((param) => param.startsWith("q="));
      return { language: tag.trim().split("-")[0], quality: q ? Number(q.slice(2)) || 0 : 1 };
    })
    .sort((a, b) => b.quality - a.quality);

  for (const { language, quality } of languages) {
    if (quality <= 0) break;
    if (hasLocale(language)) return language;
    if (language === "*") {
      // "*" vale para os idiomas que o cabeçalho não cita.
      const unlisted = locales.find((locale) => !languages.some((item) => item.language === locale));
      if (unlisted) return unlisted;
    }
  }

  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (hasLocale(pathname.split("/")[1])) return NextResponse.next();

  const saved = request.cookies.get("locale")?.value;
  const locale =
    saved && hasLocale(saved) ? saved : localeFromHeader(request.headers.get("accept-language"));

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;

  const response = NextResponse.redirect(url);
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = {
  // Ignora _next e arquivos com extensão.
  matcher: ["/((?!_next|.*\\.[^/]+$).*)"],
};
