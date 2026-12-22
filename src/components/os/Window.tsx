"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import type { IconType } from "react-icons";
import { LuCopy, LuMinus, LuSquare, LuX } from "react-icons/lu";
import type { Content } from "@/content/portfolio";
import type { AppId } from "@/lib/apps";
import AppIcon from "./AppIcon";
import { useDrag } from "./use-drag";

/** Largura e lado inicial. */
const layout: Record<AppId, { width: string; side: "right" | "center" }> = {
  sobre: { width: "35rem", side: "right" },
  tecnologias: { width: "36rem", side: "right" },
  experiencia: { width: "41rem", side: "center" },
  projetos: { width: "34rem", side: "right" },
  contato: { width: "27rem", side: "center" },
  terminal: { width: "36rem", side: "center" },
};

function Control({ label, Icon, onClick, className = "" }: {
  label: string;
  Icon: IconType;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button type="button" title={label} aria-label={label} onClick={onClick} className={`window-control ${className}`}>
      <Icon aria-hidden />
    </button>
  );
}

export default function Window({ app, title, labels, open, visible, active, level, onRaise, onMinimize, onClose, children }: {
  app: AppId;
  title: string;
  labels: Content["ui"]["window"];
  open: boolean;
  visible: boolean;
  active: boolean;
  /** Posição na pilha de janelas. */
  level: number;
  onRaise: () => void;
  onMinimize: () => void;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [maximized, setMaximized] = useState(false);
  const { width, side } = layout[app];
  const drag = useDrag(ref, open, side);

  const toggleMaximized = () => setMaximized((value) => !value);
  const raise = () => {
    if (visible && !active) onRaise();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    event.preventDefault();
    onClose();
  };
  const onDoubleClick = (event: MouseEvent) => {
    if (!(event.target as Element).closest("button")) toggleMaximized();
  };

  return (
    <section
      ref={ref}
      id={`janela-${app}`}
      role="dialog"
      aria-labelledby={`titulo-${app}`}
      tabIndex={-1}
      // Fechada, a janela continua no HTML para os buscadores.
      hidden={!visible}
      data-active={active ? "" : undefined}
      data-maximized={maximized ? "" : undefined}
      data-side={side}
      style={{ "--width": width, zIndex: level + 1 } as CSSProperties}
      onPointerDownCapture={raise}
      onFocusCapture={raise}
      onKeyDown={onKeyDown}
      className="window"
    >
      {/* Sem JavaScript, os ícones da área de trabalho rolam até aqui. */}
      <noscript>
        <a id={app} />
      </noscript>
      <header className="window-bar" onDoubleClick={onDoubleClick} {...drag}>
        <AppIcon app={app} className="size-5 rounded-md" />
        <h2 id={`titulo-${app}`} className="flex-1 truncate text-sm font-semibold">{title}</h2>
        <div className="flex h-full">
          <Control label={labels.minimize} Icon={LuMinus} onClick={onMinimize} />
          <Control
            label={maximized ? labels.restore : labels.maximize}
            Icon={maximized ? LuCopy : LuSquare}
            onClick={toggleMaximized}
            // Na tela estreita a janela já ocupa tudo.
            className="hidden @2xl:grid"
          />
          <Control label={labels.close} Icon={LuX} onClick={onClose} className="window-close" />
        </div>
      </header>
      <div data-window-body tabIndex={-1} className="window-body">{children}</div>
    </section>
  );
}
