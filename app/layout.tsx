import "./globals.css";
import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import SiteHeader from "./SiteNav";
import { SiteFooter } from "./chrome";
import { JsonLd, person, org, website } from "./seo";

export const metadata: Metadata = {
  metadataBase: new URL("https://mherron.com"),
  title: {
    default: "Michael Herron | Fractional CMO and Marketing Executive, Chicago",
    template: "%s | Michael Herron",
  },
  description:
    "Michael Herron is a Chicago fractional CMO and marketing executive for SaaS, fintech and blockchain companies. 25+ years of experience, former CMO at Kadena and Chain, and a builder of AI powered marketing systems.",
  keywords:
    "Fractional CMO, Fractional CMO Chicago, Marketing Executive, Marketing Consultant, AI Marketing Systems, AI Marketing Consultant, Michael Herron, SaaS Marketing, FinTech Marketing, Blockchain Marketing, Brand Strategy, Go to Market",
  authors: [{ name: "Michael Herron", url: "https://mherron.com" }],
  creator: "Michael Herron",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mherron.com",
    siteName: "Michael Herron",
    title: "Michael Herron | Fractional CMO and Marketing Executive",
    description: "Marketing leadership, strategic advisory and AI integration that turn complex ideas into measurable results.",
    images: [{ url: "/og-mherron-v2.jpg", width: 2400, height: 1260, alt: "Michael Herron, fractional CMO and marketing executive" }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@mherron54",
    title: "Michael Herron | Fractional CMO and Marketing Executive",
    description: "Marketing leadership, strategic advisory and AI integration that turn complex ideas into measurable results.",
    images: ["/og-mherron-v2.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} bg-[#0a1220] font-[family-name:var(--font-body)] text-white`}>
        {/* Google Analytics (GA4) */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-1HLYS59QVZ" strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-1HLYS59QVZ');
          `}
        </Script>
        {/* End Google Analytics */}
        <JsonLd data={[person, org, website]} />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
