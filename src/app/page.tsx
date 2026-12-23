import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import Chapters from "@/components/chapters";
import Offer from "@/components/offer";
import Stage from "@/components/stage";
import { allGuides } from "@/data/guides";
import { chapters, count, ventures } from "@/data/ventures";
import { OFFER, page, PRICE } from "@/lib/site";

const title = "Founder House: websites and software for small Indian businesses";
export const metadata: Metadata = {
  ...page("/", title, `Business websites from ${PRICE}, live in 7 days, by a studio that runs its own software for coaching centres, CA firms, shops and developers.`),
  title: { absolute: title },
};

const words = (text: string) => text.split(" ").map((w, i) => (
  <Fragment key={i}><span className="rise"><span style={{ "--i": i } as React.CSSProperties}>{w}</span></span>{" "}</Fragment>
));

export default function Home() {
  const featured = ventures.filter((v) => chapters[v.slug]);
  const headline = "Websites and software for small Indian businesses.";

  return (
    <>
      <section className="container hero">
        <div>
          <h1 aria-label={headline}>{words(headline)}</h1>
          <p className="lead">Get a website from {PRICE}, live in 7 days, from a studio that builds and runs {count("live")} products of its own.</p>
          <div className="actions">
            <a className="btn btn--primary" href={OFFER}>Get a website</a>
            <a className="btn btn--ghost" href="#products">See the products</a>
          </div>
        </div>
        <Stage items={featured} />
      </section>

      <section className="container block" id="products">
        <h2 className="statement reveal">{count("live")} products are open. Start with these {featured.length}.</h2>
      </section>

      <Chapters items={featured} />

      <section className="container block workshop">
        <h2 className="statement reveal">The rest of the workshop.</h2>
        <div className="statement-row reveal">
          <p>{count("live") - featured.length} more products are open today, {count("preview")} are in preview and {count("built")} are not public yet. Each one says which.</p>
          <Link className="btn btn--ghost" href="/ventures">See all {ventures.length} products</Link>
        </div>
      </section>

      <section className="container block">
        <h2>Guides worth ten minutes</h2>
        <ul className="rows">
          {allGuides.slice(0, 3).map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`}>{g.title}</Link><p>{g.description}</p></li>)}
        </ul>
      </section>

      <Offer />
    </>
  );
}
