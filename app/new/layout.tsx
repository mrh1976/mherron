import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import SiteHeader from "./SiteNav";
import { SiteFooter } from "./chrome";

// Preview of the redesigned homepage. Not indexed until it replaces "/".
export const metadata: Metadata = {
  title: "Michael Herron | Marketing Leadership and Strategic Advisory",
  robots: { index: false, follow: false },
};

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export default function NewLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${display.variable} ${body.variable} bg-[#0a1220] font-[family-name:var(--font-body)] text-white`}>
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}
