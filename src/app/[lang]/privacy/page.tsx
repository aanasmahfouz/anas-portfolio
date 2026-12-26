import { notFound } from "next/navigation";
import { isValidLang, type Lang } from "@/lib/i18n";
import { PRIVACY_DATA } from "@/data/privacy";
import { SITE_CONTENT } from "@/data/content";
import { UI } from "@/data/ui";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import PrivacyConsentStatus from "@/components/privacy/PrivacyConsentStatus";

const RIGHT_ICONS = ["eye", "documents", "pen-new-square", "trash-bin-trash", "restart"];

export default async function PrivacyPage({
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
        crumbs={[{ label: UI.consent.policy[lang] }]}
        eyebrow={UI.consent.policy[lang]}
        title={PRIVACY_DATA.title[lang]}
        body={PRIVACY_DATA.lead[lang]}
        actions={
          <span className="pv-updated">
            <Icon name="calendar" size={16} />
            {UI.consent.updated[lang]}:{" "}
            <span className="num" dir="ltr">
              {PRIVACY_DATA.updated}
            </span>
          </span>
        }
      />

      <section className="isheet isheet-light">
        <div className="isheet-in">
          <div className="pv-grid">
            <aside className="pv-rail">
              <nav aria-label={UI.consent.contents[lang]}>
                <span className="pv-rail-h">{UI.consent.contents[lang]}</span>
                <ol>
                  {PRIVACY_DATA.sections.map((sec, idx) => (
                    <li key={sec.id}>
                      <a href={`#${sec.id}`}>
                        <span className="num">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        {sec.title[lang]}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <PrivacyConsentStatus lang={lang} />
            </aside>

            <div className="pv-main">
              {PRIVACY_DATA.sections.map((sec, idx) => (
                <Reveal
                  key={sec.id}
                  as="section"
                  className={`pv-sec pv-s-${sec.id}`}
                >
                  <span id={sec.id} className="pv-anchor" />
                  <h2 className="pv-h font-display">
                    <span className="pv-ico">
                      <Icon name={sec.icon} size={20} />
                    </span>
                    <span className="num pv-n">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {sec.title[lang]}
                  </h2>

                  {sec.body.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph[lang]}</p>
                  ))}

                  {"points" in sec && sec.points && (
                    <ul className={sec.id === "rights" ? "pv-rights" : "pv-points"}>
                      {sec.points.map((pt, ptIdx) => (
                        <li key={ptIdx}>
                          {sec.id === "rights" && (
                            <span className="pv-r-ico">
                              <Icon
                                name={RIGHT_ICONS[ptIdx % RIGHT_ICONS.length]}
                                size={18}
                              />
                            </span>
                          )}
                          <span>{pt[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.id === "cookies" && (
                    <div
                      className="pv-table"
                      role="region"
                      aria-label={sec.title[lang]}
                      tabIndex={0}
                    >
                      <table>
                        <thead>
                          <tr>
                            <th>{UI.consent.name[lang]}</th>
                            <th>{UI.consent.kind[lang]}</th>
                            <th>{UI.consent.purpose[lang]}</th>
                            <th>{UI.consent.lasts[lang]}</th>
                            <th>{UI.consent.category[lang]}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {PRIVACY_DATA.storage.map((row) => (
                            <tr key={row.name}>
                              <td>
                                <code>
                                  <bdi dir="ltr">{row.name}</bdi>
                                </code>
                              </td>
                              <td>{row.kind[lang]}</td>
                              <td>{row.purpose[lang]}</td>
                              <td>{row.lasts[lang]}</td>
                              <td>
                                <span className={`pv-cat ${row.category}`}>
                                  <Icon name="lock-keyhole" size={14} />
                                  {UI.consent.necessary[lang]}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </Reveal>
              ))}

              <Reveal as="section" className="pv-sec">
                <h2 className="pv-h font-display">
                  <span className="pv-ico">
                    <Icon name="mail" size={20} />
                  </span>
                  {PRIVACY_DATA.contact.title[lang]}
                </h2>
                <p>{PRIVACY_DATA.contact.body[lang]}</p>
                <p>
                  <a
                    href={brand.emailHref}
                    dir="ltr"
                    className="font-bold text-[#702bf7] underline"
                  >
                    {brand.email}
                  </a>
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
