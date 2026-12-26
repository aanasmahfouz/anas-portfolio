import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isValidLang, localizedPath, type Lang } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";
import { UI } from "@/data/ui";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isValidLang(raw)) notFound();
  const lang: Lang = raw;

  const { projects, site } = SITE_CONTENT;

  return (
    <div>
      <PageHero
        lang={lang}
        crumbs={[{ label: UI.nav.projects[lang] }]}
        eyebrow={UI.nav.projects[lang]}
        title={site.home.projects.title[lang]}
        body={site.home.projects.intro[lang]}
        image={projects[0].cover}
      />

      <section className="isheet isheet-light">
        <div className="isheet-in">
          <div className="prc-grid">
            {projects.map((project, idx) => (
              <Reveal key={project.id} delay={(idx % 2) * 120}>
                <Link
                  href={localizedPath(lang, `/projects/${project.slug}`)}
                  className="prc"
                >
                  <div className="prc-ph">
                    <Image
                      src={project.cover}
                      alt={project.title[lang]}
                      fill
                      sizes="(min-width:1024px) 44vw, 100vw"
                      className="object-cover"
                    />
                    <span className="prc-n font-[family-name:var(--font-latin)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="prc-in">
                    <h2 className="prc-t font-display">{project.title[lang]}</h2>
                    <p className="prc-p">{project.partner[lang]}</p>
                    <div className="prc-stats">
                      {project.stats.map((st) => (
                        <span key={st.label.en}>
                          <b
                            className="font-[family-name:var(--font-latin)]"
                            dir="ltr"
                          >
                            +{st.n}
                          </b>
                          {st.label[lang]}
                        </span>
                      ))}
                    </div>
                    <ul className="pj-tags">
                      {project.tags.map((tag) => (
                        <li key={tag.en}>{tag[lang]}</li>
                      ))}
                    </ul>
                    <span className="pg-go">
                      {UI.cta.viewProject[lang]}
                      <Icon
                        name="square-arrow-right-up"
                        size={18}
                        className="rtl:-scale-x-100"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
