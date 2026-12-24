import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { chapters, find, houses, stages, ventures, type House, type Stage } from "@/data/ventures";
import { crumbs, ld, MAIL, page } from "@/lib/site";

export const generateStaticParams = () => ventures.map((v) => ({ slug: v.slug }));

export async function generateMetadata({ params }: PageProps<"/ventures/[slug]">): Promise<Metadata> {
  const v = find((await params).slug);
  if (!v) return {};
  const meta = page(`/ventures/${v.slug}`, `${v.name}: ${v.line.replace(/\.$/, "")}`, v.story);
  if (v.shot) meta.openGraph = { ...meta.openGraph, images: [{ url: v.shot, width: 1440, height: 900, alt: v.name }] };
  // A page with only a line or two has little to offer a searcher.
  if (!chapters[v.slug]) meta.robots = { index: false };
  return meta;
}

const category: Partial<Record<House, string>> = { builders: "DeveloperApplication", operations: "BusinessApplication", commerce: "BusinessApplication" };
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: crumbs(["Products", "/ventures"], [v.name, `/ventures/${v.slug}`]) }} />
      {v.url && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld({ "@type": "SoftwareApplication", name: v.name, description: v.story, url: v.url, applicationCategory: category[v.house], operatingSystem: "Web" }) }} />}
      <article className="detail">
        <div>
          <Link className="heat" href={`/ventures?house=${v.house}`}>{houses[v.house].name}</Link>
          <h1 style={{ marginTop: "var(--space-md)" }}>{v.name}</h1>
          <p className={c ? "promise" : "lead"}>{c?.promise ?? v.line}</p>
          {c && <dl className="why"><div><dt>For</dt><dd>{c.who}</dd></div><div><dt>Ends</dt><dd>{c.pain}</dd></div></dl>}
          <div className="actions">
            {v.url && <a className={c ? "btn btn--tint" : "btn btn--primary"} href={v.url} rel="noopener" target="_blank">Open {v.name}</a>}
            <a className="btn btn--ghost" href={`mailto:${MAIL}?subject=${encodeURIComponent(`Question about ${v.name}`)}`}>Ask about {v.name}</a>
          </div>
          <ul className="facts">
            <li><span>Stage</span><span><span className="track" aria-hidden>{order.map((_, k) => <i className={k <= step ? "lit" : undefined} key={k} />)}</span>{stages[v.stage].name}. {stages[v.stage].note}</span></li>
            <li><span>Built with</span><span>{v.stack.join(", ")}</span></li>
            <li><span>House</span><span>{houses[v.house].name}</span></li>
          </ul>
        </div>
        <div>
          {v.shot
            ? <Image alt={`${v.name}, the live product`} className="shot" height={900} preload sizes="(max-width: 60rem) 100vw, 58vw" src={v.shot} style={{ height: "auto" }} width={1440} />
            : <div className="panel" style={{ aspectRatio: "16 / 10" }}><span>{v.name}</span></div>}
          <p className="lead" style={{ marginTop: "var(--space-xl)" }}>{v.story}</p>
          {c?.more.map(([heading, text]) => <section className="more" key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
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
