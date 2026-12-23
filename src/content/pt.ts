import { shared } from "./shared";
import type { Content } from "./types";

export const pt: Content = {
  htmlLang: "pt-BR",
  profile: {
    name: shared.name,
    role: "Desenvolvedor Backend Java Pleno",
    tagline:
      "Mais de 5 anos desenvolvendo software: backend, microsserviços e aplicações web e mobile para produtos internacionais.",
    about:
      "Trabalho com backend Java, bancos de dados de alto volume, CQRS e integração com Graph API, com foco em observabilidade usando Grafana e OpenTelemetry. Também desenvolvo microsserviços, aplicações web e mobile e soluções de IA. Moro em Recife, PE.",
    skills: [
      {
        group: "Backend",
        items: ["Java", "Node.js", "NestJS", "Python", "Microsserviços", "CQRS", "APIs REST", "GraphQL", "WebSockets", "RabbitMQ"],
      },
      { group: "Frontend e mobile", items: shared.frontendSkills },
      { group: "Cloud e dados", items: shared.cloudSkills },
      {
        group: "IA e observabilidade",
        items: ["LangChain", "MCP", "Multi-agentes", "Claude Code", "Copilot", "Grafana", "OpenTelemetry"],
      },
    ],
    education: "Bacharelado em Ciências da Computação, UniFBV (2024 — 2028)",
    certifications: shared.certifications,
    languages: "Português (nativo) e inglês (B1)",
    experience: [
      {
        ...shared.jobs.bemax,
        role: "Desenvolvedor Fullstack Pleno",
        location: "Texas, EUA (remoto)",
        description:
          "Microsserviços em Node.js, NestJS e TypeScript, apps publicados na App Store e no Google Play e soluções de IA com LangChain, multi-agentes e MCP.",
        highlights: [
          "Automação de fluxos críticos da plataforma com IA",
          "Integração de APIs REST e autenticação com OAuth2 e JWT",
          "Gerenciamento de estado com Redux, Zustand e Recoil",
        ],
        stack: ["Node.js", "NestJS", "TypeScript", "Microsserviços", "React Native", "Expo", "LangChain", "Multi-agentes", "MCP", "APIs REST", "OAuth2", "JWT", "Redux", "Zustand", "Recoil"],
      },
      {
        ...shared.jobs.silvia,
        role: "CTO e Cofundador",
        location: "Recife, PE",
        description: "Arquitetura e infraestrutura de uma startup de automação de documentos em saúde.",
        highlights: [
          "Plataforma projetada com microsserviços e LangChain",
          "Integração com sistemas clínicos",
          "Redução do tempo de documentação",
        ],
        stack: ["Microsserviços", "LangChain"],
      },
      {
        ...shared.jobs.amodev,
        role: "Desenvolvedor Fullstack Pleno",
        location: "São Paulo, SP (remoto)",
        description:
          "Aplicações web com React, Next.js e Node.js, APIs REST e integração com gateways de pagamento e serviços em nuvem.",
        highlights: ["Automação de processos para otimizar sistemas internos"],
        stack: ["React", "Next.js", "Node.js", "APIs REST"],
      },
    ],
    projects: [
      {
        title: "Silvia",
        description:
          "Plataforma de automação documental em saúde com microsserviços e LangChain, integrada a sistemas clínicos.",
        url: "",
        stack: ["Microsserviços", "LangChain"],
      },
      {
        title: "Hackathons",
        description: "HackaHealth, Hackathon Porto Digital e Hacker Cidadão (Emprel).",
        url: "",
        stack: [],
      },
    ],
    contacts: [
      { id: "email", label: "E-mail", url: shared.urls.email },
      { id: "github", label: "GitHub", url: shared.urls.github },
      { id: "linkedin", label: "LinkedIn", url: shared.urls.linkedin },
    ],
  },
  ui: {
    nav: {
      sobre: "Sobre",
      tecnologias: "Tecnologias",
      experiencia: "Experiência",
      projetos: "Projetos",
      contato: "Contato",
      terminal: "Terminal",
    },
    heroCta: "Ver experiência",
    heroContact: "Entrar em contato",
    notFound: "Página não encontrada",
    backHome: "Voltar para a área de trabalho",
    photoAlt: "Foto de Matheus Eduardo",
    boot: ["Iniciando", "Abrindo a área de trabalho", "Boas-vindas"],
    startHint: "Para começar, abra um dos ícones.",
    educationTitle: "Formação",
    certificationsTitle: "Certificações",
    languagesTitle: "Idiomas",
    contactText: "Para falar comigo, mande um e‑mail ou uma mensagem no LinkedIn.",
    themeLabel: "Tema",
    languageLabel: "Idioma",
    themes: { nebula: "Nebulosa", aurora: "Aurora", sunset: "Pôr do sol", black: "Preto", light: "Claro" },
    appsLabel: "Área de trabalho",
    taskbarLabel: "Barra de tarefas",
    showDesktop: "Mostrar a área de trabalho",
    settingsLabel: "Tema, idioma e relógio",
    window: { minimize: "Minimizar", maximize: "Maximizar", restore: "Restaurar", close: "Fechar" },
    terminal: {
      welcome: "Digite help e aperte Enter para ver os comandos.",
      inputLabel: "Comando",
      unknown: "Comando não encontrado. Digite help para ver a lista:",
      opening: "Abrindo",
      openUsage: "open <app>",
      themeUsage: "theme <nome>",
      help: [
        { usage: "sobre", description: "quem eu sou" },
        { usage: "skills", description: "tecnologias por área" },
        { usage: "experience", description: "empresas e cargos" },
        { usage: "projects", description: "projetos" },
        { usage: "contact", description: "e-mail e redes" },
        { usage: "open <app>", description: "abre um app, como open contato" },
        { usage: "theme <nome>", description: "troca o tema, como theme aurora" },
        { usage: "clear", description: "limpa o terminal" },
      ],
    },
  },
};
