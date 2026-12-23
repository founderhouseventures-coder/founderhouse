import type { Metadata } from "next";
import { Suspense } from "react";
import Ledger, { LedgerList } from "@/components/ledger";
import { count, ventures } from "@/data/ventures";
import { page } from "@/lib/site";

export const metadata: Metadata = page("/ventures", `${ventures.length} products for work, business and builders`, "Software from Founder House for coaching centres, CA firms, shops, nonprofits, job seekers and developers, with the stage of each one shown honestly.");

export default function Ventures() {
  return (
    <>
      <section className="container page-head">
        <h1>The workshop</h1>
        <p className="lead">{count("live")} live, {count("preview")} in preview, {count("built")} not public yet. Pick a group, or open one for its story.</p>
      </section>
      <section className="container block" style={{ paddingTop: 0 }}>
        <Suspense fallback={<LedgerList />}><Ledger /></Suspense>
      </section>
    </>
  );
}
