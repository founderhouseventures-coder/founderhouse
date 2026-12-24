import type { Metadata } from "next";
import { MAIL, page } from "@/lib/site";

export const metadata: Metadata = page("/privacy", "Privacy", "What this site collects, which services it uses, how long enquiries are kept and how to have them deleted.");

export default function PrivacyPage() {
  return (
    <div className="container page-head prose">
      <h1>Privacy</h1>
      <p>This page covers the Founder House website. It has no accounts and shows no advertising.</p>
      <h2>When you write to us</h2>
      <p>The contact form opens your own email app, or Gmail if you choose that button. Nothing you type is sent to or stored on this website. If you choose Gmail, your message is passed to Google when the page opens, before you press send. If you send the email, we receive your address and what you wrote, and use it to answer you and to do any work you ask for.</p>
      <h2>Services this site uses</h2>
      <ul>
        <li>Vercel hosts the site and may keep standard request logs. Vercel Web Analytics counts page views and button clicks without cookies.</li>
        <li>Fontshare delivers one typeface, so your browser requests it from their servers, which see your IP address.</li>
        <li>Gmail holds the emails you send us.</li>
      </ul>
      <h2>How long we keep it, and deletion</h2>
      <p>We keep an email while we need it to answer you, do the work or meet a legal duty. To see, correct or delete what we hold about you, write to <a href={`mailto:${MAIL}`}>{MAIL}</a>.</p>
      <h2>Our products and other sites</h2>
      <p>Each product handles data in its own way, so read the privacy page on that product before you use it. The website service page is a separate site with its own privacy policy.</p>
      <h2>Sharing</h2>
      <p>We do not sell personal data.</p>
      <p>Last updated: 23 December 2026.</p>
    </div>
  );
}
