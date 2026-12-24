"use client";

import { type FormEvent, useState } from "react";
import { enquiry, needs } from "@/lib/enquiry";
import { MAIL } from "@/lib/site";

export default function EnquiryForm() {
  const [made, setMade] = useState<ReturnType<typeof enquiry>>();
  const [status, setStatus] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    if (!text("name") || !text("message")) return setStatus("Please add your name and a short message.");
    const next = enquiry({ name: text("name"), business: text("business"), need: text("need"), message: text("message") });
    setMade(next);
    setStatus(next.long
      ? "Your message is long, so copy it below and paste it into the email that opens."
      : `If your email app opened, press send there. If nothing opened, use Gmail, or copy the message and send it to ${MAIL}.`);
    window.location.href = next.mail;
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(made!.body);
      setStatus(`Copied. Paste it into an email to ${MAIL}.`);
    } catch {
      setStatus("Your browser did not allow copying. Select the text below and copy it.");
    }
  }

  return (
    <form className="form" data-va="enquiry" onChange={() => { setMade(undefined); setStatus(""); }} onSubmit={submit}>
      <label htmlFor="name">Your name</label>
      <input autoComplete="name" id="name" maxLength={80} name="name" required />
      <label htmlFor="business">Business and city</label>
      <input autoComplete="organization" id="business" maxLength={80} name="business" placeholder="Optional" />
      <label htmlFor="need">What do you need?</label>
      <select id="need" name="need">{needs.map((n) => <option key={n}>{n}</option>)}</select>
      <label htmlFor="message">Tell us about it</label>
      <textarea id="message" maxLength={1200} name="message" placeholder="What the business does, and what should be better after this" required rows={5} />
      <button className="btn btn--primary" type="submit">Open in my email app</button>
      <p role="status">{status}</p>
      {made && (
        <>
          <div className="actions">
            <button className="btn btn--ghost" onClick={copy} type="button">Copy message</button>
            <a className="btn btn--ghost" href={made.gmail} rel="noopener" target="_blank">Open in Gmail</a>
          </div>
          <label htmlFor="made">Your message</label>
          <textarea id="made" readOnly rows={6} value={made.body} />
        </>
      )}
    </form>
  );
}
