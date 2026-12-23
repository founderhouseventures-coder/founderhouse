import type { Metadata } from "next";
import LeadForm from "@/components/lead-form";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <section className="container page-head" style={{ minHeight: "60dvh" }}>
      <h1>Write to the house</h1>
      <p className="lead">An idea, a problem worth a product, or one of ours you want to use. We read everything.</p>
      <div className="actions" style={{ marginTop: "var(--space-xl)" }}>
        <a className="btn btn--primary" href="https://github.com/founderhouseventures-coder">Find us on GitHub</a>
      </div>
      <LeadForm project="founderhouse" leadhub={process.env.NEXT_PUBLIC_LEADHUB_URL} />
    </section>
  );
}
