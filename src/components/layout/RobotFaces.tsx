"use client";

import { useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";

const LEVELS = [1, 2, 3, 4, 5] as const;
const SPARKLE_D =
  "M12 1.5c.5 5.6 4.9 10 10.5 10.5-5.6.5-10 4.9-10.5 10.5C11.5 16.9 7.1 12.5 1.5 12 7.1 11.5 11.5 7.1 12 1.5Z";

const LABELS: Record<Lang, Record<number, string>> = {
  ar: {
    1: "غير راضٍ",
    2: "دون المتوقع",
    3: "مقبول",
    4: "جيد جدًا",
    5: "ممتاز!",
  },
  en: {
    1: "Not helpful",
    2: "Could be better",
    3: "Okay",
    4: "Very helpful",
    5: "Excellent!",
  },
};

export function RobotFaceSvg({
  level,
  size = 40,
  still = false,
}: {
  level: number;
  size?: number;
  still?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className={`rf-face l${level}${still ? " still" : ""}`}
      aria-hidden="true"
      focusable="false"
    >
      <rect className="rf-bg" x="1" y="1" width="46" height="46" rx="16" />
      {level === 1 && (
        <g className="rf-ink">
          <g className="rf-brows">
            <path d="M12.5 17.5 19 15.2" />
            <path d="M35.5 17.5 29 15.2" />
          </g>
          <g className="rf-eyes">
            <ellipse cx="17" cy="22.6" rx="2.1" ry="2.5" />
            <ellipse cx="31" cy="22.6" rx="2.1" ry="2.5" />
          </g>
          <path
            className="rf-mouth"
            d="M16.5 35.2c2.2-3.6 4.7-5.2 7.5-5.2s5.3 1.6 7.5 5.2"
          />
        </g>
      )}
      {level === 2 && (
        <g className="rf-ink">
          <g className="rf-brows">
            <path d="M12.8 17.2 19.4 16.3" />
            <path d="M35.2 17.2 28.6 16.3" />
          </g>
          <g className="rf-eyes">
            <ellipse cx="17" cy="22.4" rx="2.1" ry="2.5" />
            <ellipse cx="31" cy="22.4" rx="2.1" ry="2.5" />
          </g>
          <path
            className="rf-mouth"
            d="M17.5 32.8c1.4-1.3 2.8-1.3 4.2 0s2.8 1.3 4.2 0 2.8-1.3 4.2 0"
          />
        </g>
      )}
      {level === 3 && (
        <g className="rf-ink">
          <g className="rf-brows">
            <path d="M13 16.6h6.4" />
            <path d="M28.6 16.6H35" />
          </g>
          <g className="rf-eyes">
            <ellipse cx="16.8" cy="22.2" rx="2.1" ry="2.5" />
            <ellipse cx="31.2" cy="22.2" rx="2.1" ry="2.5" />
          </g>
          <path className="rf-mouth" d="M18.6 32.2h10.8" />
        </g>
      )}
      {level === 4 && (
        <g className="rf-ink">
          <g className="rf-brows">
            <path d="M12.8 16.8c2-1.6 4.3-1.9 6.6-1" />
            <path d="M35.2 16.8c-2-1.6-4.3-1.9-6.6-1" />
          </g>
          <g className="rf-eyes">
            <ellipse cx="16.8" cy="22" rx="2.1" ry="2.5" />
            <ellipse cx="31.2" cy="22" rx="2.1" ry="2.5" />
          </g>
          <path
            className="rf-mouth"
            d="M16.8 30.2c2 3.4 4.4 5 7.2 5s5.2-1.6 7.2-5"
          />
        </g>
      )}
      {level === 5 && (
        <g className="rf-ink">
          <g className="rf-brows">
            <path d="M12.6 15c2.1-1.9 4.6-2.3 7-1.2" />
            <path d="M35.4 15c-2.1-1.9-4.6-2.3-7-1.2" />
          </g>
          <g className="rf-eyes">
            <path d="M13.8 22.8c1.9-2.6 4.6-2.6 6.4 0" />
            <path d="M27.8 22.8c1.9-2.6 4.6-2.6 6.4 0" />
          </g>
          <path
            className="rf-grin"
            d="M15.4 28.4h17.2c0 5.2-3.8 8.6-8.6 8.6s-8.6-3.4-8.6-8.6Z"
          />
          <path
            className="rf-tw a"
            d={SPARKLE_D}
            transform="translate(35.5 4.2) scale(.42)"
          />
          <path
            className="rf-tw b"
            d={SPARKLE_D}
            transform="translate(5.2 31) scale(.26)"
          />
        </g>
      )}
    </svg>
  );
}

export default function RobotFaces({
  lang,
  value,
  onChange,
  size = 44,
  disabled = false,
}: {
  lang: Lang;
  value: number | null;
  onChange: (rating: number) => void;
  size?: number;
  disabled?: boolean;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const [popped, setPopped] = useState<number | null>(null);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const labels = LABELS[lang];

  const pick = (lvl: number) => {
    if (disabled) return;
    setPopped(lvl);
    onChange(lvl);
  };

  const shown = hover ?? value;
  const focusable = value ?? 3;

  return (
    <div className="rf">
      <div
        className="rf-row"
        role="radiogroup"
        aria-label={lang === "ar" ? "قيّم المحادثة" : "Rate the conversation"}
      >
        {LEVELS.map((lvl, idx) => (
          <button
            key={lvl}
            ref={(el) => {
              refs.current[idx] = el;
            }}
            type="button"
            role="radio"
            aria-checked={value === lvl}
            aria-label={labels[lvl]}
            tabIndex={lvl === focusable ? 0 : -1}
            disabled={disabled}
            className={`rf-opt${value === lvl ? " on" : ""}${
              value && value !== lvl ? " off" : ""
            }${popped === lvl ? " pop" : ""}`}
            onClick={() => pick(lvl)}
            onKeyDown={(e) => {
              const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
              let next = idx;
              if (e.key === (rtl ? "ArrowLeft" : "ArrowRight") || e.key === "ArrowDown") {
                next = Math.min(4, idx + 1);
              } else if (e.key === (rtl ? "ArrowRight" : "ArrowLeft") || e.key === "ArrowUp") {
                next = Math.max(0, idx - 1);
              } else if (e.key === "Home") {
                next = 0;
              } else if (e.key === "End") {
                next = 4;
              } else {
                return;
              }
              e.preventDefault();
              refs.current[next]?.focus();
              pick(LEVELS[next]);
            }}
            onPointerEnter={() => setHover(lvl)}
            onPointerLeave={() => setHover(null)}
            onFocus={() => setHover(lvl)}
            onBlur={() => setHover(null)}
            onAnimationEnd={() => setPopped(null)}
          >
            <RobotFaceSvg level={lvl} size={size} />
            <span className="rf-ring" aria-hidden="true" />
          </button>
        ))}
      </div>
      <p className="rf-cap" aria-hidden="true">
        {shown ? labels[shown] : "\u00a0"}
      </p>
    </div>
  );
}
