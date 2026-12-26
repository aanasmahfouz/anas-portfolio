"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { Lang } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";
import { UI } from "@/data/ui";
import CtaButton from "@/components/ui/CtaButton";
import Icon from "@/components/ui/Icon";

const pad2 = (n: number) => String(n).padStart(2, "0");

export default function ServicesSection({ lang }: { lang: Lang }) {
  const services = SITE_CONTENT.services;
  const copy = SITE_CONTENT.site.home.services;
  const mark = SITE_CONTENT.site.common.mark;
  const [active, setActive] = useState(0);
  const total = services.length;
  const go = (next: number) => setActive(((next % total) + total) % total);
  const dragX = useRef<number | null>(null);

  return (
    <section id="services" className="sv relative bg-night">
      <div className="sv-top">
        <div>
          <div className="aw-eyebrow">
            <Image src={mark} alt="" width={16} height={20} unoptimized />
            {UI.nav.services[lang]}
          </div>
          <h2 className="sv-title font-display">{copy.title[lang]}</h2>
          <p className="sec-desc sv-intro">{copy.body[lang]}</p>
        </div>
        <CtaButton href={localizedPath(lang, "/services")} tone="white">
          {UI.cta.ourServices[lang]}
        </CtaButton>
      </div>

      <div
        className="sv-stage"
        onPointerDown={(ev) => {
          dragX.current = ev.clientX;
        }}
        onPointerUp={(ev) => {
          if (dragX.current === null) return;
          const dx = ev.clientX - dragX.current;
          dragX.current = null;
          if (Math.abs(dx) >= 45) {
            go(active + ((lang === "ar" ? dx > 0 : dx < 0) ? 1 : -1));
          }
        }}
        onPointerCancel={() => {
          dragX.current = null;
        }}
      >
        {services.map((srv, idx) => (
          <article
            key={srv.id}
            className={`sv-slide${idx === active ? " on" : ""}`}
            aria-hidden={idx !== active}
          >
            <Image
              src={srv.image}
              alt={srv.title[lang]}
              fill
              sizes="(min-width:1024px) 92vw, 100vw"
              className="sv-img object-cover"
              priority={idx === 0}
            />
            <div className="sv-info">
              <div className="sv-meta">
                <span className="sv-ico">
                  <Icon name={srv.icon} size={26} />
                </span>
                <span className="sv-n font-[family-name:var(--font-latin)]" dir="ltr">
                  {pad2(idx + 1)} / {pad2(total)}
                </span>
              </div>
              <h3 className="sv-t font-display">{srv.title[lang]}</h3>
              <p className="sv-b">{srv.body[lang]}</p>
              <ul className="sv-items">
                {srv.items.map((item) => (
                  <li key={item.en}>
                    <span className="sv-item-ico">
                      <Icon name={item.icon} size={16} />
                    </span>
                    {item[lang]}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className="sv-strip" role="tablist">
        {services.map((srv, idx) => (
          <button
            key={srv.id}
            type="button"
            role="tab"
            aria-selected={idx === active}
            className={`sv-fr${idx === active ? " on" : ""}`}
            onClick={() => idx !== active && go(idx)}
          >
            <Image
              src={srv.image}
              alt=""
              fill
              sizes="(min-width:1024px) 14vw, 40vw"
              className="object-cover"
            />
            <i>{idx === active && <b key={active} onAnimationEnd={() => go(active + 1)} />}</i>
            <span>{srv.title[lang]}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
