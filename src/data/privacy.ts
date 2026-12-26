import type { BiText } from "@/lib/i18n";

const bi = (ar: string, en: string): BiText => ({ ar, en });

export const PRIVACY_DATA = {
  updated: "2026-12-26",
  title: bi("الخصوصيـــة", "Privacy"),
  lead: bi(
    "نوضح هنا كيف يتعامل موقع أنس محفوظ مع تفضيلات التصفح ورسائل التواصل ومحادثات المساعد الذكي بأعلى معايير الشفافية والأمان.",
    "This page explains how Anas Mahfouz’s portfolio handles browsing preferences, contact messages, and AI assistant chats with complete transparency."
  ),
  sections: [
    {
      id: "who",
      icon: "buildings-2",
      title: bi("المسؤول عن الموقع", "Who runs this site"),
      body: [
        bi(
          "هذا الموقع هو المعرض الهندسي الرسمي لأنس محفوظ (مهندس برمجيات Full-Stack & Front-End مقيم في المنوفية، مصر، ومتاح للعمل عن بُعد والانتقال). لأي استفسار حول بياناتك، يمكنك المراسلة مباشرة على aehab8453@gmail.com.",
          "This website is the official engineering portfolio of Anas Mahfouz (Full-Stack & Front-End Software Engineer based in Monufia, Egypt, open to remote & relocation). For any data inquiry, email aehab8453@gmail.com."
        ),
      ],
    },
    {
      id: "collect",
      icon: "clipboard-list",
      title: bi("البيانات التي يتم جمعها", "What is collected"),
      body: [
        bi(
          "لا يتم جمع أي بيانات شخصية إلا ما ترسله طوعًا عبر نماذج التواصل أو المحادثة:",
          "No personal data is collected except what you voluntarily submit through contact forms or chat:"
        ),
      ],
      points: [
        bi(
          "نموذج التواصل والتعاون: الاسم ورقم الجوال والبريد الإلكتروني والجهة ومحتوى رسالتك للرد المباشر عليك.",
          "Contact & hiring inquiries: your name, phone, email, organization, and message solely to reply to you."
        ),
        bi(
          "محادثة المساعد الذكي: تعمل محليًا لتقديم إجابات فورية عن خبرات أنس ومشاريعه، وتُحفظ مؤقتًا في متصفحك فقط.",
          "AI Assistant chat: runs locally to answer questions about Anas’s CV and projects, stored only in your browser."
        ),
        bi(
          "تفضيلات ملفات الارتباط: تُحفظ محليًا في متصفحك لتذكر اختيارك للخصوصية.",
          "Cookie preferences: saved locally in your browser to remember your consent choice."
        ),
      ],
    },
    {
      id: "why",
      icon: "target",
      title: bi("لماذا نجمعها", "Why it is used"),
      body: [
        bi(
          "تُستخدم البيانات للرد على فرص العمل ومشاريع التطوير والاستشارات الهندسية فقط، ولا تُباع أو تُشارك مع أي طرف ثالث تسويقي.",
          "Submitted details are used solely to respond to hiring opportunities, software engineering projects, and technical inquiries — never sold or shared for marketing."
        ),
      ],
      points: [
        bi("الرد السريع على رسائل التوظيف والمشاريع التقنية.", "Promptly responding to hiring and project inquiries."),
        bi("حفظ تفضيلات اللغة وملفات الارتباط داخل المتصفح.", "Preserving your language and privacy preferences locally."),
        bi("تطبيق مبدأ الأمان الصفري (Zero-Trust) في حماية المدخلات.", "Enforcing Zero-Trust input validation and security hygiene."),
      ],
    },
    {
      id: "rights",
      icon: "shield-check",
      title: bi("حقوقك الكاملة", "Your rights"),
      body: [
        bi(
          "يمكنك في أي وقت تعديل تفضيلاتك أو حذف تخزين المتصفح أو طلب إزالة أي رسالة أرسلتها:",
          "You may update preferences, clear browser storage, or request removal of any inquiry at any time:"
        ),
      ],
      points: [
        bi("الاطلاع على أي رسالة أرسلتها.", "Access any message you submitted."),
        bi("طلب تصحيح أو تحديث بيانات التواصل.", "Request correction of contact details."),
        bi("طلب الحذف الفوري لبياناتك.", "Request immediate deletion of your details."),
        bi("تغيير اختيار ملفات الارتباط في أي لحظة.", "Withdraw cookie consent at any time."),
        bi("التواصل المباشر عبر البريد أو واتساب.", "Reach out directly via email or WhatsApp."),
      ],
    },
    {
      id: "cookies",
      icon: "documents",
      title: bi("ملفات الارتباط والتخزين", "Cookies and storage"),
      body: [
        bi(
          "يستخدم الموقع الحد الأدنى من التخزين المحلي لتشغيل المحادثة وحفظ اختيار الخصوصية.",
          "This site uses minimal local storage strictly to remember your cookie choice and active assistant thread."
        ),
      ],
    },
  ],
  storage: [
    {
      name: "anas_consent",
      kind: bi("ملف ارتباط", "Cookie"),
      purpose: bi("يحفظ اختيارك في نافذة الخصوصية", "Remembers your cookie consent choice"),
      lasts: bi("12 شهرًا", "12 months"),
      category: "necessary" as const,
    },
    {
      name: "anas-chat-history",
      kind: bi("تخزين المتصفح", "Browser storage"),
      purpose: bi("يحفظ محادثتك مع المساعد الذكي أثناء التنقل بين الصفحات", "Keeps your assistant thread open across pages"),
      lasts: bi("حتى إنهاء المحادثة", "Until you end the chat"),
      category: "necessary" as const,
    },
  ],
  contact: {
    title: bi("تواصل مع أنس محفوظ", "Contact Anas Mahfouz"),
    body: bi(
      "لأي استفسار حول الخصوصية أو التعاون الهندسي، راسلني مباشرة عبر البريد الإلكتروني.",
      "For any privacy question or engineering inquiry, email me directly."
    ),
  },
} as const;
