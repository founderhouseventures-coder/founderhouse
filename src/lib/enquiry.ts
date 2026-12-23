import { MAIL } from "./site.ts";

export const needs = ["A new website", "Fixing my current website", "One of your products", "Something else"];

/** The visitor's own mail app sends the enquiry, so nothing passes through or is stored on this site. */
export function enquiryLink(data: { name: string; business: string; need: string; message: string }) {
  const subject = `${data.need}: ${data.business || data.name}`.replace(/\s+/g, " ").slice(0, 120);
  const body = [`Name: ${data.name}`, `Business and city: ${data.business || "-"}`, `Need: ${data.need}`, "", data.message].join("\r\n");
  return `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
