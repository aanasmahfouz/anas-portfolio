import Image from "next/image";
import type { Lang } from "@/lib/i18n";
import type { StatItem } from "@/data/content";
import CountUp from "@/components/ui/CountUp";
import Icon from "@/components/ui/Icon";

interface StatCardsProps {
  lang: Lang;
  stats: StatItem[];
  icons: string[];
  faces?: string[];
  className?: string;
}

export default function StatCards({
  lang,
  stats,
  icons,
  faces,
  className = "",
}: StatCardsProps) {
  return (
    <div className={`stat-cards ${className}`.trim()}>
      {stats.map((stat, idx) => {
        const isLead = Boolean(faces) && idx === 0;
        return (
          <div
            key={stat.label.en}
            className={`stat-card nv-liquid${isLead ? " lead" : ""}`}
          >
            {isLead && faces ? (
              <div className="dh-faces flex self-start" dir="ltr">
                {faces.map((src, fIdx) => (
                  <Image
                    key={src}
                    src={src}
                    alt=""
                    width={80}
                    height={80}
                    className="dh-face"
                    style={{ "--i": fIdx } as React.CSSProperties}
                  />
                ))}
              </div>
            ) : (
              <span
                className="grid h-9 w-9 place-items-center rounded-xl text-cyan"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.25)",
                }}
              >
                <Icon name={icons[faces ? idx - 1 : idx] ?? "idea"} size={19} />
              </span>
            )}
            <div>
              <span className="block leading-none">
                <span
                  className={`${
                    isLead ? "nv-grad text-[38px]" : "nv-holo text-[30px]"
                  } inline-block font-[family-name:var(--font-latin)] font-light leading-none`}
                  dir="ltr"
                >
                  <CountUp to={stat.n} prefix="+" duration={isLead ? 2400 : 2000} />
                </span>
              </span>
              <span className="mt-2 block text-[13px] leading-[1.5] text-white/70">
                {stat.label[lang]}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
