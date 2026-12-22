import type { CSSProperties } from "react";
import { LuArrowRight, LuMousePointerClick } from "react-icons/lu";
import type { Content } from "@/content/portfolio";

// As entradas começam quando a tela de início termina.
const delay = (seconds: number) => ({ "--delay": `calc(var(--boot) + ${seconds}s)` }) as CSSProperties;

/** Nome e apresentação no centro da área de trabalho. */
export default function Hero({ profile, ui }: { profile: Content["profile"]; ui: Content["ui"] }) {
  return (
    <div className="hero halo">
      <p className="rise font-medium @4xl:text-lg" style={delay(0)}>{profile.role}</p>
      <h1 className="hero-name mt-1 leading-none font-bold tracking-tighter">
        {profile.name.split(" ").map((word, index) => (
          <span key={word} className="block overflow-hidden pb-[0.12em] @2xl:inline-block @2xl:align-top @2xl:px-[0.1em]">
            <span className="rise-word block" style={delay(0.1 + index * 0.1)}>{word} </span>
          </span>
        ))}
      </h1>
      <p className="rise mx-auto mt-3 max-w-xl text-balance @2xl:text-sm @4xl:text-base @6xl:text-lg" style={delay(0.25)}>
        {profile.tagline}
      </p>
      <div className="rise mt-4 flex flex-wrap justify-center gap-2.5 text-shadow-none @2xl:text-sm @6xl:text-base" style={delay(0.35)}>
        <a
          href="#experiencia"
          className="group flex min-h-10 items-center gap-2 rounded-full bg-accent px-4 font-semibold text-on-accent transition-transform hover:scale-105"
        >
          {ui.heroCta}
          <LuArrowRight aria-hidden className="transition-transform group-hover:translate-x-1" />
        </a>
        <a
          href="#contato"
          className="flex min-h-10 items-center rounded-full border border-line bg-surface px-4 font-semibold backdrop-blur-md transition-colors hover:border-accent"
        >
          {ui.heroContact}
        </a>
      </div>
      <p className="rise mt-5 flex items-center justify-center gap-2 text-sm" style={delay(0.5)}>
        <LuMousePointerClick aria-hidden className="start-cue size-5 shrink-0 text-accent" />
        {ui.startHint}
      </p>
    </div>
  );
}
