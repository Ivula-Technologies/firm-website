"use client";

import { Analytics } from "@vercel/analytics/next";
import { track } from "@vercel/analytics";
import { useEffect } from "react";

/**
 * Vercel Web Analytics: page views without cookies (matches the cookie policy), plus
 * conversion events: "Form sent" (in Forms.tsx), "WhatsApp click" and "Email click".
 * Turn it on in Vercel: Project > Analytics > Enable. Custom events need a Vercel Pro plan;
 * page views work on every plan.
 */
export function SiteAnalytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href") || "";
      if (href.startsWith("https://wa.me/")) track("WhatsApp click", { page: location.pathname });
      else if (href.startsWith("mailto:")) track("Email click", { page: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return <Analytics />;
}
