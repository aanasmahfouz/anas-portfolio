export interface ConsentState {
  v: number;
  analytics: boolean;
  at: string;
}

const COOKIE_NAME = "anas_consent";

export function getConsent(): ConsentState | null {
  if (typeof document === "undefined") return null;
  const raw = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${COOKIE_NAME}=`))
    ?.slice(COOKIE_NAME.length + 1);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as ConsentState;
    return parsed && parsed.v === 1 ? parsed : null;
  } catch {
    return null;
  }
}

export function hasAnalyticsConsent(): boolean {
  const gpc =
    typeof navigator !== "undefined" &&
    "globalPrivacyControl" in navigator &&
    Boolean((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl);
  return Boolean(getConsent()?.analytics) && !gpc;
}

export function setConsent(analytics: boolean): ConsentState {
  const state: ConsentState = {
    v: 1,
    analytics,
    at: new Date().toISOString(),
  };
  const secure =
    typeof location !== "undefined" && location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(
    JSON.stringify(state)
  )}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new CustomEvent("portfolio:consent", { detail: state }));
  return state;
}
