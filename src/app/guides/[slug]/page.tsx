import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Offer from "@/components/offer";
import { allGuides, lines } from "@/data/guides";
import { crumbs, day, ld, page, SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return allGuides.find((g) => g.slug === slug);
};

export const generateStaticParams = () => allGuides.map((g) => ({ slug: g.slug }));
export async function generateMetadata(props: Props): Promise<Metadata> {
  const g = await find(props);
  return g ? page(`/guides/${g.slug}`, g.title, g.description, "article") : {};
}

export default async function Guide(props: Props) {
  const g = await find(props);
  if (!g) notFound();
  const i = allGuides.indexOf(g);
  const more = [1, 2].map((k) => allGuides[(i + k) % allGuides.length]).filter((x) => x !== g);
  const org = { "@type": "Organization", name: "Founder House Ventures", url: SITE };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: crumbs(["Guides", "/guides"], [g.title, `/guides/${g.slug}`]) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld({ "@type": "Article", headline: g.title, description: g.description, datePublished: g.date, url: `${SITE}/guides/${g.slug}`, author: org, publisher: org }) }} />
      <article className="container page-head prose">
        <p><Link href="/guides">Guides</Link>, <time dateTime={g.date}>{day(g.date)}</time></p>
        <h1>{g.title}</h1>
        {lines(g).map((l, k) => (l.startsWith("## ") ? <h2 key={k}>{l.slice(3)}</h2> : <p key={k}>{l}</p>))}
        <h2>Read next</h2>
        <ul>{more.map((m) => <li key={m.slug}><Link href={`/guides/${m.slug}`}>{m.title}</Link></li>)}</ul>
      </article>
      <Offer />
    </>
  );
}
