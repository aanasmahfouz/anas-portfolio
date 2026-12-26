import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isValidLang, localizedPath, type Lang } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";
import { UI } from "@/data/ui";
import PageHero from "@/components/shared/PageHero";
import CtaButton from "@/components/ui/CtaButton";
import Reveal from "@/components/ui/Reveal";
import CountUp from "@/components/ui/CountUp";
import Icon from "@/components/ui/Icon";

export function generateStaticParams() {
  return SITE_CONTENT.projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: raw, slug } = await params;
  if (!isValidLang(raw)) notFound();
  const lang: Lang = raw;

  const idx = SITE_CONTENT.projects.findIndex((p) => p.slug === slug);
  if (idx < 0) notFound();
  const project = SITE_CONTENT.projects[idx];
  const relatedProgram = SITE_CONTENT.programs.find(
    (p) => p.slug === project.relatedProgram
  );
  const moreProjects = SITE_CONTENT.projects
    .filter((p) => p.slug !== slug)
    .slice(0, 2);
  const { site } = SITE_CONTENT;

  return (
    <div>
      <PageHero
        lang={lang}
        crumbs={[
          {
            label: UI.nav.projects[lang],
            href: localizedPath(lang, "/projects"),
          },
          { label: project.title[lang] },
        ]}
        eyebrow={`${UI.nav.projects[lang]} · ${String(idx + 1).padStart(2, "0")}`}
        title={project.title[lang]}
        body={project.summary[lang]}
        image={project.cover}
        actions={
          <>
            <CtaButton href={localizedPath(lang, "/contact")} tone="cyan">
              {UI.cta.contact[lang]}
            </CtaButton>
            {project.liveUrl && (
              <CtaButton href={project.liveUrl} tone="glass" external>
                {project.repoLabel[lang]}
              </CtaButton>
            )}
          </>
        }
      />

      <section className="isheet isheet-light">
        <div className="isheet-in pjd">
          <div className="pjd-grid">
            <Reveal className="pjd-photo">
              <Image
                src={project.cover}
                alt={project.title[lang]}
                fill
                sizes="(min-width:1024px) 52vw, 100vw"
                className="object-cover"
              />
            </Reveal>

            <Reveal delay={120} className="pjd-card">
              <div className="aw-eyebrow">
                <Image
                  src={site.common.mark}
                  alt=""
                  width={16}
                  height={20}
                  unoptimized
                />
                {UI.inner.glance[lang]}
              </div>

              <div className="pjd-block">
                <span className="pjd-k">{UI.inner.partner[lang]}</span>
                <p className="pjd-partner font-display">
                  {project.partner[lang]}
                </p>
              </div>

              <div className="pjd-figs">
                {project.stats.map((st) => (
                  <div key={st.label.en} className="pjd-fig">
                    <b
                      className="font-[family-name:var(--font-latin)]"
                      dir="ltr"
                    >
                      <CountUp to={st.n} prefix="+" />
                    </b>
                    <span>{st.label[lang]}</span>
                  </div>
                ))}
              </div>

              <div className="pjd-block">
                <span className="pjd-k">{UI.inner.focus[lang]}</span>
                <ul className="pjd-focus">
                  {project.tags.map((tag) => (
                    <li key={tag.en}>
                      <span>
                        <Icon name="code-square" size={20} />
                      </span>
                      {tag[lang]}
                    </li>
                  ))}
                </ul>
              </div>

              {relatedProgram && (
                <div className="pjd-block">
                  <span className="pjd-k">{UI.inner.relatedProgram[lang]}</span>
                  <div className="pjd-progs">
                    <Link
                      href={localizedPath(
                        lang,
                        `/programs/${relatedProgram.slug}`
                      )}
                      className="pjd-prog"
                    >
                      {relatedProgram.title[lang]}
                      <Icon
                        name="square-arrow-right-up"
                        size={18}
                        className="rtl:-scale-x-100"
                      />
                    </Link>
                  </div>
                </div>
              )}
            </Reveal>
          </div>

          <div className="mt-12">
            <ul className="tp-grid">
              {project.highlights.map((hl, hIdx) => (
                <Reveal
                  key={hIdx}
                  as="li"
                  delay={(hIdx % 2) * 90}
                  className="tp"
                >
                  <span className="sv-ico">
                    <Icon name="check-circle" size={22} />
                  </span>
                  <p className="m-0 text-[15px] leading-[1.85] text-[#312a71]">
                    {hl[lang]}
                  </p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="isheet isheet-light">
        <div className="isheet-in pjd-gal-wrap">
          <div className="aw-eyebrow">
            <Image
              src={site.common.mark}
              alt=""
              width={16}
              height={20}
              unoptimized
            />
            {project.title[lang]}
          </div>
          <h2 className="ish-title font-display">{UI.inner.gallery[lang]}</h2>
          <div className="pjd-gal pjd-gal-3">
            {project.gallery.slice(1, 4).map((src, gIdx) => (
              <Reveal key={src} delay={gIdx * 90} className="gal-ph">
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 30vw, 100vw"
                  className="object-cover"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="isheet isheet-light sh-more">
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
                {UI.inner.moreProjects[lang]}
              </div>
              <h2 className="ish-title font-display">
                {UI.labels.projects[lang]}
              </h2>
            </div>
            <CtaButton href={localizedPath(lang, "/projects")}>
              {UI.cta.allProjects[lang]}
            </CtaButton>
          </div>
          <div className="prc-grid">
            {moreProjects.map((other, mIdx) => (
              <Link
                key={other.id}
                href={localizedPath(lang, `/projects/${other.slug}`)}
                className="prc"
              >
                <div className="prc-ph">
                  <Image
                    src={other.cover}
                    alt={other.title[lang]}
                    fill
                    sizes="(min-width:1024px) 44vw, 100vw"
                    className="object-cover"
                  />
                  <span className="prc-n font-[family-name:var(--font-latin)]">
                    {String(mIdx + 2).padStart(2, "0")}
                  </span>
                </div>
                <div className="prc-in">
                  <h3 className="prc-t font-display">{other.title[lang]}</h3>
                  <p className="prc-p">{other.partner[lang]}</p>
                  <div className="prc-stats">
                    {other.stats.map((st) => (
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
                    {other.tags.map((t) => (
                      <li key={t.en}>{t[lang]}</li>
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
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
