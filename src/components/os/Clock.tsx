"use client";

import { useSyncExternalStore } from "react";
import type { Content } from "@/content/portfolio";

const MINUTE = 60_000;

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 1000);
  return () => clearInterval(timer);
}

const readMinute = () => Math.floor(Date.now() / MINUTE);

/** Hora do visitante. No servidor fica vazia, porque o fuso só é conhecido no navegador. */
export default function Clock({ lang }: { lang: Content["htmlLang"] }) {
  const minute = useSyncExternalStore(subscribe, readMinute, () => null);
  if (minute === null) return <div className="clock" />;

  const now = new Date(minute * MINUTE);
  return (
    <time dateTime={now.toISOString()} className="clock">
      <span className="font-semibold">{now.toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit" })}</span>
      <span className="text-muted">
        {now.toLocaleDateString(lang, { weekday: "short", day: "numeric", month: "short" })}
      </span>
    </time>
  );
}
