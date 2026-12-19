import type { Metadata } from "next";
import { Suspense } from "react";
import Ledger from "@/components/ledger";
import { ventures } from "@/data/ventures";

export const metadata: Metadata = { title: "Ventures" };

export default function Ventures() {
  return (
    <>
      <section className="container page-head">
        <h1>Every venture in the house</h1>
        <p className="lead">{ventures.length} products across five houses. Pick a house, or open any product for its story.</p>
      </section>
      <section className="container block" style={{ paddingTop: 0 }}>
        <Suspense><Ledger /></Suspense>
      </section>
    </>
  );
}
