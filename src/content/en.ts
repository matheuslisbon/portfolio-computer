import { shared } from "./shared";
import type { Content } from "./types";

export const en: Content = {
  htmlLang: "en",
  profile: {
    name: shared.name,
    role: "Mid-Level Java Backend Developer",
    tagline:
      "5+ years building software: backend, microservices, and web and mobile applications for international products.",
    about:
      "I work with Java backends, high-volume databases, CQRS and Graph API integration, with a focus on observability using Grafana and OpenTelemetry. I also build microservices, web and mobile applications, and AI solutions. I live in Recife, Brazil.",
    skills: [
      {
        group: "Backend",
        items: ["Java", "Node.js", "NestJS", "Python", "Microservices", "CQRS", "REST APIs", "GraphQL", "WebSockets", "RabbitMQ"],
      },
      { group: "Frontend and mobile", items: shared.frontendSkills },
      { group: "Cloud and data", items: shared.cloudSkills },
      {
        group: "AI and observability",
        items: ["LangChain", "MCP", "Multi-agents", "Claude Code", "Copilot", "Grafana", "OpenTelemetry"],
      },
    ],
    education: "Bachelor of Science in Computer Science, UniFBV (2024 — 2028)",
    certifications: shared.certifications,
    languages: "Portuguese (native) and English (B1)",
    experience: [
      {
        ...shared.jobs.bemax,
        role: "Mid-Level Fullstack Developer",
        location: "Texas, USA (remote)",
        description:
          "Microservices in Node.js, NestJS and TypeScript, apps published on the App Store and Google Play, and AI solutions with LangChain, multi-agents and MCP.",
        highlights: [
          "Automated critical platform workflows with AI",
          "Integrated REST APIs and authentication with OAuth2 and JWT",
          "Managed state with Redux, Zustand and Recoil",
        ],
        stack: ["Node.js", "NestJS", "TypeScript", "Microservices", "React Native", "Expo", "LangChain", "Multi-agents", "MCP", "REST APIs", "OAuth2", "JWT", "Redux", "Zustand", "Recoil"],
      },
      {
        ...shared.jobs.silvia,
        role: "CTO and Co-founder",
        location: "Recife, Brazil",
        description: "Architecture and infrastructure for a healthcare document automation startup.",
        highlights: [
          "Designed the platform with microservices and LangChain",
          "Integrated clinical systems",
          "Reduced documentation overhead",
        ],
        stack: ["Microservices", "LangChain"],
      },
      {
        ...shared.jobs.amodev,
        role: "Mid-Level Fullstack Developer",
        location: "São Paulo, Brazil (remote)",
        description:
          "Web applications with React, Next.js and Node.js, REST APIs, and integration with payment gateways and cloud services.",
        highlights: ["Automated processes to optimize internal systems"],
        stack: ["React", "Next.js", "Node.js", "REST APIs"],
      },
    ],
    projects: [
      {
        title: "Silvia",
        description:
          "Healthcare document automation platform built with microservices and LangChain, integrated with clinical systems.",
        url: "",
        stack: ["Microservices", "LangChain"],
      },
      {
        title: "Hackathons",
        description: "HackaHealth, Porto Digital Hackathon and Hacker Cidadão (Emprel).",
        url: "",
        stack: [],
      },
    ],
    contacts: [
      { id: "email", label: "Email", url: shared.urls.email },
      { id: "github", label: "GitHub", url: shared.urls.github },
      { id: "linkedin", label: "LinkedIn", url: shared.urls.linkedin },
    ],
  },
  ui: {
    nav: {
      sobre: "About",
      tecnologias: "Skills",
      experiencia: "Experience",
      projetos: "Projects",
      contato: "Contact",
      terminal: "Terminal",
    },
    heroCta: "View experience",
    heroContact: "Get in touch",
    notFound: "Page not found",
    backHome: "Back to the desktop",
    photoAlt: "Photo of Matheus Eduardo",
    boot: ["Starting", "Opening the desktop", "Welcome"],
    startHint: "To get started, open one of the icons.",
    educationTitle: "Education",
    certificationsTitle: "Certifications",
    languagesTitle: "Languages",
    contactText: "To reach me, send an email or a message on LinkedIn.",
    themeLabel: "Theme",
    languageLabel: "Language",
    themes: { nebula: "Nebula", aurora: "Aurora", sunset: "Sunset", black: "Black", light: "Light" },
    appsLabel: "Desktop",
    taskbarLabel: "Taskbar",
    showDesktop: "Show desktop",
    settingsLabel: "Theme, language and clock",
    window: { minimize: "Minimize", maximize: "Maximize", restore: "Restore", close: "Close" },
    terminal: {
      welcome: "Type help and press Enter to see the commands.",
      inputLabel: "Command",
      unknown: "Command not found. Type help to see the list:",
      opening: "Opening",
      openUsage: "open <app>",
      themeUsage: "theme <name>",
      help: [
        { usage: "about", description: "who I am" },
        { usage: "skills", description: "technologies by area" },
        { usage: "experience", description: "companies and roles" },
        { usage: "projects", description: "projects" },
        { usage: "contact", description: "email and social profiles" },
        { usage: "open <app>", description: "opens an app, like open contact" },
        { usage: "theme <name>", description: "changes the theme, like theme aurora" },
        { usage: "clear", description: "clears the terminal" },
      ],
    },
  },
};
