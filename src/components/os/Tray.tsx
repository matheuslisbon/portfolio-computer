"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { LuSlidersHorizontal } from "react-icons/lu";
import type { Locale } from "@/content/locales";
import type { Content } from "@/content/portfolio";
import type { AppId } from "@/lib/apps";
import Clock from "./Clock";
import LanguagePicker from "./LanguagePicker";
import ThemePicker from "./ThemePicker";

/** Tema, idioma e relógio. Na tela estreita ficam num painel acima da barra. */
export default function Tray({ locale, ui, lang, active }: {
  locale: Locale;
  ui: Content["ui"];
  lang: Content["htmlLang"];
  active: AppId | null;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !open) return;
    setOpen(false);
    toggle.current?.focus();
  };

  return (
    <div ref={root} onKeyDown={onKeyDown} className="ml-auto flex items-center">
      <button
        ref={toggle}
        type="button"
        aria-label={ui.settingsLabel}
        aria-expanded={open}
        aria-controls="bandeja"
        onClick={() => setOpen(!open)}
        className="taskbar-button @2xl:hidden"
      >
        <LuSlidersHorizontal aria-hidden className="size-5" />
      </button>
      <div id="bandeja" data-open={open ? "" : undefined} className="tray">
        <ThemePicker ui={ui} />
        <LanguagePicker locale={locale} label={ui.languageLabel} active={active} />
        <Clock lang={lang} />
      </div>
    </div>
  );
}
