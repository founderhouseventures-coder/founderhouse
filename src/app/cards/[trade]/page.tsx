import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { paint } from "@/components/card";
import Press from "@/components/press";
import Takes from "@/components/takes";
import { trade, trades } from "@/data/trades";
import { crumbs, page, PRICE } from "@/lib/site";

export const generateStaticParams = () => trades.map((t) => ({ trade: t.slug }));

export async function generateMetadata({ params }: PageProps<"/cards/[trade]">): Promise<Metadata> {
  const t = trade((await params).trade);
  return t ? page(`/cards/${t.slug}`, `${t.name} website: what to put on it`, `Five questions people ask a ${t.name.toLowerCase()} before they call, and ready texts for Google and WhatsApp that you can copy.`) : {};
}

export default async function CardPage({ params }: PageProps<"/cards/[trade]">) {
  const t = trade((await params).trade);
  if (!t) notFound();
  const next = trades[(trades.indexOf(t) + 1) % trades.length];
  return (
    <div style={paint(t)}>
      <section className="trade-head">
        <div className="container">
          <Press fixed={t.slug}>
            <h1>What a {t.name.toLowerCase()} card leaves out</h1>
            <p className="lead">Put your name on it, turn it over, and see the same card as a page.</p>
          </Press>
        </div>
      </section>
      <section className="container block">
        <h2>Five people pick up your card</h2>
        <ol className="people">
          {t.people.map((one) => (
            <li key={one.who}>
              <div><small>{one.who}</small><q lang="hi-Latn">{one.say}</q><p>{one.en}</p></div>
              <p><b>On the page:</b> {one.page}</p>
            </li>
          ))}
        </ol>
        <p className="after"><Link className="btn btn--primary" href={`/four/${t.slug}`}>Print a card for these five</Link></p>
      </section>
      <section className="band">
        <div className="container block">
          <h2>Copy these today</h2>
          <p className="lead">They work with or without a website. Fill in the square brackets.</p>
          <Takes slug={t.slug} />
        </div>
      </section>
      <section className="container block next-card">
        <p>We can build the page for you, from {PRICE}. <Link href="/websites">See what is included</Link>.</p>
        <Link className="btn btn--ghost" href={`/cards/${next.slug}`}>Next card: {next.name}</Link>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: crumbs(["Home", "/"], [`${t.name} card`, `/cards/${t.slug}`]) }} />
    </div>
  );
}
