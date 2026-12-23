import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import Script from "next/script";
import Motion from "@/components/motion";
import { VaEvents } from "@/components/va-events";
import { Analytics } from "@vercel/analytics/next";
import Nav from "@/components/nav";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Founder House Ventures", template: "%s · Founder House Ventures" },
  description: "A venture studio that builds small, honest products for India and the people who work in it.",
  metadataBase: new URL("https://founderhouseventures.vercel.app"),
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "Founder House Ventures", url: "/" },
  twitter: { card: "summary_large_image" },
};

const orgLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Founder House Ventures",
  url: "https://founderhouseventures.vercel.app",
  sameAs: ["https://github.com/founderhouseventures-coder"],
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=boska@500&display=swap" />
        <Script id="js-on" strategy="beforeInteractive">{"document.documentElement.classList.add('js')"}</Script>
      </head>
      <body>
        <a className="visually-hidden" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="container">
            <div className="word">Founder House</div>
            <nav aria-label="Footer">
              <Link href="/ventures">Ventures</Link>
              <Link href="/studio">Studio</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/guides">Guides</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <a href="https://github.com/founderhouseventures-coder">GitHub</a>
            </nav>
            <small>Founder House Ventures, a venture studio. Every product on this site is real and built in house.</small>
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
