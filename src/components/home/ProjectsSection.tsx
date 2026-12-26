"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { BiText, Lang } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import type { ProjectItem } from "@/data/content";
import { UI } from "@/data/ui";
import CtaButton from "@/components/ui/CtaButton";
import StatCards from "@/components/ui/StatCards";

const pad2 = (n: number) => String(n).padStart(2, "0");

interface ProjectsSectionProps {
  lang: Lang;
  projects: ProjectItem[];
  intro?: BiText;
  copy: {
    title: BiText;
    statIcons: Record<string, string>;
  };
  mark: string;
}

export default function ProjectsSection({
  lang,
  projects,
  intro,
  copy,
  mark,
}: ProjectsSectionProps) {
  const [active, setActive] = useState(0);
  const intentRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearIntent = () => {
    if (intentRef.current) {
      clearTimeout(intentRef.current);
      intentRef.current = null;
    }
  };

  const featured = projects.slice(0, 4);

  const head = (
    <div className="pj-head">
      <div>
        <div className="aw-eyebrow">
          <Image src={mark} alt="" width={16} height={20} unoptimized />
          {UI.nav.projects[lang]}
        </div>
        <h2 className="pj-title font-display">{copy.title[lang]}</h2>
        {intro && <p className="sec-desc">{intro[lang]}</p>}
      </div>
      <CtaButton href={localizedPath(lang, "/projects")}>
        {UI.cta.allProjects[lang]}
      </CtaButton>
    </div>
  );

  const renderCard = (project: ProjectItem, idx: number) => (
    <div className="pj-card">
      <span className="pj-n font-[family-name:var(--font-latin)]">
        {pad2(idx + 1)}
      </span>
      <h3 className="pj-t font-display">{project.title[lang]}</h3>
      <p className="pj-partner">{project.partner[lang]}</p>
      <StatCards
        lang={lang}
        stats={project.stats}
        icons={project.stats.map(
          (st) => copy.statIcons[st.label.en] ?? "activity"
        )}
        className="pj-nums"
      />
      <ul className="pj-tags">
        {project.tags.map((tag) => (
          <li key={tag.en}>{tag[lang]}</li>
        ))}
      </ul>
    </div>
  );

  return (
    <section id="projects" className="pj relative z-10">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[44px] bg-night"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-[44px] bg-night"
      />
      <div className="pj-sheet">
        <div className="pj-scroll">
          <div className="pj-pin">
            {head}
            <div className="pj-acc">
              {featured.map((project, idx) => (
                <Link
                  key={project.id}
                  href={localizedPath(lang, `/projects/${project.slug}`)}
                  className={`pj-panel${idx === active ? " on" : ""}`}
                  onPointerEnter={() => {
                    clearIntent();
                    intentRef.current = setTimeout(() => setActive(idx), 220);
                  }}
                  onPointerLeave={clearIntent}
                  onFocus={() => setActive(idx)}
                  onClick={(e) => {
                    if (idx !== active) {
                      e.preventDefault();
                      clearIntent();
                      setActive(idx);
                    }
                  }}
                >
                  <div className="pj-ph">
                    <Image
                      src={project.cover}
                      alt={project.title[lang]}
                      fill
                      sizes="(min-width:1024px) 70vw, 100vw"
                      className="pj-img object-cover"
                    />
                  </div>
                  <span className="pj-slice-n font-[family-name:var(--font-latin)]">
                    {pad2(idx + 1)}
                  </span>
                  <div className="pj-open">
                    {renderCard(project, idx)}
                    <div className="pj-strip">
                      {project.gallery.slice(0, 3).map((src) => (
                        <div key={src} className="pj-thumb">
                          <Image
                            src={src}
                            alt=""
                            fill
                            sizes="120px"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="pj-mobile">
          {head}
          <div className="pj-list">
            {featured.map((project, idx) => (
              <Link
                key={project.id}
                href={localizedPath(lang, `/projects/${project.slug}`)}
                className="pj-m"
              >
                <div className="pj-m-ph">
                  <Image
                    src={project.cover}
                    alt={project.title[lang]}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
                {renderCard(project, idx)}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
