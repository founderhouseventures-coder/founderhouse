import { Fragment } from "react";
import Link from "next/link";
import Pin from "@/components/pin";
import Stage from "@/components/stage";
import { byStage, houses, stages, ventures, type House, type Stage as S } from "@/data/ventures";

const words = (text: string) => text.split(" ").map((w, i) => (
  <Fragment key={i}><span className="rise"><span style={{ "--i": i } as React.CSSProperties}>{w}</span></span>{" "}</Fragment>
));

const num = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];

export default function Home() {
  const live = ventures.filter((v) => v.shot);
  const lead = (Object.keys(houses) as House[]).map((h) => {
    const list = ventures.filter((v) => v.house === h);
    return { h, list, face: list.find((v) => v.shot) };
  });
  const order: S[] = ["built", "preview", "live"];
  const open = byStage("live").length;

  return (
    <>
      <section className="container hero">
        <div>
          <h1 aria-label="A house where products get made.">{words("A house where products get made.")}</h1>
          <p className="lead">Founder House Ventures builds small, honest software for India and the people who work in it.</p>
          <div className="actions">
            <Link className="btn btn--primary" href="/ventures">See all {ventures.length} ventures</Link>
            <Link className="btn btn--ghost" href="/studio">How we build</Link>
          </div>
        </div>
        <Stage items={live} />
      </section>

      <section className="container block">
        <p className="statement reveal">{num[open] ?? open} are live. The rest are on the bench.</p>
        <div className="statement-row reveal">
          <p>Every product here has working code behind it. Some are open to anyone today, the others wait for their first home.</p>
          <Link className="btn btn--ghost" href="/ventures">Open the ledger</Link>
        </div>
      </section>

      <Pin label="houses">
        <div className="container head-row">
          <h2 id="houses">Five houses under one roof</h2>
          <p>Each house holds products for one kind of person. Scroll to walk through them.</p>
        </div>
        <div className="pin-track">
          {lead.map(({ h, list, face }) => (
            <Link className="house-card" href={`/ventures?house=${h}`} key={h}>
              {face
                // eslint-disable-next-line @next/next/no-img-element -- static screenshot
                ? <img alt={`${face.name}, from ${houses[h].name}`} className="shot" src={face.shot} />
                : <div className="panel"><span>{list.slice(0, 3).map((v) => v.name).join(", ")}</span></div>}
              <h3>{houses[h].name}</h3>
              <p>{houses[h].line}</p>
              <div className="meta"><span>{list.length} products</span><span>{list.filter((v) => v.stage === "live").length} live</span></div>
            </Link>
          ))}
        </div>
      </Pin>

      <section className="container block" aria-labelledby="stages">
        <div className="head-row reveal">
          <h2 id="stages">How a product moves through the house</h2>
          <p>Three stages, coloured from first build to open door. The colour means the stage, and nothing else.</p>
        </div>
        <ol className="schedule">
          {order.map((s, i) => (
            <li className="reveal" key={s}>
              <span className="figure">{byStage(s).length}</span>
              <div><h3>{stages[s].name}</h3><p>{stages[s].note}</p></div>
              <div className="track" aria-hidden>{order.map((_, k) => <i className={k <= i ? "lit" : undefined} key={k} />)}</div>
            </li>
          ))}
        </ol>
      </section>

      <section className="container block" aria-labelledby="open">
        <div className="head-row reveal">
          <h2 id="open">Open today</h2>
          <Link className="btn btn--ghost" href="/ventures">Every venture</Link>
        </div>
        <table className="ledger reveal">
          <thead><tr><th>Product</th><th className="wide">What it does</th><th className="wide">House</th><th>Stage</th></tr></thead>
          <tbody>
            {[...byStage("live"), ...byStage("preview")].map((v) => (
              <tr key={v.slug}>
                <td><Link href={`/ventures/${v.slug}`}>{v.name}</Link></td>
                <td className="muted wide">{v.line}</td>
                <td className="muted wide">{houses[v.house].name}</td>
                <td><span className="heat" data-stage={v.stage}><i />{stages[v.stage].name}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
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
