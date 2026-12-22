import type { IconType } from "react-icons";
import { FaAws, FaGithub, FaJava, FaLinkedin } from "react-icons/fa6";
import {
  LuArrowLeftRight,
  LuBot,
  LuBox,
  LuBoxes,
  LuCable,
  LuCodeXml,
  LuInfinity,
  LuKeyRound,
  LuLink,
  LuMail,
  LuSplit,
} from "react-icons/lu";
import {
  SiClaudecode,
  SiCloudflare,
  SiDocker,
  SiExpo,
  SiGithubcopilot,
  SiGrafana,
  SiGraphql,
  SiJsonwebtokens,
  SiKubernetes,
  SiLangchain,
  SiLinux,
  SiModelcontextprotocol,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpentelemetry,
  SiPostgresql,
  SiPython,
  SiRabbitmq,
  SiReact,
  SiReactquery,
  SiRecoil,
  SiRedis,
  SiRedux,
  SiTailwindcss,
  SiTerraform,
  SiTypescript,
  SiVite,
} from "react-icons/si";

// As chaves são os nomes usados em src/content (pt e en).
const techIcons: Record<string, IconType> = {
  AWS: FaAws,
  "APIs REST": LuArrowLeftRight,
  "REST APIs": LuArrowLeftRight,
  "CI/CD": LuInfinity,
  CQRS: LuSplit,
  "Claude Code": SiClaudecode,
  Cloudflare: SiCloudflare,
  Copilot: SiGithubcopilot,
  Docker: SiDocker,
  Expo: SiExpo,
  Grafana: SiGrafana,
  GraphQL: SiGraphql,
  JWT: SiJsonwebtokens,
  Java: FaJava,
  Kubernetes: SiKubernetes,
  LangChain: SiLangchain,
  Linux: SiLinux,
  MCP: SiModelcontextprotocol,
  Microservices: LuBoxes,
  Microsserviços: LuBoxes,
  "Multi-agentes": LuBot,
  "Multi-agents": LuBot,
  MySQL: SiMysql,
  NestJS: SiNestjs,
  "Next.js": SiNextdotjs,
  "Node.js": SiNodedotjs,
  OAuth2: LuKeyRound,
  OpenTelemetry: SiOpentelemetry,
  PostgreSQL: SiPostgresql,
  Python: SiPython,
  RabbitMQ: SiRabbitmq,
  React: SiReact,
  "React Native": SiReact,
  Recoil: SiRecoil,
  Redis: SiRedis,
  Redux: SiRedux,
  "Tailwind CSS": SiTailwindcss,
  "TanStack Query": SiReactquery,
  Terraform: SiTerraform,
  TypeScript: SiTypescript,
  Vite: SiVite,
  WebSockets: LuCable,
  // O Simple Icons não tem o logo do Zustand.
  Zustand: LuBox,
};

const contactIcons: Record<string, IconType> = {
  email: LuMail,
  github: FaGithub,
  linkedin: FaLinkedin,
};

// Os ícones do react-icons já usam currentColor.
export default function TechIcon({ name, className }: { name: string; className?: string }) {
  const Icon = techIcons[name] ?? LuCodeXml;
  return <Icon aria-hidden="true" className={className} />;
}

export function ContactIcon({ id, className }: { id: string; className?: string }) {
  const Icon = contactIcons[id] ?? LuLink;
  return <Icon aria-hidden="true" className={className} />;
}
