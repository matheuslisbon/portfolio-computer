import type { CSSProperties } from "react";
import type { Content } from "@/content/portfolio";

/**
 * Tela de início: um planeta com órbita que se desenha, e a tela se abre em círculo para a área
 * de trabalho. É só CSS: some sozinha, mesmo antes do JavaScript carregar. O ThemeScript a pula
 * quando ela já apareceu nesta visita (ex.: ao trocar de idioma).
 */
export default function Boot({ name, steps }: { name: string; steps: Content["ui"]["boot"] }) {
  return (
    <div aria-hidden className="boot">
      <div className="boot-emblem">
        <svg viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="92" className="boot-dial" />
          <circle cx="100" cy="100" r="92" pathLength="1" className="boot-arc" />
          <g transform="rotate(-20 100 100)">
            <ellipse cx="100" cy="100" rx="78" ry="22" pathLength="1" className="boot-orbit" />
            <circle r="4.5" className="boot-moon" />
          </g>
        </svg>
        <Initials name={name} className="boot-initials" />
      </div>
      <p className="boot-name">{name}</p>
      <div className="boot-steps">
        {steps.map((step, index) => (
          <span key={step} style={{ "--step": index } as CSSProperties}>{step}</span>
        ))}
      </div>
    </div>
  );
}

export function Initials({ name, className = "" }: { name: string; className?: string }) {
  const initials = name.split(" ").map((word) => word[0]).join("");
  return <span className={`font-bold tracking-tighter text-accent ${className}`}>{initials}</span>;
}
