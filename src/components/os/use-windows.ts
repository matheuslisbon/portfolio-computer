import { useState } from "react";
import type { AppId } from "@/lib/apps";
import { goToApp, useHashApp } from "@/lib/use-hash-app";

type Windows = {
  /** Último endereço aplicado. */
  hash: AppId | null;
  /** Janelas abertas, da que está mais atrás até a da frente. */
  stack: AppId[];
  minimized: AppId[];
};

const without = (list: AppId[], app: AppId) => list.filter((item) => item !== app);

/** O app do endereço vem para a frente. Sem app, todas as janelas são minimizadas. */
function applyHash(windows: Windows, hash: AppId | null): Windows {
  if (!hash) return { ...windows, hash, minimized: windows.stack };
  return {
    hash,
    stack: [...without(windows.stack, hash), hash],
    minimized: without(windows.minimized, hash),
  };
}

/** A janela da frente é sempre a do endereço; o resto do estado gira em torno disso. */
export function useWindows() {
  const active = useHashApp();
  const [windows, setWindows] = useState<Windows>({ hash: null, stack: [], minimized: [] });
  if (windows.hash !== active) setWindows(applyHash(windows, active));

  const { stack, minimized } = windows;
  const isVisible = (app: AppId) => stack.includes(app) && !minimized.includes(app);

  /** Passa o foco para a próxima janela visível, se a que saiu era a da frente. */
  const leave = (app: AppId) => {
    if (app !== active) return;
    goToApp(stack.findLast((item) => item !== app && isVisible(item)) ?? null);
  };

  return {
    active,
    stack,
    isVisible,
    open: (app: AppId) => goToApp(app),
    showDesktop: () => goToApp(null),
    minimize: (app: AppId) => {
      setWindows((current) => ({ ...current, minimized: [...without(current.minimized, app), app] }));
      leave(app);
    },
    close: (app: AppId) => {
      setWindows((current) => ({
        ...current,
        stack: without(current.stack, app),
        minimized: without(current.minimized, app),
      }));
      leave(app);
    },
  };
}
