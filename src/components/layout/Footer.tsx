import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";
import { UI } from "@/data/ui";
import Icon from "@/components/ui/Icon";
import CtaButton, { WhatsAppSvg } from "@/components/ui/CtaButton";
import { ConsentButton } from "@/components/layout/CookieConsent";

const QUICK_LINKS: { key: keyof typeof UI.nav; path: string; icon: string }[] = [
  { key: "about", path: "/about", icon: "buildings-2" },
  { key: "services", path: "/services", icon: "widget-4" },
  { key: "programs", path: "/programs", icon: "square-academic-cap" },
  { key: "projects", path: "/projects", icon: "folder-with-files" },
  { key: "partners", path: "/partners", icon: "hand-shake" },
  { key: "careers", path: "/careers", icon: "case-round" },
  { key: "contact", path: "/contact", icon: "send" },
];

export default function Footer({ lang }: { lang: Lang }) {
  const { brand, site } = SITE_CONTENT;
  const footerCopy = site.home.footer;
  const trustMarks = site.common.trustMarks;
  const descLines = footerCopy.desc[lang].split("<br/>");

  return (
    <footer className="ft">
      <div className="ft-sheet">
        <div className="ft-grid">
          <div className="ft-col">
            <h3 className="font-display">{UI.footer.reach[lang]}</h3>
            <ul>
              <li className="ft-link">
                <span className="ft-link-ico">
                  <Icon name="pin" size={16} />
                </span>
                {brand.city[lang]}
              </li>
              <li>
                <a href={brand.phoneHref} className="ft-link">
                  <span className="ft-link-ico">
                    <Icon name="phone" size={16} />
                  </span>
                  <span dir="ltr">{brand.phone}</span>
                </a>
              </li>
              <li>
                <a href={brand.emailHref} className="ft-link">
                  <span className="ft-link-ico">
                    <Icon name="mail" size={16} />
                  </span>
                  <span dir="ltr">{brand.email}</span>
                </a>
              </li>
            </ul>
            <div className="ft-social">
              <a
                href={brand.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <WhatsAppSvg />
              </a>
              <a
                href={brand.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.42.36.79 1.07.79 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
              </a>
              <a
                href={brand.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.83v1.64h.05c.53-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.67 4.8 6.14V21h-4v-5.58c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95V21h-4V9Z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="ft-center">
            <Image
              src={site.common.mark}
              alt=""
              width={80}
              height={100}
              unoptimized
              className="ft-mark"
            />
            <h2 className="ft-title font-display">{footerCopy.title[lang]}</h2>
            <p className="ft-desc">
              {descLines[0]}
              {descLines[1] && (
                <>
                  <br />
                  {descLines[1]}
                </>
              )}
            </p>
            <div className="ft-cta">
              <CtaButton
                href={localizedPath(lang, "/contact")}
                tone="cyan"
                icon="chat-round-line"
              >
                {UI.cta.contact[lang]}
              </CtaButton>
              <CtaButton
                href={localizedPath(lang, "/careers")}
                tone="glass"
                icon="users-group-rounded"
              >
                {UI.cta.careers[lang]}
              </CtaButton>
            </div>
          </div>

          <nav className="ft-col ft-links" aria-label={UI.footer.explore[lang]}>
            <h3 className="font-display">{UI.footer.explore[lang]}</h3>
            <ul>
              {QUICK_LINKS.map((item) => (
                <li key={item.key}>
                  <Link
                    href={localizedPath(lang, item.path)}
                    className="ft-link"
                  >
                    <span className="ft-link-ico">
                      <Icon name={item.icon} size={16} />
                    </span>
                    {UI.nav[item.key][lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="ft-bottom">
          <div className="ft-trust">
            <span className="ft-trust-l">{site.home.hero.trustLabel[lang]}</span>
            {trustMarks.map((mark) => (
              <span
                key={mark.id}
                className={`m${mark.wide ? " m-wide" : ""} tip`}
                data-tip={mark.name[lang]}
                tabIndex={0}
              >
                <Image
                  src={mark.image[lang]}
                  alt={mark.name[lang]}
                  width={mark.wide ? 240 : 30}
                  height={mark.wide ? 39 : 30}
                  unoptimized
                  className={
                    mark.wide
                      ? "h-full w-auto"
                      : "h-full w-full object-contain"
                  }
                />
              </span>
            ))}
          </div>

          <div className="ft-legal">
            <p className="ft-rights">{UI.footer.rights[lang]}</p>
            <Link
              href={localizedPath(lang, "/privacy")}
              className="ft-legal-a"
            >
              <Icon name="shield-check" size={15} />
              {UI.consent.policy[lang]}
            </Link>
            <ConsentButton lang={lang} className="cs-open ft-legal-a" />
          </div>
        </div>
      </div>
    </footer>
  );
}
