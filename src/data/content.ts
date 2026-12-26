import type { BiText } from "@/lib/i18n";

const bi = (ar: string, en: string): BiText => ({ ar, en });

export interface StatItem {
  n: number;
  label: BiText;
  prefix?: string;
  suffix?: string;
}

export interface ValueItem {
  id: string;
  icon: string;
  image: string;
  title: BiText;
  body: BiText;
}

export interface ServiceDeliverable {
  ar: string;
  en: string;
  icon: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  icon: string;
  image: string;
  title: BiText;
  body: BiText;
  detail: BiText;
  items: ServiceDeliverable[];
}

export interface ProgramItem {
  id: string;
  slug: string;
  art: string;
  image: string;
  heroImage: string;
  heroWord: BiText;
  heroGauge: string;
  title: BiText;
  body: BiText;
  topics: { ar: string; en: string; icon: string }[];
  delivery: { icon: string; text: BiText }[];
  relatedProjects: string[];
}

export interface WhyItem {
  id: string;
  icon: string;
  title: BiText;
  body: BiText;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: BiText;
  partner: BiText;
  summary: BiText;
  highlights: BiText[];
  cover: string;
  gallery: string[];
  stats: StatItem[];
  tags: BiText[];
  relatedProgram: string;
  liveUrl?: string;
  repoLabel: BiText;
}

export interface TechBadge {
  id: string;
  name: string;
  image: string;
  width: number;
  height: number;
  group: "gov" | "found" | "edu" | "cos";
}

export interface CertItem {
  id: string;
  image: string;
  icon: string;
  eyebrow?: BiText;
  title: BiText;
  alt: string;
}

export interface TrustMark {
  id: string;
  name: BiText;
  image: BiText;
  wide?: boolean;
}

export interface EngagementRole {
  id: string;
  slug: string;
  dept: BiText;
  title: BiText;
  location: BiText;
  type: BiText;
  summary: BiText;
  responsibilities: BiText[];
  requirements: BiText[];
}

