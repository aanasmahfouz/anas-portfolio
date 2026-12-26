import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isValidLang, localizedPath, type Lang } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";
import { UI } from "@/data/ui";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isValidLang(raw)) notFound();
  const lang: Lang = raw;

  const { services, site } = SITE_CONTENT;

  return (
    <div>
      <PageHero
        lang={lang}
        crumbs={[{ label: UI.nav.services[lang] }]}
        eyebrow={UI.nav.services[lang]}
        title={site.home.services.title[lang]}
        body={site.home.services.body[lang]}
        image="/media/heroes/services.webp"
      />

      <section className="isheet isheet-light">
        <div className="isheet-in">
          <div className="spreads">
            {services.map((service, idx) => (
              <article
                key={service.id}
                id={service.slug}
                className={`spread${idx % 2 === 1 ? " flip" : ""}`}
              >
                <Reveal kind="mask" className="spread-ph">
                  <Image
                    src={service.image}
                    alt={service.title[lang]}
                    fill
                    sizes="(min-width:1024px) 46vw, 100vw"
                    className="object-cover"
                  />
                </Reveal>
                <Reveal delay={120} className="spread-tx">
                  <div className="spread-meta">
                    <span className="sv-ico">
                      <Icon name={service.icon} size={26} />
                    </span>
                    <span
                      className="spread-n font-[family-name:var(--font-latin)]"
                      dir="ltr"
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="spread-t font-display">
                    {service.title[lang]}
                  </h2>
                  <p className="spread-b">{service.body[lang]}</p>
                  <ul className="spread-items">
                    {service.items.map((item) => (
                      <li key={item.en}>
                        <span className="sv-item-ico">
                          <Icon name={item.icon} size={16} />
                        </span>
                        {item[lang]}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={localizedPath(lang, `/services/${service.slug}`)}
                    className="pg-go"
                  >
                    {UI.cta.viewService[lang]}
                    <Icon
                      name="square-arrow-right-up"
                      size={18}
                      className="rtl:-scale-x-100"
                    />
                  </Link>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
