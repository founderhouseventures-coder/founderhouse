"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="container page-head tall">
      <h1>This page did not load</h1>
      <p className="lead">Try once more. If it fails again, tell us which page it was.</p>
      <div className="actions"><button className="btn btn--primary" onClick={reset} type="button">Try again</button><Link className="btn btn--ghost" href="/contact">Contact us</Link></div>
    </section>
  );
}
