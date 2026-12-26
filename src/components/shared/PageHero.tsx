import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { UI } from "@/data/ui";
import { SITE_CONTENT } from "@/data/content";
import Reveal from "@/components/ui/Reveal";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  lang: Lang;
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  body?: string;
  image?: string;
  imagePos?: string;
  keepImage?: boolean;
  actions?: ReactNode;
}

export default function PageHero({
  lang,
  crumbs,
  eyebrow,
  title,
  body,
  image,
  imagePos,
  keepImage = false,
  actions,
}: PageHeroProps) {
  return (
    <section className={`ph${image ? " has-img" : ""}`}>
      {image && (
        <div className={`ph-bg${keepImage ? " ph-keep" : ""}`}>
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={imagePos ? { objectPosition: imagePos } : undefined}
          />
        </div>
      )}
      <div className="ph-in">
        <div className="ph-copy">
          <nav className="ph-crumbs" aria-label="breadcrumb">
            <Link href={localizedPath(lang)}>{UI.nav.home[lang]}</Link>
            {crumbs.map((crumb, idx) => (
              <span key={`${crumb.label}-${idx}`}>
                <i aria-hidden="true">/</i>
                {crumb.href ? (
                  <Link href={crumb.href}>{crumb.label}</Link>
                ) : (
                  <b>{crumb.label}</b>
                )}
              </span>
            ))}
          </nav>

          <Reveal delay={0}>
            <div className="aw-eyebrow">
              <Image
                src={SITE_CONTENT.site.common.mark}
                alt=""
                width={16}
                height={20}
                unoptimized
              />
              {eyebrow}
            </div>
            <h1 className="ph-title font-display">{title}</h1>
          </Reveal>

          {body && (
            <Reveal delay={120}>
              <p className="ph-body">{body}</p>
            </Reveal>
          )}

          {actions && (
            <Reveal delay={200} className="ph-acts">
              {actions}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
