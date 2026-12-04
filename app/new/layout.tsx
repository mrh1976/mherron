import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";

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
    <div className={`${display.variable} ${body.variable} font-[family-name:var(--font-body)]`}>
      {children}
    </div>
  );
}
