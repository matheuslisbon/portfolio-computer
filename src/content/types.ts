import type { AppId } from "@/lib/apps";
import type { ThemeId } from "@/lib/themes";

export type ContactId = "email" | "github" | "linkedin";

export type Content = {
  htmlLang: "pt-BR" | "en";
  profile: {
    name: string;
    role: string;
    tagline: string;
    about: string;
    skills: { group: string; items: string[] }[];
    education: string;
    certifications: string[];
    languages: string;
    experience: {
      role: string;
      company: string;
      period: string;
      location: string;
      description: string;
      highlights: string[];
      stack: string[];
    }[];
    projects: { title: string; description: string; url: string; stack: string[] }[];
    contacts: { id: ContactId; label: string; url: string }[];
  };
  ui: {
    /** Nome dos apps nos ícones e no título das janelas. */
    nav: Record<AppId, string>;
    heroCta: string;
    heroContact: string;
    startHint: string;
    photoAlt: string;
    notFound: string;
    backHome: string;
    /** Textos da tela de início, na ordem. */
    boot: string[];
    educationTitle: string;
    certificationsTitle: string;
    languagesTitle: string;
    contactText: string;
    themeLabel: string;
    languageLabel: string;
    themes: Record<ThemeId, string>;
    appsLabel: string;
    taskbarLabel: string;
    showDesktop: string;
    settingsLabel: string;
    window: { minimize: string; maximize: string; restore: string; close: string };
    terminal: {
      welcome: string;
      inputLabel: string;
      unknown: string;
      opening: string;
      openUsage: string;
      themeUsage: string;
      help: { usage: string; description: string }[];
    };
  };
};
