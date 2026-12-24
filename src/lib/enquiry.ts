import { MAIL } from "./site.ts";

export const needs = ["A new website", "Fixing my current website", "One of your products", "Something else"];

/** The visitor's own mail app sends the enquiry, so nothing passes through or is stored on this site. */
export function enquiry(data: { name: string; business: string; need: string; message: string }) {
  const subject = `${data.need}: ${data.business || data.name}`.replace(/\s+/g, " ").slice(0, 120);
  const body = [`Name: ${data.name}`, `Business and city: ${data.business || "-"}`, `Need: ${data.need}`, "", data.message].join("\r\n");
  const [su, full] = [encodeURIComponent(subject), encodeURIComponent(body)];
  // Hindi takes nine characters a letter in a link, and some mail apps refuse links over about 2,000. Those visitors paste the text instead.
  const long = su.length + full.length > 1800;
  const text = long ? "" : full;
  return { body, long, mail: `mailto:${MAIL}?subject=${su}&body=${text}`, gmail: `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(MAIL)}&su=${su}&body=${text}` };
}
