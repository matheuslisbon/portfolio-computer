import Image from "next/image";
import { LuArrowUpRight, LuAward, LuFolderOpen, LuGraduationCap, LuLanguages } from "react-icons/lu";
import photo from "@/assets/matheus.jpg";
import TechIcon, { ContactIcon } from "@/components/TechIcon";
import type { Content } from "@/content/portfolio";
import { contactAddress } from "@/lib/contact";
import Tabs from "./Tabs";

/** Conteúdo das janelas, renderizado no servidor. */

type AppProps = Content;

function TechList({ items }: { items: string[] }) {
  if (items.length === 0) return null;

  return (
    <ul className="mt-3 flex flex-wrap gap-1.5 text-[0.86em]">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-1.5 rounded-md border border-line px-1.5 py-0.5">
          <TechIcon name={item} className="size-3.5 text-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function About({ profile, ui }: AppProps) {
  const facts = [
    { Icon: LuGraduationCap, title: ui.educationTitle, text: profile.education },
    { Icon: LuAward, title: ui.certificationsTitle, text: profile.certifications.join(", ") },
    { Icon: LuLanguages, title: ui.languagesTitle, text: profile.languages },
  ];

  return (
    <div className="p-5">
      <div className="flex items-center gap-4">
        <div className="size-24 shrink-0 overflow-hidden rounded-2xl border border-line">
          <Image
            src={photo}
            alt={ui.photoAlt}
            sizes="140px"
            placeholder="blur"
            className="size-full origin-[46%_12%] scale-140 object-cover"
          />
        </div>
        <div>
          <p className="text-2xl leading-tight font-bold">{profile.name}</p>
          <p className="mt-0.5 text-accent">{profile.role}</p>
        </div>
      </div>
      <p className="mt-4 text-pretty">{profile.about}</p>
      <dl className="mt-4 space-y-3 border-t border-line pt-4">
        {facts.map(({ Icon, title, text }) => (
          <div key={title} className="grid grid-cols-[auto_1fr] gap-x-3">
            <dt className="contents font-semibold">
              <Icon aria-hidden className="mt-0.5 size-5 text-accent" />
              {title}
            </dt>
            <dd className="col-start-2 text-muted">{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Skills({ profile, ui }: AppProps) {
  return (
    <Tabs
      label={ui.nav.tecnologias}
      items={profile.skills.map(({ group, items }) => ({
        title: group,
        content: (
          <ul className="grid grid-cols-3 gap-x-2 gap-y-5 px-3 py-5 text-center text-[0.86em] @2xl:grid-cols-5">
            {items.map((item) => (
              <li key={item} className="group flex flex-col items-center gap-2.5">
                <TechIcon name={item} className="size-11 text-accent transition-transform group-hover:scale-112" />
                {item}
              </li>
            ))}
          </ul>
        ),
      }))}
    />
  );
}

export function Experience({ profile, ui }: AppProps) {
  return (
    <Tabs
      list
      label={ui.nav.experiencia}
      items={profile.experience.map((job) => ({
        title: job.company,
        subtitle: job.period,
        content: (
          <article className="p-5">
            <h3 className="text-[1.25em] leading-tight font-semibold">{job.role}</h3>
            <p className="mt-1 text-muted">{job.company} · {job.period} · {job.location}</p>
            <p className="mt-3 text-pretty">{job.description}</p>
            {job.highlights.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-muted marker:text-accent">
                {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            )}
            <TechList items={job.stack} />
          </article>
        ),
      }))}
    />
  );
}

export function Projects({ profile }: AppProps) {
  return (
    <ul className="divide-y divide-line px-5">
      {profile.projects.map((project) => (
        <li key={project.title} className="flex gap-4 py-5">
          <LuFolderOpen aria-hidden className="size-9 shrink-0 text-accent" />
          <div>
            <h3 className="text-[1.25em] leading-tight font-semibold">
              {project.url ? (
                <a href={project.url} className="inline-flex items-center gap-1 underline-offset-4 hover:underline">
                  {project.title}
                  <LuArrowUpRight aria-hidden className="text-accent" />
                </a>
              ) : (
                project.title
              )}
            </h3>
            <p className="mt-1.5 text-pretty text-muted">{project.description}</p>
            <TechList items={project.stack} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Contact({ profile, ui }: AppProps) {
  return (
    <div className="p-5">
      <p className="text-pretty text-muted">{ui.contactText}</p>
      <ul className="mt-4 space-y-2">
        {profile.contacts.map((contact) => (
          <li key={contact.id}>
            <a
              href={contact.url}
              className="group flex items-center gap-3.5 rounded-xl border border-line px-4 py-3 transition-colors hover:border-accent hover:bg-accent/10"
            >
              <ContactIcon id={contact.id} className="size-6 shrink-0 text-accent" />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{contact.label}</span>
                <span className="block text-muted wrap-anywhere">{contactAddress(contact.url)}</span>
              </span>
              <LuArrowUpRight aria-hidden className="size-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
