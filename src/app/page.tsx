import { Fragment } from "react";
import Link from "next/link";
import Chapters from "@/components/chapters";
import Stage from "@/components/stage";
import { chapters, ventures } from "@/data/ventures";

const words = (text: string) => text.split(" ").map((w, i) => (
  <Fragment key={i}><span className="rise"><span style={{ "--i": i } as React.CSSProperties}>{w}</span></span>{" "}</Fragment>
));

export default function Home() {
  const open = ventures.filter((v) => chapters[v.slug]);
  const bench = ventures.length - open.length;

  return (
    <>
      <section className="container hero">
        <div>
          <h1 aria-label="A house where products get made.">{words("A house where products get made.")}</h1>
          <p className="lead">Founder House Ventures builds small, honest software for India and the people who work in it.</p>
          <div className="actions">
            <a className="btn btn--primary" href="#doors">Meet the seven</a>
            <Link className="btn btn--ghost" href="/ventures">The workshop</Link>
          </div>
        </div>
        <Stage items={open} />
      </section>

      <section className="container block" id="doors">
        <p className="statement reveal">Seven doors are open. Walk through them one at a time.</p>
      </section>

      <Chapters items={open} />

      <section className="container block workshop">
        <p className="statement reveal">{bench} more on the bench.</p>
        <div className="statement-row reveal">
          <p>Built, tested and waiting for their first home. Each one opens here when it is ready for people.</p>
          <Link className="btn btn--ghost" href="/ventures">Walk the workshop</Link>
        </div>
      </section>

      <section className="band">
        <div className="container close">
          <h2 className="reveal">Have a problem worth a product?</h2>
          <Link className="btn btn--primary" href="/contact">Write to the house</Link>
        </div>
      </section>
    </>
  );
}
