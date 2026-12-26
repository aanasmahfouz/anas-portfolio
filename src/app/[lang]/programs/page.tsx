import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isValidLang, localizedPath, type Lang } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";
import { UI } from "@/data/ui";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";

export default async function ProgramsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isValidLang(raw)) notFound();
  const lang: Lang = raw;

  const { programs, site } = SITE_CONTENT;

  return (
    <div>
      <PageHero
        lang={lang}
        crumbs={[{ label: UI.nav.programs[lang] }]}
        eyebrow={UI.nav.programs[lang]}
        title={site.home.programs.title[lang]}
        body={site.home.programs.intro[lang]}
        image="/media/heroes/programs.webp"
      />

      <section className="isheet isheet-light">
        <div className="isheet-in">
          <div className="pg-grid">
            {programs.map((program, idx) => (
              <Reveal key={program.id} delay={(idx % 2) * 120}>
                <Link
                  href={localizedPath(lang, `/programs/${program.slug}`)}
                  className="pg-card"
                >
                  <div className="pg-ph">
                    <Image
                      src={program.art ?? program.image}
                      alt={program.title[lang]}
                      fill
                      sizes="(min-width:1024px) 22vw, 90vw"
                      className={`object-cover${program.art ? " pg-art" : ""}`}
                    />
                  </div>
                  <div className="pg-info">
                    <span className="pg-n font-[family-name:var(--font-latin)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h2 className="pg-t font-display">{program.title[lang]}</h2>
                    <p className="pg-b">{program.body[lang]}</p>
                    <ul className="pg-topics">
                      {program.topics.map((topic) => (
                        <li key={topic.en}>{topic[lang]}</li>
                      ))}
                    </ul>
                    <span className="pg-go">
                      {UI.cta.viewProgram[lang]}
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
