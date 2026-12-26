"use client";

import { Fragment, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Lang } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";
import { UI } from "@/data/ui";
import Icon from "@/components/ui/Icon";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function InlinePill({ kind }: { kind: "mark" | "faces" | "lab" }) {
  const { common, home } = SITE_CONTENT.site;
  if (kind === "mark") {
    return (
      <span className="aw-pill aw-mark" aria-hidden="true">
        <Image src={common.mark} alt="" width={79} height={100} unoptimized />
      </span>
    );
  }
  if (kind === "faces") {
    return (
      <span className="aw-pill aw-faces" aria-hidden="true" dir="ltr">
        {home.about.pillFaces.map((src) => (
          <Image key={src} src={src} alt="" width={80} height={80} />
        ))}
      </span>
    );
  }
  return (
    <span className="aw-pill aw-wide" aria-hidden="true">
      <Image src={home.about.pillImage} alt="" width={240} height={110} sizes="120px" />
    </span>
  );
}

export default function AboutSection({ lang }: { lang: Lang }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const quickRef = useRef<{
    x: gsap.QuickToFunc;
    y: gsap.QuickToFunc;
    r: gsap.QuickToFunc;
  } | null>(null);
  const lastX = useRef(0);

  const setActive = (idx: number | null) => {
    if (floatRef.current) {
      floatRef.current.dataset.on = idx === null ? "" : String(idx);
    }
  };

  const { brand, values, site } = SITE_CONTENT;
  const aboutCfg = site.home.about;
  const mark = site.common.mark;
  const [firstSentence, ...restSentences] = brand.overview[lang].split(/(?<=\.)\s/);
  const usedPills = new Set<string>();

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const bigEl = root.querySelector<HTMLElement>("[data-aw-big]");
      if (!bigEl) return;
      const words = [...bigEl.querySelectorAll<HTMLElement>(".aw-w")];

      if (reduced) {
        words.forEach((w) => w.classList.add("on"));
        root.querySelectorAll<HTMLElement>(".aw-r").forEach((r) => {
          r.style.opacity = "1";
        });
        return;
      }

      ScrollTrigger.create({
        trigger: bigEl,
        start: "top 75%",
        end: "bottom 45%",
        onUpdate(self) {
          const lit = Math.round(self.progress * words.length);
          words.forEach((w, idx) => w.classList.toggle("on", idx < lit));
        },
      });

      gsap.from(".aw-pill", {
        scale: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "back.out(2)",
        scrollTrigger: { trigger: bigEl, start: "top 70%" },
      });

      gsap.to(".aw-mark img", {
        rotation: 240,
        ease: "none",
        scrollTrigger: { trigger: bigEl, start: "top bottom", end: "bottom top", scrub: 1 },
      });

      gsap.from("[data-aw-sub]", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: "[data-aw-sub]", start: "top 88%" },
      });

      const layers = [...root.querySelectorAll<HTMLElement>(".aw-layer")];
      layers.forEach((layer, idx) => {
        const nextLayer = layers[idx + 1];
        if (nextLayer) {
          gsap.to(layer.querySelector(".aw-layer-in"), {
            scale: 0.93,
            opacity: 0.55,
            ease: "none",
            scrollTrigger: { trigger: nextLayer, start: "top 45%", end: "top top", scrub: true },
          });
        }
      });

      layers.forEach((layer) => {
        const readWords = layer.querySelectorAll(".aw-r");
        gsap.from(layer.querySelector(".aw-glyph"), {
          scale: 0.4,
          rotation: -40,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: layer, start: "top 70%", end: "top 10%", scrub: true },
        });
        const keys = layer.querySelectorAll(".aw-keys li");
        if (keys.length) {
          gsap.from(keys, {
            y: 24,
            scale: 0.85,
            opacity: 0,
            stagger: 0.12,
            ease: "none",
            scrollTrigger: { trigger: layer, start: "top 60%", end: "top 12%", scrub: true },
          });
        }
        if (readWords.length) {
          gsap.to(readWords, {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: { trigger: layer, start: "top 75%", end: "top 8%", scrub: true },
          });
        }
      });

      gsap.from(".aw-row", {
        y: 50,
        opacity: 0,
        stagger: 0.08,
        duration: 1.1,
        ease: "expo.out",
        scrollTrigger: { trigger: "[data-aw-rows]", start: "top 80%" },
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} id="about" className="aw relative z-10 -mt-[8vh]">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[44px] bg-night" />

      <section className="aw-sheet aw-first px-5 pb-[18vh] pt-[16vh] md:px-[7vw]">
        <div className="aw-eyebrow">
          <Image src={mark} alt="" width={16} height={20} unoptimized />
          {UI.nav.about[lang]}
        </div>

        <h2 data-aw-big="true" className="aw-big font-display">
          {firstSentence.split(/\s+/).map((word, idx) => {
            const clean = word.replace(/[،,.]/g, "");
            const pw = aboutCfg.pillWords;
            const kind: "mark" | "faces" | "lab" | null =
              clean === pw.mark[lang]
                ? "mark"
                : clean === pw.faces[lang]
                  ? "faces"
                  : clean === pw.lab[lang]
                    ? "lab"
                    : null;
            const showPill = kind !== null && !usedPills.has(kind);
            if (kind) usedPills.add(kind);
            return (
              <Fragment key={idx}>
                <span className="aw-w">{word}</span>{" "}
                {showPill && kind && (
                  <>
                    <InlinePill kind={kind} />{" "}
                  </>
                )}
              </Fragment>
            );
          })}
        </h2>

        <p data-aw-sub="true" className="aw-sub">
          {restSentences.join(" ")}
        </p>
      </section>

      {(["vision", "mission"] as const).map((key, idx) => (
        <section
          key={key}
          className={`aw-layer aw-${key}`}
          style={{ "--i": idx } as React.CSSProperties}
        >
          <div className="aw-layer-in px-5 md:px-[7vw]">
            <span className="aw-num font-[family-name:var(--font-latin)]">0{idx + 1}</span>
            <h3 className="aw-word font-display">{aboutCfg.layers[key].word[lang]}</h3>
            <span className="aw-glyph" aria-hidden="true">
              <Icon name={aboutCfg.layers[key].icon} size={200} />
            </span>
            <div className="aw-textcol">
              <ul className="aw-keys">
                {aboutCfg.layers[key].keys.map((k) => (
                  <li key={k.text.en} style={{ background: k.bg, color: k.ink }}>
                    <Icon name={k.icon} size={22} className="aw-key-ico" />
                    {k.text[lang]}
                  </li>
                ))}
              </ul>
              <p data-aw-read="true" className="aw-text font-display">
                {brand[key][lang].split(/\s+/).map((w, wIdx) => (
                  <Fragment key={wIdx}>
                    <span className="aw-r">{w}</span>{" "}
                  </Fragment>
                ))}
              </p>
            </div>
          </div>
        </section>
      ))}

      <section className="aw-sheet aw-layer-last px-5 pb-[12vh] pt-[14vh] md:px-[7vw]">
        <div className="aw-eyebrow">
          <Image src={mark} alt="" width={16} height={20} unoptimized />
          {UI.labels.values[lang]}
        </div>

        <div
          data-aw-rows="true"
          ref={rowsRef}
          className="aw-rows mt-10"
          onPointerMove={(ev) => {
            if (ev.pointerType !== "mouse" || !rowsRef.current || !floatRef.current) return;
            if (!quickRef.current) {
              quickRef.current = {
                x: gsap.quickTo(floatRef.current, "x", { duration: 0.55, ease: "power3" }),
                y: gsap.quickTo(floatRef.current, "y", { duration: 0.55, ease: "power3" }),
                r: gsap.quickTo(floatRef.current, "rotation", { duration: 0.8, ease: "power3" }),
              };
            }
            const r = rowsRef.current.getBoundingClientRect();
            quickRef.current.x(ev.clientX - r.left);
            quickRef.current.y(ev.clientY - r.top);
            quickRef.current.r(Math.max(-10, Math.min(10, (ev.clientX - lastX.current) * 0.6)));
            lastX.current = ev.clientX;
          }}
          onPointerLeave={() => setActive(null)}
        >
          <div ref={floatRef} aria-hidden="true" className="aw-float" data-on="">
            {values.map((v, idx) => (
              <Image
                key={v.id}
                src={v.image}
                alt=""
                fill
                sizes="240px"
                className="object-cover"
                data-i={idx}
              />
            ))}
          </div>

          {values.map((v, idx) => (
            <div
              key={v.id}
              className="aw-row"
              tabIndex={0}
              onPointerEnter={() => setActive(idx)}
              onClick={(ev) => ev.currentTarget.classList.toggle("open")}
            >
              <span className="aw-n font-[family-name:var(--font-latin)]">0{idx + 1}</span>
              <b className="font-display">{v.title[lang]}</b>
              <p>{v.body[lang]}</p>
              <span className="aw-ico">
                <Icon name={v.icon} size={26} />
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
