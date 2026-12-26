import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";
import { UI } from "@/data/ui";
import CtaButton from "@/components/ui/CtaButton";
import CountUp from "@/components/ui/CountUp";
import Icon from "@/components/ui/Icon";

// Egypt outline stylized to exact 200x150 viewBox matching .dh-map proportions
const EGYPT_OUTLINE =
  "M34 26 L68 23 L96 27 L116 24 L132 30 L141 44 L154 61 L168 89 L174 114 L165 130 L132 132 L92 132 L46 132 L32 126 L26 98 L28 64 L24 41 Z";

// Monufia / Nile Delta origin (104, 42) radiating to Cairo, Alexandria, Riyadh, Dubai, London, Berlin
const MAP_ARCS = [
  "M104 42 Q80 28 60 32",
  "M104 42 Q128 24 148 36",
  "M104 42 Q138 56 158 76",
  "M104 42 Q126 84 146 114",
  "M104 42 Q76 74 52 102",
  "M104 42 Q108 78 96 118",
];

const MAP_ENDS: [number, number][] = [
  [60, 32],
  [148, 36],
  [158, 76],
  [146, 114],
  [52, 102],
  [96, 118],
];

function HeroMap({ lang }: { lang: Lang }) {
  const copy = SITE_CONTENT.site.home.hero.map;
  return (
    <div className="dh-map" aria-label={copy.label[lang]}>
      <svg viewBox="0 0 200 150" aria-hidden="true">
        <defs>
          <linearGradient id="dh-mapg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#e146f5" />
            <stop offset=".5" stopColor="#702bf7" />
            <stop offset="1" stopColor="#04c2fd" />
          </linearGradient>
          <radialGradient id="dh-mapglow">
            <stop offset="0" stopColor="#39bfef" stopOpacity=".55" />
            <stop offset="1" stopColor="#39bfef" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path className="dh-map-fill" d={EGYPT_OUTLINE} />
        <path className="dh-map-line" d={EGYPT_OUTLINE} pathLength={1} />
        {MAP_ARCS.map((d, i) => (
          <g key={i} style={{ "--i": i } as React.CSSProperties}>
            <path className="dh-map-arc" d={d} pathLength={1} />
            <path className="dh-map-pulse" d={d} pathLength={1} />
          </g>
        ))}
        {MAP_ENDS.map(([cx, cy], i) => (
          <circle
            key={i}
            className="dh-map-end"
            cx={cx}
            cy={cy}
            r="1.6"
            style={{ "--i": i } as React.CSSProperties}
          />
        ))}
        <circle cx={104} cy={42} r="16" fill="url(#dh-mapglow)" />
        <circle className="dh-map-ping" cx={104} cy={42} r="3" />
        <circle cx={104} cy={42} r="2.6" fill="#fff" />
      </svg>
      <div className="dh-map-tag">
        <b>{copy.city[lang]}</b>
        <span dir="ltr">{copy.coords}</span>
      </div>
    </div>
  );
}

interface HeroOverlayProps {
  lang: Lang;
  className?: string;
  phoneLine?: "name" | "tagline";
}

