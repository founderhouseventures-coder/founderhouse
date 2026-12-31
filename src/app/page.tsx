import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Card, { paint } from "@/components/card";
import Offer from "@/components/offer";
import Press from "@/components/press";
import { allGuides } from "@/data/guides";
import { trade, trades } from "@/data/trades";
import { chapters, featured, ventures } from "@/data/ventures";
import { page, PRICE } from "@/lib/site";

const title = "Your visiting card, turned into a website | Founder House";
export const metadata: Metadata = {
  ...page("/", title, `Business websites from ${PRICE}, live 7 days after your content arrives, by a studio that runs its own software for coaching centres, CA firms and shops.`),
  title: { absolute: title },
};

export default function Home() {
  const salon = trade("salon")!;
  return (
    <>
      <section className="container home-head">
        <Press>
          <h1>Your visiting card, turned into a website.</h1>
          <p className="lead">Type your name and turn the card over. We build the real one from {PRICE}, live 7 days after your content arrives.</p>
        </Press>
      </section>

      <section className="cloth" id="cards">
        <div className="container block">
          <h2>Pick up the card for your trade</h2>
          <p className="lead">Behind each one: what people ask before they call, and texts for Google and WhatsApp that you can copy.</p>
          <ul className="spread">
            {trades.map((t) => <li key={t.slug}><Link aria-label={t.name} href={`/cards/${t.slug}`}><Card print={Object.values(t.lines).slice(0, 4)} t={t} /></Link></li>)}
          </ul>
        </div>
      </section>

      <section style={{ ...paint(salon), background: "var(--desk)" }}>
        <div className="container block lost">
          <div>
            <h2>This card just lost a customer</h2>
            <q lang="hi-Latn">{salon.people[0].say}</q>
            <p>{salon.people[0].en} The card does not say, so they walk on. A card has room for four lines. Which four would you print?</p>
            <div className="actions"><Link className="btn btn--primary" href="/four">Play Four lines</Link></div>
          </div>
          <Card print={["a", "f", "g", "h"].map((l) => salon.lines[l])} t={salon} />
        </div>
      </section>

      <Offer />

      <section className="container block" id="products">
        <h2>We run software of our own too</h2>
        <ul className="shelf">
          {featured.map((v) => (
            <li className="tinted" key={v.slug} style={{ "--h": chapters[v.slug].hue } as React.CSSProperties}>
              <Link href={`/ventures/${v.slug}`}>
                {v.shot && <span className="shot"><Image alt="" height={900} sizes="(max-width: 40rem) 100vw, 45vw" src={v.shot} width={1440} /></span>}
                <h3>{v.name}</h3>
                <p>{chapters[v.slug].promise}</p>
              </Link>
            </li>
          ))}
          <li className="rest">
            <h3>There are {ventures.length} in all. Each one says if it is open yet.</h3>
            <Link className="btn btn--ghost" href="/ventures">See all products</Link>
          </li>
        </ul>
      </section>

      <section className="band">
        <div className="container block">
          <h2>Guides worth ten minutes</h2>
          <ul className="rows">
            {allGuides.slice(0, 3).map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`}>{g.title}</Link><p>{g.description}</p></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
