import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Pick } from "@/components/four";
import { trade, trades } from "@/data/trades";
import { page } from "@/lib/site";

export const generateStaticParams = () => trades.map((t) => ({ trade: t.slug }));

export async function generateMetadata({ params }: PageProps<"/four/[trade]">): Promise<Metadata> {
  const t = trade((await params).trade);
  return t ? page(`/four/${t.slug}`, `Four lines for a ${t.name.toLowerCase()} card`, `Eight lines want to be on this ${t.name.toLowerCase()} card and four fit. Pick the ones that make people call.`, "website", "/og-four.png") : {};
}

export default async function Round({ params }: PageProps<"/four/[trade]">) {
  const t = trade((await params).trade);
  if (!t) notFound();
  return (
    <section className="container page-head">
      <h1>Print a card for a {t.name.toLowerCase()}</h1>
      <p className="lead">Five people will pick it up, each with one question. You find out who they were after you print.</p>
      <Pick slug={t.slug} />
      <p className="after"><Link href="/four">All eight cards</Link></p>
    </section>
  );
}
