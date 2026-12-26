import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isValidLang, localizedPath, type Lang } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";
import { UI } from "@/data/ui";
import PageHero from "@/components/shared/PageHero";
import CtaButton from "@/components/ui/CtaButton";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";

export function generateStaticParams() {
  return SITE_CONTENT.services.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: raw, slug } = await params;
  if (!isValidLang(raw)) notFound();
  const lang: Lang = raw;

  const idx = SITE_CONTENT.services.findIndex((s) => s.slug === slug);
  if (idx < 0) notFound();
  const service = SITE_CONTENT.services[idx];
  const others = SITE_CONTENT.services.filter((s) => s.slug !== slug);
  const { brand, site } = SITE_CONTENT;

  return (
    <div>
      <PageHero
        lang={lang}
        crumbs={[
          {
            label: UI.nav.services[lang],
            href: localizedPath(lang, "/services"),
          },
          { label: service.title[lang] },
        ]}
        eyebrow={`${UI.nav.services[lang]} · ${String(idx + 1).padStart(
          2,
          "0"
        )} / ${String(SITE_CONTENT.services.length).padStart(2, "0")}`}
        title={service.title[lang]}
        body={service.detail[lang]}
        image={service.image}
        actions={
          <>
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
          </>
        }
      />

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
                {UI.inner.offer[lang]}
              </div>
              <h2 className="ish-title font-display">{service.title[lang]}</h2>
            </div>
          </div>

          <ul className="tp-grid">
            {service.items.map((item, i) => (
              <Reveal
                key={item.en}
                as="li"
                delay={(i % 4) * 80}
                className="tp"
              >
                <span className="sv-ico">
                  <Icon name={item.icon} size={24} />
                </span>
                <b className="font-display">{item[lang]}</b>
              </Reveal>
            ))}
          </ul>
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
                {UI.inner.moreServices[lang]}
              </div>
              <h2 className="ish-title font-display">
                {UI.labels.services[lang]}
              </h2>
            </div>
            <CtaButton href={localizedPath(lang, "/services")}>
              {UI.cta.ourServices[lang]}
            </CtaButton>
          </div>
          <div className="frames">
            {others.map((other) => (
              <Link
                key={other.id}
                href={localizedPath(lang, `/services/${other.slug}`)}
                className="frame"
              >
                <Image
                  src={other.image}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 18vw, 50vw"
                  className="object-cover"
                />
                <span className="frame-ico">
                  <Icon name={other.icon} size={18} />
                </span>
                <span className="frame-t">{other.title[lang]}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
