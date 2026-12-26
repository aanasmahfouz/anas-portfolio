import { UI } from "@/data/ui";
import type { Lang } from "@/lib/i18n";
import { WhatsAppSvg } from "@/components/ui/CtaButton";

interface WhatsAppFabProps {
  lang: Lang;
  href: string;
}

export default function WhatsAppFab({ lang, href }: WhatsAppFabProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={UI.cta.whatsapp[lang]}
      className="group fixed bottom-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_40px_-8px_#25D36699] transition-transform hover:-translate-y-1 ltr:right-5 rtl:left-5"
    >
      <WhatsAppSvg className="h-7 w-7" />
    </a>
  );
}
