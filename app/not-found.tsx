import Link from "next/link";
import { Arrow, display, Eyebrow, GOLD, NAVY, wrap } from "./chrome";

export const metadata = { title: "Page not found", robots: { index: false } };

const paths = [
  { href: "/", label: "Home" },
  { href: "/fractional-cmo", label: "Fractional CMO" },
  { href: "/ai-marketing-systems", label: "AI marketing systems" },
  { href: "/fintech-marketing", label: "Fintech and Web3 marketing" },
  { href: "/work", label: "Case studies" },
  { href: "/experience", label: "Executive experience" },
];

export default function NotFound() {
  return (
    <main className="text-white" style={{ background: NAVY }}>
      <section className={`${wrap} py-24 lg:py-32`}>
        <Eyebrow>404</Eyebrow>
        <h1 className={`${display} text-[44px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[64px]`}>
          This page moved. <span style={{ color: GOLD }}>The work didn’t.</span>
        </h1>
        <p className="mt-6 max-w-[560px] text-[18px] leading-[1.6] text-white/70">The link you followed is out of date. Here are the best places to pick up where you left off.</p>
        <ul className="mt-10 grid max-w-[720px] gap-3 sm:grid-cols-2">
          {paths.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className="flex items-center justify-between rounded-[8px] border border-white/10 bg-[#0f1a2e] px-5 py-4 text-[16px] font-semibold transition-colors hover:border-[#e8a838]/60">
                {p.label} <span style={{ color: GOLD }}><Arrow size={16} /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
