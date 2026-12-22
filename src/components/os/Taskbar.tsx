"use client";

import type { ReactNode } from "react";
import type { Content } from "@/content/portfolio";
import { appIds, type AppId } from "@/lib/apps";
import AppIcon from "./AppIcon";
import { Initials } from "./Boot";

export default function Taskbar({ name, ui, active, stack, onSelect, onShowDesktop, children }: {
  name: string;
  ui: Content["ui"];
  active: AppId | null;
  stack: AppId[];
  onSelect: (app: AppId) => void;
  onShowDesktop: () => void;
  children: ReactNode;
}) {
  return (
    <footer className="taskbar">
      <button
        type="button"
        title={ui.showDesktop}
        aria-label={ui.showDesktop}
        onClick={onShowDesktop}
        className="taskbar-button"
      >
        <Initials name={name} className="text-lg" />
      </button>
      <div role="group" aria-label={ui.taskbarLabel} className="flex min-w-0">
        {appIds.map((app) => (
          <button
            key={app}
            type="button"
            title={ui.nav[app]}
            aria-label={ui.nav[app]}
            aria-pressed={active === app}
            data-app={app}
            data-open={stack.includes(app) ? "" : undefined}
            onClick={() => onSelect(app)}
            className="taskbar-button"
          >
            <AppIcon app={app} className="size-7 rounded-lg" />
          </button>
        ))}
      </div>
      {children}
    </footer>
  );
}
