import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="container page-head tall">
      <h1>This page is not here</h1>
      <p className="lead">The address may be old or mistyped.</p>
      <div className="actions"><Link className="btn btn--primary" href="/">Go to the home page</Link><Link className="btn btn--ghost" href="/ventures">See all products</Link></div>
    </section>
  );
}