export const SITE_CONTENT = {
  brand: {
    name: bi("أنس محفوظ", "Anas Mahfouz"),
    shortName: bi("أنس", "Anas"),
    role: bi(
      "مهندس برمجيات Full-Stack وFront-End | Next.js وTypeScript والأمان والمدفوعات وأنظمة الذكاء الاصطناعي",
      "Full-Stack & Front-End Software Engineer | Next.js, TypeScript, Security & Payments, AI Systems"
    ),
    tagline: bi("رؤية هندسية.. تقنية الغد", "Today’s Craft, Tomorrow’s Web"),
    founded: "2024",
    graduation: "2027",
    university: bi("جامعة الريادة للعلوم والتكنولوجيا، مصر", "Al Ryada University, Egypt"),
    degree: bi("بكالوريوس علوم الحاسب (التخرج المتوقع 2027)", "B.Sc. in Computer Science (Expected 2027)"),
    certification: bi(
      "شهادة Meta الاحترافية لمطوري الواجهات الأمامية — Meta عبر Coursera",
      "Meta Front-End Developer Professional Certificate — Meta (Facebook) via Coursera"
    ),
    city: bi("المنوفية، مصر (متاح للعمل عن بُعد والانتقال)", "Monufia, Egypt (Open to Remote & Relocation)"),
    shortCity: bi("المنوفية، مصر", "Monufia, Egypt"),
    phone: "+20 101 538 1293",
    phoneHref: "tel:+201015381293",
    whatsappHref: "https://wa.me/201015381293",
    email: "aehab8453@gmail.com",
    emailHref: "mailto:aehab8453@gmail.com",
    portfolioUrl: "https://anas-mahfouz.vercel.app",
    linkedinUrl: "https://linkedin.com/in/anas-mahfouz",
    githubUrl: "https://github.com/aanasmahfouz",
    nameStory: {
      parts: [bi("هندسة", "Code"), bi("حركة", "Motion")],
      note: bi(
        "دمج بين صلابة هندسة Full-Stack والأمان الصفري وبين تجارب الحركة السينمائية بمعدل 60 إطارًا.",
        "Where zero-trust full-stack architecture meets Awwwards-grade 60fps interactive motion."
      ),
    },
    overview: bi(
      "أنس مهندس برمجيات Full-Stack وFront-End متخصص في Next.js 16 وReact 19 وTypeScript وPostgreSQL لبناء تجارب الحركة والأمان ومنصات إنتاجية فائقة السرعة. من المتاجر الفاخرة المزودة بمدفوعات Paymob والمعاملات الذرية والأمان الصفري إلى التعاون اللحظي CRDT والبث المرئي WebRTC وأنظمة Gemini وOpenAI، يحوّل الأفكار الطموحة إلى منتجات عالمية المستوى.",
      "Anas is a results-driven Full-Stack & Front-End Software Engineer specializing in Next.js 16, React 19, TypeScript, and PostgreSQL to build 60fps motion web platforms with zero-trust production engineering. From Paymob-powered luxury e-commerce and atomic SQL transactions to sub-16ms CRDT collaboration, WebRTC streaming, and Gemini/OpenAI workflows, every system is engineered for speed, craft, and scale."
    ),
    vision: bi(
      "بناء منصات ويب إنتاجية تجمع بين تجارب الحركة السينمائية بمستوى Awwwards ومعمارية الأمان الصفري والأداء الفائق دون أي تنازل.",
      "Architecting production web platforms that unite Awwwards-grade 60fps motion cinema with zero-trust AppSec and sub-second performance."
    ),
    mission: bi(
      "تمكين الشركات والمنتجات الرقمية عبر هندسة Next.js 16 وPostgreSQL/Supabase وبوابات الدفع والمعاملات الذرية وتجارب Three.js وGSAP والذكاء الاصطناعي.",
      "Empowering digital products through Next.js 16, React 19, Supabase RLS, atomic SQL payments, Three.js WebGL shaders, and production LLM workflows."
    ),
    kingdom: {
      body: bi(
        "من المنوفية، مصر — متاح للعمل عن بُعد مع الفرق العالمية وللانتقال الدولي لبناء أنظمة ويب سريعة، آمنة، واستثنائية.",
        "Based in Monufia, Egypt — open to global remote roles and international relocation, delivering fast, security-hardened, Awwwards-grade web systems."
      ),
    },
  },

  stats: [
    { n: 503, label: bi("قاعدة أمان Semgrep (0 ثغرات)", "Semgrep SAST Rules (0 Vulns)") },
    { n: 91, label: bi("مسار إنتاجي (TOULON)", "Production Routes") },
    { n: 49, label: bi("واجهة API ومعاملات ذرية", "Production APIs") },
    { n: 35, label: bi("اختبار أمان ناجح 100%", "Security Tests Passed") },
    { n: 20, label: bi("جدول محمي بـ Supabase RLS", "RLS-Hardened Tables") },
    { n: 8, label: bi("مشاريع إنتاجية رائدة", "Flagship Projects") },
  ] as StatItem[],

  values: [
    {
      id: "innovation",
      icon: "idea",
      image: "/media/values/innovation.webp",
      title: bi("الأداء 60fps", "60fps Craft"),
      body: bi(
        "هندسة تجارب حركة بمستوى Awwwards باستخدام GSAP 3 وLocomotive/Lenis وThree.js وReact Compiler دون أي تحول في التخطيط.",
        "Engineering Awwwards-grade 60fps motion with GSAP 3, Locomotive/Lenis, Three.js WebGL, and React Compiler with zero layout shift."
      ),
    },
    {
      id: "quality",
      icon: "quality",
      image: "/media/values/quality.webp",
      title: bi("الأمان الصفري", "Zero-Trust AppSec"),
      body: bi(
        "تطبيق RLS على 20/20 جدولًا، التوثيق الثنائي TOTP AAL2، التحقق HMAC-SHA512، وصفر ثغرات عبر 503 قاعدة Semgrep SAST.",
        "Enforcing 20/20 Supabase RLS tables, fail-closed TOTP 2FA (AAL2), constant-time HMAC-SHA512 webhooks, and 0 Semgrep SAST findings across 503 rules."
      ),
    },
    {
      id: "impact",
      icon: "impact",
      image: "/media/values/impact.webp",
      title: bi("الدقة الذرية", "Atomic Integrity"),
      body: bi(
        "بناء معاملات PostgreSQL RPCs بقفل المخزون FOR UPDATE، مفاتيح منع التكرار، والتسعير المحكوم من الخادم مع تراجع فوري عند الفشل.",
        "Designing atomic PostgreSQL RPCs with FOR UPDATE stock locking, idempotency keys, server-authoritative pricing, and clean decline/refund rollbacks."
      ),
    },
    {
      id: "empowerment",
      icon: "hand-shake",
      image: "/media/values/empowerment.webp",
      title: bi("الزمن الحقيقي", "Realtime Systems"),
      body: bi(
        "تطوير منصات تعاون متعددة المستخدمين عبر Liveblocks CRDT بزمن استجابة أقل من 16ms وبث مرئي HD عبر Stream SFU.",
        "Building conflict-free Liveblocks CRDT collaboration with sub-16ms multiplayer cursors and ultra-low latency HD WebRTC via Stream SFU."
      ),
    },
    {
      id: "ambition",
      icon: "ambition",
      image: "/media/values/ambition.webp",
      title: bi("الذكاء الإنتاجي", "AI Workflows"),
      body: bi(
        "توظيف Gemini AI وOpenAI API وهندسة الأوامر لبناء مستشارين أذكياء وأتمتة متقدمة متكاملة مع Resend وWhatsApp Cloud API.",
        "Integrating Gemini AI, OpenAI API, prompt engineering, Resend RFC 8058, and WhatsApp Cloud API into real production experiences."
      ),
    },
  ] as ValueItem[],

  services: [
    {
      id: "tech-ai",
      slug: "fullstack-nextjs-architecture",
      icon: "cpu-bolt",
      image: "/media/services/film/tech-ai.webp",
      title: bi("هندسة تطبيقات Next.js 16 وReact 19", "Full-Stack Next.js 16 & React 19"),
      body: bi(
        "بناء تطبيقات ويب إنتاجية كاملة بـ App Router وISR/SSG وReact Compiler وServer Actions وTypeScript الصارم.",
        "Architecting complete production web applications with Next.js 16 App Router, ISR/SSG, React Compiler, Server Actions, and strict TypeScript."
      ),
      detail: bi(
        "معمارية قابلة للتوسع مُثبتة في الإنتاج (مثل منصة TOULON بـ 91 مسارًا و49 واجهة برمجية API مع Turbopack وتنفيذ after() غير المعطّل).",
        "Production-proven scalable architecture demonstrated in TOULON’s 91-route, 49-API storefront with Turbopack, ISR/SSG, and non-blocking after() dispatch."
      ),
      items: [
        { ar: "معمارية App Router وISR/SSG", en: "App Router & ISR/SSG Architecture", icon: "clipboard-list" },
        { ar: "React 19 وReact Compiler وTurbopack", en: "React 19, React Compiler & Turbopack", icon: "cpu-bolt" },
        { ar: "واجهات REST وServer Actions و49+ API", en: "RESTful APIs & Server Actions", icon: "settings" },
        { ar: "التنفيذ غير المعطّل after() والأداء العالي", en: "Non-blocking after() & Core Web Vitals", icon: "widget-add" },
        { ar: "تطوير Svelte 5 (Runes) وAngular v16+", en: "Svelte 5 Runes & Angular v16+ Apps", icon: "pen-new-square" },
        { ar: "معمارية Tailwind CSS v4 وأنظمة التصميم", en: "Tailwind CSS v4 Design Systems", icon: "test-tube" },
      ],
    },
    {
      id: "training",
      slug: "awwwards-motion-webgl-3d",
      icon: "stars",
      image: "/media/services/film/training.webp",
      title: bi("تجارب الحركة السينمائية وWebGL ثلاثي الأبعاد", "Awwwards 60fps Motion & 3D WebGL"),
      body: bi(
        "تصميم وتطوير واجهات حركية بمعدل 60 إطارًا مع GSAP 3 وScrollTrigger وLocomotive/Lenis وThree.js وGLSL Shaders.",
        "Choreographing 60fps interactive motion experiences with GSAP 3, ScrollTrigger, Locomotive/Lenis, Three.js WebGL, and custom GLSL shaders."
      ),
      detail: bi(
        "خبرة إنتاجية في ربط Canvas Video Frame-Scrubbing ومعارض التمرير المتحولة وكشف الستائر عبر الأنظمة وShaders الإزاحة التفاعلية.",
        "Production mastery across 60fps canvas video frame-scrubbing, scroll-morphing galleries, cross-OS font-metric reveals, and custom displacement shaders."
      ),
      items: [
        { ar: "تصميم حركات GSAP 3 وScrollTrigger", en: "GSAP 3 & ScrollTrigger Choreography", icon: "lightbulb-bolt" },
        { ar: "التمرير الفيزيائي Locomotive v5 وLenis", en: "Locomotive v5 & Lenis Inertia Scroll", icon: "graph-up" },
        { ar: "مشاهد Three.js وOGL وGLSL Shaders", en: "Three.js, OGL & Custom GLSL Shaders", icon: "cpu" },
        { ar: "سحب إطارات الفيديو على Canvas بـ 60fps", en: "60fps Canvas Video Frame-Scrubbing", icon: "devices" },
        { ar: "المؤشرات المغناطيسية و3D Parallax", en: "Velocity-Aware Magnetic Cursors & 3D Parallax", icon: "plain" },
        { ar: "حركات Framer Motion وSVG Interpolation", en: "Framer Motion & SVG Interpolation", icon: "ruler-cross-pen" },
      ],
    },
    {
      id: "labs",
      slug: "ecommerce-payments-logistics",
      icon: "buildings-2",
      image: "/media/services/film/labs.webp",
      title: bi("منصات التجارة الإلكترونية وبوابات الدفع", "E-Commerce, Payments & Logistics"),
      body: bi(
        "بناء متاجر فاخرة متعددة البوابات بـ Paymob Egypt v1 وInstaPay والشحن الآلي عبر Bosta API v2 مع معاملات SQL ذرية.",
        "Building luxury RTL/LTR storefronts with Paymob Unified Intention API v1, InstaPay verification, Bosta v2 shipping/AWBs, and atomic SQL RPCs."
      ),
      detail: bi(
        "دعم كامل للبطاقات وميزة والمحافظ وفوري والتحقق الثابت زمنيًا timingSafeEqual لـ HMAC-SHA512، ونظام ولاء 5% Cashback واسترداد تلقائي عبر Vercel Cron.",
        "Supporting Cards/Meeza, Wallets, Fawry, COD, constant-time HMAC-SHA512 webhook verification, 5% cashback loyalty ledgers, and Vercel Cron recovery."
      ),
      items: [
        { ar: "Paymob Unified Intention API v1 (بطاقات/ميزة/محافظ/فوري)", en: "Paymob v1 (Cards/Meeza, Wallets, Fawry)", icon: "clipboard-check" },
        { ar: "التحقق التشفيري timingSafeEqual HMAC-SHA512", en: "Constant-Time HMAC-SHA512 Verification", icon: "checklist-minimalistic" },
        { ar: "رفع إيصالات InstaPay مع حذف EXIF وفحص Magic Bytes", en: "InstaPay Uploads (sharp EXIF strip + magic bytes)", icon: "box" },
        { ar: "تكامل شحن Bosta Egypt v2 وبوليصات AWB PDF", en: "Bosta Egypt v2 Shipping, AWB PDFs & Webhooks", icon: "box-minimalistic" },
        { ar: "قفل المخزون FOR UPDATE ومفاتيح منع التكرار", en: "FOR UPDATE Stock Locking & Idempotency", icon: "power" },
        { ar: "نظام ولاء Cashback 5% وتكامل PostHog / Meta CAPI", en: "5% Cashback Ledger & PostHog / Meta CAPI", icon: "graph-up" },
      ],
    },
    {
      id: "equipment",
      slug: "enterprise-appsec-zerotrust",
      icon: "devices",
      image: "/media/services/film/equipment.webp",
      title: bi("أمن التطبيقات والمعمارية الصفرية (AppSec)", "Enterprise AppSec & Zero-Trust"),
      body: bi(
        "تحصين المنصات الإنتاجية بـ Supabase RLS وتوثيق TOTP 2FA (AAL2) وتحديد المعدل بـ Upstash Redis وفحص Semgrep SAST.",
        "Hardening production platforms with 20/20 Supabase RLS, 404-cloaked /admin with fail-closed TOTP 2FA (AAL2), Upstash Redis rate limiting, and Semgrep SAST."
      ),
      detail: bi(
        "نتائج موثقة: 0 تنبيهات Semgrep عبر 503 قاعدة، 0 أسرار Gitleaks، 0 ثغرات npm audit، ونجاح 35/35 اختبار أمان في الإنتاج.",
        "Verified production benchmarks: 0 Semgrep SAST alerts (503 rules), 0 Gitleaks secrets, 0 npm audit vulns, 35/35 security tests, and 20/20 RLS tables."
      ),
      items: [
        { ar: "تطبيق Supabase RLS الصارم وقفل حاويات التخزين", en: "20/20 Supabase RLS & Locked Storage Buckets", icon: "clipboard-check" },
        { ar: "لوحة تحكم مخفية 404 مع TOTP 2FA AAL2 وسجل تدقيق", en: "404-Cloaked /admin + Fail-Closed TOTP 2FA (AAL2)", icon: "checklist-minimalistic" },
        { ar: "تحديد المعدل بـ Upstash Redis وحماية Cloudflare Turnstile", en: "Upstash Redis Sliding-Window & Cloudflare Turnstile", icon: "cpu" },
        { ar: "ترويسات CSP وHSTS وCSRF على الحافة (proxy.ts)", en: "Edge CSP/HSTS/CSRF Hardening via proxy.ts", icon: "settings" },
        { ar: "التحقق الآلي بـ Semgrep SAST (503 قاعدة) وGitleaks", en: "Semgrep SAST (503 Rules) & Gitleaks Auditing", icon: "test-tube" },
        { ar: "مصادقة Clerk Auth دون كشف أي مفاتيح أو بيانات اعتماد", en: "Zero-Credential-Exposure Auth with Clerk", icon: "laptop" },
      ],
    },
    {
      id: "events",
      slug: "realtime-crdt-webrtc-platforms",
      icon: "microphone-3",
      image: "/media/services/film/events.webp",
      title: bi("الأنظمة اللحظية والتعاون المباشر وWebRTC", "Realtime CRDT & WebRTC Systems"),
      body: bi(
        "تطوير منصات تصميم تعاوني بمؤشرات لحظية (<16ms) عبر Liveblocks CRDT ومؤتمرات فيديو HD عبر Stream Video SDK.",
        "Engineering multiplayer design editors with sub-16ms Liveblocks CRDT cursors, Fabric.js vector canvases, and HD Stream SFU video conferencing."
      ),
      detail: bi(
        "خبرة عملية مثبتة في بناء FigPro (محرر متجهات تعاوني وتصدير Vector-to-PDF) وYOOM (منصة اجتماعات مؤسسية مجدولة مع مشاركة الشاشة والتسجيل).",
        "Proven in FigPro (Fabric.js canvas + spatial pinned discussions + vector-to-PDF) and YOOM (scheduled rooms, Stream SFU HD broadcasting, screen share & recordings)."
      ),
      items: [
        { ar: "تزامن الغرف الخالي من التعارض عبر Liveblocks CRDT", en: "Conflict-Free Room Sync via Liveblocks CRDT", icon: "code-square" },
        { ar: "تتبع مؤشرات متعددة المستخدمين بأقل من 16ms", en: "Sub-16ms Multiplayer Cursor Tracking", icon: "glasses" },
        { ar: "محرك رسوميات متجهية Fabric.js وتصدير PDF", en: "Fabric.js HTML5 Vector Engine & PDF Export", icon: "pen-new-round" },
        { ar: "بث فيديو وصوت فائق السرعة عبر Stream SFU", en: "Ultra-Low Latency HD Video via Stream SFU", icon: "microphone-3" },
        { ar: "توجيه الغرف الديناميكي ومشاركة الشاشة والتسجيل", en: "Dynamic Rooms, Screen Share & Playback", icon: "calendar-mark" },
        { ar: "اتصالات WebSockets الثنائية والتحديث اللحظي", en: "Bi-Directional WebSockets Infrastructure", icon: "users-group-two-rounded" },
      ],
    },
    {
      id: "competitions",
      slug: "ai-systems-llm-workflows",
      icon: "medal-ribbons-star",
      image: "/media/services/film/competitions.webp",
      title: bi("أنظمة الذكاء الاصطناعي وتكامل LLM", "AI Systems & LLM Workflows"),
      body: bi(
        "تصميم ودمج مستشاري Gemini AI وواجهات OpenAI API وهندسة الأوامر وقنوات Resend وWhatsApp Cloud API.",
        "Designing and shipping Gemini AI advisors, OpenAI API workflows, structured prompt engineering, Resend RFC 8058 emails, and WhatsApp Cloud API."
      ),
      detail: bi(
        "ربط النماذج اللغوية ببيانات التطبيق الفعلية بأمان مع تحديد معدل الطلبات وتوليد توصيات مخصصة للعملاء في المتاجر والمنصات.",
        "Grounding LLMs safely in real product catalogs with Redis rate limiting, custom advisors, and automated multi-channel customer messaging."
      ),
      items: [
        { ar: "مستشارون أذكياء مدعومون بـ Gemini AI", en: "Production Gemini AI Advisors", icon: "cpu-bolt" },
        { ar: "تكامل واجهات OpenAI API وهندسة الأوامر", en: "OpenAI API & Prompt Engineering", icon: "lightbulb-bolt" },
        { ar: "تكامل WhatsApp Cloud API للإشعارات التلقائية", en: "WhatsApp Cloud API Messaging", icon: "chat-round-line" },
        { ar: "إرسال البريد المؤسسي عبر Resend (RFC 8058)", en: "Transactional Email via Resend (RFC 8058)", icon: "clipboard-list" },
        { ar: "استرجاع الطلبات والمهام المجدولة بـ Vercel Cron", en: "Automated Recovery via Vercel Cron", icon: "settings" },
        { ar: "تطبيقات الموبايل عبر React Native وExpo", en: "Mobile Delivery with React Native & Expo", icon: "devices" },
      ],
    },
    {
      id: "consulting",
      slug: "databases-cloud-performance",
      icon: "user-speak",
      image: "/media/services/film/consulting.webp",
      title: bi("قواعد البيانات والسحابة وتحسين الأداء", "Databases, Cloud & Performance"),
      body: bi(
        "تصميم مخططات PostgreSQL المفهرسة وSupabase وPrisma وMongoDB وDocker وخطوط Vercel CI/CD ومعالجة الوسائط بـ Cloudinary وsharp.",
        "Designing indexed PostgreSQL schemas, Supabase, Prisma ORM, MongoDB, Firebase, Docker, Vercel CI/CD pipelines, Cloudinary, and sharp media optimization."
      ),
      detail: bi(
        "خبرة دقيقة في فهرسة المفاتيح الأجنبية (14 مفتاحًا مفهرسًا)، تحسين LCP/FCP لأقل من ثانية، وبناء أنظمة قابلة للقياس بـ PostHog وMeta CAPI.",
        "Focused on indexed foreign keys (14 indexed FKs), sub-second FCP optimization, Zustand/Redux Toolkit state architecture, and analytics telemetry."
      ),
      items: [
        { ar: "PostgreSQL وSupabase و14+ مفتاحًا مفهرسًا", en: "PostgreSQL, Supabase & Indexed Schemas", icon: "clipboard-check" },
        { ar: "Prisma ORM وMongoDB وFirebase", en: "Prisma ORM, MongoDB & Firebase", icon: "checklist-minimalistic" },
        { ar: "حاويات Docker وخطوط النشر Vercel CI/CD", en: "Docker & Vercel CI/CD + Cron Pipelines", icon: "pen-new-square" },
        { ar: "تحسين الصور والوسائط بـ Cloudinary وsharp", en: "Cloudinary CDN & sharp Image Processing", icon: "lightbulb-bolt" },
        { ar: "إدارة الحالة بـ Zustand وRedux Toolkit", en: "State Engineering with Zustand & Redux Toolkit", icon: "chat-round-line" },
      ],
    },
  ] as ServiceItem[],

  programs: [
    {
      id: "frontend-motion-3d",
      slug: "frontend-motion-3d",
      art: "/media/programs/art/programming-web-development.webp",
      image: "/media/programs/coding-web.webp",
      heroImage: "/media/programs/heroes/programming-web-development.webp",
      heroWord: bi("واجهـــات", "MOTION"),
      heroGauge: "FPS",
      title: bi("الواجهات الأمامية والحركة و3D", "Front-End, Motion & 3D"),
      body: bi(
        "إتقان عميق لـ Next.js 14/15/16 وReact 18/19 وSvelte 5 وAngular وTailwind v4 مع GSAP 3 وLocomotive/Lenis وThree.js WebGL.",
        "Deep production mastery of Next.js 14/15/16, React 18/19, Svelte 5, Angular v16+, Tailwind CSS v4, GSAP 3, Locomotive/Lenis, Three.js WebGL, OGL, and Fabric.js."
      ),
      topics: [
        { ar: "Next.js 14/15/16", en: "Next.js 14/15/16", icon: "code-square" },
        { ar: "React 18/19 & Compiler", en: "React 18/19 & Compiler", icon: "cpu-bolt" },
        { ar: "Svelte 5 / SvelteKit", en: "Svelte 5 / SvelteKit", icon: "stars" },
        { ar: "Angular (v16+)", en: "Angular (v16+)", icon: "widget-add" },
        { ar: "Tailwind CSS v4", en: "Tailwind CSS v4", icon: "ruler-cross-pen" },
        { ar: "GSAP 3 & ScrollTrigger", en: "GSAP 3 & ScrollTrigger", icon: "lightbulb-bolt" },
        { ar: "Locomotive / Lenis", en: "Locomotive / Lenis", icon: "graph-up" },
        { ar: "Three.js (WebGL) & OGL", en: "Three.js (WebGL) & OGL", icon: "plain" },
        { ar: "Framer Motion & Fabric.js", en: "Framer Motion & Fabric.js", icon: "pen-new-square" },
      ],
      delivery: [
        { icon: "cpu-bolt", text: bi("معدل أداء ثابت 60fps مع تصفير CLS وتحقيق FCP أقل من ثانية", "Sustained 60fps choreography with zero CLS and sub-second FCP") },
        { icon: "ruler-cross-pen", text: bi("توافق كامل RTL وLTR مع تخطيطات مرنة باستخدام CSS clamp()", "Full RTL/LTR precision with responsive fluid CSS clamp() geometry") },
        { icon: "stars", text: bi("تأثيرات GLSL Shaders وسحب إطارات Canvas بسلاسة سينمائية", "Custom GLSL displacement shaders and 60fps canvas frame-scrubbing") },
      ],
      relatedProjects: ["toulon-fragrance", "adham-portfolio", "macos-tahoe", "ralph-lauren-editorial"],
    },
    {
      id: "payments-appsec",
      slug: "payments-appsec",
      art: "/media/programs/art/cybersecurity.webp",
      image: "/media/programs/cybersecurity.webp",
      heroImage: "/media/programs/heroes/cybersecurity.webp",
      heroWord: bi("أمـــان", "APPSEC"),
      heroGauge: "SAST",
      title: bi("المدفوعات وأمن التطبيقات (AppSec)", "Payments & Zero-Trust AppSec"),
      body: bi(
        "تحصين التطبيقات بـ Supabase RLS وTOTP 2FA (AAL2) وPaymob API v1 وHMAC-SHA512 وUpstash Redis وCloudflare Turnstile وSemgrep.",
        "Hardening real-world platforms with Paymob API v1, 20/20 Supabase RLS, TOTP 2FA (AAL2), Cloudflare Turnstile, Upstash Redis, HMAC-SHA512, CSP/HSTS/CSRF, and Semgrep SAST."
      ),
      topics: [
        { ar: "Paymob API v1", en: "Paymob API v1", icon: "clipboard-check" },
        { ar: "Supabase RLS (20/20)", en: "Supabase RLS (20/20)", icon: "shield-check" },
        { ar: "TOTP 2FA (AAL2)", en: "TOTP 2FA (AAL2)", icon: "lock-keyhole" },
        { ar: "HMAC-SHA512", en: "HMAC-SHA512", icon: "check-circle" },
        { ar: "Upstash Redis", en: "Upstash Redis", icon: "bolt" },
        { ar: "Cloudflare Turnstile", en: "Cloudflare Turnstile", icon: "trusted" },
        { ar: "CSP / HSTS / CSRF", en: "CSP / HSTS / CSRF", icon: "eye-scan" },
        { ar: "Semgrep SAST & Gitleaks", en: "Semgrep SAST & Gitleaks", icon: "test-tube" },
        { ar: "Clerk Auth", en: "Clerk Auth", icon: "users-group-rounded" },
      ],
      delivery: [
        { icon: "shield-check", text: bi("0 تنبيهات Semgrep (503 قاعدة) و0 أسرار Gitleaks و0 ثغرات npm", "0 Semgrep SAST (503 rules), 0 Gitleaks secrets, 0 npm audit vulns") },
        { icon: "lock-keyhole", text: bi("تحقق ثابت زمنيًا timingSafeEqual لمعاملات الدفع والـ Webhooks", "Constant-time timingSafeEqual verification for payment callbacks & webhooks") },
        { icon: "check-circle", text: bi("اجتياز 35/35 اختبار أمان وحماية 20/20 جدولًا بسياسات RLS", "35/35 automated security tests passed across 20/20 RLS-locked tables") },
      ],
      relatedProjects: ["toulon-fragrance", "yoom-conferencing"],
    },
    {
      id: "backend-realtime",
      slug: "backend-realtime",
      art: "/media/programs/art/robotics.webp",
      image: "/media/programs/robotics.webp",
      heroImage: "/media/programs/heroes/drones.webp",
      heroWord: bi("أنظمـــة", "REALTIME"),
      heroGauge: "SYNC",
      title: bi("الأنظمة الخلفية والواجهات اللحظية", "Back-End, APIs & Realtime"),
      body: bi(
        "تطوير Node.js وExpress وREST APIs وServer Actions وWebSockets وLiveblocks CRDTs وStream Video SDK وBosta API v2 وResend.",
        "Building scalable Node.js, Express.js, RESTful APIs, Server Actions, WebSockets, Liveblocks CRDTs, Stream Video SDK, Bosta API v2, Resend, and WhatsApp Cloud API."
      ),
      topics: [
        { ar: "Node.js & Express.js", en: "Node.js & Express.js", icon: "settings" },
        { ar: "RESTful APIs & Actions", en: "RESTful APIs & Server Actions", icon: "code-square" },
        { ar: "WebSockets", en: "WebSockets", icon: "bolt" },
        { ar: "Liveblocks (CRDTs)", en: "Liveblocks (CRDTs)", icon: "users-group-two-rounded" },
        { ar: "Stream Video SDK (SFU)", en: "Stream Video SDK (SFU)", icon: "microphone-3" },
        { ar: "Bosta API v2 & Webhooks", en: "Bosta API v2 & Webhooks", icon: "box" },
        { ar: "Resend (RFC 8058)", en: "Resend (RFC 8058)", icon: "mail" },
        { ar: "WhatsApp Cloud API", en: "WhatsApp Cloud API", icon: "chat-round-line" },
      ],
      delivery: [
        { icon: "bolt", text: bi("تزامن مؤشرات متعدد المستخدمين بزمن استجابة أقل من 16ms", "Sub-16ms multiplayer cursor sync and conflict-free CRDT state") },
        { icon: "box", text: bi("أتمتة شحن Bosta وبوليصات PDF وإشعارات واتساب والبريد", "Automated Bosta shipping/AWB PDFs, Resend, and WhatsApp webhooks") },
        { icon: "microphone-3", text: bi("بث مرئي عالي الدقة منخفض الكمون عبر شبكة Stream SFU", "Ultra-low latency HD audio/video streaming over Stream SFU") },
      ],
      relatedProjects: ["toulon-fragrance", "figpro-vector", "yoom-conferencing"],
    },
    {
      id: "ai-mobile-state",
      slug: "ai-mobile-state",
      art: "/media/programs/art/artificial-intelligence.webp",
      image: "/media/programs/ai.webp",
      heroImage: "/media/programs/heroes/artificial-intelligence.webp",
      heroWord: bi("ذكـــاء", "AI & APP"),
      heroGauge: "LLM",
      title: bi("الذكاء الاصطناعي والموبايل وإدارة الحالة", "AI, Mobile & State"),
      body: bi(
        "تطوير أنظمة Gemini AI وOpenAI API وهندسة الأوامر، بالإضافة إلى React Native وExpo وZustand وRedux Toolkit وGit/GitHub.",
        "Building intelligent Gemini AI & OpenAI API features, prompt engineering, cross-platform React Native & Expo apps, Zustand, Redux Toolkit, and Git/GitHub workflows."
      ),
      topics: [
        { ar: "Gemini AI", en: "Gemini AI", icon: "stars" },
        { ar: "OpenAI API", en: "OpenAI API", icon: "cpu-bolt" },
        { ar: "هندسة الأوامر", en: "Prompt Engineering", icon: "pen-new-square" },
        { ar: "React Native", en: "React Native", icon: "devices" },
        { ar: "Expo", en: "Expo", icon: "laptop" },
        { ar: "Zustand", en: "Zustand", icon: "widget-add" },
        { ar: "Redux Toolkit", en: "Redux Toolkit", icon: "settings" },
        { ar: "Git / GitHub", en: "Git / GitHub", icon: "code-square" },
      ],
      delivery: [
        { icon: "stars", text: bi("دمج مستشاري ذكاء اصطناعي موجهين لبيانات المنتج الحقيقية", "Integrating product-grounded Gemini AI & OpenAI advisors") },
        { icon: "devices", text: bi("تطوير تطبيقات موبايل عابرة للمنصات بـ React Native وExpo", "Cross-platform mobile delivery with React Native and Expo") },
        { icon: "settings", text: bi("إدارة حالة نظيفة وسريعة عبر Zustand وRedux Toolkit", "Clean, high-performance state management with Zustand & Redux Toolkit") },
      ],
      relatedProjects: ["toulon-fragrance", "macos-tahoe", "figpro-vector"],
    },
    {
      id: "databases-cloud",
      slug: "databases-cloud",
      art: "/media/programs/art/renewable-energy-sustainability.webp",
      image: "/media/programs/energy.webp",
      heroImage: "/media/programs/heroes/renewable-energy-sustainability.webp",
      heroWord: bi("سحابـــة", "CLOUD"),
      heroGauge: "SQL",
      title: bi("قواعد البيانات والسحابة والأداء", "Databases, Cloud & Performance"),
      body: bi(
        "خبرة إنتاجية في PostgreSQL وSupabase وMongoDB وFirebase وPrisma ORM وDocker وVercel CI/CD & Cron وCloudinary وPostHog وsharp.",
        "Production architecture with PostgreSQL, Supabase, MongoDB, Firebase, Prisma ORM, Docker, Vercel CI/CD & Cron, Cloudinary, React Compiler, PostHog / Meta CAPI, and sharp."
      ),
      topics: [
        { ar: "PostgreSQL & RPCs", en: "PostgreSQL & Atomic RPCs", icon: "buildings-2" },
        { ar: "Supabase", en: "Supabase", icon: "bolt" },
        { ar: "Prisma ORM", en: "Prisma ORM", icon: "checklist-minimalistic" },
        { ar: "MongoDB & Firebase", en: "MongoDB & Firebase", icon: "box" },
        { ar: "Docker", en: "Docker", icon: "widget-add" },
        { ar: "Vercel CI/CD & Cron", en: "Vercel CI/CD & Cron", icon: "power" },
        { ar: "Cloudinary & sharp", en: "Cloudinary & sharp", icon: "glasses" },
        { ar: "PostHog / Meta CAPI", en: "PostHog / Meta CAPI", icon: "chart-2" },
      ],
      delivery: [
        { icon: "buildings-2", text: bi("مخططات قواعد بيانات مفهرسة (14 مفتاحًا أجنبيًا مفهرسًا)", "Indexed relational schemas with 14+ foreign-key indexes") },
        { icon: "power", text: bi("وظائف Cron للاسترداد التلقائي ومعالجة الصور الآمنة بـ sharp", "Automated Vercel Cron recovery and sharp EXIF/GPS image stripping") },
        { icon: "chart-2", text: bi("تتبع دقيق للأحداث والتحويلات عبر PostHog وMeta CAPI", "Server-side telemetry and conversion tracking via PostHog & Meta CAPI") },
      ],
      relatedProjects: ["toulon-fragrance", "yoom-conferencing"],
    },
    {
      id: "core-languages",
      slug: "core-languages",
      art: "/media/programs/art/electronics.webp",
      image: "/media/programs/electronics.webp",
      heroImage: "/media/programs/heroes/professional-skills-programs.webp",
      heroWord: bi("برمجـــة", "CODE"),
      heroGauge: "CORE",
      title: bi("لغات البرمجة والأساس الهندسي", "Core Languages & CS Foundation"),
      body: bi(
        "أساس أكاديمي وهندسي قوي في TypeScript وJavaScript (ES6+) وPython وSQL وC++ وDart وHTML5/CSS3.",
        "Strong computer science & production foundation across TypeScript, JavaScript (ES6+), Python, SQL, C++, Dart, and semantic HTML5/CSS3."
      ),
      topics: [
        { ar: "TypeScript", en: "TypeScript", icon: "code-square" },
        { ar: "JavaScript (ES6+)", en: "JavaScript (ES6+)", icon: "bolt" },
        { ar: "Python", en: "Python", icon: "cpu-bolt" },
        { ar: "SQL (PostgreSQL)", en: "SQL (PostgreSQL)", icon: "clipboard-list" },
        { ar: "C++", en: "C++", icon: "cpu" },
        { ar: "Dart", en: "Dart", icon: "devices" },
        { ar: "HTML5 / CSS3", en: "HTML5 / CSS3", icon: "ruler-cross-pen" },
      ],
      delivery: [
        { icon: "code-square", text: bi("كتابة كود TypeScript صارم آمن الأنواع من قاعدة البيانات للواجهة", "End-to-end strict TypeScript from SQL schema to React components") },
        { icon: "cpu", text: bi("أساس قوي في الخوارزميات وهياكل البيانات (علوم الحاسب 2027)", "Strong algorithms & systems grounding (B.Sc. Computer Science 2027)") },
        { icon: "ruler-cross-pen", text: bi("واجهة نظيفة سريعة بأقل اعتماديات ممكنة وأعلى توافق متصفحات", "Clean, zero-bloat web craft with cross-browser precision") },
      ],
      relatedProjects: ["ralph-lauren-editorial", "grilli-fine-dining", "adham-portfolio"],
    },
  ] as ProgramItem[],

  whyUs: [
    {
      id: "expertise",
      icon: "users-group-rounded",
      title: bi("تجارب حركة بمستوى Awwwards", "Awwwards-Grade 60fps Motion"),
      body: bi(
        "هندسة واجهات سينمائية بـ GSAP 3 وLocomotive/Lenis وThree.js WebGL وGLSL Shaders تحافظ على 60 إطارًا بسلاسة مطلقة.",
        "Architecting 60fps cinema with GSAP 3, Locomotive/Lenis, Three.js WebGL, and custom GLSL shaders with zero layout shift."
      ),
    },
    {
      id: "integrated",
      icon: "widget-4",
      title: bi("أمان صفري مُثبت بالأرقام", "Verified Zero-Trust AppSec"),
      body: bi(
        "0 تنبيهات Semgrep (503 قاعدة)، 0 أسرار Gitleaks، 0 ثغرات npm، 35/35 اختبار أمان، و20/20 جدول Supabase محمي بـ RLS.",
        "0 Semgrep SAST alerts (503 rules), 0 Gitleaks secrets, 0 npm audit vulns, 35/35 security tests, and 20/20 RLS-enforced tables."
      ),
    },
    {
      id: "diverse",
      icon: "cpu-bolt",
      title: bi("مدفوعات ومعاملات SQL ذرية", "Atomic SQL & Multi-Gateway Pay"),
      body: bi(
        "تكامل متقدم مع Paymob v1 (بطاقات/ميزة/محافظ/فوري) وHMAC-SHA512 وInstaPay وBosta v2 وقفل المخزون FOR UPDATE.",
        "Production Paymob v1 (Cards/Meeza, Wallets, Fawry), constant-time HMAC-SHA512 webhooks, InstaPay, Bosta v2, and FOR UPDATE locking."
      ),
    },
    {
      id: "network",
      icon: "hand-shake",
      title: bi("تعاون لحظي وبث HD فائق", "Sub-16ms CRDT & WebRTC"),
      body: bi(
        "بناء محررات تعاونية عبر Liveblocks CRDT وFabric.js ومنصات اجتماعات فيديو فائقة السرعة عبر Stream SFU وClerk Auth.",
        "Shipping conflict-free Liveblocks CRDT editors with Fabric.js and ultra-low latency Stream SFU HD conferencing secured by Clerk."
      ),
    },
    {
      id: "certified",
      icon: "medal-ribbons-star",
      title: bi("ذكاء اصطناعي مُدمج للإنتاج", "Production AI & LLM Workflows"),
      body: bi(
        "دمج Gemini AI وOpenAI API وهندسة الأوامر مع Resend (RFC 8058) وWhatsApp Cloud API وVercel Cron لأتمتة حقيقية.",
        "Shipping Gemini AI advisors, OpenAI workflows, Resend RFC 8058 messaging, WhatsApp Cloud API, and Vercel Cron recovery."
      ),
    },
    {
      id: "sectors",
      icon: "buildings-2",
      title: bi("ملكية Full-Stack متكاملة", "End-to-End Full-Stack Ownership"),
      body: bi(
        "من تصميم الواجهة والـ Shaders حتى 91 مسارًا و49 API وقواعد بيانات PostgreSQL المفهرسة وCI/CD جاهز للتوسع العالمي.",
        "Full lifecycle delivery from shaders and fluid typography to 91-route Next.js 16 architectures, indexed PostgreSQL, and CI/CD."
      ),
    },
  ] as WhyItem[],

  projects: [
    {
      id: "toulon",
      slug: "toulon-fragrance",
      title: bi("TOULON (طولون) — متجر عطور فاخر (المشروع الرائد)", "TOULON — Luxury Fragrance E-Commerce (Flagship)"),
      partner: bi("منصة تجارة إلكترونية فاخرة متكاملة · مشروع رائد", "Flagship Luxury RTL Storefront · Live Production"),
      summary: bi(
        "متجر عطور فاخر RTL بـ 91 مسارًا و49 API يجمع بين حركة 60fps بـ Canvas Video Frame-Scrubbing وLocomotive v5/GSAP، وبين مدفوعات Paymob v1 وBosta v2 ومستشار Gemini AI وأمان صفري كامل (0 ثغرات Semgrep عبر 503 قاعدة).",
        "Architected a luxury RTL storefront (91 routes, 49 APIs, Turbopack, React Compiler) uniting 60fps canvas video frame-scrubbing and Locomotive v5 + GSAP ScrollTrigger with Paymob v1 payments, atomic PostgreSQL RPCs, Bosta v2 shipping, Gemini AI advisor, and 0-vuln Zero-Trust AppSec."
      ),
      highlights: [
        bi("حركة بمستوى Awwwards: سحب إطارات فيديو 60fps على Canvas، وتنسيق Locomotive v5/Lenis + GSAP ScrollTrigger، ومعرض متحول مع التمرير، و14 مفتاحًا أجنبيًا مفهرسًا.", "Awwwards Motion & Performance: 91 routes with Turbopack & React Compiler, 60fps canvas video frame-scrubbing, Locomotive v5/Lenis + GSAP ScrollTrigger, scroll-morphing gallery, ISR/SSG, non-blocking after(), and 14 indexed foreign keys."),
        bi("خلفية وتكاملات متكاملة: 49 واجهة API وPostgreSQL RPCs ذرية (قفل FOR UPDATE ومفاتيح منع التكرار والتسعير من الخادم)، ولاء 5% Cashback، شحن Bosta Egypt v2 وبوليصات AWB PDF، وResend وWhatsApp Cloud وGemini AI.", "Full-Stack Backend & Integrations: 49 API routes, atomic PostgreSQL RPCs (FOR UPDATE stock locking, idempotency, server-authoritative pricing), 5% cashback ledger, Bosta v2 AWB PDFs & webhooks, Resend (RFC 8058), WhatsApp Cloud API, Vercel Cron recovery, and Gemini AI advisor."),
        bi("مدفوعات متعددة البوابات (مصر): Paymob Unified Intention API v1 (البطاقات/ميزة/المحافظ/فوري) مع تحقق timingSafeEqual HMAC-SHA512 وتراجع ذري للاسترداد، وإيصالات InstaPay مع sharp EXIF strip وفحص Magic Bytes، والدفع عند الاستلام.", "Multi-Gateway Payments (Egypt): Paymob Unified Intention API v1 (Cards/Meeza, Wallets, Fawry) with constant-time HMAC-SHA512 verification, atomic decline/refund/void rollbacks, InstaPay upload (sharp EXIF/GPS strip + magic-byte checks), and COD."),
        bi("أمان مؤسسي صفري: فرض RLS على 20/20 جدولًا وحاويات تخزين مغلقة، ولوحة /admin مخفية بـ 404 مع TOTP 2FA AAL2، وتحديد معدل Upstash Redis وCloudflare Turnstile وCSP/HSTS/CSRF عبر proxy.ts — بنتيجة 0 Semgrep SAST (503 قاعدة) و35/35 اختبار أمان.", "Enterprise Zero-Trust AppSec: 20/20 RLS tables, locked storage buckets, 404-cloaked /admin (allowlist + fail-closed TOTP 2FA AAL2 + audit logs), Upstash Redis rate limiting, Cloudflare Turnstile, edge CSP/HSTS/CSRF proxy.ts — 0 Semgrep SAST (503 rules), 0 Gitleaks, 0 npm vulns, 35/35 tests."),
      ],
      cover: "/media/projects/toulon/cover.jpg",
      gallery: [
        "/media/projects/toulon/cover.jpg",
        "/media/services/film/tech-ai.webp",
        "/media/services/film/labs.webp",
        "/media/scenes/vision-highway.webp",
      ],
      stats: [
        { n: 91, label: bi("مسار إنتاجي", "Routes") },
        { n: 49, label: bi("واجهة API", "API Routes") },
        { n: 503, label: bi("قاعدة SAST (0 ثغرات)", "SAST Rules (0 Vulns)") },
      ],
      tags: [
        bi("Next.js 16.4", "Next.js 16.4"),
        bi("Supabase RLS", "Supabase RLS"),
        bi("Paymob v1", "Paymob v1"),
        bi("GSAP 3 + Locomotive", "GSAP 3 + Locomotive"),
        bi("Gemini AI", "Gemini AI"),
      ],
      relatedProgram: "payments-appsec",
      liveUrl: "https://toulon-mu.vercel.app",
      repoLabel: bi("عرض حي · مستودع خاص", "Live Demo · Private Repo"),
    },
    {
      id: "adham",
      slug: "adham-portfolio",
      title: bi("Adham Portfolio — معرض إبداعي ثلاثي الأبعاد WebGL", "Adham Portfolio — Creative 3D WebGL Showcase"),
      partner: bi("معرض أعمال تفاعلي ثلاثي الأبعاد · Svelte 5 & Three.js", "Awwwards-Inspired 3D WebGL Showcase"),
      summary: bi(
        "معرض إبداعي مستوحى من Awwwards يتميز بعارض أعمال تفاعلي Three.js WebGL مع GLSL Displacement Shaders مخصصة وتمرير فيزيائي وسرعة FCP أقل من ثانية عبر Svelte 5 Runes.",
        "Architected an Awwwards-inspired portfolio featuring a Three.js WebGL interactive work slider with custom GLSL displacement shaders, physics-based inertia scrolling, Svelte 5 Runes zero-runtime overhead, and sub-second FCP."
      ),
      highlights: [
        bi("بناء عارض أعمال Three.js WebGL تفاعلي مع GLSL Displacement Shaders مخصصة وتمرير فيزيائي ناعم عبر Slickscroll.", "Architected a Three.js WebGL interactive work slider with custom GLSL displacement shaders and physics-based inertia scrolling."),
        bi("هندسة بـ Svelte 5 Runes وSvelteKit 2 لأداء تفاعلي بدون حمل تشغيلي، وتوقيع SVG متحرك عبر anime.js مع FCP أقل من ثانية.", "Engineered with Svelte 5 Runes for zero-runtime reactivity overhead, animated SVG signature interpolation via anime.js, and an ultra-fast sub-second FCP."),
      ],
      cover: "/media/projects/adham/cover.jpg",
      gallery: [
        "/media/projects/adham/cover.jpg",
        "/media/services/film/training.webp",
        "/media/scenes/light-tunnel.webp",
        "/media/values/innovation.webp",
      ],
      stats: [
        { n: 60, label: bi("إطار بالثانية WebGL", "FPS WebGL") },
        { n: 5, label: bi("Svelte Runes", "Svelte Runes") },
      ],
      tags: [
        bi("Svelte 5", "Svelte 5"),
        bi("Three.js WebGL", "Three.js WebGL"),
        bi("GLSL Shaders", "GLSL Shaders"),
        bi("TypeScript", "TypeScript"),
      ],
      relatedProgram: "frontend-motion-3d",
      liveUrl: "https://adham-portfolio-pi.vercel.app",
      repoLabel: bi("عرض حي · GitHub", "Live Demo · GitHub"),
    },
    {
      id: "macos",
      slug: "macos-tahoe",
      title: bi("macOS 26 Tahoe — نظام سطح مكتب تفاعلي Liquid Glass", "macOS 26 Tahoe — Interactive Liquid Glass Desktop OS"),
      partner: bi("محاكاة نظام تشغيل متكامل في المتصفح · React 18, Zustand & Upstash", "Browser-Native macOS 26 Tahoe OS Experience"),
      summary: bi(
        "تجربة سطح مكتب macOS 26 Tahoe Liquid Glass كاملة داخل المتصفح مع إقلاع وشاشة قفل وDynamic Island وSpotlight Search (⌘K) وControl Center وDock متفاعل وأكثر من 20 تطبيقًا تفاعليًا (VS Code، Terminal، Finder، Safari، Bear، Messages مع Upstash Redis وResend).",
        "Engineered an interactive macOS 26 Tahoe Liquid Glass desktop environment in the browser featuring boot & lock screens, Dynamic Island, Control Center, Spotlight Search (⌘K), magnified Dock, draggable react-rnd windows, and 20+ native apps (VS Code, Terminal, Finder, Safari, Bear, Music, and an Upstash Redis + Resend Messages suite)."
      ),
      highlights: [
        bi("تجربة macOS 26 Tahoe أصيلة: تسلسل إقلاع، شاشة قفل، شريط قوائم علوي، Dynamic Island، مركز تحكم، بحث Spotlight (⌘K)، Launchpad، وDock بتكبير ديناميكي مع وضع ليلي ونهاري كامل.", "Authentic macOS 26 Tahoe shell: boot sequence, Lock/Login screen, Top Menu Bar, Dynamic Island, Control Center, Spotlight Search (⌘K), Launchpad, Notification Center, and spring-magnified Dock with full Liquid Glass light/dark themes."),
        bi("أكثر من 20 تطبيقًا تفاعليًا: بيئة VS Code Dark+ متعددة التبويبات، وتطبيق Bear للمشاريع، ومشغل Music متزامن مع Dynamic Island، وTerminal وFinder وSafari وFaceTime وTypora (Milkdown) وMaps.", "20+ interactive apps: Dark+ VS Code workbench, Bear portfolio docs, Music player synchronized with Dynamic Island & Control Center, Terminal, Finder, Safari, FaceTime, Milkdown Typora editor, and Maps."),
        bi("معمارية أمان خلفية حقيقية: جدار زوار عام للإضافة فقط وصندوق رسائل خاص محمي بـ crypto.timingSafeEqual وSHA-256 وجلسات HttpOnly مع Upstash Redis وإشعارات بريد فورية عبر Resend.", "Security-hardened backend APIs: append-only Public Visitor Wall + password-locked Private Inbox backed by Upstash Redis, instant Resend email alerts, timingSafeEqual SHA-256 verification, and HttpOnly HMAC sessions."),
      ],
      cover: "/media/projects/macos/cover.jpg",
      gallery: [
        "/media/projects/macos/cover.jpg",
        "/media/services/film/events.webp",
        "/media/services/film/equipment.webp",
        "/media/values/empowerment.webp",
      ],
      stats: [
        { n: 20, label: bi("تطبيق نظام تفاعلي", "Native OS Apps") },
        { n: 60, label: bi("إطار Liquid Glass", "FPS Liquid Glass") },
      ],
      tags: [
        bi("React 18 + Vite", "React 18 + Vite"),
        bi("Framer Motion", "Framer Motion"),
        bi("Zustand + UnoCSS", "Zustand + UnoCSS"),
        bi("Upstash Redis", "Upstash Redis"),
      ],
      relatedProgram: "frontend-motion-3d",
      liveUrl: "https://macos-portfolio-coral.vercel.app",
      repoLabel: bi("عرض حي · GitHub", "Live Demo · GitHub"),
    },
    {
      id: "ralph",
      slug: "ralph-lauren-editorial",
      title: bi("Ralph Lauren — تجربة أزياء تحريرية فاخرة", "Ralph Lauren — Luxury Editorial Web Experience"),
      partner: bi("كتالوج أزياء فاخر تفاعلي · GSAP 3 & Locomotive Scroll", "Luxury Editorial Lookbook"),
      summary: bi(
        "تجربة Lookbook تحريرية تبرز تراث أزياء Ralph Lauren مع تمرير Locomotive Scroll بـ 60fps مرتبط بـ GSAP ScrollTrigger Proxy ومؤشر مغناطيسي يستشعر السرعة وتخطيطات CSS clamp().",
        "Developed an editorial lookbook showcasing Ralph Lauren’s couture heritage with 60fps Locomotive Scroll paired with GSAP ScrollTrigger proxy, velocity-aware magnetic cursor tracking, and fluid CSS clamp() layouts."
      ),
      highlights: [
        bi("تمرير سلس 60fps عبر Locomotive Scroll مرتبط بـ GSAP ScrollTrigger Proxy لكشف عناصر الأزياء بشفافية وتصفير تحول التخطيط.", "60fps Locomotive Scroll paired with GSAP ScrollTrigger proxy and transparent lookbook product reveals with zero layout shift."),
        bi("مؤشر مغناطيسي متفاعل مع سرعة الحركة وتخطيطات مرنة بالكامل عبر CSS clamp() بـ Vanilla JS وCSS3.", "Velocity-aware magnetic cursor tracking and responsive fluid layouts using CSS clamp()."),
      ],
      cover: "/media/projects/ralph/cover.jpg",
      gallery: [
        "/media/projects/ralph/cover.jpg",
        "/media/values/ambition.webp",
        "/media/about/about-1.webp",
        "/media/about/about-2.webp",
      ],
      stats: [
        { n: 60, label: bi("إطار بالثانية", "FPS Smooth") },
        { n: 0, label: bi("تحول في التخطيط CLS", "Layout Shift CLS") },
      ],
      tags: [
        bi("GSAP 3", "GSAP 3"),
        bi("ScrollTrigger", "ScrollTrigger"),
        bi("Locomotive Scroll", "Locomotive Scroll"),
        bi("CSS clamp()", "CSS clamp()"),
      ],
      relatedProgram: "frontend-motion-3d",
      liveUrl: "https://ralph-lauren-experience.vercel.app",
      repoLabel: bi("عرض حي · GitHub", "Live Demo · GitHub"),
    },
    {
      id: "figpro",
      slug: "figpro-vector",
      title: bi("FigPro — منصة تصميم متجهي تعاوني لحظي", "FigPro — Collaborative Vector Design Platform"),
      partner: bi("محرر تصميم متعدد المستخدمين · Next.js 16 & Liveblocks CRDT", "Real-Time Multiplayer Vector Editor"),
      summary: bi(
        "محرر تصميم تعاوني متكامل بمؤشرات متعددة المستخدمين بزمن استجابة أقل من 16ms ومزامنة خالية من التعارض عبر Liveblocks CRDT ومحرك رسوميات Fabric.js وتصدير Vector-to-PDF.",
        "Engineered a collaborative vector design editor with sub-16ms multiplayer cursor tracking, conflict-free Liveblocks CRDT room sync, Fabric.js HTML5 canvas engine, spatial discussion pinning, and client-side vector-to-PDF export."
      ),
      highlights: [
        bi("تتبع مؤشرات متعددة المستخدمين بزمن استجابة أقل من 16ms ومزامنة غرف خالية من التعارض عبر Liveblocks CRDTs وWebSockets.", "Engineered sub-16ms multiplayer cursor tracking and conflict-free room synchronization via Liveblocks CRDTs."),
        bi("دمج محرك Fabric.js HTML5 لتحرير العناصر المتجهية، وتثبيت النقاشات على الإحداثيات المكانية، والتصدير المباشر إلى PDF من المتصفح.", "Integrated Fabric.js HTML5 canvas supporting vector object manipulation, spatial coordinate discussion pinning, and client-side vector-to-PDF export."),
      ],
      cover: "/media/projects/figpro/cover.jpg",
      gallery: [
        "/media/projects/figpro/cover.jpg",
        "/media/services/film/events.webp",
        "/media/services/film/equipment.webp",
        "/media/values/empowerment.webp",
      ],
      stats: [
        { n: 16, label: bi("مللي ثانية للمزامنة (<16ms)", "ms Cursor Sync") },
        { n: 19, label: bi("React + Next.js 16", "React 19 Engine") },
      ],
      tags: [
        bi("Next.js 16", "Next.js 16"),
        bi("Fabric.js", "Fabric.js"),
        bi("Liveblocks CRDT", "Liveblocks CRDT"),
        bi("WebSockets", "WebSockets"),
      ],
      relatedProgram: "backend-realtime",
      liveUrl: "https://figma-anas.vercel.app",
      repoLabel: bi("عرض حي · GitHub", "Live Demo · GitHub"),
    },
    {
      id: "yoom",
      slug: "yoom-conferencing",
      title: bi("YOOM — منصة مؤتمرات مرئية للمؤسسات", "YOOM — Enterprise Video Conferencing Platform"),
      partner: bi("اجتماعات فيديو HD فائقة السرعة · Next.js 15 & Stream SFU", "Enterprise WebRTC Video Platform"),
      summary: bi(
        "منصة مؤتمرات مرئية مؤسسية تدعم الاجتماعات المجدولة وتوجيه الغرف الديناميكي وبث HD منخفض الكمون عبر شبكة Stream SFU مع مصادقة Clerk Auth دون كشف بيانات الاعتماد.",
        "Built an enterprise video conferencing system with scheduled meetings, dynamic room routing, zero credential exposure via Clerk Auth & Server Actions, and ultra-low latency HD broadcasting on Stream’s SFU network."
      ),
      highlights: [
        bi("نظام اجتماعات مؤسسي بالجدولة وتوجيه الغرف الديناميكي وحماية كاملة عبر Clerk Auth وServer Actions دون أي تسريب لمفاتيح الاعتماد.", "Built scheduled meetings, dynamic room routing, and zero credential exposure via Clerk Auth and Server Actions."),
        bi("إدارة بث فيديو وصوت عالي الدقة منخفض الكمون عبر شبكة Stream SFU مع مشاركة الشاشة والتحكم في المشاركين وإعادة تشغيل التسجيلات.", "Orchestrated ultra-low latency HD video/audio broadcasting using Stream’s SFU network, screen sharing, participant controls, and recording playback."),
      ],
      cover: "/media/projects/yoom/cover.jpg",
      gallery: [
        "/media/projects/yoom/cover.jpg",
        "/media/services/film/consulting.webp",
        "/media/scenes/horizon.webp",
        "/media/values/quality.webp",
      ],
      stats: [
        { n: 15, label: bi("Next.js + React 19", "Next.js 15 Stack") },
        { n: 100, label: bi("% مصادقة آمنة Clerk", "% Zero-Leak Auth") },
      ],
      tags: [
        bi("Next.js 15", "Next.js 15"),
        bi("Stream Video SDK", "Stream Video SDK"),
        bi("Clerk Auth", "Clerk Auth"),
        bi("WebRTC SFU", "WebRTC SFU"),
      ],
      relatedProgram: "backend-realtime",
      liveUrl: "https://zoom-anas.vercel.app",
      repoLabel: bi("عرض حي · GitHub", "Live Demo · GitHub"),
    },
    {
      id: "star",
      slug: "star-studio-runway",
      title: bi("Star Studio — عرض أزياء رقمي تفاعلي", "Star Studio — Haute Couture Fashion Runway"),
      partner: bi("منصة عرض أزياء طليعية · React 18 & GSAP Parallax", "Avant-Garde Digital Runway"),
      summary: bi(
        "منصة عرض أزياء رقمية طليعية بتأثيرات Parallax متعددة المحاور عبر GSAP 3 وتمرير فيزيائي ناعم وطباعة Brutalist حديثة ومكونات تفاعلية متوافقة 100% مع كل الأجهزة.",
        "Designed an avant-garde digital fashion runway with multi-axis GSAP parallax choreography, fluid inertia scrolling, modern brutalist typography, dynamic service catalogs, and 100% cross-device fidelity."
      ),
      highlights: [
        bi("حركات Parallax متعددة المحاور عبر GSAP 3 وLocomotive Scroll وFramer Motion مع طباعة Brutalist عصرية.", "Multi-axis GSAP parallax choreography, fluid inertia scrolling, and modern brutalist typography."),
        bi("بناء مكونات واجهة معيارية وكتالوجات خدمات ديناميكية ومسارات استفسار متجاوبة بدقة 100% على كل الشاشات.", "Constructed modular interactive UI components, dynamic service catalogs, and responsive inquiry funnels with 100% cross-device fidelity."),
      ],
      cover: "/media/projects/star/cover.jpg",
      gallery: [
        "/media/projects/star/cover.jpg",
        "/media/about/about-3.webp",
        "/media/services/film/competitions.webp",
        "/media/values/impact.webp",
      ],
      stats: [
        { n: 100, label: bi("% توافق كل الأجهزة", "% Cross-Device") },
        { n: 60, label: bi("إطار بالثانية Parallax", "FPS Parallax") },
      ],
      tags: [
        bi("React 18 + Vite", "React 18 + Vite"),
        bi("GSAP 3", "GSAP 3"),
        bi("Framer Motion", "Framer Motion"),
        bi("Locomotive", "Locomotive"),
      ],
      relatedProgram: "frontend-motion-3d",
      liveUrl: "https://star-studio-orcin.vercel.app",
      repoLabel: bi("عرض حي · GitHub", "Live Demo · GitHub"),
    },
    {
      id: "grilli",
      slug: "grilli-fine-dining",
      title: bi("Grilli — منصة مطعم فاخر وحجز طاولات", "Grilli — Fine Dining & Table Reservation Platform"),
      partner: bi("تجربة ضيافة فاخرة · 3D Parallax بدون اعتماديات خارجية", "Fine Dining Interactive Platform"),
      summary: bi(
        "تجربة مطعم فاخر بعرض رئيسي حركي و3D Vector Parallax يتتبع سرعة المؤشر في الوقت الحقيقي، مع نظام حجز طاولات تفاعلي وهيدر ذكي يختفي عند التمرير بدون أي مكتبات خارجية.",
        "Engineered a fine-dining web experience with a kinetic hero carousel, real-time cursor-velocity 3D vector parallax, interactive table reservation validation, smart hide-on-scroll header, and mobile drawer with zero external dependencies."
      ),
      highlights: [
        bi("عرض رئيسي حركي وتأثير 3D Vector Parallax يحسب إزاحات سرعة المؤشر لحظيًا بدقة عالية.", "Kinetic hero carousel and mouse-tracked 3D vector parallax calculating cursor velocity offsets in real time."),
        bi("تحقق تفاعلي لحجز الطاولات ومتحكم هيدر ذكي وقائمة موبايل سلسة بصفر اعتماديات خارجية.", "Interactive table reservation validation, smart hide-on-scroll header controller, and mobile drawer with zero external dependencies."),
      ],
      cover: "/media/projects/grilli/cover.jpg",
      gallery: [
        "/media/projects/grilli/cover.jpg",
        "/media/about/about-4.webp",
        "/media/about/about-5.webp",
        "/media/scenes/mission-gallery.webp",
      ],
      stats: [
        { n: 0, label: bi("اعتماديات خارجية", "External Deps") },
        { n: 60, label: bi("إطار 3D Parallax", "FPS 3D Parallax") },
      ],
      tags: [
        bi("HTML5 / CSS3", "HTML5 / CSS3"),
        bi("JavaScript ES6+", "JavaScript ES6+"),
        bi("3D Parallax", "3D Parallax"),
        bi("Interactive Booking", "Interactive Booking"),
      ],
      relatedProgram: "core-languages",
      liveUrl: "https://grilli-restaurant-one.vercel.app",
      repoLabel: bi("عرض حي · GitHub", "Live Demo · GitHub"),
    },
  ] as ProjectItem[],

  techStack: [
    // Front-End, Motion & 3D (gov group)
    { id: "nextjs", name: "Next.js 16", image: "/media/tech/nextjs.svg", width: 150, height: 60, group: "gov" },
    { id: "react", name: "React 19", image: "/media/tech/react.svg", width: 150, height: 60, group: "gov" },
    { id: "typescript", name: "TypeScript", image: "/media/tech/typescript.svg", width: 150, height: 60, group: "gov" },
    { id: "tailwind", name: "Tailwind v4", image: "/media/tech/tailwind.svg", width: 150, height: 60, group: "gov" },
    { id: "gsap", name: "GSAP 3", image: "/media/tech/gsap.svg", width: 150, height: 60, group: "gov" },
    { id: "threejs", name: "Three.js", image: "/media/tech/threejs.svg", width: 150, height: 60, group: "gov" },
    { id: "lenis", name: "Lenis / Loco", image: "/media/tech/lenis.svg", width: 150, height: 60, group: "gov" },
    { id: "framer", name: "Framer Motion", image: "/media/tech/framer.svg", width: 150, height: 60, group: "gov" },
    { id: "svelte", name: "Svelte 5", image: "/media/tech/svelte.svg", width: 150, height: 60, group: "gov" },
    { id: "angular", name: "Angular 16+", image: "/media/tech/angular.svg", width: 150, height: 60, group: "gov" },
    { id: "ogl", name: "OGL WebGL", image: "/media/tech/ogl.svg", width: 150, height: 60, group: "gov" },
    { id: "fabric", name: "Fabric.js", image: "/media/tech/fabric.svg", width: 150, height: 60, group: "gov" },
    // Back-End, APIs & Realtime (found group)
    { id: "nodejs", name: "Node.js", image: "/media/tech/nodejs.svg", width: 150, height: 60, group: "found" },
    { id: "express", name: "Express.js", image: "/media/tech/express.svg", width: 150, height: 60, group: "found" },
    { id: "liveblocks", name: "Liveblocks", image: "/media/tech/liveblocks.svg", width: 150, height: 60, group: "found" },
    { id: "stream", name: "Stream SDK", image: "/media/tech/stream.svg", width: 150, height: 60, group: "found" },
    { id: "bosta", name: "Bosta API v2", image: "/media/tech/bosta.svg", width: 150, height: 60, group: "found" },
    { id: "resend", name: "Resend", image: "/media/tech/resend.svg", width: 150, height: 60, group: "found" },
    { id: "whatsapp", name: "WhatsApp API", image: "/media/tech/whatsapp.svg", width: 150, height: 60, group: "found" },
    // Payments & Zero-Trust AppSec (edu group)
    { id: "paymob", name: "Paymob v1", image: "/media/tech/paymob.svg", width: 150, height: 60, group: "edu" },
    { id: "supabase", name: "Supabase RLS", image: "/media/tech/supabase.svg", width: 150, height: 60, group: "edu" },
    { id: "upstash", name: "Upstash Redis", image: "/media/tech/upstash.svg", width: 150, height: 60, group: "edu" },
    { id: "cloudflare", name: "Turnstile", image: "/media/tech/cloudflare.svg", width: 150, height: 60, group: "edu" },
    { id: "semgrep", name: "Semgrep SAST", image: "/media/tech/semgrep.svg", width: 150, height: 60, group: "edu" },
    { id: "clerk", name: "Clerk Auth", image: "/media/tech/clerk.svg", width: 150, height: 60, group: "edu" },
    // Databases, Cloud & AI (cos group)
    { id: "postgresql", name: "PostgreSQL", image: "/media/tech/postgresql.svg", width: 150, height: 60, group: "cos" },
    { id: "prisma", name: "Prisma ORM", image: "/media/tech/prisma.svg", width: 150, height: 60, group: "cos" },
    { id: "mongodb", name: "MongoDB", image: "/media/tech/mongodb.svg", width: 150, height: 60, group: "cos" },
    { id: "gemini", name: "Gemini AI", image: "/media/tech/gemini.svg", width: 150, height: 60, group: "cos" },
    { id: "openai", name: "OpenAI API", image: "/media/tech/openai.svg", width: 150, height: 60, group: "cos" },
    { id: "docker", name: "Docker", image: "/media/tech/docker.svg", width: 150, height: 60, group: "cos" },
    { id: "vercel", name: "Vercel CI/CD", image: "/media/tech/vercel.svg", width: 150, height: 60, group: "cos" },
    { id: "cloudinary", name: "Cloudinary", image: "/media/tech/cloudinary.svg", width: 150, height: 60, group: "cos" },
    { id: "posthog", name: "PostHog/CAPI", image: "/media/tech/posthog.svg", width: 150, height: 60, group: "cos" },
    { id: "reactnative", name: "React Native", image: "/media/tech/reactnative.svg", width: 150, height: 60, group: "cos" },
    { id: "python", name: "Python & C++", image: "/media/tech/python.svg", width: 150, height: 60, group: "cos" },
  ] as TechBadge[],

  certs: [
    {
      id: "meta-frontend",
      image: "/media/certs/meta-frontend.svg",
      icon: "trusted",
      eyebrow: bi("Meta via Coursera", "Meta via Coursera"),
      title: bi("Meta Front-End Developer Certificate", "Meta Front-End Developer Certificate"),
      alt: "Meta Front-End Developer Professional Certificate",
    },
    {
      id: "bsc-cs",
      image: "/media/certs/bsc-cs-ryada.svg",
      icon: "square-academic-cap",
      eyebrow: bi("جامعة الريادة · 2027", "Al Ryada Univ · 2027"),
      title: bi("بكالوريوس علوم الحاسب", "B.Sc. in Computer Science"),
      alt: "B.Sc. in Computer Science — Al Ryada University, Egypt",
    },
    {
      id: "appsec-audit",
      image: "/media/certs/appsec-audit.svg",
      icon: "shield-check",
      eyebrow: bi("0/503 Semgrep SAST", "0/503 Semgrep SAST"),
      title: bi("توثيق الأمان الصفري (35/35 اختبار)", "Zero-Trust AppSec Verified (35/35)"),
      alt: "Zero-Trust AppSec Security Verification",
    },
    {
      id: "toulon-arch",
      image: "/media/certs/toulon-architecture.svg",
      icon: "medal-ribbons-star",
      eyebrow: bi("91 مسار · 49 API", "91 Routes · 49 APIs"),
      title: bi("معمارية TOULON الإنتاجية", "TOULON Flagship Architecture"),
      alt: "TOULON Flagship Engineering Architecture",
    },
  ] as CertItem[],

  engagements: [
    {
      id: "fullstack-role",
      slug: "fullstack-frontend-engineer",
      dept: bi("توظيف بدوام كامل", "Full-Time Role"),
      title: bi("مهندس برمجيات Full-Stack & Front-End (عن بُعد / انتقال)", "Full-Stack & Front-End Software Engineer (Remote / Relocation)"),
      location: bi("عن بُعد عالميًا أو انتقال دولي", "Global Remote or Relocation"),
      type: bi("دوام كامل", "Full-Time"),
      summary: bi(
        "جاهز للانضمام لفرق هندسية طموحة لبناء منصات Next.js 16 وReact 19 وPostgreSQL عالية الأداء والأمان وتجارب حركة 60fps.",
        "Available to join ambitious product engineering teams building high-craft Next.js 16, React 19, PostgreSQL, WebGL, and AI-powered systems."
      ),
      responsibilities: [
        bi("قيادة هندسة الواجهات الأمامية وNext.js 16 App Router وReact Compiler", "Architecting Next.js 16 App Router, ISR/SSG, and React 19 UI systems"),
        bi("تصميم قواعد بيانات PostgreSQL / Supabase مع RLS ومعاملات ذرية", "Designing PostgreSQL/Supabase schemas with strict RLS and atomic RPCs"),
        bi("تنفيذ تجارب حركة 60fps بـ GSAP 3 وThree.js وLenis", "Delivering 60fps GSAP 3, Three.js WebGL, and Lenis experiences"),
      ],
      requirements: [
        bi("متاح للعمل الفوري عن بُعد أو الانتقال من مصر", "Immediately open to remote work & international relocation from Egypt"),
        bi("تواصل احترافي باللغتين العربية (لغة أم) والإنجليزية", "Native Arabic speaker with working technical English"),
      ],
    },
    {
      id: "flagship-build",
      slug: "flagship-ecommerce-motion-build",
      dept: bi("مشروع مخصص", "Flagship Build"),
      title: bi("تطوير متجر إلكتروني فاخر أو منصة ويب بمستوى Awwwards", "Luxury E-Commerce or Awwwards-Grade Web Platform"),
      location: bi("مصر · الخليج · عالمي", "Egypt · GCC · Worldwide"),
      type: bi("تنفيذ متكامل", "End-to-End Delivery"),
      summary: bi(
        "بناء منصتك من الصفر إلى الإنتاج بـ Next.js 16 وبوابات الدفع (Paymob / InstaPay) والشحن (Bosta) وحركة سينمائية 60fps.",
        "End-to-end delivery from 3D/GSAP motion choreography to Paymob/Bosta commerce, Gemini AI advisors, and enterprise security."
      ),
      responsibilities: [
        bi("حركة سينمائية 60fps وتصميم RTL/LTR مثالي", "60fps Awwwards motion choreography and pixel-perfect RTL/LTR"),
        bi("بوابات الدفع والشحن وإشعارات Resend وWhatsApp", "Payment gateways, automated shipping, Resend, and WhatsApp Cloud"),
      ],
      requirements: [
        bi("ملكية كاملة للشيفرة المصدرية وتوثيق هندسي وأمني كامل", "Full source ownership with automated Semgrep & security verification"),
      ],
    },
    {
      id: "appsec-audit",
      slug: "appsec-performance-hardening",
      dept: bi("استشارة وتحصين", "Security & Performance"),
      title: bi("تحصين الأمان الصفري (Zero-Trust AppSec) وتحسين الأداء", "Zero-Trust AppSec & 60fps Performance Hardening"),
      location: bi("عن بُعد", "Remote"),
      type: bi("تدقيق وتنفيذ", "Audit & Hardening"),
      summary: bi(
        "مراجعة وتحصين تطبيقات Next.js وSupabase بـ RLS وTOTP 2FA وUpstash Redis وCSP/HSTS/CSRF وSemgrep SAST حتى صفر ثغرات.",
        "Comprehensive hardening of Next.js & Supabase production apps — RLS enforcement, TOTP 2FA AAL2, Redis rate limits, CSP/HSTS/CSRF, and 0-finding Semgrep SAST."
      ),
      responsibilities: [
        bi("تطبيق RLS كامل واختبارات أمان آلية وتأمين الـ Webhooks", "Full RLS coverage, automated security test suites, and HMAC webhook verification"),
        bi("رفع سرعة FCP وLCP وتحسين React Compiler وISR/SSG", "Core Web Vitals tuning, React Compiler optimization, and caching"),
      ],
      requirements: [
        bi("تقرير تحقق شامل يشمل Semgrep وGitleaks وnpm audit", "Full verification report covering Semgrep SAST, Gitleaks, and npm audit"),
      ],
    },
  ] as EngagementRole[],

  site: {
    common: {
      mark: "/media/brand/mark.svg",
      logo: {
        color: "/media/brand/logo-color.svg",
        white: "/media/brand/logo-white.svg",
        alt: bi("أنس محفوظ", "Anas Mahfouz"),
      },
      faces: [
        "/media/avatars/beanie-1.webp",
        "/media/avatars/saudi-male.webp",
        "/media/avatars/hijab-1.webp",
        "/media/avatars/saudi-male-2.webp",
        "/media/avatars/beard-1.webp",
      ],
      trustMarks: [
        {
          id: "meta",
          name: bi("شهادة Meta لمطوري الواجهات الأمامية", "Meta Front-End Developer Certificate"),
          image: bi("/media/certs/marks/meta-cert.svg", "/media/certs/marks/meta-cert.svg"),
        },
        {
          id: "next16",
          name: bi("متخصص Next.js 16 وReact 19", "Next.js 16 & React 19 Specialist"),
          image: bi("/media/certs/marks/nextjs-16.svg", "/media/certs/marks/nextjs-16.svg"),
        },
        {
          id: "sec",
          name: bi("توثيق أمان 0/503 Semgrep SAST", "0/503 Semgrep SAST Verified"),
          image: bi("/media/certs/marks/zerotrust-sec.svg", "/media/certs/marks/zerotrust-sec.svg"),
        },
        {
          id: "ryada",
          name: bi("جامعة الريادة — بكالوريوس علوم الحاسب 2027", "Al Ryada University — B.Sc. CS 2027"),
          image: bi("/media/certs/marks/alryada-ar.svg", "/media/certs/marks/alryada-en.svg"),
          wide: true,
        },
      ] as TrustMark[],
      valueImages: {
        innovation: "/media/values/innovation.webp",
        quality: "/media/values/quality.webp",
        impact: "/media/values/impact.webp",
        empowerment: "/media/values/empowerment.webp",
        ambition: "/media/values/ambition.webp",
      } as Record<string, string>,
      aboutPhotos: [
        "/media/about/about-1.webp",
        "/media/about/about-2.webp",
        "/media/about/about-3.webp",
        "/media/about/about-4.webp",
        "/media/about/about-5.webp",
      ],
    },
    home: {
      hero: {
        word: bi("الويــــــــــب", "THE FUTURE"),
        lead: bi("رؤيــــــة هندسيــــــة .. تقنيــــــة", "FULL-STACK · MOTION · ZERO-TRUST"),
        hintIcon: "alt-arrow-down",
        hint: bi("حرّك الدرون بالمؤشر أو انقر للدوران", "Steer the drone or click to roll"),
        statIcons: ["cpu-bolt", "settings", "shield-check"],
        trustLabel: bi("معتمد وموثّق", "Verified"),
        map: {
          label: bi("خريطة مصر والانتشار العالمي من المنوفية", "Egypt map — global remote reach from Monufia"),
          city: bi("المنوفية، مصر", "Monufia, Egypt"),
          coords: "30.59°N · 30.98°E",
        },
      },
      about: {
        pillWords: {
          mark: bi("أنس", "Anas"),
          faces: bi("الحركة", "60fps"),
          lab: bi("إنتاجية", "production"),
        },
        pillFaces: [
          "/media/avatars/beanie-1.webp",
          "/media/avatars/saudi-male.webp",
          "/media/avatars/hijab-1.webp",
        ],
        pillImage: "/media/heroes/programs.webp",
        layers: {
          vision: {
            word: bi("رؤيتنـــــــــا", "OUR VISION"),
            icon: "eye-scan",
            keys: [
              { icon: "stars", text: bi("أداء 60fps سينمائي", "60fps Motion Craft"), bg: "#ffffff", ink: "#312a71" },
              { icon: "shield-check", text: bi("أمان صفري Zero-Trust", "Zero-Trust AppSec"), bg: "#04c2fd", ink: "#0b0826" },
              { icon: "cpu-bolt", text: bi("معمارية قابلة للتوسع", "Scalable Systems"), bg: "rgba(255,255,255,0.16)", ink: "#ffffff" },
            ],
          },
          mission: {
            word: bi("مهمتنــــــــا", "OUR MISSION"),
            icon: "target",
            keys: [
              { icon: "code-square", text: bi("Next.js 16 وReact 19", "Next.js 16 & React 19"), bg: "#ffffff", ink: "#063b80" },
              { icon: "clipboard-check", text: bi("مدفوعات ومعاملات ذرية", "Atomic SQL & Paymob"), bg: "#120d3a", ink: "#0cdcf6" },
              { icon: "plain", text: bi("WebGL وGSAP وAI", "WebGL, GSAP & AI"), bg: "rgba(255,255,255,0.18)", ink: "#ffffff" },
            ],
          },
        },
      },
      services: {
        title: bi("خدماتنـــــــا", "Services"),
        body: bi(
          "من هندسة Next.js 16 والحركة السينمائية 60fps حتى الأمان الصفري وبوابات الدفع وأنظمة الذكاء الاصطناعي ضمن نطاق متكامل.",
          "Combining Next.js 16 architecture, 60fps Awwwards motion, zero-trust AppSec, Egyptian payments, realtime CRDTs, and AI workflows."
        ),
      },
      programs: {
        title: bi("مسارات التقنيـــــة", "Technical Tracks"),
        intro: bi(
          "خبرة إنتاجية متكاملة تمتد من الواجهات الأمامية وWebGL حتى الخوادم وقواعد البيانات والأمان والذكاء الاصطناعي.",
          "End-to-end production expertise spanning Front-End 3D motion, Back-End realtime engines, Zero-Trust AppSec, and AI systems."
        ),
      },
      whyUs: {
        title: bi("ليـــش أنـــس؟", "Why Anas?"),
      },
      projects: {
        title: bi("أبرز المشاريـــع", "Featured Work"),
        intro: bi(
          "مشاريع إنتاجية حقيقية تثبت الدقة الهندسية في التجارة الإلكترونية والـ WebGL والتعاون اللحظي ومؤتمرات الفيديو.",
          "Production systems demonstrating mastery across luxury e-commerce, 3D WebGL, multiplayer CRDT design, and enterprise WebRTC."
        ),
        statIcons: {
          Routes: "code-square",
          "API Routes": "settings",
          "SAST Rules (0 Vulns)": "shield-check",
          "FPS WebGL": "stars",
          "Svelte Runes": "bolt",
          "Native OS Apps": "widget-add",
          "FPS Liquid Glass": "stars",
          "ms Cursor Sync": "bolt",
          "React 19 Engine": "cpu-bolt",
          "Next.js 15 Stack": "devices",
          "% Zero-Leak Auth": "shield-check",
          "FPS Smooth": "stars",
          "Layout Shift CLS": "check-circle",
          "% Cross-Device": "devices",
          "FPS Parallax": "stars",
          "External Deps": "check-circle",
          "FPS 3D Parallax": "stars",
        } as Record<string, string>,
      },
      kingdom: {
        title: bi("نمتد بالبرمجة عبر العالـــم", "Engineering Across Borders"),
        image: "/media/scenes/kingdom-globe.webp",
        flag: "/media/flags/eg-official.svg",
        modes: [
          { icon: "global", text: bi("عمل عن بُعد عالميًا", "Global Remote") },
          { icon: "pin", text: bi("متاح للانتقال والحضور", "Open to Relocation") },
        ],
        statIcons: ["cpu-bolt", "settings", "shield-check", "lock-keyhole", "medal-ribbons-star"],
      },
      partners: {
        count: "36+",
        title: bi("تقنية وأداة إنتاجيـــة", "Production Technologies"),
        intro: bi(
          "منظومة تقنية حديثة تغطي الواجهات الأمامية، الحركة 3D، الخوادم، الأمان، المدفوعات، قواعد البيانات، والذكاء الاصطناعي.",
          "A battle-tested engineering stack spanning Front-End, 3D WebGL, Back-End realtime, Zero-Trust AppSec, Payments, Cloud, and AI."
        ),
      },
      footer: {
        title: bi("للهندسة أفقٌ جديد", "New Horizons in Code"),
        desc: bi(
          "متاح للعمل عن بُعد والانتقال الدولي،<br/>وبناء منتجات ويب عالمية المستوى.",
          "Open to global remote roles, relocation,<br/>and flagship full-stack web builds."
        ),
      },
    },
  },
};

