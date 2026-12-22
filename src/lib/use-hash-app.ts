"use client";

import { useSyncExternalStore } from "react";
import { appIds, type AppId } from "./apps";

function readApp(): AppId | null {
  const hash = window.location.hash.slice(1);
  return appIds.find((id) => id === hash) ?? null;
}

/** Se a entrada atual do histórico foi criada ao abrir um app a partir da área de trabalho. */
let pushed = false;

function subscribe(onChange: () => void) {
  const update = () => {
    if (!readApp()) pushed = false;
    onChange();
  };
  window.addEventListener("hashchange", update);
  window.addEventListener("popstate", update);
  return () => {
    window.removeEventListener("hashchange", update);
    window.removeEventListener("popstate", update);
  };
}

/** O app em foco fica no endereço: dá para compartilhar o link e usar o botão voltar. */
export function useHashApp(): AppId | null {
  return useSyncExternalStore(subscribe, readApp, () => null);
}

/**
 * Sem app, volta para a área de trabalho. O histórico guarda no máximo um passo: abrir o primeiro
 * app cria uma entrada, trocar de app a substitui e fechar tudo a desfaz. Assim o botão voltar
 * sempre leva à área de trabalho, e nunca reabre uma janela fechada.
 */
export function goToApp(app: AppId | null) {
  const current = readApp();
  if (current === app) return;
  if (!app && pushed) {
    window.history.back();
    return;
  }
  const hash = `#${app ?? "inicio"}`;
  if (app && !current) {
    window.location.hash = hash;
    pushed = true;
  } else {
    window.location.replace(hash);
  }
  // O navegador só avisa depois; avisar já evita um quadro com o app antigo em foco.
  window.dispatchEvent(new Event("hashchange"));
}
