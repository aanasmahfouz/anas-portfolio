"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { getLenis } from "@/components/layout/SmoothScroll";
import AiMark from "@/components/layout/AiMark";
import RobotFaces from "@/components/layout/RobotFaces";
import Icon from "@/components/ui/Icon";
import { WhatsAppSvg } from "@/components/ui/CtaButton";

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

interface ChatState {
  id: string;
  status: "ai" | "closed";
  rated: boolean;
  has_lead: boolean;
  messages: ChatMessage[];
}

const STORAGE_KEY = "anas-chat-session";

const COPY = {
  ar: {
    title: "مساعد أنس محفوظ",
    open: "افتح المحادثة مع مساعد أنس الذكي",
    close: "أغلق المحادثة",
    minimise: "تصغير المحادثة",
    end: "إنهاء المحادثة",
    subAi: "يجيبك فورًا عن مشاريع أنس ومهاراته وأمان التطبيقات",
    subClosed: "انتهت المحادثة",
    talk: "احجز مكالمة أو تواصل مباشر",
    endQ: "هل تريد إنهاء المحادثة؟",
    endYes: "إنهاء",
    endNo: "متابعة",
    ph: "اكتب سؤالك عن أنس أو مشاريعه…",
    send: "إرسال",
    typing: "يكتب الآن",
    kind: { program: "مسار تقني", service: "خدمة", project: "مشروع" },
    ended: "انتهت المحادثة.",
    leadOk: "تم تسجيل بياناتك، سيتواصل معك أنس محفوظ قريبًا.",
    cbT: "احجز موعدًا للتواصل مع أنس",
    cbB: "اترك اسمك ورقم جوالك والوقت المناسب لك، وسيتواصل معك أنس مباشرة.",
    name: "الاسم",
    phone: "رقم الجوال / واتساب",
    time: "الوقت المناسب",
    times: ["صباحًا", "ظهرًا", "مساءً"],
    needName: "اكتب اسمك.",
    needPhone: "اكتب رقم جوالك.",
    leadErr: "تعذّر الإرسال، تحقق من البيانات وحاول مرة أخرى.",
    cbSend: "تأكيد الحجز",
    cancel: "إلغاء",
    rateQ: "كيف كانت المحادثة؟",
    thanks: "شكرًا لتقييمك",
    notePh: "أضف ملاحظة قصيرة (اختياري)",
    noteOk: "وصلت ملاحظتك.",
    newChat: "بدء محادثة جديدة",
    consentA: "بالمراسلة توافق على معالجة محادثتك محليًا وفق ",
    consentLink: "سياسة الخصوصية",
    consentB: ".",
    error: "تعذّر الإرسال. حاول مرة أخرى.",
  },
  en: {
    title: "Anas AI Assistant",
    open: "Chat with Anas’s AI assistant",
    close: "Close chat",
    minimise: "Minimise chat",
    end: "End chat",
    subAi: "Instant answers about Anas’s projects, stack & AppSec",
    subClosed: "Chat ended",
    talk: "Book a callback / direct contact",
    endQ: "End this chat?",
    endYes: "End",
    endNo: "Continue",
    ph: "Ask about TOULON, skills, or hiring…",
    send: "Send",
    typing: "Typing",
    kind: { program: "Track", service: "Service", project: "Project" },
    ended: "The chat has ended.",
    leadOk: "Request saved — Anas Mahfouz will reach out shortly.",
    cbT: "Book a callback with Anas",
    cbB: "Leave your name, mobile/WhatsApp number, and preferred time.",
    name: "Name",
    phone: "Mobile / WhatsApp",
    time: "Preferred time",
    times: ["Morning", "Midday", "Evening"],
    needName: "Please enter your name.",
    needPhone: "Please enter your mobile number.",
    leadErr: "Could not submit. Please check your details.",
    cbSend: "Request callback",
    cancel: "Cancel",
    rateQ: "How was the assistant?",
    thanks: "Thank you!",
    notePh: "Add a short comment (optional)",
    noteOk: "Comment received.",
    newChat: "Start a new chat",
    consentA: "By messaging you agree to local processing under our ",
    consentLink: "Privacy Policy",
    consentB: ".",
    error: "Could not send. Please try again.",
  },
} as const;

