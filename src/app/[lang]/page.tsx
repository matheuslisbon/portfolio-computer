import { notFound } from "next/navigation";
import { About, Contact, Experience, Projects, Skills } from "@/components/os/apps";
import Desktop from "@/components/os/Desktop";
import Hero from "@/components/os/Hero";
import { getContent, hasLocale } from "@/content/portfolio";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const content = getContent(lang);
  const { profile, ui } = content;

  return (
    <Desktop
      locale={lang}
      content={content}
      hero={<Hero profile={profile} ui={ui} />}
      apps={{
        sobre: <About {...content} />,
        tecnologias: <Skills {...content} />,
        experiencia: <Experience {...content} />,
        projetos: <Projects {...content} />,
        contato: <Contact {...content} />,
      }}
    />
  );
}
