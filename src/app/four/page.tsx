import type { Metadata } from "next";
import { Rounds } from "@/components/four";
import { page } from "@/lib/site";

export const metadata: Metadata = page("/four", "Four lines: a visiting card game", "A visiting card has room for four lines. Five people will pick it up. Choose the lines that make them call.", "website", "/og-four.png");

export default function Four() {
  return (
    <>
      <section className="container page-head">
        <h1>Four lines, five people</h1>
        <p className="lead">A visiting card has room for four lines. Pick them well and all five people call. There is a new card for each day, and you can play any of them now.</p>
      </section>
      <section className="container block" style={{ paddingTop: 0 }}><Rounds /></section>
    </>
  );
}
