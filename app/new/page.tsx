import Image from "next/image";
import Link from "next/link";
import Sections from "./Sections";

const NAVY = "#0a1220";
const GOLD = "#e8a838";

const nav = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "/new/experience" },
  { label: "About", href: "#about" },
];

const stats = [
  { value: "$200M → $1.3B+", label: "Lukka valuation in ten months" },
  { value: "~$178M", label: "Raised across three funding rounds" },
  { value: "6x", label: "Lukka inbound lead growth" },
  { value: "80%", label: "Production cost cut with an AI system" },
  { value: "$2M+", label: "Saved in year one by an in house agency" },
];

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function NewHome() {
  return (
    <main className="text-white" style={{ background: NAVY }}>
      {/* Nav */}
      <header className="absolute inset-x-0 top-0 z-30 bg-[#0a1220]">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-6 lg:px-12 lg:py-8">
          <Link href="/new" className="flex items-center gap-4" aria-label="Michael Herron home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/mh-monogram-white.svg" alt="" aria-hidden="true" className="h-12 w-auto" />
            <span className="h-8 w-px bg-white/25" />
            <span className="hidden text-[14px] font-medium uppercase tracking-[0.22em] sm:inline">Michael Herron</span>
          </Link>
          <nav className="flex items-center gap-10">
            <ul className="hidden items-center gap-10 lg:flex">
              {nav.map((n) => (
                <li key={n.label}>
                  <Link href={n.href} className="text-[17px] transition-colors hover:text-[#e8a838]">{n.label}</Link>
                </li>
              ))}
            </ul>
            <Link
              href="#contact"
              className="rounded-[6px] border px-6 py-3 text-[16px] font-semibold transition-colors hover:bg-[#e8a838] hover:text-[#0a1220]"
              style={{ borderColor: GOLD, color: GOLD }}
            >
              Let’s Talk
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 right-0 top-20 w-full lg:top-28 lg:w-[56%]">
          <Image
            src="/images/mike-herron-office.webp"
            alt="Michael Herron"
            fill
            priority
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="object-cover object-[50%_10%] opacity-60 lg:opacity-100"
          />
          <div className="absolute inset-0 bg-[#0a1220]/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1220] via-[#0a1220]/55 via-25% to-transparent" />
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0a1220] to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0a1220] to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 pb-16 pt-36 lg:px-12 lg:pb-20 lg:pt-44">
          <p className="mb-6 text-[13px] font-semibold uppercase tracking-[0.2em] sm:text-[15px]" style={{ color: GOLD }}>
            Marketing Leadership <span className="mx-2">•</span> Strategic Advisory <span className="mx-2">•</span> AI Integration
          </p>
          <h1 className="max-w-[900px] font-[family-name:var(--font-display)] text-[44px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[64px] lg:text-[84px]">
            Turn Complex <br className="hidden sm:block" />Marketing Ideas Into <br className="hidden sm:block" /><span style={{ color: GOLD }}>Measurable Results.</span>
          </h1>
          <p className="mt-8 max-w-[640px] text-[18px] leading-[1.6] text-white/75 sm:text-[22px]">
            Based in Chicago, I’m a marketing executive with 20+ years of experience and a decade as a CMO helping technology and fintech companies grow.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/new/experience"
              className="inline-flex items-center gap-3 rounded-[6px] px-7 py-4 text-[17px] font-semibold text-[#0a1220] transition-opacity hover:opacity-90"
              style={{ background: GOLD }}
            >
              Explore My Experience <Arrow />
            </Link>
            <Link
              href="#services"
              className="inline-flex items-center gap-3 rounded-[6px] border px-7 py-4 text-[17px] font-semibold transition-colors hover:bg-white/5"
              style={{ borderColor: GOLD }}
            >
              Consulting &amp; Advisory <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-t border-white/10">
        <dl className="mx-auto grid max-w-[1280px] grid-cols-2 gap-x-8 gap-y-12 px-6 py-16 lg:grid-cols-[repeat(5,auto)] lg:justify-between lg:gap-x-0 lg:px-12 lg:py-20">
          {stats.map((s) => (
            <div key={s.label} className="lg:border-l lg:border-white/10 lg:pl-8 lg:first:border-l-0 lg:first:pl-0">
              <dd className="font-[family-name:var(--font-display)] whitespace-nowrap text-[30px] font-bold leading-none tracking-[-0.02em] sm:text-[34px] lg:text-[40px]">{s.value}</dd>
              <dt className="mt-4 text-[12px] font-medium uppercase leading-[1.7] tracking-[0.14em] text-white/60 lg:max-w-[170px]">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <Sections />
    </main>
  );
}
