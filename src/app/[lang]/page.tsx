import { notFound } from "next/navigation";
import { isValidLang, type Lang } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";
import DroneHero from "@/components/home/DroneHero";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import ProgramsSection from "@/components/home/ProgramsSection";
import WhyUsSection from "@/components/home/WhyUsSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import KingdomSection from "@/components/home/KingdomSection";
import PartnersSection from "@/components/home/PartnersSection";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isValidLang(raw)) notFound();
  const lang: Lang = raw;

  const { brand, stats, programs, whyUs, projects, techStack, certs, site } =
    SITE_CONTENT;
  const home = site.home;
  const mark = site.common.mark;

  return (
    <div>
      <DroneHero lang={lang} />
      <AboutSection lang={lang} />
      <ServicesSection lang={lang} />
      <ProgramsSection
        lang={lang}
        programs={programs}
        intro={home.programs.intro}
        title={home.programs.title}
        mark={mark}
      />
      <WhyUsSection lang={lang} items={whyUs} title={home.whyUs.title} />
      <ProjectsSection
        lang={lang}
        projects={projects}
        intro={home.projects.intro}
        copy={home.projects}
        mark={mark}
      />
      <KingdomSection
        lang={lang}
        body={brand.kingdom.body}
        stats={stats.slice(0, 5)}
        copy={home.kingdom}
        faces={site.common.faces}
      />
      <PartnersSection
        lang={lang}
        techStack={techStack}
        certs={certs}
        copy={home.partners}
        mark={mark}
      />
    </div>
  );
}
