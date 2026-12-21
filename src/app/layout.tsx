import type { Metadata, Viewport } from "next";
import { Figtree, Inter_Tight, Newsreader } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/lib/site";
import "./globals.css";

// Fonts worden tijdens de build gedownload en vanaf het eigen domein geserveerd.
const figtree = Figtree({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-figtree" });
const interTight = Inter_Tight({ subsets: ["latin"], weight: "800", variable: "--font-inter-tight" });
const newsreader = Newsreader({ subsets: ["latin"], style: "italic", axes: ["opsz"], variable: "--font-newsreader" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | Molukseeilanden.nl" },
  description: site.description,
  applicationName: site.name,
};

/** Kleurthema, gekozen tijdens de build. Standaard licht; "oceaan" is diepblauw met lime. */
const theme = process.env.NEXT_PUBLIC_THEME === "oceaan" ? "oceaan" : "licht";

export const viewport: Viewport = { themeColor: theme === "oceaan" ? "#00313d" : "#f9f1e9", colorScheme: "light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl" data-theme={theme} data-scroll-behavior="smooth" className={`${figtree.variable} ${interTight.variable} ${newsreader.variable} scroll-pt-24 antialiased`}>
      <body className="flex min-h-svh flex-col">
        <a href="#inhoud" className="sr-only rounded-xl bg-sun px-5 py-3 font-bold focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60]">
          Direct naar de inhoud
        </a>
        <Header />
        <main id="inhoud" tabIndex={-1} className="flex-1 outline-none">{children}</main>
        <Footer />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url, inLanguage: "nl-NL", description: site.description }} />
      </body>
    </html>
  );
}
