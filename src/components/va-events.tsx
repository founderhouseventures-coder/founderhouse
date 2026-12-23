"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";

const CTA = '[data-va], a[class*="btn"], button[class*="btn"], a[class*="button"]';
const label = (el: Element) =>
  (el.getAttribute("data-va") || el.id || el.getAttribute("aria-label") || el.textContent || "form").trim().replace(/\s+/g, " ").slice(0, 60);

// Cookie-free Vercel Analytics custom events: CTA clicks and every form submit.
export function VaEvents() {
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.(CTA);
      if (el && el.tagName !== "FORM") track(`Click: ${label(el)}`);
    };
    const submit = (e: SubmitEvent) => {
      const f = e.target as HTMLFormElement;
      track(`Submit: ${f.getAttribute("data-va") || f.id || f.getAttribute("aria-label") || "form"}`);
    };
    document.addEventListener("click", click);
    document.addEventListener("submit", submit);
    return () => {
      document.removeEventListener("click", click);
      document.removeEventListener("submit", submit);
    };
  }, []);
  return null;
}
