"use client";

// Early-access form: posts an opted-in email to the shared LeadHub signup API. Only plain https origins are used.
import { type FormEvent, useState } from "react";

function leadOrigin(leadhub: string | undefined): string {
  try {
    const url = new URL(leadhub ?? "");
    if (url.protocol !== "https:" || url.username || url.password || url.pathname !== "/") return "";
    return url.origin;
  } catch {
    return "";
  }
}

export default function LeadForm({ project, leadhub }: { project: string; leadhub: string | undefined }) {
  const [state, setState] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");
  const origin = leadOrigin(leadhub);
  if (!origin) return null;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) {
      setState("ok");
      setMessage("Thanks! Check your inbox to confirm.");
      return;
    }
    setState("loading");
    setMessage("Sending…");
    try {
      const res = await fetch(`${origin}/api/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ project, email: data.get("email"), consent: data.get("consent") === "on", website: "", source: location.hostname }),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string; message?: string };
      if (!res.ok) throw new Error(body.error);
      setState("ok");
      setMessage(body.message || "Thanks! Check your inbox to confirm.");
      form.reset();
    } catch (error) {
      setState("error");
      setMessage((error as Error).message || "Something went wrong. Please try again.");
    }
  }

  return (
    <section id="early-access" aria-labelledby="early-access-title" style={{ maxWidth: "32rem", margin: "3rem auto", padding: "0 1rem" }}>
      <h2 id="early-access-title">Get early access</h2>
      <p>Leave your email and we will help you get started. No spam; unsubscribe anytime.</p>
      <form onSubmit={submit} aria-busy={state === "loading"} style={{ display: "grid", gap: ".5rem" }}>
        <label htmlFor="lead-email">Email</label>
        <input id="lead-email" type="email" name="email" required autoComplete="email" placeholder="you@company.com" />
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />
        <label>
          <input type="checkbox" name="consent" required /> Email me product updates. Unsubscribe anytime.
        </label>
        <button type="submit" className="btn btn--primary" disabled={state === "loading"}>
          {state === "loading" ? "Sending…" : "Get early access"}
        </button>
        <p role="status" aria-live="polite">
          {message}
        </p>
      </form>
    </section>
  );
}
