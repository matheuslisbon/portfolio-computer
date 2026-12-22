import type { Content } from "@/content/portfolio";
import { appIds } from "@/lib/apps";
import AppIcon from "./AppIcon";

/** Links comuns: um clique ou Enter abre o app, mesmo antes da hidratação. */
export default function DesktopIcons({ ui }: { ui: Content["ui"] }) {
  return (
    <nav aria-label={ui.appsLabel} className="desktop-icons">
      {appIds.map((app) => (
        <a key={app} id={`icone-${app}`} href={`#${app}`} className="desktop-icon group">
          <AppIcon app={app} className="transition-transform group-hover:-translate-y-0.5 group-hover:scale-108" />
          <span className="max-w-full truncate">{ui.nav[app]}</span>
        </a>
      ))}
    </nav>
  );
}