export default function HeroOverlay({
  lang,
  className = "",
  phoneLine = "name",
}: HeroOverlayProps) {
  const { brand, stats, site } = SITE_CONTENT;
  const hero = site.home.hero;
  const trustMarks = site.common.trustMarks;
  const firstSentence = brand.overview[lang].split(/(?<=\.)\s/)[0];
  const [leadStat, ...restStats] = stats;
  const subStats = restStats.slice(0, 3);
  const ctaHref = localizedPath(lang, "/programs");

  return (
    <div
      data-hero-inst="true"
      className={`pointer-events-none absolute inset-x-5 bottom-[96px] z-30 grid gap-4 md:inset-x-12 md:bottom-24 md:grid-cols-[1fr_auto_1fr] md:items-end ${className}`.trim()}
    >
      <div className="pointer-events-auto hidden max-w-[21rem] md:block">
        <HeroMap lang={lang} />
        <div className="mb-3 flex items-baseline gap-2 text-[13px] text-white/60">
          <span>{brand.nameStory.parts[0][lang]}</span>
          <span className="text-cyan">+</span>
          <span>{brand.nameStory.parts[1][lang]}</span>
          <span className="text-cyan">=</span>
          <b className="neon-text text-[15px] font-bold">{brand.shortName[lang]}</b>
        </div>
        <p className="m-0 text-[15px] leading-[1.9] text-white/85">{firstSentence}</p>
        <CtaButton href={ctaHref} tone="white" className="mt-6" icon="arrow">
          {UI.cta.explorePrograms[lang]}
        </CtaButton>
      </div>

      <div className="hidden md:block" />

      <div className="pointer-events-auto flex items-center justify-between gap-4 md:hidden">
        {phoneLine === "name" && lang === "ar" ? (
          <div className="flex items-baseline gap-2 text-[13px] text-white/70">
            <span>{brand.nameStory.parts[0][lang]}</span>
            <span className="text-cyan">+</span>
            <span>{brand.nameStory.parts[1][lang]}</span>
            <span className="text-cyan">=</span>
            <b className="neon-text text-[15px] font-bold">{brand.shortName[lang]}</b>
          </div>
        ) : (
          <p className="m-0 max-w-[14rem] text-[13px] leading-[1.8] text-white/80">
            {brand.tagline[lang]}
          </p>
        )}
        <Link
          href={ctaHref}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white py-1.5 pe-1.5 ps-4 text-[14px] font-medium text-ink"
        >
          {UI.cta.explorePrograms[lang]}
          <span className="nv-orb grid h-8 w-8 place-items-center rounded-full text-white">
            <Icon name="square-academic-cap" size={16} />
          </span>
        </Link>
      </div>

      <div className="hidden flex-col items-end md:flex">
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-10 -z-10 rounded-full"
            style={{
              background:
                "radial-gradient(45% 50% at 35% 40%, rgba(124,150,247,0.38), transparent 70%), radial-gradient(40% 45% at 70% 70%, rgba(167,141,238,0.32), transparent 70%)",
            }}
          />
          <div className="nv-liquid pointer-events-auto w-[23rem] rounded-[28px] p-6">
            <div className="flex items-center justify-between gap-4">
              <div className="dh-faces flex" dir="ltr">
                {site.common.faces.map((src, idx) => (
                  <Image
                    key={src}
                    src={src}
                    alt=""
                    width={80}
                    height={80}
                    className="dh-face"
                    style={{ "--i": idx } as React.CSSProperties}
                  />
                ))}
              </div>
              <div className="nv-grad font-[family-name:var(--font-latin)] text-[36px] font-light leading-none">
                <CountUp to={leadStat.n} prefix="+" duration={2400} />
              </div>
            </div>
            <div className="mt-1.5 text-end text-[13px] text-white/70">
              {leadStat.label[lang]}
            </div>

            <div className="mt-5 grid grid-cols-3 gap-x-3 border-t border-white/12 pt-5">
              {subStats.map((stat, idx) => (
                <div key={stat.label.en} className="flex flex-col gap-2">
                  <span
                    className="grid h-9 w-9 place-items-center rounded-xl text-cyan"
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.25)",
                    }}
                  >
                    <Icon name={hero.statIcons[idx] ?? "cpu-bolt"} size={19} />
                  </span>
                  <span className="nv-holo block font-[family-name:var(--font-latin)] text-[28px] font-light leading-none">
                    <CountUp to={stat.n} prefix="+" duration={2000} />
                  </span>
                  <span className="text-[12px] leading-[1.5] text-white/65">
                    {stat.label[lang]}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/12 pt-4">
              <div className="flex shrink-0 items-center gap-2 whitespace-nowrap text-[12px] text-white/65">
                <span
                  className="grid h-7 w-7 place-items-center rounded-lg text-cyan"
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.25)",
                  }}
                >
                  <Icon name="trusted" size={15} />
                </span>
                {hero.trustLabel[lang]}
              </div>
              <div className="flex items-center gap-2">
                {trustMarks
                  .filter((m) => !m.wide)
                  .map((m) => (
                    <span
                      key={m.id}
                      className="tip grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white p-1.5"
                      data-tip={m.name[lang]}
                      tabIndex={0}
                    >
                      <Image
                        src={m.image[lang]}
                        alt={m.name[lang]}
                        width={48}
                        height={48}
                        className="h-full w-full object-contain"
                      />
                    </span>
                  ))}
                {trustMarks
                  .filter((m) => m.wide)
                  .map((m) => (
                    <span
                      key={m.id}
                      className="tip flex h-11 shrink-0 items-center justify-center rounded-xl bg-white px-2.5 py-2"
                      data-tip={m.name[lang]}
                      tabIndex={0}
                    >
                      <Image
                        src={m.image[lang]}
                        alt={m.name[lang]}
                        width={240}
                        height={46}
                        className="h-full w-auto max-w-none"
                      />
                    </span>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
