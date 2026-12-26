import { notFound } from "next/navigation";
import { isValidLang, type Lang } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";
import { UI } from "@/data/ui";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/ui/Reveal";
import CareersForm from "@/components/careers/CareersForm";
import Icon from "@/components/ui/Icon";

export default async function CareersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isValidLang(raw)) notFound();
  const lang: Lang = raw;

  const { engagements, brand } = SITE_CONTENT;

  return (
    <div>
      <PageHero
        lang={lang}
        crumbs={[{ label: UI.nav.careers[lang] }]}
        eyebrow={UI.nav.careers[lang]}
        title={UI.cta.careers[lang]}
        body={brand.kingdom.body[lang]}
        image="/media/heroes/careers.webp"
      />

      <section id="openings" className="isheet isheet-light">
        <div className="isheet-in">
          <div className="jb-list-head">
            <h2 className="jb-h font-display">{UI.careers.openings[lang]}</h2>
          </div>

          <div className="jb-cards mb-14">
            {engagements.map((role, idx) => (
              <Reveal key={role.id} delay={idx * 90} className="jb-card">
                <div className="jb-meta">
                  <span className="jb-dept">{role.dept[lang]}</span>
                  <span>
                    <Icon name="pin" size={14} />
                    {role.location[lang]}
                  </span>
                  <span>
                    <Icon name="case-round" size={14} />
                    {role.type[lang]}
                  </span>
                </div>
                <h3 className="jb-t font-display">{role.title[lang]}</h3>
                <p className="jb-s">{role.summary[lang]}</p>
                <ul className="pj-tags mt-4">
                  {role.responsibilities.map((item) => (
                    <li key={item.en}>{item[lang]}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <div className="ct-grid jb-general">
            <Reveal className="cr-side">
              <h2 className="jb-h font-display">{UI.careers.general[lang]}</h2>
              <p className="sec-desc">{UI.careers.generalBody[lang]}</p>
              <p className="jb-team">
                <b>{brand.name[lang]}</b>
                {brand.role[lang]}
              </p>
            </Reveal>

            <CareersForm lang={lang} />
          </div>
        </div>
      </section>
    </div>
  );
}
