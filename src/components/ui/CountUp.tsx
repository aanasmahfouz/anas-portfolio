"use client";

import { useEffect, useRef } from "react";

interface CountUpProps {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

export default function CountUp({
  to,
  prefix = "",
  suffix = "",
  duration = 2000,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const format = (v: number) => `${prefix}${Math.round(v).toLocaleString("en-US")}${suffix}`;
    let rafId = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          el.textContent = format(to * (1 - Math.pow(1 - progress, 4)));
          if (progress < 1) rafId = requestAnimationFrame(tick);
        };
        el.textContent = format(0);
        rafId = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [to, prefix, suffix, duration]);

  return (
    <span ref={ref} dir="ltr" className="tabular-nums">
      {prefix}
      {to.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}
