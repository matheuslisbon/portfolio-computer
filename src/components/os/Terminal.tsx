"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode, type SubmitEvent } from "react";
import type { Content } from "@/content/portfolio";
import { appIds, type AppId } from "@/lib/apps";
import { contactAddress } from "@/lib/contact";
import { themeIds } from "@/lib/themes";
import { changeTheme } from "./change-theme";

const PROMPT = "~ $";

/** Minúsculas e sem acentos, para "Experiência" e "experiencia" valerem o mesmo. */
const normalize = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").trim().toLowerCase();

type Command = "help" | "about" | "skills" | "experience" | "projects" | "contact" | "open" | "theme" | "clear";

// Os nomes valem nos dois idiomas.
const commands = new Map<string, Command>([
  ["help", "help"], ["ajuda", "help"],
  ["about", "about"], ["sobre", "about"],
  ["skills", "skills"], ["tecnologias", "skills"],
  ["experience", "experience"], ["experiencia", "experience"],
  ["projects", "projects"], ["projetos", "projects"],
  ["contact", "contact"], ["contato", "contact"],
  ["open", "open"], ["abrir", "open"],
  ["theme", "theme"], ["tema", "theme"],
  ["clear", "clear"], ["limpar", "clear"],
]);

/** "open projects" e "open projetos" abrem o mesmo app. */
const appOf: Partial<Record<Command, AppId>> = {
  about: "sobre",
  skills: "tecnologias",
  experience: "experiencia",
  projects: "projetos",
  contact: "contato",
};

function Row({ name, children }: { name: string; children: ReactNode }) {
  return (
    <p className="pl-[2ch] -indent-[2ch]">
      <span className="text-accent">{name}</span>  {children}
    </p>
  );
}

type Entry = { id: number; input: string; output: ReactNode };

export default function Terminal({ profile, ui, onOpen }: {
  profile: Content["profile"];
  ui: Content["ui"];
  onOpen: (app: AppId) => void;
}) {
  const text = ui.terminal;
  const [entries, setEntries] = useState<Entry[]>([]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  /** Quantos comandos para trás as setas estão mostrando. */
  const [recall, setRecall] = useState(0);
  /** O que estava digitado antes de usar as setas. */
  const draft = useRef("");
  const input = useRef<HTMLInputElement>(null);
  const screen = useRef<HTMLDivElement>(null);

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [entries]);

  const execute = (command: Command, argument: string): ReactNode => {
    switch (command) {
      case "help":
        return text.help.map(({ usage, description }) => <Row key={usage} name={usage}>{description}</Row>);
      case "about":
        return (
          <>
            <p>{profile.name}, {profile.role}</p>
            <p>{profile.about}</p>
          </>
        );
      case "skills":
        return profile.skills.map(({ group, items }) => <Row key={group} name={group}>{items.join(", ")}</Row>);
      case "experience":
        return profile.experience.map((job) => (
          <Row key={job.company} name={job.company}>{job.role} ({job.period})</Row>
        ));
      case "projects":
        return profile.projects.map((project) => (
          <Row key={project.title} name={project.title}>{project.description}</Row>
        ));
      case "contact":
        return profile.contacts.map((contact) => (
          <Row key={contact.id} name={contact.label}>
            <a href={contact.url} className="underline underline-offset-2">{contactAddress(contact.url)}</a>
          </Row>
        ));
      case "open": {
        const named = commands.get(argument);
        const app = appIds.find((id) => id === argument || normalize(ui.nav[id]) === argument || (named && appOf[named] === id));
        if (!app) return <Row name={text.openUsage}>{appIds.map((id) => normalize(ui.nav[id])).join(", ")}</Row>;
        onOpen(app);
        return <p>{text.opening} {ui.nav[app]}</p>;
      }
      case "theme": {
        const theme = themeIds.find((id) => id === argument || normalize(ui.themes[id]) === argument);
        if (!theme) return <Row name={text.themeUsage}>{themeIds.map((id) => normalize(ui.themes[id])).join(", ")}</Row>;
        if (input.current) changeTheme(theme, input.current);
        return <p>{ui.themeLabel}: {ui.themes[theme]}</p>;
      }
      case "clear":
        return null;
    }
  };

  const onSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    const typed = value.trim();
    setValue("");
    setRecall(0);
    if (!typed) return;
    setHistory([...history, typed]);

    const [name, ...rest] = typed.split(/\s+/);
    const command = commands.get(normalize(name));
    if (command === "clear") {
      setEntries([]);
      return;
    }
    const output = command
      ? execute(command, normalize(rest.join(" ")))
      : <p>{text.unknown} {name}</p>;
    setEntries([...entries, { id: history.length, input: typed, output }]);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowUp: 1, ArrowDown: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = Math.max(0, Math.min(recall + step, history.length));
    if (next === recall) return;
    if (recall === 0) draft.current = value;
    setRecall(next);
    setValue(next ? history[history.length - next] : draft.current);
  };

  return (
    <div
      ref={screen}
      className="terminal"
      onClick={() => {
        // Clicar em qualquer lugar volta para o campo, menos ao selecionar texto.
        if (window.getSelection()?.isCollapsed) input.current?.focus();
      }}
    >
      <p className="text-muted">{text.welcome}</p>
      <div role="log" className="space-y-2">
        {entries.map((entry) => (
          <div key={entry.id}>
            <p><span aria-hidden className="text-accent">{PROMPT}</span> {entry.input}</p>
            {entry.output}
          </div>
        ))}
      </div>
      <form onSubmit={onSubmit} className="flex gap-[1ch]">
        <span aria-hidden className="shrink-0 text-accent">{PROMPT}</span>
        <input
          ref={input}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={onKeyDown}
          aria-label={text.inputLabel}
          autoCapitalize="none"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent caret-accent outline-none"
        />
      </form>
    </div>
  );
}
