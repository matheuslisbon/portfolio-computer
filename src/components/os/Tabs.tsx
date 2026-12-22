"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";

const steps: Record<string, number | undefined> = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };

/** Abas no topo ou, com `list`, uma lista ao lado do conteúdo. */
export default function Tabs({ label, items, list = false }: {
  label: string;
  items: { title: string; subtitle?: string; content: ReactNode }[];
  list?: boolean;
}) {
  const id = useId();
  const [selected, setSelected] = useState(0);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = steps[event.key];
    // Nas abas do topo, as setas para cima e para baixo continuam rolando a página.
    if (!step || (!list && /Up|Down/.test(event.key))) return;
    event.preventDefault();
    const next = (selected + step + items.length) % items.length;
    setSelected(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <div className="tabs" data-list={list ? "" : undefined}>
      <div
        role="tablist"
        aria-label={label}
        aria-orientation={list ? "vertical" : undefined}
        onKeyDown={onKeyDown}
        className="tabs-bar"
      >
        {items.map(({ title, subtitle }, index) => (
          <button
            key={title}
            id={`${id}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={selected === index}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            className="tab"
          >
            {title}
            {subtitle && <span className="block text-[0.85em] font-normal opacity-80">{subtitle}</span>}
          </button>
        ))}
      </div>
      {/* Os painéis ocupam a mesma célula: a janela não muda de tamanho ao trocar de aba. */}
      <div className="tabs-panels">
        {items.map(({ title, content }, index) => (
          <div
            key={title}
            id={`${id}-panel-${index}`}
            role="tabpanel"
            tabIndex={0}
            aria-labelledby={`${id}-tab-${index}`}
            data-selected={selected === index ? "" : undefined}
          >
            <h3 className="noscript-title hidden px-5 pt-5 font-semibold">{title}</h3>
            {content}
          </div>
        ))}
      </div>
    </div>
  );
}
