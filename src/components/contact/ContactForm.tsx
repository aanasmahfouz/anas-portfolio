"use client";

import { useState } from "react";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { SITE_CONTENT } from "@/data/content";
import { UI } from "@/data/ui";
import { validators } from "@/lib/validation";
import Icon from "@/components/ui/Icon";

type TopicKind = "program" | "service" | "partner" | "other";

export default function ContactForm({ lang }: { lang: Lang }) {
  const [kind, setKind] = useState<TopicKind>("service");
  const [concern, setConcern] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [refCode, setRefCode] = useState<string | null>(null);

  const kinds: { id: TopicKind; icon: string; label: string }[] = [
    { id: "program", icon: "square-academic-cap", label: UI.contact.program[lang] },
    { id: "service", icon: "widget-add", label: UI.contact.service[lang] },
    { id: "partner", icon: "hand-shake", label: UI.contact.partner[lang] },
    { id: "other", icon: "chat-round-line", label: UI.contact.other[lang] },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErr: Record<string, string> = {};
    const nameErr = validators.required(name);
    const phoneErr = validators.phone(phone);
    const msgErr = validators.required(message);
    if (nameErr) nextErr.name = UI.errors[nameErr][lang];
    if (phoneErr) nextErr.phone = UI.errors[phoneErr][lang];
    if (email.trim()) {
      const emErr = validators.email(email);
      if (emErr) nextErr.email = UI.errors[emErr][lang];
    }
    if (msgErr) nextErr.message = UI.errors[msgErr][lang];

    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ lang, kind, concern, name, phone, email, org, message }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error("failed");
      setRefCode(data.reference ?? null);
      setSent(true);
    } catch {
      setErrors({ form: UI.errors.failed[lang] });
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="ap cf ap-done">
        <span className="ap-done-ico">
          <Icon name="check-circle" size={32} />
        </span>
        <h2 className="font-display">{UI.contact.sentTitle[lang]}</h2>
        <p>{UI.contact.sentBody[lang]}</p>
        {refCode && (
          <p className="text-sm opacity-70" dir="ltr">
            Ref: {refCode}
          </p>
        )}
        <button
          type="button"
          className="cta cta-ink ap-send"
          onClick={() => {
            setSent(false);
            setName("");
            setPhone("");
            setEmail("");
            setOrg("");
            setMessage("");
            setConcern("");
          }}
        >
          <span aria-hidden="true" className="cta-fill-wrap">
            <span className="cta-fill" />
          </span>
          <span className="cta-label">{UI.contact.another[lang]}</span>
          <span className="cta-disc">
            <Icon name="restart" size={16} />
          </span>
        </button>
      </div>
    );
  }

  return (
    <form className="ap cf" noValidate onSubmit={handleSubmit}>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="ap-hp"
        aria-hidden="true"
        name="nr_hp"
      />

      <fieldset className="cf-kind">
        <legend>{UI.contact.kind[lang]}</legend>
        <div className="cf-kinds" role="radiogroup">
          {kinds.map((item) => (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={kind === item.id}
              className={kind === item.id ? "on" : ""}
              onClick={() => {
                setKind(item.id);
                setConcern("");
              }}
            >
              <Icon name={item.icon} size={20} />
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>

      {(kind === "program" || kind === "service") && (
        <div className="ap-f mb-5">
          <span>
            {kind === "program"
              ? UI.contact.pickProgram[lang]
              : UI.contact.pickService[lang]}
          </span>
          <select
            value={concern}
            onChange={(e) => setConcern(e.target.value)}
          >
            <option value="">—</option>
            {(kind === "program"
              ? SITE_CONTENT.programs
              : SITE_CONTENT.services
            ).map((opt) => (
              <option key={opt.id} value={opt.title[lang]}>
                {opt.title[lang]}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="ap-grid">
        <label className="ap-f">
          <span>
            {UI.inner.form.name[lang]}
            <em aria-hidden="true"> *</em>
          </span>
          <input
            aria-invalid={Boolean(errors.name)}
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <small className="ap-err">{errors.name}</small>}
        </label>

        <label className="ap-f">
          <span>
            {UI.inner.form.phone[lang]}
            <em aria-hidden="true"> *</em>
          </span>
          <input
            aria-invalid={Boolean(errors.phone)}
            type="tel"
            dir="ltr"
            autoComplete="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          {errors.phone && <small className="ap-err">{errors.phone}</small>}
        </label>

        <label className="ap-f">
          <span>{UI.inner.form.email[lang]}</span>
          <input
            aria-invalid={Boolean(errors.email)}
            type="email"
            dir="ltr"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <small className="ap-err">{errors.email}</small>}
        </label>

        <label className="ap-f">
          <span>{UI.inner.form.org[lang]}</span>
          <input
            autoComplete="organization"
            value={org}
            onChange={(e) => setOrg(e.target.value)}
          />
        </label>

        <label className="ap-f ap-wide">
          <span>
            {UI.inner.form.message[lang]}
            <em aria-hidden="true"> *</em>
          </span>
          <textarea
            rows={5}
            aria-invalid={Boolean(errors.message)}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          {errors.message && <small className="ap-err">{errors.message}</small>}
        </label>
      </div>

      {errors.form && (
        <p className="ap-err mb-3" role="alert">
          {errors.form}
        </p>
      )}

      <p className="ap-legal">
        <Icon name="shield-check" size={15} />
        <span>
          {UI.contact.agree[lang]}{" "}
          <Link href={localizedPath(lang, "/privacy")}>
            {UI.consent.policy[lang]}
          </Link>
        </span>
      </p>

      <button type="submit" className="cta cta-ink ap-send" disabled={submitting}>
        <span aria-hidden="true" className="cta-fill-wrap">
          <span className="cta-fill" />
        </span>
        <span className="cta-label">
          {submitting ? UI.careers.sending[lang] : UI.inner.form.send[lang]}
        </span>
        <span className="cta-disc">
          <Icon name="send" size={16} />
        </span>
      </button>
    </form>
  );
}
