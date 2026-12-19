import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { chapters, find, houses, stages, ventures, type Stage } from "@/data/ventures";

export const generateStaticParams = () => ventures.map((v) => ({ slug: v.slug }));

export async function generateMetadata({ params }: PageProps<"/ventures/[slug]">): Promise<Metadata> {
  const v = find((await params).slug);
  return v ? { title: v.name, description: v.line } : {};
}

const order: Stage[] = ["built", "preview", "live"];

export default async function Venture({ params }: PageProps<"/ventures/[slug]">) {
  const v = find((await params).slug);
  if (!v) notFound();
  const i = ventures.indexOf(v);
  const prev = ventures[(i - 1 + ventures.length) % ventures.length];
  const next = ventures[(i + 1) % ventures.length];
  const step = order.indexOf(v.stage);
  const c = chapters[v.slug];

  return (
    <div className={c ? "tinted" : undefined} style={c ? { "--h": c.hue, background: "var(--ch-bg)" } as React.CSSProperties : undefined}>
    <div className="container">
      <article className="detail">
        <div>
          <Link className="heat" href={`/ventures?house=${v.house}`}>{houses[v.house].name}</Link>
          <h1 style={{ marginTop: "var(--space-md)" }}>{v.name}</h1>
          <p className={c ? "promise" : "lead"}>{c?.promise ?? v.line}</p>
          {c && <dl className="why"><div><dt>For</dt><dd>{c.who}</dd></div><div><dt>Ends</dt><dd>{c.pain}</dd></div></dl>}
          {v.url && <a className={c ? "btn btn--tint" : "btn btn--primary"} href={v.url} rel="noreferrer" target="_blank">Open {v.name}</a>}
          <ul className="facts">
            <li><span>Stage</span><span><span className="track" aria-hidden>{order.map((_, k) => <i className={k <= step ? "lit" : undefined} key={k} />)}</span>{stages[v.stage].name}. {stages[v.stage].note}</span></li>
            <li><span>Built with</span><span>{v.stack.join(", ")}</span></li>
            <li><span>House</span><span>{houses[v.house].name}</span></li>
          </ul>
        </div>
        <div>
          {v.shot
            // eslint-disable-next-line @next/next/no-img-element -- static screenshot
            ? <img alt={`${v.name}, the live product`} className="shot" src={v.shot} style={{ aspectRatio: "16 / 10", height: "auto" }} />
            : <div className="panel" style={{ aspectRatio: "16 / 10" }}><span>{v.line}</span></div>}
          <p className="lead" style={{ marginTop: "var(--space-xl)" }}>{v.story}</p>
        </div>
      </article>
      <nav className="pager" aria-label="More ventures">
        <Link href={`/ventures/${prev.slug}`}><small>Previous</small>{prev.name}</Link>
        <Link href={`/ventures/${next.slug}`} style={{ textAlign: "right" }}><small>Next</small>{next.name}</Link>
      </nav>
    </div>
    </div>
  );
}
