"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { UI } from "@/data/ui";
import { validators } from "@/lib/validation";
import Icon from "@/components/ui/Icon";

export default function CareersForm({ lang }: { lang: Lang }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [field, setField] = useState("");
  const [link, setLink] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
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
    if (link.trim()) {
      const urlErr = validators.url(link);
      if (urlErr) nextErr.link = UI.errors[urlErr][lang];
    }
    if (msgErr) nextErr.message = UI.errors[msgErr][lang];

    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          lang,
          kind: "hiring",
          name,
          phone,
          email,
          org: field,
          message: link ? `${message}\nLink: ${link}` : message,
        }),
      });
      if (!res.ok) throw new Error("failed");
      setSent(true);
    } catch {
      setErrors({ form: UI.errors.failed[lang] });
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="ap ap-done">
        <span className="ap-done-ico">
          <Icon name="check-circle" size={32} />
        </span>
        <h3 className="font-display">{UI.careers.sentTitle[lang]}</h3>
        <p>{UI.careers.sentBody[lang]}</p>
      </div>
    );
  }

  return (
    <form className="ap" noValidate onSubmit={onSubmit}>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="ap-hp"
        aria-hidden="true"
        name="nr_hp"
      />
      <div className="ap-grid">
        <label className="ap-f">
          <span>
            {UI.inner.form.name[lang]}
            <em aria-hidden="true"> *</em>
          </span>
          <input
            type="text"
            required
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
            type="tel"
            required
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          {errors.phone && <small className="ap-err">{errors.phone}</small>}
        </label>

        <label className="ap-f">
          <span>{UI.inner.form.email[lang]}</span>
          <input
            type="email"
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <small className="ap-err">{errors.email}</small>}
        </label>

        <label className="ap-f">
          <span>{UI.inner.form.field[lang]}</span>
          <input
            type="text"
            value={field}
            onChange={(e) => setField(e.target.value)}
          />
        </label>

        <label className="ap-f ap-wide">
          <span>{UI.inner.form.link[lang]}</span>
          <input
            placeholder="https://"
            type="url"
            dir="ltr"
            value={link}
            onChange={(e) => setLink(e.target.value)}
          />
          {errors.link && <small className="ap-err">{errors.link}</small>}
        </label>

        <label className="ap-f ap-wide">
          <span>
            {UI.inner.form.message[lang]}
            <em aria-hidden="true"> *</em>
          </span>
          <textarea
            rows={5}
            required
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

      <p className="ap-legal">{UI.inner.form.cvLive[lang]}</p>

      <button type="submit" className="cta cta-ink ap-send" disabled={submitting}>
        <span aria-hidden="true" className="cta-fill-wrap">
          <span className="cta-fill" />
        </span>
        <span className="cta-label">
          {submitting ? UI.careers.sending[lang] : UI.careers.send[lang]}
        </span>
        <span className="cta-disc">
          <Icon name="send" size={16} />
        </span>
      </button>
    </form>
  );
}
