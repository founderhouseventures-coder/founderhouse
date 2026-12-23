import type { Metadata } from "next";
import Link from "next/link";
import { allGuides } from "@/data/guides";
import { day, page } from "@/lib/site";

export const metadata: Metadata = page("/guides", "Guides: business websites and first products in India", "Plain guides on what a business website should cost and contain, pricing in rupees, testing an idea and finding first customers.");

export default function Guides() {
  return (
    <>
      <section className="container page-head">
        <h1>Guides</h1>
        <p className="lead">For owners who need a website, and for people building their first product.</p>
      </section>
      <section className="container block" style={{ paddingTop: 0 }}>
        <ul className="rows">
          {allGuides.map((g) => (
            <li key={g.slug}><Link href={`/guides/${g.slug}`}>{g.title}</Link><p>{g.description}</p><time dateTime={g.date}>{day(g.date)}</time></li>
          ))}
        </ul>
      </section>
    </>
  );
}
