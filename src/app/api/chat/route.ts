import { NextResponse } from "next/server";
import { SITE_CONTENT, CHAT_SUGGESTIONS } from "@/data/content";
import { localizedPath, type Lang } from "@/lib/i18n";

interface ChatCard {
  kind: "program" | "service" | "project";
  slug: string;
  href: string;
  image: string;
  title: string;
  meta?: string;
}

interface ChatAction {
  kind:
    | "whatsapp"
    | "call"
    | "email"
    | "open_page"
    | "contact_form"
    | "careers"
    | "callback";
  label: string;
  href?: string;
  primary?: boolean;
}

interface ChatMessage {
  id: string;
  position: number;
  role: "visitor" | "assistant" | "system";
  content: string;
  event?: string;
  cards: ChatCard[];
  actions: ChatAction[];
  chips: string[];
}

interface ChatSession {
  id: string;
  token: string;
  lang: Lang;
  status: "ai" | "closed";
  rated: boolean;
  has_lead: boolean;
  messages: ChatMessage[];
}

const sessions = new Map<string, ChatSession>();

function makeId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function buildReply(text: string, lang: Lang): Omit<ChatMessage, "id" | "position" | "role"> {
  const q = text.toLowerCase();
  const isAr = lang === "ar";
  const { brand, projects, services, programs } = SITE_CONTENT;

  // Match TOULON / E-commerce / Paymob / Bosta
  if (/toulon|طولون|paymob|bosta|instapay|ecommerce|متجر|دفع|عطور/.test(q)) {
    const p = projects[0];
    return {
      content: isAr
        ? "مشروع TOULON (طولون) هو المشروع الرائد لأنس محفوظ: متجر عطور فاخر RTL بـ 91 مسارًا و49 واجهة API على Next.js 16.4 وReact 19 وReact Compiler، يجمع بين سحب إطارات الفيديو 60fps بـ Canvas وLocomotive v5 + GSAP وبين مدفوعات Paymob Egypt v1 (بطاقات/ميزة/محافظ/فوري) بتحقق HMAC-SHA512، وإيصالات InstaPay مع حذف EXIF عبر sharp، وشحن Bosta v2، ومستشار Gemini AI، بنتيجة 0 ثغرات Semgrep عبر 503 قاعدة و35/35 اختبار أمان."
        : "TOULON is Anas Mahfouz’s flagship build: a 91-route, 49-API luxury RTL fragrance e-commerce platform on Next.js 16.4, React 19, and React Compiler. It unites 60fps canvas video frame-scrubbing and Locomotive v5 + GSAP ScrollTrigger with Paymob Egypt v1 (HMAC-SHA512), sharp EXIF-stripped InstaPay uploads, Bosta v2 shipping/AWBs, atomic PostgreSQL RPCs, Gemini AI advisor, and 0 Semgrep SAST alerts across 503 rules.",
      cards: [
        {
          kind: "project",
          slug: p.slug,
          href: localizedPath(lang, `/projects/${p.slug}`),
          image: p.cover,
          title: p.title[lang],
          meta: "91 Routes · 49 APIs · 0/503 Semgrep",
        },
      ],
      actions: [
        {
          kind: "open_page",
          label: isAr ? "عرض تفاصيل TOULON" : "Explore TOULON",
          href: localizedPath(lang, `/projects/${p.slug}`),
          primary: true,
        },
        {
          kind: "whatsapp",
          label: isAr ? "تواصل عبر واتساب" : "WhatsApp Anas",
          href: brand.whatsappHref,
        },
      ],
      chips: isAr
        ? ["ما نتائج الأمان الصفري وSemgrep؟", "أخبرني عن FigPro وYOOM", "كيف أتواصل مع أنس؟"]
        : ["What are the Zero-Trust AppSec results?", "Tell me about FigPro & YOOM", "How can I hire Anas?"],
    };
  }

  // Match Security / AppSec / Semgrep / RLS / 2FA
  if (/sec|أمان|امان|semgrep|rls|2fa|totp|turnstile|redis|gitleaks|appsec/.test(q)) {
    const s = services[3];
    return {
      content: isAr
        ? "يطبق أنس معمارية الأمان الصفري (Zero-Trust AppSec) بالأرقام الموثقة: فرض Supabase RLS على 20/20 جدولًا، وحاويات تخزين مغلقة، ولوحة /admin مخفية بـ 404 مع TOTP 2FA (AAL2)، وتحديد المعدل بـ Upstash Redis، وCloudflare Turnstile، وترويسات CSP/HSTS/CSRF على الحافة — محققًا 0 تنبيهات Semgrep عبر 503 قاعدة، 0 أسرار Gitleaks، 0 ثغرات npm audit، واجتياز 35/35 اختبار أمان."
        : "Anas enforces verified Zero-Trust AppSec in production: 20/20 Supabase RLS tables, locked storage buckets, a 404-cloaked /admin with fail-closed TOTP 2FA (AAL2), Upstash Redis sliding-window rate limiting, Cloudflare Turnstile, and edge CSP/HSTS/CSRF via proxy.ts — achieving 0 Semgrep SAST alerts across 503 rules, 0 Gitleaks secrets, 0 npm vulnerabilities, and 35/35 passing security tests.",
      cards: [
        {
          kind: "service",
          slug: s.slug,
          href: localizedPath(lang, `/services/${s.slug}`),
          image: s.image,
          title: s.title[lang],
          meta: "0/503 SAST · 20/20 RLS · 35/35 Tests",
        },
      ],
      actions: [
        {
          kind: "open_page",
          label: isAr ? "مسار الأمان والمدفوعات" : "Payments & AppSec Track",
          href: localizedPath(lang, "/programs/payments-appsec"),
          primary: true,
        },
        {
          kind: "contact_form",
          label: isAr ? "اطلب تدقيقًا أمنيًا" : "Request AppSec Audit",
          href: localizedPath(lang, "/contact"),
        },
      ],
      chips: CHAT_SUGGESTIONS[lang].slice(0, 3),
    };
  }

  // Match Next.js / Three.js / WebGL / GSAP / Motion / Tech Stack
  if (/next|three|webgl|gsap|shader|svelte|motion|مهارات|تقنيات|حركة|3d|stack/.test(q)) {
    const prog = programs[0];
    const adham = projects[1];
    return {
      content: isAr
        ? "يتخصص أنس في Next.js 14/15/16 وReact 18/19 وTypeScript وSvelte 5 (Runes) وTailwind CSS v4، مع إتقان حركات 60fps بمستوى Awwwards باستخدام GSAP 3 وScrollTrigger وLocomotive/Lenis وThree.js WebGL وGLSL Shaders وFabric.js — كما يظهر في TOULON وAdham Portfolio وRalph Lauren وStar Studio."
        : "Anas specializes in Next.js 14/15/16, React 18/19, TypeScript, Svelte 5 Runes, and Tailwind CSS v4, paired with Awwwards-grade 60fps motion using GSAP 3, ScrollTrigger, Locomotive/Lenis, Three.js WebGL, custom GLSL shaders, and Fabric.js — proven across TOULON, Adham Portfolio, Ralph Lauren, and Star Studio.",
      cards: [
        {
          kind: "program",
          slug: prog.slug,
          href: localizedPath(lang, `/programs/${prog.slug}`),
          image: prog.art,
          title: prog.title[lang],
          meta: isAr ? "9 تقنيات أساسية" : "9 Core Technologies",
        },
        {
          kind: "project",
          slug: adham.slug,
          href: localizedPath(lang, `/projects/${adham.slug}`),
          image: adham.cover,
          title: adham.title[lang],
          meta: "Svelte 5 · Three.js · GLSL",
        },
      ],
      actions: [
        {
          kind: "open_page",
          label: isAr ? "عرض كل التقنيات (+36)" : "View Full Tech Stack (36+)",
          href: localizedPath(lang, "/partners"),
          primary: true,
        },
      ],
      chips: isAr
        ? ["أخبرني عن مشروع TOULON الرائد", "أخبرني عن FigPro وYOOM", "كيف أتواصل مع أنس؟"]
        : ["Tell me about TOULON", "Tell me about FigPro & YOOM", "How can I contact Anas?"],
    };
  }

  // Match macOS / Ralph Lauren / FigPro / YOOM / Projects
  if (/macos|tahoe|ralph|figpro|yoom|crdt|liveblocks|stream|webrtc|fabric|تعاون|فيديو|مشاريع|projects/.test(q)) {
    return {
      content: isAr
        ? "يمتلك أنس 8 مشاريع إنتاجية رائدة: TOULON (متجر فاخر بـ 91 مسارًا)، Adham Portfolio (معرض Three.js WebGL وSvelte 5)، macOS 26 Tahoe (نظام سطح مكتب تفاعلي بـ +20 تطبيقًا وLiquid Glass وUpstash Redis)، وRalph Lauren (تجربة أزياء تحريرية بـ GSAP 3 وLocomotive)، بالإضافة إلى FigPro وYOOM وStar Studio وGrilli."
        : "Anas has built 8 flagship production projects: TOULON (91-route luxury storefront), Adham Portfolio (Svelte 5 + Three.js GLSL), macOS 26 Tahoe (browser-native Liquid Glass desktop OS with 20+ interactive apps & Upstash Redis), Ralph Lauren (60fps GSAP 3 + Locomotive editorial lookbook), plus FigPro, YOOM, Star Studio, and Grilli.",
      cards: projects.slice(2, 4).map((p) => ({
        kind: "project" as const,
        slug: p.slug,
        href: localizedPath(lang, `/projects/${p.slug}`),
        image: p.cover,
        title: p.title[lang],
        meta: p.tags.slice(0, 2).map((t) => t[lang]).join(" · "),
      })),
      actions: [
        {
          kind: "open_page",
          label: isAr ? "استعرض المشاريع الثمانية" : "Browse All 8 Projects",
          href: localizedPath(lang, "/projects"),
          primary: true,
        },
      ],
      chips: CHAT_SUGGESTIONS[lang],
    };
  }

  // Match Contact / Hire / CV / Location / Education
  if (/تواصل|contact|hire|توظيف|رقم|واتس|email|بريد|cv|جامعة|education|meta|مصر|egypt|remote/.test(q)) {
    return {
      content: isAr
        ? `أنس محفوظ مقيم في المنوفية، مصر، ومتاح للعمل عن بُعد عالميًا أو الانتقال الدولي. يدرس بكالوريوس علوم الحاسب في جامعة الريادة (تخرج متوقع 2027) وحاصل على شهادة Meta الاحترافية لمطوري الواجهات الأمامية. يمكنك التواصل مباشرة عبر واتساب (${brand.phone}) أو البريد (${brand.email}).`
        : `Anas Mahfouz is based in Monufia, Egypt and is open to global remote roles and international relocation. He is pursuing a B.Sc. in Computer Science at Al Ryada University (Expected 2027) and holds the Meta Front-End Developer Professional Certificate. Reach him directly via WhatsApp (${brand.phone}) or email (${brand.email}).`,
      cards: [],
      actions: [
        {
          kind: "whatsapp",
          label: isAr ? "واتساب مباشر" : "WhatsApp Direct",
          href: brand.whatsappHref,
          primary: true,
        },
        {
          kind: "email",
          label: brand.email,
          href: brand.emailHref,
        },
        {
          kind: "callback",
          label: isAr ? "احجز مكالمة" : "Book a callback",
        },
      ],
      chips: CHAT_SUGGESTIONS[lang].slice(0, 3),
    };
  }

  // Default helpful summary
  return {
    content: isAr
      ? "أنس محفوظ مهندس برمجيات Full-Stack وFront-End متخصص في Next.js 16 وReact 19 وTypeScript وPostgreSQL/Supabase وتجارب الحركة 60fps بـ GSAP وThree.js والأمان الصفري وأنظمة Gemini/OpenAI. اختر أي محور أدناه أو اسألني عن مشروع محدد!"
      : "Anas Mahfouz is a Full-Stack & Front-End Software Engineer specializing in Next.js 16, React 19, TypeScript, PostgreSQL/Supabase, 60fps GSAP/Three.js motion, Zero-Trust AppSec, Egyptian payment gateways, and AI workflows. Ask about any project, skill, or hiring detail!",
    cards: [
      {
        kind: "project",
        slug: projects[0].slug,
        href: localizedPath(lang, `/projects/${projects[0].slug}`),
        image: projects[0].cover,
        title: projects[0].title[lang],
        meta: isAr ? "المشروع الرائد · 91 مسار" : "Flagship · 91 Routes",
      },
      {
        kind: "service",
        slug: services[0].slug,
        href: localizedPath(lang, `/services/${services[0].slug}`),
        image: services[0].image,
        title: services[0].title[lang],
      },
    ],
    actions: [
      {
        kind: "contact_form",
        label: isAr ? "تواصل مع أنس" : "Contact Anas",
        href: localizedPath(lang, "/contact"),
        primary: true,
      },
      {
        kind: "whatsapp",
        label: isAr ? "واتساب" : "WhatsApp",
        href: brand.whatsappHref,
      },
    ],
    chips: CHAT_SUGGESTIONS[lang],
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id") || "";
  const token = searchParams.get("token") || "";
  const after = Number(searchParams.get("after") ?? -1);

  const session = sessions.get(id);
  if (!session || session.token !== token) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  return NextResponse.json({
    id: session.id,
    status: session.status,
    rated: session.rated,
    has_lead: session.has_lead,
    messages: session.messages.filter((m) => m.position > after),
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const op = String(body.op ?? "");

    if (op === "start") {
      const lang: Lang = body.lang === "en" ? "en" : "ar";
      const id = makeId("chat");
      const token = makeId("tok");
      const session: ChatSession = {
        id,
        token,
        lang,
        status: "ai",
        rated: false,
        has_lead: false,
        messages: [],
      };

      const text = typeof body.text === "string" ? body.text.trim() : "";
      if (text) {
        session.messages.push({
          id: makeId("m"),
          position: 0,
          role: "visitor",
          content: text,
          cards: [],
          actions: [],
          chips: [],
        });
        const reply = buildReply(text, lang);
        session.messages.push({
          id: makeId("m"),
          position: 1,
          role: "assistant",
          ...reply,
        });
      }

      sessions.set(id, session);
      return NextResponse.json({
        token,
        state: {
          id: session.id,
          status: session.status,
          rated: session.rated,
          has_lead: session.has_lead,
          messages: session.messages,
        },
      });
    }

    const id = String(body.id ?? "");
    const token = String(body.token ?? "");
    const after = Number(body.after ?? -1);
    const session = sessions.get(id);
    if (!session || session.token !== token) {
      return NextResponse.json({ error: "not_found" }, { status: 404 });
    }

    if (op === "send") {
      const text = typeof body.text === "string" ? body.text.trim() : "";
      if (text) {
        const nextPos = session.messages.length;
        session.messages.push({
          id: makeId("m"),
          position: nextPos,
          role: "visitor",
          content: text,
          cards: [],
          actions: [],
          chips: [],
        });
        const reply = buildReply(text, session.lang);
        session.messages.push({
          id: makeId("m"),
          position: nextPos + 1,
          role: "assistant",
          ...reply,
        });
      }
    } else if (op === "lead") {
      session.has_lead = true;
      session.messages.push({
        id: makeId("m"),
        position: session.messages.length,
        role: "system",
        event: body.via === "callback" ? "callback" : "lead",
        content: "",
        cards: [],
        actions: [],
        chips: [],
      });
    } else if (op === "close") {
      session.status = "closed";
      session.messages.push({
        id: makeId("m"),
        position: session.messages.length,
        role: "system",
        event: "closed",
        content: "",
        cards: [],
        actions: [],
        chips: [],
      });
    } else if (op === "rate") {
      session.rated = true;
    }

    return NextResponse.json({
      id: session.id,
      status: session.status,
      rated: session.rated,
      has_lead: session.has_lead,
      messages: session.messages.filter((m) => m.position > after),
    });
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
}