const CARD_ICON: Record<ChatCard["kind"], string> = {
  program: "square-academic-cap",
  service: "widget-add",
  project: "folder-with-files",
};

const ACTION_ICON: Record<ChatAction["kind"], string> = {
  whatsapp: "whatsapp",
  call: "phone",
  email: "mail",
  open_page: "square-arrow-right-up",
  contact_form: "pen-new-square",
  careers: "case-round",
  callback: "calendar",
};

function ActionIcon({ kind }: { kind: ChatAction["kind"] }) {
  const name = ACTION_ICON[kind];
  if (name === "whatsapp") return <WhatsAppSvg className="nc-act-wa" />;
  return <Icon name={name} size={17} />;
}

interface AiChatWidgetProps {
  lang: Lang;
  welcome: string;
  suggested: string[];
}

export default function AiChatWidget({
  lang,
  welcome,
  suggested,
}: AiChatWidgetProps) {
  const c = COPY[lang];
  const isAr = lang === "ar";
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState<{ id: string; token: string } | null>(
    null
  );
  const [status, setStatus] = useState<"ai" | "closed">("ai");
  const [rated, setRated] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [pendingMsgs, setPendingMsgs] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [showCallback, setShowCallback] = useState(false);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const [rating, setRating] = useState<number | null>(null);
  const [noteSent, setNoteSent] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [error, setError] = useState<string | null>(null);

  const feedRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const lastPosRef = useRef(-1);

  const mergeState = useCallback((next: ChatState) => {
    setStatus(next.status);
    setRated(next.rated);
    if (!next.messages.length) return;
    setMessages((prev) => {
      const map = new Map(prev.map((m) => [m.position, m]));
      for (const m of next.messages) map.set(m.position, m);
      const sorted = [...map.values()].sort((a, b) => a.position - b.position);
      lastPosRef.current = sorted[sorted.length - 1]?.position ?? -1;
      return sorted;
    });
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved) as { id: string; token: string };
      fetch(`/api/chat?id=${parsed.id}&token=${parsed.token}&after=-1`, {
        cache: "no-store",
      })
        .then((res) => (res.ok ? res.json() : Promise.reject()))
        .then((data: ChatState) => {
          if (data.status === "closed" && data.rated) {
            localStorage.removeItem(STORAGE_KEY);
          } else {
            setSession(parsed);
            mergeState(data);
          }
        })
        .catch(() => {
          localStorage.removeItem(STORAGE_KEY);
        });
    } catch {
      // ignore storage errors
    }
  }, [mergeState]);

  useEffect(() => {
    const el = feedRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  }, [messages.length, pendingMsgs.length, busy, status, showCallback, rating]);

  useEffect(() => {
    if (!open || !window.matchMedia("(max-width: 640px)").matches) return;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    getLenis()?.stop();
    return () => {
      html.style.overflow = prevOverflow;
      getLenis()?.start();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const postOp = useCallback(
    async (payload: Record<string, unknown>) => {
      let activeSession = session;
      if (!activeSession) {
        const startRes = await fetch("/api/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ op: "start", lang, ...payload }),
        });
        if (!startRes.ok) throw new Error("start_failed");
        const { token, state } = (await startRes.json()) as {
          token: string;
          state: ChatState;
        };
        activeSession = { id: state.id, token };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(activeSession));
        } catch {
          // ignore
        }
        setSession(activeSession);
        mergeState(state);
        return true;
      }

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...payload,
          id: activeSession.id,
          token: activeSession.token,
          after: lastPosRef.current,
        }),
      });
      if (res.status === 404) {
        setSession(null);
        localStorage.removeItem(STORAGE_KEY);
        return false;
      }
      if (!res.ok) throw new Error("op_failed");
      mergeState((await res.json()) as ChatState);
      return true;
    },
    [lang, mergeState, session]
  );

  const sendMessage = async (raw: string) => {
    const text = raw.trim();
    if (!text || busy) return;
    setInput("");
    setError(null);
    setPendingMsgs((prev) => [...prev, text]);
    setBusy(true);
    try {
      await postOp({ op: session ? "send" : "start", text });
    } catch {
      setError(c.error);
    } finally {
      setPendingMsgs((prev) => prev.slice(1));
      setBusy(false);
      inputRef.current?.focus();
    }
  };

  const endChat = async () => {
    setConfirmEnd(false);
    try {
      await postOp({ op: "close" });
    } catch {
      setError(c.error);
    }
  };

  const lastAssistant = useMemo(
    () => [...messages].reverse().find((m) => m.role === "assistant"),
    [messages]
  );

  const activeChips = session
    ? status === "ai" && !busy && lastAssistant
      ? lastAssistant.chips
      : []
    : suggested;

  const isClosed = status === "closed";

  return (
    <div
      className={`nc${open ? " is-open" : ""}`}
      dir={isAr ? "rtl" : "ltr"}
      lang={lang}
    >
      <button
        type="button"
        className="nc-launch"
        aria-label={open ? c.close : c.open}
        aria-expanded={open}
        aria-controls="nc-panel"
        data-tip={open ? c.close : c.open}
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? (
          <Icon name="alt-arrow-down" size={26} />
        ) : (
          <AiMark size={28} />
        )}
      </button>

      <section
        id="nc-panel"
        className="nc-panel"
        role="dialog"
        aria-modal="false"
        aria-label={c.title}
        hidden={!open}
      >
        <header className="nc-head">
          <span className="nc-av big" aria-hidden="true">
            <AiMark size={22} />
          </span>
          <div className="nc-head-t">
            <b>{c.title}</b>
            <span>
              <Icon
                name={isClosed ? "chat-round-check" : "bolt"}
                size={13}
              />
              {isClosed ? c.subClosed : c.subAi}
            </span>
          </div>
          {session && !isClosed && (
            <button
              type="button"
              className="nc-ib"
              aria-label={c.end}
              data-tip={c.end}
              onClick={() => setConfirmEnd((prev) => !prev)}
            >
              <Icon name="close-circle" size={20} />
            </button>
          )}
          <button
            type="button"
            className="nc-ib"
            aria-label={c.minimise}
            data-tip={c.minimise}
            onClick={() => setOpen(false)}
          >
            <Icon name="alt-arrow-down" size={20} />
          </button>
        </header>

        {!isClosed && (
          <div className="nc-team">
            <button
              type="button"
              onClick={() => setShowCallback((prev) => !prev)}
            >
              <Icon name="headphones-round-sound" size={17} />
              {c.talk}
            </button>
          </div>
        )}

        {confirmEnd && (
          <div className="nc-confirm" role="alertdialog" aria-label={c.endQ}>
            <span>{c.endQ}</span>
            <button type="button" className="nc-btn sm" onClick={endChat}>
              {c.endYes}
            </button>
            <button
              type="button"
              className="nc-btn sm ghost"
              onClick={() => setConfirmEnd(false)}
            >
              {c.endNo}
            </button>
          </div>
        )}

        <div
          className="nc-feed"
          ref={feedRef}
          data-lenis-prevent="true"
          aria-live="polite"
        >
          <div className="nc-msg assistant first">
            <span className="nc-av" aria-hidden="true">
              <AiMark size={15} />
            </span>
            <div className="nc-bub">{welcome}</div>
          </div>

          {messages.map((msg, idx) => {
            const prev = messages[idx - 1];
            const first = !prev || prev.role !== msg.role;
            if (msg.role === "system") {
              const text =
                msg.event === "closed"
                  ? c.ended
                  : msg.event === "lead" || msg.event === "callback"
                    ? c.leadOk
                    : null;
              if (!text) return null;
              return (
                <p key={msg.id} className="nc-sys">
                  <Icon
                    name={
                      msg.event === "closed"
                        ? "chat-round-check"
                        : "check-circle"
                    }
                    size={14}
                  />
                  {text}
                </p>
              );
            }

            return (
              <div key={msg.id} className="nc-turn">
                {msg.content && (
                  <div
                    className={`nc-msg ${msg.role}${first ? " first" : ""}`}
                  >
                    {msg.role !== "visitor" && (
                      <span className="nc-av" aria-hidden="true">
                        {first ? <AiMark size={15} /> : null}
                      </span>
                    )}
                    <div className="nc-bub">{msg.content}</div>
                  </div>
                )}

                {msg.cards.length > 0 && (
                  <div className="nc-cards" data-lenis-prevent="true">
                    {msg.cards.map((card) => (
                      <Link
                        key={card.slug}
                        href={card.href}
                        className="nc-card"
                        onClick={() => {
                          if (window.matchMedia("(max-width: 640px)").matches) {
                            setOpen(false);
                          }
                        }}
                      >
                        <img src={card.image} alt="" loading="lazy" />
                        <span className="nc-card-k">
                          <Icon name={CARD_ICON[card.kind]} size={14} />
                          {c.kind[card.kind]}
                        </span>
                        <b>{card.title}</b>
                        {card.meta && <small>{card.meta}</small>}
                      </Link>
                    ))}
                  </div>
                )}

                {msg.actions.length > 0 && (
                  <div className="nc-acts">
                    {msg.actions.map((act) =>
                      act.href ? (
                        act.href.startsWith("/") ? (
                          <Link
                            key={`${act.kind}-${act.label}`}
                            href={act.href}
                            className={`nc-act${act.primary ? " primary" : ""}`}
                          >
                            <ActionIcon kind={act.kind} />
                            {act.label}
                          </Link>
                        ) : (
                          <a
                            key={`${act.kind}-${act.label}`}
                            href={act.href}
                            target={
                              /^https?:/.test(act.href) ? "_blank" : undefined
                            }
                            rel="noopener noreferrer"
                            className={`nc-act${act.primary ? " primary" : ""}`}
                          >
                            <ActionIcon kind={act.kind} />
                            {act.label}
                          </a>
                        )
                      ) : (
                        <button
                          key={`${act.kind}-${act.label}`}
                          type="button"
                          className={`nc-act${act.primary ? " primary" : ""}`}
                          onClick={() => {
                            if (act.kind === "callback") setShowCallback(true);
                          }}
                        >
                          <ActionIcon kind={act.kind} />
                          {act.label}
                        </button>
                      )
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {pendingMsgs.map((text, idx) => (
            <div key={`p-${idx}`} className="nc-turn">
              <div className="nc-msg visitor first pending">
                <div className="nc-bub">{text}</div>
              </div>
            </div>
          ))}

          {busy && (
            <div className="nc-msg assistant first" aria-label={c.typing}>
              <span className="nc-av" aria-hidden="true">
                <AiMark size={15} />
              </span>
              <div className="nc-bub nc-dots">
                <i />
                <i />
                <i />
              </div>
            </div>
          )}

          {showCallback && (
            <CallbackCard
              lang={lang}
              onCancel={() => setShowCallback(false)}
              onSubmit={async (lead) => {
                const ok = await postOp({ op: "lead", via: "callback", ...lead });
                if (ok) setShowCallback(false);
                return ok;
              }}
            />
          )}

          {isClosed && !showCallback && (
            <div className="nc-card-s nc-rate">
              {rated || rating ? (
                <div className="nc-rated" role="status">
                  <b>
                    <Icon name="check-circle" size={18} />
                    {c.thanks}
                  </b>
                  {!noteSent && rating ? (
                    <form
                      className="nc-note"
                      onSubmit={async (e) => {
                        e.preventDefault();
                        if (!noteText.trim()) return;
                        await postOp({ op: "rate", rating, note: noteText.trim() });
                        setNoteSent(true);
                      }}
                    >
                      <input
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        maxLength={300}
                        placeholder={c.notePh}
                        aria-label={c.notePh}
                      />
                      <button
                        type="submit"
                        className="nc-send sm"
                        aria-label={c.send}
                        disabled={!noteText.trim()}
                      >
                        <Icon name="send" size={16} />
                      </button>
                    </form>
                  ) : noteSent ? (
                    <span>{c.noteOk}</span>
                  ) : null}
                </div>
              ) : (
                <>
                  <b>{c.rateQ}</b>
                  <RobotFaces
                    lang={lang}
                    value={rating}
                    onChange={async (val) => {
                      setRating(val);
                      await postOp({ op: "rate", rating: val });
                    }}
                  />
                </>
              )}
              <button
                type="button"
                className="nc-btn ghost"
                onClick={() => {
                  localStorage.removeItem(STORAGE_KEY);
                  setSession(null);
                  setStatus("ai");
                  setRated(false);
                  setMessages([]);
                  lastPosRef.current = -1;
                  setShowCallback(false);
                  setRating(null);
                  setNoteSent(false);
                  setNoteText("");
                  setConfirmEnd(false);
                  setError(null);
                }}
              >
                <Icon name="restart" size={16} />
                {c.newChat}
              </button>
            </div>
          )}

          {error && (
            <p className="nc-err" role="alert">
              <Icon name="danger-triangle" size={15} />
              {error}
            </p>
          )}
        </div>

        {!session && (
          <p className="nc-consent">
            <Icon name="shield-check" size={14} />
            <span>
              {c.consentA}
              <Link href={localizedPath(lang, "/privacy")} prefetch={false}>
                {c.consentLink}
              </Link>
              {c.consentB}
            </span>
          </p>
        )}

        {activeChips.length > 0 && (
          <div className="nc-chips" data-lenis-prevent="true">
            {activeChips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => sendMessage(chip)}
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        {!isClosed && (
          <form
            className="nc-compose"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
          >
            <textarea
              ref={inputRef}
              value={input}
              rows={1}
              maxLength={1000}
              placeholder={c.ph}
              aria-label={c.ph}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (
                  e.key === "Enter" &&
                  !e.shiftKey &&
                  !e.nativeEvent.isComposing
                ) {
                  e.preventDefault();
                  sendMessage(input);
                }
              }}
            />
            <button
              type="submit"
              className="nc-send"
              aria-label={c.send}
              data-tip={c.send}
              disabled={!input.trim() || busy}
            >
              <Icon name="send" size={20} />
            </button>
          </form>
        )}
      </section>
    </div>
  );
}

function CallbackCard({
  lang,
  onSubmit,
  onCancel,
}: {
  lang: Lang;
  onSubmit: (data: { name: string; phone: string; time?: string }) => Promise<boolean>;
  onCancel: () => void;
}) {
  const c = COPY[lang];
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [pickedTime, setPickedTime] = useState("");

  return (
    <form
      className="nc-card-s nc-lead"
      onSubmit={async (e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const name = String(fd.get("name") ?? "").trim();
        const phone = String(fd.get("phone") ?? "").trim();
        if (!name) return setErr(c.needName);
        if (!phone) return setErr(c.needPhone);
        setSending(true);
        setErr(null);
        const ok = await onSubmit({
          name,
          phone,
          time: pickedTime || undefined,
        });
        setSending(false);
        if (!ok) setErr(c.leadErr);
      }}
    >
      <div className="nc-lead-h">
        <span className="nc-wait-ic">
          <Icon name="calendar" size={20} />
        </span>
        <div>
          <b>{c.cbT}</b>
          <span>{c.cbB}</span>
        </div>
      </div>
      <label>
        <span>{c.name}</span>
        <input name="name" autoComplete="name" required maxLength={80} />
      </label>
      <label>
        <span>{c.phone}</span>
        <input
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          dir="ltr"
          maxLength={20}
          placeholder="+20 1XX XXX XXXX"
        />
      </label>
      <fieldset className="nc-times">
        <legend>{c.time}</legend>
        {c.times.map((t) => (
          <button
            key={t}
            type="button"
            className={pickedTime === t ? "on" : ""}
            aria-pressed={pickedTime === t}
            onClick={() => setPickedTime(pickedTime === t ? "" : t)}
          >
            {t}
          </button>
        ))}
      </fieldset>
      {err && (
        <p className="nc-err" role="alert">
          <Icon name="danger-triangle" size={15} />
          {err}
        </p>
      )}
      <div className="nc-lead-f">
        <button type="submit" className="nc-btn" disabled={sending}>
          <Icon name="send" size={16} />
          {c.cbSend}
        </button>
        <button type="button" className="nc-btn ghost" onClick={onCancel}>
          {c.cancel}
        </button>
      </div>
    </form>
  );
}
