import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <div className="container page-head">
      <h1>Privacy</h1><p>Founder House is the site of a small venture studio that builds and runs its own products. This page says plainly what happens to your data.</p><h2>What happens to your data</h2><ul><li>This site has no sign-in.</li><li>Vercel Web Analytics counts page views and button clicks without cookies.</li><li>If you use the email signup form, your address goes to our LeadHub signup service, only after you agree. You can unsubscribe anytime.</li><li>Each product listed has its own privacy policy for the data it handles.</li></ul><h2>Hosting</h2><p>The site is served by Vercel, which may keep standard request logs to run and protect the service.</p><h2>Sharing</h2><p>We do not sell data or run advertising.</p><p>Questions: <a href="https://github.com/founderhouseventures-coder">contact the maker on GitHub</a>. Last updated: 20 December 2026.</p>
    </div>
  );
}
