"use client";

import { Fragment, useRef } from "react";
import Image from "next/image";
import type { BiText, Lang } from "@/lib/i18n";
import type { StatItem } from "@/data/content";
import StatCards from "@/components/ui/StatCards";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";

interface KingdomSectionProps {
  lang: Lang;
  body: BiText;
  stats: StatItem[];
  copy: {
    title: BiText;
    image: string;
    flag: string;
    modes: { icon: string; text: BiText }[];
    statIcons: string[];
  };
  faces: string[];
}

export default function KingdomSection({
  lang,
  body,
  stats,
  copy,
  faces,
}: KingdomSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const renderTitle = () => {
    if (lang === "ar") return copy.title.ar;
    const en = copy.title.en;
    const splitIdx = en.indexOf(" Across");
    if (splitIdx < 0) return en;
    return (
      <Fragment>
        {en.slice(0, splitIdx)}
        <br />
        {en.slice(splitIdx + 1)}
      </Fragment>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="kingdom"
      className="kg relative isolate flex flex-col justify-end overflow-hidden bg-night"
    >
      <div className="kg-world absolute inset-0 -z-10">
        <Image
          src={copy.image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-night/45" />
      </div>

      <div className="kg-in">
        <div className="kg-copy-col">
          <Reveal>
            <h2 className="kg-title font-display">
              {renderTitle()}
              <img
                src={copy.flag}
                alt=""
                width={96}
                height={96}
                className="kg-flag"
              />
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="kg-body">{body[lang]}</p>
            <ul className="kg-modes">
              {copy.modes.map((mode) => (
                <li key={mode.text.en}>
                  <Icon name={mode.icon} size={20} />
                  {mode.text[lang]}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <Reveal delay={200}>
        <StatCards
          lang={lang}
          stats={stats}
          icons={copy.statIcons}
          faces={faces}
          className="kg-cards"
        />
      </Reveal>
    </section>
  );
}
