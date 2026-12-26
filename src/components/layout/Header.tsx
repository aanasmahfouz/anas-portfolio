"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import type { BiText, Lang } from "@/lib/i18n";
import { localizedPath, switchLangPath } from "@/lib/i18n";
import { UI } from "@/data/ui";
import Icon from "@/components/ui/Icon";
import CtaButton from "@/components/ui/CtaButton";

const NAVY = "#312A71";
const LAVENDER = "#E8E5FF";

const NAV_ITEMS: { key: keyof typeof UI.nav; path: string }[] = [
  { key: "about", path: "/about" },
  { key: "services", path: "/services" },
  { key: "programs", path: "/programs" },
  { key: "projects", path: "/projects" },
  { key: "partners", path: "/partners" },
  { key: "careers", path: "/careers" },
];

interface HeaderProps {
  lang: Lang;
  logo: {
    color: string;
    white: string;
    alt: BiText;
  };
  langChip: BiText;
  portfolioUrl: string;
}

export default function Header({
  lang,
  logo,
  langChip,
  portfolioUrl,
}: HeaderProps) {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const tabRef = useRef<HTMLDivElement>(null);

  const otherLang: Lang = lang === "ar" ? "en" : "ar";
  const cleanPath = pathname.replace(/^\/(en|ar)(?=\/|$)/, "") || "/";

  useEffect(() => {
    let lastMode: boolean | null = null;
    let debounceTimer = 0;

    const applyMode = (nextDark: boolean) => {
      if (nextDark !== lastMode) {
        lastMode = nextDark;
        clearTimeout(debounceTimer);
        debounceTimer = window.setTimeout(() => setIsDark(nextDark), 120);
      }
    };

    const probeLuminance = () => {
      const el = tabRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.bottom + 6;
      for (const hit of document.elementsFromPoint(x, y)) {
        if (el.contains(hit)) continue;
        let cur: Element | null = hit;
        while (cur) {
          const m = getComputedStyle(cur).backgroundColor.match(/[\d.]+/g);
          if (m && (m.length < 4 || Number(m[3]) > 0.5)) {
            const [r, g, b] = m.map(Number);
            applyMode(0.2126 * r + 0.7152 * g + 0.0722 * b > 170);
            return;
          }
          cur = cur.parentElement;
        }
      }
    };

    let rafId = 0;
    let lastTs = 0;
    let settleTimer = 0;

    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const now = performance.now();
      clearTimeout(settleTimer);
      if (now - lastTs > 100) {
        lastTs = now;
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(probeLuminance);
      }
      settleTimer = window.setTimeout(probeLuminance, 140);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
      clearTimeout(debounceTimer);
      clearTimeout(settleTimer);
    };
  }, [pathname]);

  useEffect(() => {
    if (!tabRef.current) return;
    const ctx = gsap.context(() => {
      gsap.set(tabRef.current, { opacity: 1 });
      gsap.fromTo(
        ".hdr-pod",
        { y: -26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.09,
          delay: 0.5,
        }
      );
    }, tabRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const resumeBadge = (
    <a
      href={portfolioUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="hchip hchip-store"
    >
      <Icon name="documents" size={17} />
      {UI.nav.store[lang]}
      <em className="hchip-soon">{UI.nav.soon[lang]}</em>
    </a>
  );

  return (
    <>
      <style>{`
        @keyframes hdr-wave {
          0%,60%,100% { transform: rotate(0) }
          10% { transform: rotate(14deg) }
          20% { transform: rotate(-8deg) }
          30% { transform: rotate(14deg) }
          40% { transform: rotate(-4deg) }
          50% { transform: rotate(10deg) }
        }
        .hdr-wave { animation: hdr-wave 2.4s ease-in-out infinite; transform-origin: 50% 80%; }
        .hdr-cta:hover .hdr-wave { animation-play-state: paused; }
        @property --bg { syntax: "<color>"; inherits: true; initial-value: #fff; }
        .hdr-tab {
          position: relative;
          --bg: #fff;
          transition: --bg .45s ease, box-shadow .45s;
          background: var(--bg);
          padding: 10px 12px 12px;
          border-radius: 0 0 30px 30px;
          box-shadow: 0 14px 34px -18px rgba(18,13,58,.35);
        }
        .hdr-tab.is-scrolled {
          --bg: rgba(255,255,255,.86);
          -webkit-backdrop-filter: blur(22px) saturate(170%);
          backdrop-filter: blur(22px) saturate(170%);
          box-shadow: 0 16px 40px -18px rgba(18,13,58,.45);
        }
        .hdr-tab::before, .hdr-tab::after {
          content: "";
          position: absolute;
          top: 0;
          width: 30px;
          height: 30px;
          pointer-events: none;
        }
        .hdr-tab::before {
          right: 100%;
          background: radial-gradient(circle at 0 100%, transparent 29.5px, var(--bg) 30px);
        }
        .hdr-tab::after {
          left: 100%;
          background: radial-gradient(circle at 100% 100%, transparent 29.5px, var(--bg) 30px);
        }
        .hdr-tab .hdr-pod + .hdr-pod {
          border-inline-start: 1px solid rgba(49,42,113,.1);
          padding-inline-start: 10px !important;
        }
        .hchip, .hlink {
          position: relative;
          isolation: isolate;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          height: 46px;
          padding: 0 18px;
          border-radius: 99px;
          white-space: nowrap;
          font-size: 14.5px;
          overflow: hidden;
        }
        .hchip { background: #f3f1ff; color: ${NAVY}; font-weight: 700; transition: color .3s; }
        .hlink { color: rgba(18,13,58,.62); font-weight: 600; transition: color .3s; }
        .hchip::before, .hlink::before {
          content: "";
          position: absolute;
          inset: 4px;
          z-index: -1;
          border-radius: inherit;
          background: ${LAVENDER};
          clip-path: circle(0% at 0% 50%);
          transition: clip-path .5s cubic-bezier(.33,1,.68,1);
        }
        .hchip::before { background: ${NAVY}; }
        html[dir="ltr"] .hchip::before, html[dir="ltr"] .hlink::before { clip-path: circle(0% at 100% 50%); }
        .hchip:hover::before, .hlink:hover::before, .hlink.on::before { clip-path: circle(145% at 0% 50%); }
        html[dir="ltr"] .hchip:hover::before, html[dir="ltr"] .hlink:hover::before, html[dir="ltr"] .hlink.on::before { clip-path: circle(145% at 100% 50%); }
        .hchip:hover { color: #fff; }
        .hlink:hover, .hlink.on { color: ${NAVY}; }
        .hlink.on { font-weight: 800; }
        .hdr-tab.is-dark { --bg: #120d3a; box-shadow: 0 16px 40px -18px rgba(7,5,26,.6); }
        .hdr-tab.is-dark.is-scrolled { --bg: rgba(18,13,58,.9); }
        .hdr-tab.is-dark .hlink { color: rgba(255,255,255,.72); }
        .hdr-tab.is-dark .hlink::before { background: rgba(255,255,255,.12); }
        .hdr-tab.is-dark .hlink:hover, .hdr-tab.is-dark .hlink.on { color: #fff; }
        .hdr-tab.is-dark .hchip { background: rgba(255,255,255,.1); color: #fff; }
        .hdr-tab.is-dark .hchip::before { background: #04c2fd; }
        .hdr-tab.is-dark .hchip:hover { color: #0d0a30; }
        .hdr-tab.is-dark .hdr-pod + .hdr-pod { border-color: rgba(255,255,255,.14); }
        .hdr-tab.is-dark .cta-ink { background: #04c2fd; color: #0d0a30; }
        .hdr-tab.is-dark .cta-ink .cta-disc { background: #0d0a30; color: #04c2fd; }
        .hdr-tab.is-dark .cta-ink .cta-fill { background: #fff; }
        .hdr-tab.is-dark .cta-ink .cta-lead { background: #0d0a30; color: #04c2fd; }
        .hdr-tab .hlink, .hdr-tab .hchip { transition: background-color .45s, color .35s; }
        .hdr-logo { position: relative; display: block; }
        .hdr-logo img { transition: opacity .45s; }
        .hdr-logo img + img { position: absolute; inset: 0; }
        .hchip.hchip-store { background: #702bf7; color: #fff; }
        .hchip.hchip-store::before { background: #312a71; }
        .hdr-tab.is-dark .hchip.hchip-store { background: #702bf7; color: #fff; }
        .hdr-tab.is-dark .hchip.hchip-store::before { background: #fff; }
        .hdr-tab.is-dark .hchip.hchip-store:hover { color: #312a71; }
        .hchip-soon {
          padding: 2px 8px;
          border-radius: 99px;
          background: #ffd21f;
          color: #2b2100;
          font-size: 11px;
          font-weight: 800;
          font-style: normal;
        }
        @media (max-width: 1023px) {
          .hdr-tab { border-radius: 0 0 24px 24px; padding: 10px 10px 10px 14px; }
          .hdr-tab::before, .hdr-tab::after { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hdr-wave { animation: none; }
        }
      `}</style>

      <div className="pointer-events-none fixed inset-x-0 top-0 z-[100] flex justify-center">
        <div
          ref={tabRef}
          className={`hdr-tab pointer-events-auto flex w-full items-center gap-2 opacity-0 lg:w-auto${
            scrolled ? " is-scrolled" : ""
          }${isDark ? " is-dark" : ""}`}
        >
          <div
            className="hdr-pod flex w-full items-center justify-between lg:w-auto lg:shrink-0 lg:justify-start"
            style={{ padding: "4px 14px" }}
          >
            <Link href={localizedPath(lang)} aria-label={UI.nav.home[lang]}>
              <span className="hdr-logo">
                <Image
                  src={logo.color}
                  alt={logo.alt[lang]}
                  width={180}
                  height={46}
                  priority
                  unoptimized
                  className="h-[46px] w-auto max-lg:h-10"
                  style={{ opacity: isDark ? 0 : 1 }}
                />
                <Image
                  src={logo.white}
                  alt=""
                  width={180}
                  height={46}
                  priority
                  unoptimized
                  className="h-[46px] w-auto max-lg:h-10"
                  style={{ opacity: isDark ? 1 : 0 }}
                />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="-my-1 ms-4 flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full lg:hidden"
              style={{ background: NAVY }}
              aria-label={UI.nav.menu[lang]}
            >
              <span
                className="block h-[2px] w-[18px] rounded-full transition-all duration-300"
                style={{
                  background: LAVENDER,
                  transform: menuOpen ? "translateY(3.5px) rotate(45deg)" : "none",
                }}
              />
              <span
                className="block h-[2px] w-3 rounded-full transition-all duration-300"
                style={{
                  background: LAVENDER,
                  opacity: menuOpen ? 0 : 1,
                }}
              />
              <span
                className="block h-[2px] rounded-full transition-all duration-300"
                style={{
                  background: LAVENDER,
                  width: menuOpen ? 18 : 15,
                  transform: menuOpen ? "translateY(-3.5px) rotate(-45deg)" : "none",
                }}
              />
            </button>
          </div>

          <nav
            className="hdr-pod hidden items-center gap-0.5 lg:flex"
            style={{ padding: "0 6px" }}
          >
            {NAV_ITEMS.map((item) => {
              const active =
                cleanPath === item.path || cleanPath.startsWith(`${item.path}/`);
              return (
                <Link
                  key={item.key}
                  href={localizedPath(lang, item.path)}
                  className={`hlink${active ? " on" : ""}`}
                >
                  {UI.nav[item.key][lang]}
                </Link>
              );
            })}
          </nav>

          <div
            className="hdr-pod hidden items-center gap-2 lg:flex"
            style={{ padding: "0" }}
          >
            <Link
              href={switchLangPath(pathname, otherLang)}
              className="hchip"
            >
              <Icon name="global" size={19} />
              <span
                className={
                  otherLang === "en"
                    ? "font-[family-name:var(--font-latin)] leading-none"
                    : "leading-none"
                }
              >
                {langChip[lang]}
              </span>
            </Link>

            <span className="hidden xl:inline-flex">{resumeBadge}</span>

            <CtaButton href={localizedPath(lang, "/contact")}>
              {UI.nav.contact[lang]}
            </CtaButton>
          </div>
        </div>
      </div>

      {menuOpen && (
        <>
          <div
            className="fixed inset-0 z-[98]"
            style={{
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
            onClick={() => setMenuOpen(false)}
          />
          <div
            className="fixed bottom-0 top-0 z-[99] flex w-[280px] flex-col justify-center gap-2 px-8 ltr:right-0 rtl:left-0"
            style={{ background: "#0d0a30" }}
          >
            {[
              { key: "home" as const, path: "/" },
              ...NAV_ITEMS,
              { key: "contact" as const, path: "/contact" },
            ].map((item) => (
              <Link
                key={item.key}
                href={localizedPath(lang, item.path)}
                className="py-2 text-[22px] font-bold text-white/90"
              >
                {UI.nav[item.key][lang]}
              </Link>
            ))}
            <div className="mt-6">{resumeBadge}</div>
            <Link
              href={switchLangPath(pathname, otherLang)}
              className="mt-4 text-[15px] text-white/75"
            >
              {UI.nav.langSwitch[lang]}
            </Link>
          </div>
        </>
      )}
    </>
  );
}
