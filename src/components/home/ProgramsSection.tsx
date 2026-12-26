import Image from "next/image";
import Link from "next/link";
import type { BiText, Lang } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import type { ProgramItem } from "@/data/content";
import { UI } from "@/data/ui";
import CtaButton from "@/components/ui/CtaButton";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";

function ProgramCard({
  lang,
  program,
  index,
}: {
  lang: Lang;
  program: ProgramItem;
  index: number;
}) {
  return (
    <Link
      href={localizedPath(lang, `/programs/${program.slug}`)}
      className="pg-card"
    >
      <div className="pg-ph">
        <Image
          src={program.art ?? program.image}
          alt={program.title[lang]}
          fill
          sizes="(min-width:1024px) 22vw, 90vw"
          className={`object-cover${program.art ? " pg-art" : ""}`}
        />
      </div>
      <div className="pg-info">
        <span className="pg-n font-[family-name:var(--font-latin)]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="pg-t font-display">{program.title[lang]}</h3>
        <p className="pg-b">{program.body[lang]}</p>
        <ul className="pg-topics">
          {program.topics.map((topic) => (
            <li key={topic.en}>{topic[lang]}</li>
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
  );
}

interface ProgramsSectionProps {
  lang: Lang;
  programs: ProgramItem[];
  intro: BiText;
  title: BiText;
  mark: string;
}

export default function ProgramsSection({
  lang,
  programs,
  intro,
  title,
  mark,
}: ProgramsSectionProps) {
  const featured = programs.slice(0, 4);

  return (
    <section id="programs" className="pg relative z-10">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[44px] bg-night"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-[44px] bg-night"
      />
      <div className="pg-sheet">
        <div className="pg-head">
          <div>
            <div className="aw-eyebrow">
              <Image src={mark} alt="" width={16} height={20} unoptimized />
              {UI.nav.programs[lang]}
            </div>
            <h2 className="pg-title font-display">{title[lang]}</h2>
            <p className="sec-desc">{intro[lang]}</p>
          </div>
          <CtaButton href={localizedPath(lang, "/programs")} count={programs.length}>
            {UI.cta.allPrograms[lang]}
          </CtaButton>
        </div>
        <div className="pg-grid">
          {featured.map((program, idx) => (
            <Reveal key={program.id} delay={(idx % 2) * 120}>
              <ProgramCard lang={lang} program={program} index={idx} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
