"use client";

import { type FormEvent, useState } from "react";
import { enquiryLink, needs } from "@/lib/enquiry";
import { MAIL } from "@/lib/site";

export default function EnquiryForm() {
  const [opened, setOpened] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    window.location.href = enquiryLink({ name: text("name"), business: text("business"), need: text("need"), message: text("message") });
    setOpened(true);
  }

  return (
    <form className="form" data-va="enquiry" onSubmit={submit}>
      <label htmlFor="name">Your name</label>
      <input autoComplete="name" id="name" maxLength={80} name="name" required />
      <label htmlFor="business">Business and city</label>
      <input autoComplete="organization" id="business" maxLength={80} name="business" placeholder="Optional" />
      <label htmlFor="need">What do you need?</label>
      <select id="need" name="need">{needs.map((n) => <option key={n}>{n}</option>)}</select>
      <label htmlFor="message">Tell us about it</label>
      <textarea id="message" maxLength={1200} name="message" placeholder="What the business does, and what should be better after this" required rows={5} />
      <button className="btn btn--primary" type="submit">Open in my email app</button>
      <p role="status">{opened ? `Your email app should now show this message. Press send there. If nothing opened, write to ${MAIL}.` : ""}</p>
    </form>
  );
}
