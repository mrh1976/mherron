import "./globals.css";
import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import SiteHeader from "./SiteNav";
import { SiteFooter } from "./chrome";

export const metadata: Metadata = {
  metadataBase: new URL("https://mherron.com"),
  title: "Michael Herron | Marketing Leadership and Strategic Advisory",
  description:
    "Chicago-based fractional CMO offering free marketing audits for SaaS, FinTech, and blockchain companies. 25+ years experience. Former CMO at Kadena, Chain, Lukka. Request your free audit today.",
  keywords:
    "Fractional CMO, Free Marketing Audit, Marketing Consultant, Chicago Marketing, Michael Herron, SaaS Marketing, FinTech Marketing, Blockchain Marketing, Marketing Strategy Audit, Free Marketing Assessment",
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
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
