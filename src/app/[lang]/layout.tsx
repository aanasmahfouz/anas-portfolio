import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Outfit } from "next/font/google";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { isValidLang, type Lang } from "@/lib/i18n";
import {
  SITE_CONTENT,
  LANG_CHIP,
  CHAT_WELCOME,
  CHAT_SUGGESTIONS,
} from "@/data/content";
import ArTailWrap from "@/components/layout/ArTailWrap";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFab from "@/components/layout/WhatsAppFab";
import AiChatWidget from "@/components/layout/AiChatWidget";
import CookieConsent from "@/components/layout/CookieConsent";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
});

export function generateStaticParams() {
  return [{ lang: "ar" }, { lang: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang: Lang = isValidLang(raw) ? raw : "ar";
  const { brand } = SITE_CONTENT;

  return {
    title:
      lang === "ar"
        ? `${brand.name.ar} — مهندس برمجيات Full-Stack وFront-End | Next.js وWebGL والأمان`
        : `${brand.name.en} — Full-Stack & Front-End Software Engineer | Next.js, 3D WebGL & AppSec`,
    description: brand.overview[lang],
    icons: {
      icon: "/media/brand/favicon.png",
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isValidLang(raw)) notFound();
  const lang: Lang = raw;

  const { brand, site } = SITE_CONTENT;

  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={outfit.variable}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <SmoothScroll />
        <ArTailWrap>
          <Header
            lang={lang}
            logo={site.common.logo}
            langChip={LANG_CHIP}
            portfolioUrl={brand.portfolioUrl}
          />
          <main>{children}</main>
          <Footer lang={lang} />
          <WhatsAppFab lang={lang} href={brand.whatsappHref} />
          <AiChatWidget
            lang={lang}
            welcome={CHAT_WELCOME[lang]}
            suggested={CHAT_SUGGESTIONS[lang]}
          />
          <CookieConsent lang={lang} mark={site.common.mark} />
        </ArTailWrap>
      </body>
    </html>
  );
}
