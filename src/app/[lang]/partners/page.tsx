import Image from "next/image";
import { notFound } from "next/navigation";
import { isValidLang, type Lang } from "@/lib/i18n";
import { SITE_CONTENT, type TechBadge } from "@/data/content";
import { UI } from "@/data/ui";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";

const GROUPS: TechBadge["group"][] = ["gov", "found", "edu", "cos"];

export default async function PartnersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isValidLang(raw)) notFound();
  const lang: Lang = raw;

  const { techStack, certs, site } = SITE_CONTENT;
  const pCopy = site.home.partners;

  return (
    <div>
      <PageHero
        lang={lang}
        crumbs={[{ label: UI.nav.partners[lang] }]}
        eyebrow={UI.nav.partners[lang]}
        title={`${pCopy.count} ${pCopy.title[lang]}`}
        body={pCopy.intro[lang]}
        image="/media/heroes/partners.webp"
      />

      <section className="isheet isheet-light">
        <div className="isheet-in">
          {GROUPS.map((groupKey) => {
            const items = techStack.filter((item) => item.group === groupKey);
            return (
              <div key={groupKey} className="lg-group">
                <h2 className="lg-h font-display">
                  <span className="lg-name">
                    {UI.inner.groups[groupKey][lang]}
                  </span>
                  <span className="lg-n font-[family-name:var(--font-latin)]">
                    {items.length}
                  </span>
                </h2>
                <div className="lg-grid">
                  {items.map((item, idx) => (
                    <Reveal
                      key={item.id}
                      delay={(idx % 6) * 50}
                      className="pt-logo"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={item.width}
                        height={item.height}
                        unoptimized
                        className="object-contain"
                        style={{
                          width: `${item.width}px`,
                          height: `${item.height}px`,
                        }}
                      />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="isheet isheet-light">
        <div className="isheet-in">
          <div className="ish-head">
            <div>
              <div className="aw-eyebrow">
                <Image
                  src={site.common.mark}
                  alt=""
                  width={16}
                  height={20}
                  unoptimized
                />
                {UI.labels.certifications[lang]}
              </div>
              <h2 className="ish-title font-display">
                {UI.labels.certifications[lang]}
              </h2>
            </div>
          </div>

          <div className="pt-grid">
            {certs.map((cert) => (
              <figure key={cert.id} className="pt-cert">
                <div className="pt-doc">
                  <Image
                    src={cert.image}
                    alt={cert.alt}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <figcaption className="pt-cap">
                  <span className="pt-cap-ico">
                    <Icon name={cert.icon} size={20} />
                  </span>
                  <span className="pt-cap-t" dir="auto">
                    {cert.eyebrow && <small>{cert.eyebrow[lang]}</small>}
                    {cert.title[lang]}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
