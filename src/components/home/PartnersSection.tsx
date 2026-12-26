import Image from "next/image";
import type { CSSProperties } from "react";
import type { BiText, Lang } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import type { CertItem, TechBadge } from "@/data/content";
import { UI } from "@/data/ui";
import CtaButton from "@/components/ui/CtaButton";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";

interface PartnersSectionProps {
  lang: Lang;
  techStack: TechBadge[];
  certs: CertItem[];
  copy: {
    count: string;
    title: BiText;
    intro: BiText;
  };
  mark: string;
}

export default function PartnersSection({
  lang,
  techStack,
  certs,
  copy,
  mark,
}: PartnersSectionProps) {
  const half = Math.ceil(techStack.length / 2);
  const rowA = techStack.slice(0, half);
  const rowB = techStack.slice(half);

  return (
    <section id="partners" className="pt relative z-10">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[44px] bg-night"
      />
      <div className="pt-sheet">
        <div className="pt-head">
          <div>
            <div className="aw-eyebrow">
              <Image src={mark} alt="" width={16} height={20} unoptimized />
              {UI.nav.partners[lang]}
            </div>
            <h2 className="pt-title font-display">
              <span
                className="pt-count font-[family-name:var(--font-latin)]"
                dir="ltr"
              >
                {copy.count}
              </span>
              {copy.title[lang]}
            </h2>
            <p className="sec-desc">{copy.intro[lang]}</p>
          </div>
          <CtaButton href={localizedPath(lang, "/partners")}>
            {UI.cta.allPartners[lang]}
          </CtaButton>
        </div>

        <div className="pt-rows" dir="ltr">
          <div className="flex overflow-hidden">
            <div
              className="marquee flex shrink-0 gap-3 pe-3"
              style={{ "--marquee-speed": "86.4s" } as CSSProperties}
            >
              {[...rowA, ...rowA].map((item, idx) => (
                <div key={`a-${item.id}-${idx}`} className="pt-logo">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={item.width}
                    height={item.height}
                    unoptimized
                    loading="eager"
                    className="object-contain"
                    style={{ width: `${item.width}px`, height: `${item.height}px` }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex overflow-hidden">
            <div
              className="marquee flex shrink-0 gap-3 pe-3 reverse"
              style={{ "--marquee-speed": "86.4s" } as CSSProperties}
            >
              {[...rowB, ...rowB].map((item, idx) => (
                <div key={`b-${item.id}-${idx}`} className="pt-logo">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={item.width}
                    height={item.height}
                    unoptimized
                    loading="eager"
                    className="object-contain"
                    style={{ width: `${item.width}px`, height: `${item.height}px` }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-certs">
          <div className="aw-eyebrow">
            <Image src={mark} alt="" width={16} height={20} unoptimized />
            {UI.labels.certifications[lang]}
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
      </div>
    </section>
  );
}