export const LANG_CHIP: BiText = {
  ar: "EN",
  en: "عربي",
};

export const CHAT_SUGGESTIONS: Record<"ar" | "en", string[]> = {
  ar: [
    "أخبرني عن مشروع TOULON الرائد",
    "ما هي نتائج الأمان الصفري وSemgrep؟",
    "ما مهارات أنس في Next.js وThree.js؟",
    "كيف أتواصل مع أنس للتوظيف أو مشروع؟",
  ],
  en: [
    "Tell me about TOULON flagship e-commerce",
    "What are Anas’s Zero-Trust AppSec results?",
    "What is Anas’s Next.js & 3D WebGL stack?",
    "How can I contact or hire Anas?",
  ],
};

export const CHAT_WELCOME: BiText = {
  ar: "مرحبًا بك في معرض أنس محفوظ. أنا المساعد الذكي، أجيبك فورًا عن مشاريعه الإنتاجية (TOULON وFigPro وYOOM وAdham Portfolio) ومهاراته وخبراته الأمنية وتفاصيل التواصل. كيف أساعدك؟",
  en: "Welcome to Anas Mahfouz’s portfolio. I’m the AI assistant — ask me anything about his production projects (TOULON, Adham Portfolio, FigPro, YOOM), tech stack, Zero-Trust AppSec benchmarks, or hiring availability.",
};
