import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { isValidLang, localizedPath, type Lang } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";
import { UI } from "@/data/ui";
import CtaButton from "@/components/ui/CtaButton";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";

const TINTS = ["#702bf7", "#0b8ef7", "#04c2fd", "#a54eff", "#7961f7", "#0cdcf6"];

export function generateStaticParams() {
  return SITE_CONTENT.programs.map((p) => ({ slug: p.slug }));
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: raw, slug } = await params;
  if (!isValidLang(raw)) notFound();
  const lang: Lang = raw;

  const idx = SITE_CONTENT.programs.findIndex((p) => p.slug === slug);
  if (idx < 0) notFound();
  const program = SITE_CONTENT.programs[idx];
  const { brand, site, projects, programs } = SITE_CONTENT;
  const related = projects.filter((p) => program.relatedProjects.includes(p.slug));
  const morePrograms = programs.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <div>
      <section className="fh fh-lens">
        <div className="fh-photo" aria-hidden="true">
          <img className="fh-base" src={program.heroImage} alt="" />
          <div className="fh-lit">
            <img src={program.heroImage} alt="" />
          </div>
        </div>
        <i className="fh-ring" aria-hidden="true" />
        <div className="rv-word-wrap fh-word-wrap" aria-hidden="true">
          <span
            className="rv-word nv-serif"
            style={{ "--n": program.heroWord[lang].length } as CSSProperties}
          >
            {program.heroWord[lang]}
          </span>
        </div>
        <div
          className="rv-gauge font-[family-name:var(--font-latin)]"
          dir="ltr"
          aria-hidden="true"
        >
          {program.heroGauge}
          <i />
          <b>100</b>%
        </div>
        <div className="rh-shade" aria-hidden="true" />
        <div className="rh-copy">
          <nav className="ph-crumbs" aria-label="breadcrumb">
            <Link href={localizedPath(lang)}>{UI.nav.home[lang]}</Link>
            <span>
              <i aria-hidden="true">/</i>
              <Link href={localizedPath(lang, "/programs")}>
                {UI.nav.programs[lang]}
              </Link>
            </span>
            <span>
              <i aria-hidden="true">/</i>
              <b>{program.title[lang]}</b>
            </span>
          </nav>

          <div className="aw-eyebrow">
            <Image
              src={site.common.mark}
              alt=""
              width={16}
              height={20}
              unoptimized
            />
            {UI.nav.programs[lang]} · {String(idx + 1).padStart(2, "0")}
          </div>

          <h1 className="rh-title font-display">{program.title[lang]}</h1>
          <p className="rh-body">{program.body[lang]}</p>

          <div className="ph-acts">
            <CtaButton href={localizedPath(lang, "/contact")} tone="cyan">
              {UI.cta.contact[lang]}
            </CtaButton>
            <CtaButton
              href={brand.whatsappHref}
              tone="glass"
              external
              icon="whatsapp"
            >
              {UI.cta.whatsapp[lang]}
            </CtaButton>
          </div>
        </div>
      </section>

      <section className="isheet isheet-light">
        <div className="isheet-in pb-topics">
          <div className="pb-head">
            <div className="aw-eyebrow">
              <Image
                src={site.common.mark}
                alt=""
                width={16}
                height={20}
                unoptimized
              />
              {program.title[lang]}
            </div>
            <h2 className="pb-title font-display">{UI.inner.topics[lang]}</h2>
          </div>

          <div className="pb-split">
            <div className="pb-photo-col">
              <Reveal className="pb-photo">
                <Image
                  src={program.image}
                  alt={program.title[lang]}
                  fill
                  sizes="(min-width:1024px) 36vw, 100vw"
                  className="object-cover"
                />
                <span className="pb-photo-tag">
                  <b className="font-[family-name:var(--font-latin)]">
                    {program.topics.length}
                  </b>{" "}
                  {UI.units.topics[lang]}
                </span>
              </Reveal>
            </div>

            <ul className="pb-topics-list">
              {program.topics.map((topic, tIdx) => (
                <Reveal
                  key={topic.en}
                  as="li"
                  delay={(tIdx % 2) * 90}
                  className="pb-topic"
                  style={
                    { "--tint": TINTS[tIdx % TINTS.length] } as CSSProperties
                  }
                >
                  <span className="pb-ico">
                    <Icon name={topic.icon} size={26} />
                  </span>
                  <span className="pb-t">
                    <b className="font-display">{topic[lang]}</b>
                    <small dir="ltr">{topic.en}</small>
                  </span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="isheet isheet-night">
        <div className="isheet-in pb-way">
          <div className="aw-eyebrow">
            <Image
              src={site.common.mark}
              alt=""
              width={16}
              height={20}
              unoptimized
            />
            {UI.inner.how[lang]}
          </div>
          <ul className="pb-way-list">
            {program.delivery.map((way, wIdx) => (
              <Reveal
                key={way.text.en}
                as="li"
                delay={wIdx * 90}
                className="pb-way-item"
              >
                <span className="pb-way-ico">
                  <Icon name={way.icon} size={28} />
                </span>
                <p className="font-display">{way.text[lang]}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {related.length > 0 && (
        <section className="isheet isheet-light">
          <div className="isheet-in pb-rel">
            <div className="pb-head">
              <div className="aw-eyebrow">
                <Image
                  src={site.common.mark}
                  alt=""
                  width={16}
                  height={20}
                  unoptimized
                />
                {UI.inner.fromProjects[lang]}
              </div>
            </div>
            <div className="pb-rel-list">
              {related.map((proj, rIdx) => (
                <Link
                  key={proj.id}
                  href={localizedPath(lang, `/projects/${proj.slug}`)}
                  className="prc prc-wide"
                >
                  <div className="prc-ph">
                    <Image
                      src={proj.cover}
                      alt={proj.title[lang]}
                      fill
                      sizes="(min-width:1024px) 45vw, 100vw"
                      className="object-cover"
                    />
                    <span className="prc-n font-[family-name:var(--font-latin)]">
                      {String(rIdx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="prc-in">
                    <h3 className="prc-t font-display">{proj.title[lang]}</h3>
                    <p className="prc-p">{proj.partner[lang]}</p>
                    <div className="prc-stats">
                      {proj.stats.map((st) => (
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
                      {proj.tags.map((t) => (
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
      )}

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
                {UI.inner.morePrograms[lang]}
              </div>
              <h2 className="ish-title font-display">
                {UI.labels.programs[lang]}
              </h2>
            </div>
            <CtaButton
              href={localizedPath(lang, "/programs")}
              count={programs.length}
            >
              {UI.cta.allPrograms[lang]}
            </CtaButton>
          </div>

          <div className="pg-grid">
            {morePrograms.map((prog, mIdx) => (
              <Link
                key={prog.id}
                href={localizedPath(lang, `/programs/${prog.slug}`)}
                className="pg-card"
              >
                <div className="pg-ph">
                  <Image
                    src={prog.art ?? prog.image}
                    alt={prog.title[lang]}
                    fill
                    sizes="(min-width:1024px) 22vw, 90vw"
                    className={`object-cover${prog.art ? " pg-art" : ""}`}
                  />
                </div>
                <div className="pg-info">
                  <span className="pg-n font-[family-name:var(--font-latin)]">
                    {String(mIdx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="pg-t font-display">{prog.title[lang]}</h3>
                  <p className="pg-b">{prog.body[lang]}</p>
                  <ul className="pg-topics">
                    {prog.topics.map((t) => (
                      <li key={t.en}>{t[lang]}</li>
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
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
