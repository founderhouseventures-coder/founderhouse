import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <div className="container page-head">
      <h1>Terms</h1><p>Founder House is offered as is, without warranties. Features can change while it is in early access.</p><h2>Use</h2><p>Use it lawfully and do not try to break or overload the service.</p><h2>Limits</h2><p>Product descriptions reflect their current stage and may change.</p><h2>Liability</h2><p>We are not liable for indirect losses. Keep your own copies of anything important.</p><p>Questions: <a href="https://github.com/founderhouseventures-coder">contact the maker on GitHub</a>. Last updated: 20 December 2026.</p>
    </div>
  );
}
