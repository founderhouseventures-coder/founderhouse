import type { Metadata } from "next";
import Link from "next/link";
import { MAIL, OFFER, page } from "@/lib/site";

export const metadata: Metadata = page("/terms", "Terms", "Terms for using the Founder House website, and how paid website work is agreed in writing before it starts.");

export default function TermsPage() {
  return (
    <div className="container page-head prose">
      <h1>Terms</h1>
      <p>These terms cover this website, which describes our products and services.</p>
      <h2>Paid website work</h2>
      <p>Nothing on this site is a contract. Before any paid work starts you receive a written quote with the scope, price, payment stages, delivery date, revisions, and what happens if either side cancels. Work starts only after you accept it in writing. The <Link href={OFFER}>service page</Link> lists what a standard website includes.</p>
      <h2>Our products</h2>
      <p>Each product has its own stage, and features can change. Read the terms on that product before you rely on it, and keep your own copies of anything important.</p>
      <h2>Fair use</h2>
      <p>Use this site lawfully, and do not try to break or overload it.</p>
      <h2>Liability</h2>
      <p>This website is provided as is. Nothing here removes a right you have under Indian consumer law.</p>
      <p>Questions or a complaint: <a href={`mailto:${MAIL}`}>{MAIL}</a>. Last updated: 23 December 2026.</p>
    </div>
  );
}
