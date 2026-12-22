"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { LuCheck, LuPalette } from "react-icons/lu";
import type { Content } from "@/content/portfolio";
import { themeIds } from "@/lib/themes";
import { useTheme } from "@/lib/use-theme";
import { changeTheme } from "./change-theme";
import ThemeThumb from "./ThemeThumb";

/** Botão com o tema atual que abre as miniaturas. Na tela estreita elas ficam direto no painel. */
export default function ThemePicker({ ui }: { ui: Content["ui"] }) {
  const current = useTheme();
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
    event.stopPropagation();
    setOpen(false);
    toggle.current?.focus();
  };

  return (
    <div ref={root} onKeyDown={onKeyDown} className="relative">
      <button
        ref={toggle}
        type="button"
        aria-label={`${ui.themeLabel}: ${ui.themes[current]}`}
        aria-expanded={open}
        aria-controls="temas"
        onClick={() => setOpen(!open)}
        className="theme-toggle"
      >
        <ThemeThumb theme={current} className="h-5 w-8 rounded-[5px]" />
        <LuPalette aria-hidden className="size-4" />
      </button>
      <div id="temas" role="group" aria-label={ui.themeLabel} data-open={open ? "" : undefined} className="theme-menu">
        {themeIds.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={current === id}
            onClick={(event) => changeTheme(id, event.currentTarget)}
            className="theme-option"
          >
            <span className="theme-preview">
              <ThemeThumb theme={id} className="size-full" />
              {current === id && (
                <span className="absolute top-1.5 right-1.5 grid size-5 place-items-center rounded-full bg-accent text-on-accent">
                  <LuCheck aria-hidden className="size-3.5" />
                </span>
              )}
            </span>
            {ui.themes[id]}
          </button>
        ))}
      </div>
    </div>
  );
}
