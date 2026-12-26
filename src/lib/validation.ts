const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^(?:\+|00)?\d{8,15}$/;

export type FieldErrorKey = "required" | "email" | "phone" | "url" | "pdf" | "size" | "consent";

export const validators = {
  required(value: string): FieldErrorKey | null {
    return value.trim() ? null : "required";
  },
  email(value: string): FieldErrorKey | null {
    const trimmed = value.trim();
    if (!trimmed) return "required";
    return EMAIL_RE.test(trimmed) ? null : "email";
  },
  phone(value: string): FieldErrorKey | null {
    const trimmed = value.trim();
    if (!trimmed) return "required";
    const normalized = trimmed
      .replace(/[\s\-()]/g, "")
      .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
    return PHONE_RE.test(normalized) ? null : "phone";
  },
  url(value: string, mandatory = false): FieldErrorKey | null {
    const trimmed = value.trim();
    if (!trimmed) return mandatory ? "required" : null;
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === "https:" || parsed.protocol === "http:" ? null : "url";
    } catch {
      return "url";
    }
  },
  cv(file: File | null | undefined): FieldErrorKey | null {
    if (!file || !file.size) return "required";
    const isPdf = /\.pdf$/i.test(file.name) || file.type === "application/pdf";
    if (!isPdf) return "pdf";
    if (file.size > 5 * 1024 * 1024) return "size";
    return null;
  },
};
