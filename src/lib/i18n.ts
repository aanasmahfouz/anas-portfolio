export type Lang = "ar" | "en";

export interface BiText {
  ar: string;
  en: string;
}

export function isValidLang(value: string): value is Lang {
  return value === "ar" || value === "en";
}

export function localizedPath(lang: Lang, path: string = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (lang === "ar") return normalized;
  return normalized === "/" ? "/en" : `/en${normalized}`;
}

export function switchLangPath(pathname: string, targetLang: Lang): string {
  const stripped = pathname.replace(/^\/(en|ar)(?=\/|$)/, "") || "/";
  return localizedPath(targetLang, stripped);
}
