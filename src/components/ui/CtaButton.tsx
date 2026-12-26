import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "@/components/ui/Icon";

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
  );
}

export function WhatsAppSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.4 9.4 0 0 1-1.44-5.01c0-5.2 4.23-9.43 9.43-9.43 2.52 0 4.89.98 6.67 2.77a9.36 9.36 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.43 9.43m8.02-17.45A11.27 11.27 0 0 0 12.05.73C5.8.73.72 5.81.72 12.06c0 2 .52 3.95 1.52 5.66L.62 23.5l5.92-1.55a11.3 11.3 0 0 0 5.41 1.38h.01c6.25 0 11.33-5.08 11.33-11.33 0-3.03-1.18-5.87-3.32-8.01" />
    </svg>
  );
}

interface CtaButtonProps {
  href: string;
  children: ReactNode;
  tone?: "ink" | "white" | "cyan" | "glass";
  external?: boolean;
  className?: string;
  count?: number;
  icon?: string;
}

export default function CtaButton({
  href,
  children,
  tone = "ink",
  external = false,
  className = "",
  count,
  icon = "arrow",
}: CtaButtonProps) {
  const renderIcon = () => {
    if (icon === "arrow") return <ArrowIcon />;
    if (icon === "whatsapp") return <WhatsAppSvg />;
    return <Icon name={icon} size={17} />;
  };

  const inner = (
    <>
      <span aria-hidden="true" className="cta-fill-wrap">
        <span className="cta-fill" />
      </span>
      <span aria-hidden="true" className="cta-lead">
        {renderIcon()}
      </span>
      <span className="cta-label">{children}</span>
      {count !== undefined && (
        <span className="cta-count font-[family-name:var(--font-latin)]">{count}</span>
      )}
      <span className="cta-disc">{renderIcon()}</span>
    </>
  );

  const cls = `cta cta-${tone}${icon !== "arrow" ? " cta-wa" : ""} ${className}`.trim();

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
