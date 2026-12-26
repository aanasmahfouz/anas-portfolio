"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";

interface AboutHeroFilmProps {
  photos: string[];
  mark: string;
  crumbs: {
    home: { href: string; name: string };
    here: string;
  };
  label: string;
  line: string;
  nameParts: [string, string, string];
  nameNote: string;
  meta: { icon: string; text: string }[];
}

export default function AboutHeroFilm({
  photos,
  mark,
  crumbs,
  label,
  line,
  nameParts,
  nameNote,
  meta,
}: AboutHeroFilmProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % photos.length);
    }, 5200);
    return () => clearInterval(id);
  }, [photos.length]);

  return (
    <section className="abh">
      <div className="abh-film" aria-hidden="true">
        {photos.map((src, idx) => (
          <div key={src} className={`abh-ph${idx === active ? " on" : ""}`}>
            <Image
              src={src}
              alt=""
              fill
              sizes="100vw"
              priority={idx === 0}
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div className="abh-in">
        <nav className="ph-crumbs" aria-label="breadcrumb">
          <Link href={crumbs.home.href}>{crumbs.home.name}</Link>
          <span>
            <i aria-hidden="true">/</i>
            <b>{crumbs.here}</b>
          </span>
        </nav>

        <div className="aw-eyebrow">
          <Image src={mark} alt="" width={16} height={20} unoptimized />
          {label}
        </div>

        <h1 className="abh-line font-display">{line}</h1>

        <div className="abh-name">
          <span className="abh-eq font-display">
            <em>{nameParts[0]}</em>
            <i>+</i>
            <em>{nameParts[1]}</em>
            <i>=</i>
            <b>{nameParts[2]}</b>
          </span>
          <p>{nameNote}</p>
        </div>

        <div className="abh-meta">
          {meta.map((item) => (
            <span key={item.text} className="abh-chip">
              <Icon name={item.icon} size={17} />
              {item.text}
            </span>
          ))}
          <span
            className="abh-count font-[family-name:var(--font-latin)]"
            dir="ltr"
          >
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(photos.length).padStart(2, "0")}
          </span>
          <span className="abh-bar">
            <b key={active} />
          </span>
        </div>
      </div>
    </section>
  );
}
