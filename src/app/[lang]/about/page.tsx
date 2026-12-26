import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isValidLang, localizedPath, type Lang } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";
import { UI } from "@/data/ui";
import AboutHeroFilm from "@/components/about/AboutHeroFilm";
import Reveal from "@/components/ui/Reveal";
import CountUp from "@/components/ui/CountUp";
import Icon from "@/components/ui/Icon";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isValidLang(raw)) notFound();
  const lang: Lang = raw;

  const { brand, stats, values, projects, certs, site } = SITE_CONTENT;
  const overviewParts = brand.overview[lang].split(/(?<=\.)\s/);
  const firstSentence = overviewParts[0];
  const restOverview = overviewParts.slice(1).join(" ");

  const reelItems = projects.flatMap((p) =>
    p.gallery.slice(0, 2).map((img) => ({
      slug: p.slug,
      title: p.title[lang],
      image: img,
    }))
  );

  return (
    <div>
      <AboutHeroFilm
        photos={site.common.aboutPhotos}
        mark={site.common.mark}
        crumbs={{
          home: { href: localizedPath(lang), name: UI.nav.home[lang] },
          here: UI.nav.about[lang],
        }}
        label={UI.nav.about[lang]}
        line={brand.tagline[lang]}
        nameParts={[
          brand.nameStory.parts[0][lang],
          brand.nameStory.parts[1][lang],
          brand.name[lang],
        ]}
        nameNote={brand.nameStory.note[lang]}
        meta={[
          { icon: "calendar", text: brand.degree[lang] },
          { icon: "pin", text: brand.city[lang] },
        ]}
      />

      <section className="ab-sheet">
        <div className="ab-founded">
          <div className="ab-yearcol">
            <Reveal className="ab-year font-[family-name:var(--font-latin)]">
              {brand.graduation}
            </Reveal>
            <Reveal delay={150} className="ab-lockup">
              <Image
                src={site.common.logo.color}
                alt={brand.name[lang]}
                width={180}
                height={46}
                unoptimized
                className="ab-neor"
              />
              <i aria-hidden="true" />
              <Image
                src="/media/certs/marks/meta-cert.svg"
                alt="Meta Front-End Developer Certificate"
                width={90}
                height={90}
                unoptimized
                className="ab-v2030"
              />
            </Reveal>
          </div>

          <div className="ab-story">
            <Reveal>
              <div className="aw-eyebrow">
                <Image
                  src={site.common.mark}
                  alt=""
                  width={16}
                  height={20}
                  unoptimized
                />
                {UI.labels.overview[lang]}
              </div>
            </Reveal>
            <Reveal delay={100}>
              <p className="ab-first font-display">{firstSentence}</p>
            </Reveal>
            {restOverview && (
              <Reveal delay={180}>
                <p className="ab-rest">{restOverview}</p>
              </Reveal>
            )}
            <Reveal delay={240}>
              <p className="ab-rest mt-4">
                <strong>{brand.university[lang]}</strong> — {brand.degree[lang]} ·{" "}
                {brand.certification[lang]}
              </p>
            </Reveal>
          </div>
        </div>

        <div className="ab-reel" aria-label={UI.labels.projects[lang]}>
          <div className="ab-reel-track">
            {reelItems.map((item, idx) => (
              <Link
                key={`a-${item.slug}-${idx}`}
                href={localizedPath(lang, `/projects/${item.slug}`)}
                className="ab-reel-ph"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="280px"
                  className="object-cover"
                />
                <span>{item.title}</span>
              </Link>
            ))}
            {reelItems.map((item, idx) => (
              <Link
                key={`b-${item.slug}-${idx}`}
                href={localizedPath(lang, `/projects/${item.slug}`)}
                className="ab-reel-ph"
                aria-hidden="true"
                tabIndex={-1}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="280px"
                  className="object-cover"
                />
                <span>{item.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ab-split">
        <article className="ab-half ab-vision">
          <Image
            src="/media/scenes/vision-highway.webp"
            alt=""
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="ab-half-in">
            <span className="ab-half-ico">
              <Icon name="eye-scan" size={30} />
            </span>
            <h2 className="ab-half-t font-display">{UI.labels.vision[lang]}</h2>
            <p className="ab-half-b">{brand.vision[lang]}</p>
          </div>
        </article>

        <article className="ab-half ab-mission">
          <Image
            src="/media/scenes/mission-gallery.webp"
            alt=""
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="ab-half-in">
            <span className="ab-half-ico">
              <Icon name="target" size={30} />
            </span>
            <h2 className="ab-half-t font-display">{UI.labels.mission[lang]}</h2>
            <p className="ab-half-b">{brand.mission[lang]}</p>
          </div>
        </article>
      </section>

      <section className="ab-sheet ab-values">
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
              {UI.labels.values[lang]}
            </div>
            <h2 className="ish-title font-display">{UI.labels.values[lang]}</h2>
          </div>
        </div>
        <div className="ab-vgrid">
          {values.map((val, idx) => (
            <Reveal
              key={val.id}
              delay={idx * 90}
              className="ab-vcard"
            >
              <Image
                src={val.image}
                alt=""
                fill
                sizes="(min-width:1024px) 20vw, 90vw"
                className="object-cover"
              />
              <div className="ab-vin">
                <span className="ab-vico">
                  <Icon name={val.icon} size={22} />
                </span>
                <span className="ab-vn font-[family-name:var(--font-latin)]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="ab-vt font-display">{val.title[lang]}</h3>
                <div className="ab-vb-wrap">
                  <p className="ab-vb">{val.body[lang]}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="ab-nums">
        <div className="ab-ncard">
          <Image
            src="/media/scenes/light-tunnel.webp"
            alt=""
            fill
            sizes="100vw"
            className="ab-nbg object-cover"
          />
          <div className="aw-eyebrow">
            <Image
              src={site.common.mark}
              alt=""
              width={16}
              height={20}
              unoptimized
            />
            {UI.labels.numbers[lang]}
          </div>
          <div className="ab-nrow">
            {stats.slice(0, 5).map((st) => (
              <div key={st.label.en} className="ab-n">
                <b className="font-[family-name:var(--font-latin)]">
                  <CountUp to={st.n} prefix="+" />
                </b>
                <span>{st.label[lang]}</span>
              </div>
            ))}
          </div>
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
            {certs.map((cert, idx) => (
              <Reveal key={cert.id} delay={idx * 90}>
                <figure className="pt-cert">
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
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
