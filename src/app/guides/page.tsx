import type { Metadata } from "next";
import Link from "next/link";
import { allGuides } from "@/data/guides";

export const metadata: Metadata = { title: "Guides", alternates: { canonical: "/guides" }, description: "Plain guides for first-time founders: validating ideas, pricing in INR, first customers and cheap MVPs." };

export default function Guides() {
  return (
    <>
      <section className="container page-head">
        <h1>Guides</h1>
        <p className="lead">Validating an idea, pricing in INR, first customers and building cheaply, in plain words.</p>
      </section>
      <section className="container block" style={{ paddingTop: 0 }}>
        <ul>
          {allGuides.length ? allGuides.map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`}>{g.title}</Link> <small>{g.date}</small></li>) : <li>No guides yet. A new one is published every day.</li>}
        </ul>
      </section>
    </>
  );
}
