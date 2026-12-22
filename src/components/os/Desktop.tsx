"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import SceneBackground from "@/components/SceneBackground";
import type { Locale } from "@/content/locales";
import type { Content } from "@/content/portfolio";
import { appIds, sceneSection, type AppId } from "@/lib/apps";
import Boot from "./Boot";
import DesktopIcons from "./DesktopIcons";
import Taskbar from "./Taskbar";
import Terminal from "./Terminal";
import Tray from "./Tray";
import { useWindows } from "./use-windows";
import Window from "./Window";

/** Leva o foco do teclado para a janela da frente e, sem janelas, de volta ao ícone do app. */
function useWindowFocus(active: AppId | null) {
  const last = useRef<AppId | null>(null);

  useEffect(() => {
    const previous = last.current;
    last.current = active;
    const focused = document.activeElement;

    if (active) {
      const win = document.getElementById(`janela-${active}`);
      if (!win || win.contains(focused)) return;
      // No toque, focar o campo abriria o teclado por cima da janela.
      const input = window.matchMedia("(pointer: fine)").matches && win.querySelector<HTMLElement>("input");
      (input || win.querySelector<HTMLElement>("[data-window-body]"))?.focus({ preventScroll: true });
    } else if (previous && (!focused || focused === document.body || focused.closest(".window"))) {
      document.getElementById(`icone-${previous}`)?.focus({ preventScroll: true });
    }
  }, [active]);
}

/** Sistema em tela cheia: papel de parede, ícones, janelas e barra de tarefas. */
export default function Desktop({ locale, content, hero, apps }: {
  locale: Locale;
  content: Content;
  hero: ReactNode;
  /** Conteúdo das janelas, renderizado no servidor. */
  apps: Record<Exclude<AppId, "terminal">, ReactNode>;
}) {
  const { profile, ui, htmlLang } = content;
  const { active, stack, isVisible, open, showDesktop, minimize, close } = useWindows();
  useWindowFocus(active);

  // Os links da área de trabalho funcionam sozinhos; aqui só cuidamos do histórico.
  const onLinkClick = (event: MouseEvent) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    const href = (event.target as Element).closest("a")?.getAttribute("href");
    const app = appIds.find((id) => href === `#${id}`);
    if (!app) return;
    event.preventDefault();
    open(app);
  };

  return (
    <div className="os wallpaper">
      <SceneBackground section={active ? sceneSection[active] : 0} />

      <main className="os-area">
        <div className="desktop" data-busy={active ? "" : undefined} onClick={onLinkClick}>
          {hero}
          <DesktopIcons ui={ui} />
        </div>

        {appIds.map((app) => (
          <Window
            key={app}
            app={app}
            title={ui.nav[app]}
            labels={ui.window}
            open={stack.includes(app)}
            visible={isVisible(app)}
            active={active === app}
            level={stack.indexOf(app)}
            onRaise={() => open(app)}
            onMinimize={() => minimize(app)}
            onClose={() => close(app)}
          >
            {app === "terminal" ? <Terminal profile={profile} ui={ui} onOpen={open} /> : apps[app]}
          </Window>
        ))}
      </main>

      <Taskbar
        name={profile.name}
        ui={ui}
        active={active}
        stack={stack}
        onSelect={(app) => (app === active ? minimize(app) : open(app))}
        onShowDesktop={showDesktop}
      >
        <Tray locale={locale} ui={ui} lang={htmlLang} active={active} />
      </Taskbar>

      <Boot name={profile.name} steps={ui.boot} />
    </div>
  );
}
