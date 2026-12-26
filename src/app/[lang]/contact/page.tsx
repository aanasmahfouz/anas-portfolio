import { notFound } from "next/navigation";
import { isValidLang, type Lang } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";
import { UI } from "@/data/ui";
import PageHero from "@/components/shared/PageHero";
import ContactForm from "@/components/contact/ContactForm";
import Icon from "@/components/ui/Icon";
import { WhatsAppSvg } from "@/components/ui/CtaButton";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isValidLang(raw)) notFound();
  const lang: Lang = raw;

  const { brand } = SITE_CONTENT;

  return (
    <div>
      <PageHero
        lang={lang}
        crumbs={[{ label: UI.nav.contact[lang] }]}
        eyebrow={UI.nav.contact[lang]}
        title={UI.labels.contact[lang]}
        body={brand.kingdom.body[lang]}
        image="/media/heroes/contact.webp"
        imagePos="50% 8%"
        keepImage
      />

      <section className="isheet isheet-light">
        <div className="isheet-in">
          <div className="ct-grid">
            <ul className="reach">
              <li>
                <a
                  href={brand.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reach-row"
                >
                  <span className="reach-ico wa">
                    <WhatsAppSvg className="h-6 w-6" />
                  </span>
                  <span className="reach-txt">
                    <small>{UI.inner.form.wa[lang]}</small>
                    <b dir="ltr">{brand.phone}</b>
                  </span>
                  <Icon
                    name="square-arrow-right-up"
                    size={20}
                    className="reach-go rtl:-scale-x-100"
                  />
                </a>
              </li>

              <li>
                <a href={brand.phoneHref} className="reach-row">
                  <span className="reach-ico">
                    <Icon name="phone" size={24} />
                  </span>
                  <span className="reach-txt">
                    <small>{UI.inner.form.call[lang]}</small>
                    <b dir="ltr">{brand.phone}</b>
                  </span>
                  <Icon
                    name="square-arrow-right-up"
                    size={20}
                    className="reach-go rtl:-scale-x-100"
                  />
                </a>
              </li>

              <li>
                <a href={brand.emailHref} className="reach-row">
                  <span className="reach-ico">
                    <Icon name="mail" size={24} />
                  </span>
                  <span className="reach-txt">
                    <small>{UI.inner.form.mail[lang]}</small>
                    <b dir="ltr">{brand.email}</b>
                  </span>
                  <Icon
                    name="square-arrow-right-up"
                    size={20}
                    className="reach-go rtl:-scale-x-100"
                  />
                </a>
              </li>

              <li>
                <a
                  href={brand.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reach-row"
                >
                  <span className="reach-ico">
                    <Icon name="global" size={24} />
                  </span>
                  <span className="reach-txt">
                    <small>LinkedIn</small>
                    <b dir="ltr">linkedin.com/in/anas-mahfouz</b>
                  </span>
                  <Icon
                    name="square-arrow-right-up"
                    size={20}
                    className="reach-go rtl:-scale-x-100"
                  />
                </a>
              </li>

              <li>
                <a
                  href={brand.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reach-row"
                >
                  <span className="reach-ico">
                    <Icon name="code-square" size={24} />
                  </span>
                  <span className="reach-txt">
                    <small>GitHub</small>
                    <b dir="ltr">github.com/aanasmahfouz</b>
                  </span>
                  <Icon
                    name="square-arrow-right-up"
                    size={20}
                    className="reach-go rtl:-scale-x-100"
                  />
                </a>
              </li>

              <li>
                <div className="reach-row">
                  <span className="reach-ico">
                    <Icon name="pin" size={24} />
                  </span>
                  <span className="reach-txt">
                    <small>{UI.inner.form.city[lang]}</small>
                    <b>{brand.city[lang]}</b>
                  </span>
                </div>
              </li>
            </ul>

            <ContactForm lang={lang} />
          </div>
        </div>
      </section>
    </div>
  );
}
