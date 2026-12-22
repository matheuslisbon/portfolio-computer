"use client";

import { THEME_KEY, themeIds } from "@/lib/themes";

const html = `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(${JSON.stringify(themeIds)}.indexOf(t)>-1)document.documentElement.dataset.theme=t;if(sessionStorage.getItem("booted"))document.documentElement.dataset.booted="";else sessionStorage.setItem("booted","1")}catch(e){}})()`;

/** Antes da primeira pintura: aplica o tema salvo e pula a tela de início se ela já apareceu nesta visita. */
export default function ThemeScript() {
  return (
    <script
      // O React avisa em desenvolvimento se um script executável é renderizado no navegador.
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
