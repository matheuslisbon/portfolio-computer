/** Apps do sistema, na ordem dos ícones. O id também é o endereço (#sobre). */
export const appIds = ["sobre", "tecnologias", "experiencia", "projetos", "contato", "terminal"] as const;
export type AppId = (typeof appIds)[number];

/** Quanto a paisagem se desloca com cada app. O zero é a área de trabalho. */
export const sceneSection: Record<AppId, number> = {
  sobre: 1,
  tecnologias: 1,
  experiencia: 2,
  projetos: 3,
  contato: 4,
  terminal: 0,
};
