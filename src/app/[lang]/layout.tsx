import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import ThemeScript from "@/components/ThemeScript";
import { getContent, hasLocale, locales } from "@/content/portfolio";
import { DEFAULT_THEME } from "@/lib/themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Sem JavaScript, as janelas viram uma página comum: tudo visível, uma abaixo da outra.
// Com !important, a primeira camada vence: só assim supera o [hidden] do Tailwind.
const noScriptStyle = `@layer theme {
  .os { overflow: auto !important }
  .os-area, .desktop, .window { position: static !important; height: auto !important; max-height: none !important; overflow: visible !important }
  .window { display: flex !important; opacity: 1 !important; scale: 1 !important; pointer-events: auto !important; width: auto !important; margin: 1rem !important }
  .window-control, .tabs-bar, #janela-terminal { display: none !important }
  .tabs-panels, [role=tabpanel] { display: block !important; visibility: visible !important }
  .tray { display: flex !important; position: static !important }
  .theme-menu, .theme-toggle, .boot { display: none !important }
  .noscript-title { display: block !important }
  .taskbar { position: sticky !important }
}`;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { profile, htmlLang } = getContent(lang);
  const title = `${profile.name} | ${profile.role}`;

  return {
    title,
    description: profile.tagline,
    openGraph: { title, description: profile.tagline, locale: htmlLang.replace("-", "_") },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={getContent(lang).htmlLang}
      data-theme={DEFAULT_THEME}
      // O ThemeScript troca o data-theme antes da hidratação.
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <ThemeScript />
        <noscript>
          <style>{noScriptStyle}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
