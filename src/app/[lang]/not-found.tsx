import { getContent, locales } from "@/content/portfolio";

/** O not-found não recebe o idioma; o CSS mostra só o texto que combina com o lang do <html>. */
export default function NotFound() {
  return locales.map((locale) => {
    const { ui, htmlLang } = getContent(locale);
    return (
      <main key={locale} lang={htmlLang} className="not-found">
        <p className="text-7xl font-bold tracking-tighter text-accent">404</p>
        <h1 className="mt-3 text-xl font-semibold">{ui.notFound}</h1>
        <a href={`/${locale}`} className="mt-6 rounded-full bg-accent px-5 py-2.5 font-semibold text-on-accent">
          {ui.backHome}
        </a>
      </main>
    );
  });
}
