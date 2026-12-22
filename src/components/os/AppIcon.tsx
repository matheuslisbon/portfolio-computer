import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import { LuBriefcase, LuFolder, LuLayers, LuMail, LuTerminal, LuUser } from "react-icons/lu";
import type { AppId } from "@/lib/apps";

// O matiz é somado ao da cor de destaque: os ícones mudam junto com o tema.
const apps: Record<AppId, { Icon: IconType; hue: number }> = {
  sobre: { Icon: LuUser, hue: 0 },
  tecnologias: { Icon: LuLayers, hue: -60 },
  experiencia: { Icon: LuBriefcase, hue: 45 },
  projetos: { Icon: LuFolder, hue: 100 },
  contato: { Icon: LuMail, hue: -95 },
  terminal: { Icon: LuTerminal, hue: 180 },
};

export default function AppIcon({ app, className = "" }: { app: AppId; className?: string }) {
  const { Icon, hue } = apps[app];
  return (
    <span aria-hidden className={`app-icon ${className}`} style={{ "--hue": hue } as CSSProperties}>
      <Icon className="size-[58%]" />
    </span>
  );
}
