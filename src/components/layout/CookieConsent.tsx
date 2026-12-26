"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { getConsent, setConsent } from "@/lib/consent";
import { UI } from "@/data/ui";
import Icon from "@/components/ui/Icon";

interface CookieConsentProps {
  lang: Lang;
  mark: string;
}

export default function CookieConsent({ lang, mark }: CookieConsentProps) {
  const c = UI.consent;
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!open || !ref.current) {
      root.style.removeProperty("--cs-h");
      return;
    }
    const el = ref.current;
    const syncHeight = () => {
      root.style.setProperty("--cs-h", `${Math.ceil(el.getBoundingClientRect().height)}px`);
    };
    syncHeight();
    const ro = new ResizeObserver(syncHeight);
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.removeProperty("--cs-h");
    };
  }, [open, more]);

  useEffect(() => {
    const timer = getConsent() ? 0 : window.setTimeout(() => setOpen(true), 1400);
    const onOpen = () => {
      setAnalytics(Boolean(getConsent()?.analytics));
      setMore(true);
      setOpen(true);
    };
    window.addEventListener("portfolio:consent-open", onOpen);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("portfolio:consent-open", onOpen);
    };
  }, []);

  const saveChoice = (allowAnalytics: boolean) => {
    setConsent(allowAnalytics);
    setOpen(false);
    setMore(false);
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2600);
  };

  return (
    <>
      {open && (
        <section
          ref={ref}
          className={`cs${more ? " more" : ""}`}
          role="dialog"
          aria-modal="false"
          aria-labelledby="cs-t"
          dir={lang === "ar" ? "rtl" : "ltr"}
        >
          <div className="cs-head">
            <span className="cs-mark">
              <Image src={mark} alt="" width={22} height={28} unoptimized />
            </span>
            <div>
              <b id="cs-t" className="font-display">
                {c.title[lang]}
              </b>
              <p>
                {c.body[lang]}{" "}
                <Link href={localizedPath(lang, "/privacy")} prefetch={false}>
                  {c.policy[lang]}
                </Link>
              </p>
            </div>
          </div>

          {more && (
            <ul className="cs-cats">
              <li>
                <span className="cs-ico">
                  <Icon name="lock-keyhole" size={18} />
                </span>
                <div>
                  <b>{c.necessary[lang]}</b>
                  <small>{c.necessaryHint[lang]}</small>
                </div>
                <span className="cs-always">{c.always[lang]}</span>
              </li>
              <li>
                <span className="cs-ico a">
                  <Icon name="chart-2" size={18} />
                </span>
                <div>
                  <b>{c.analytics[lang]}</b>
                  <small>{c.analyticsHint[lang]}</small>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={analytics}
                  aria-label={c.analytics[lang]}
                  className={`cs-switch${analytics ? " on" : ""}`}
                  onClick={() => setAnalytics((prev) => !prev)}
                >
                  <i />
                </button>
              </li>
            </ul>
          )}

          <div className="cs-acts">
            {more ? (
              <button
                type="button"
                className="cs-btn fill"
                onClick={() => saveChoice(analytics)}
              >
                <Icon name="diskette" size={17} />
                {c.save[lang]}
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="cs-btn fill"
                  onClick={() => saveChoice(true)}
                >
                  {c.acceptAll[lang]}
                </button>
                <button
                  type="button"
                  className="cs-btn line"
                  onClick={() => saveChoice(false)}
                >
                  {c.necessaryOnly[lang]}
                </button>
              </>
            )}
            <button
              type="button"
              className="cs-more"
              aria-expanded={more}
              onClick={() => {
                setAnalytics(Boolean(getConsent()?.analytics));
                setMore((prev) => !prev);
              }}
            >
              <Icon name="tuning-2" size={17} />
              {c.customize[lang]}
            </button>
          </div>
        </section>
      )}

      {savedToast && (
        <p className="cs-toast" role="status">
          <Icon name="check-circle" size={17} />
          {c.saved[lang]}
        </p>
      )}
    </>
  );
}

export function ConsentButton({
  lang,
  className = "",
}: {
  lang: Lang;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event("portfolio:consent-open"))}
    >
      <Icon name="tuning-2" size={15} />
      {UI.consent.settings[lang]}
    </button>
  );
}
