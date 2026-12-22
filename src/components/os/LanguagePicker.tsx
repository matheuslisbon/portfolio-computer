"use client";

import { locales, type Locale } from "@/content/locales";
import type { AppId } from "@/lib/apps";

export default function LanguagePicker({ locale, label, active }: { locale: Locale; label: string; active: AppId | null }) {
  return (
    <div role="group" aria-label={label} className="flex text-xs font-semibold">
      {locales.map((option) => (
        // Link comum de propósito: com <Link>, o Next guardaria a página antiga com um segundo papel de parede animado.
        <a
          key={option}
          href={`/${option}#${active ?? "inicio"}`}
          hrefLang={option}
          aria-current={option === locale ? "true" : undefined}
          onClick={() => {
            // O proxy usa este cookie para abrir a próxima visita no mesmo idioma.
            document.cookie = `locale=${option}; path=/; max-age=31536000; SameSite=Lax`;
          }}
          className="grid min-h-11 min-w-11 place-items-center rounded-full uppercase text-muted transition-colors hover:text-fg aria-[current]:bg-accent aria-[current]:text-on-accent @2xl:min-h-7 @2xl:min-w-9"
        >
          {option}
        </a>
      ))}
    </div>
  );
}
