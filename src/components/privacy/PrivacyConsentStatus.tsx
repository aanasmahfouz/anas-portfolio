"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { getConsent } from "@/lib/consent";
import { UI } from "@/data/ui";
import Icon from "@/components/ui/Icon";

export default function PrivacyConsentStatus({ lang }: { lang: Lang }) {
  const [analyticsOn, setAnalyticsOn] = useState(false);

  useEffect(() => {
    const sync = () => setAnalyticsOn(Boolean(getConsent()?.analytics));
    sync();
    window.addEventListener("portfolio:consent", sync);
    return () => window.removeEventListener("portfolio:consent", sync);
  }, []);

  return (
    <div className="pv-status">
      <span className="pv-status-h">{UI.consent.yourChoice[lang]}</span>
      <ul>
        <li>
          <Icon name="lock-keyhole" size={17} />
          {UI.consent.necessary[lang]}
          <em>{UI.consent.always[lang]}</em>
        </li>
        <li className={analyticsOn ? "on" : ""}>
          <Icon name="chart-2" size={17} />
          {UI.consent.analytics[lang]}
          <em>{analyticsOn ? UI.consent.on[lang] : UI.consent.off[lang]}</em>
        </li>
      </ul>
      <button
        type="button"
        className="pv-manage"
        onClick={() => window.dispatchEvent(new Event("portfolio:consent-open"))}
      >
        <Icon name="tuning-2" size={17} />
        {UI.consent.manage[lang]}
      </button>
    </div>
  );
}
