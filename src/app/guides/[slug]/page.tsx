import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allGuides, lines } from "@/data/guides";

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return allGuides.find((g) => g.slug === slug);
};

// Cache Components needs at least one param; the placeholder renders as a 404.
export const generateStaticParams = () => (allGuides.length ? allGuides : [{ slug: "none" }]).map((g) => ({ slug: g.slug }));
export async function generateMetadata(props: Props): Promise<Metadata> {
  const g = await find(props);
  return g ? { title: g.title, description: g.description, alternates: { canonical: `/guides/${g.slug}` } } : {};
}

export default async function Guide(props: Props) {
  const g = await find(props);
  if (!g) notFound();
  return (
    <article className="container page-head">
      <p><Link href="/guides">Guides</Link></p>
      <h1>{g.title}</h1>
      {lines(g).map((l, i) => (l.startsWith("## ") ? <h2 key={i}>{l.slice(3)}</h2> : <p key={i}>{l}</p>))}
      <p><Link className="btn btn--primary" href="/ventures">Browse the ventures</Link></p>
    </article>
  );
}
