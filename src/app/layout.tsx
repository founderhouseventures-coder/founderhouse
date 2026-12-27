import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import Script from "next/script";
import Motion from "@/components/motion";
import { VaEvents } from "@/components/va-events";
import { Analytics } from "@vercel/analytics/next";
import Nav from "@/components/nav";
import { ld, MAIL, OFFER, SITE } from "@/lib/site";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Founder House Ventures", template: "%s · Founder House" },
  metadataBase: new URL(SITE),
  twitter: { card: "summary_large_image" },
};

const orgLd = ld({
  "@type": "Organization",
  name: "Founder House Ventures",
  url: SITE,
  logo: `${SITE}/brand/mark-1024.png`,
  email: MAIL,
  areaServed: "IN",
  sameAs: ["https://github.com/founderhouseventures-coder"],
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={geist.variable} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=boska@500&display=swap" />
        <Script id="js-on" strategy="beforeInteractive">{"document.documentElement.classList.add('js')"}</Script>
      </head>
      <body>
        <a className="visually-hidden skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="container">
            <div className="word">Founder House</div>
            <nav aria-label="Footer">
              <Link href={OFFER}>Websites</Link>
              <Link href="/ventures">Products</Link>
              <Link href="/studio">Studio</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/guides">Guides</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <a href="https://github.com/founderhouseventures-coder">GitHub</a>
            </nav>
            <small>Founder House Ventures, India. Websites for small businesses, and software built in house. Write to <a href={`mailto:${MAIL}`}>{MAIL}</a>.</small>
          </div>
        </footer>
        <Motion />
        <Analytics />
        <VaEvents />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: orgLd }} />
      </body>
    </html>
  );
}
