import Image from "next/image";
import Link from "next/link";
import Sections from "./Sections";

const NAVY = "#0a1220";
const GOLD = "#e8a838";

const stats = [
  { value: "$200M → $1.3B+", label: "Lukka valuation in ten months" },
  { value: "~$178M", label: "Raised across three funding rounds" },
  { value: "6x", label: "Lukka inbound lead growth" },
  { value: "150+", label: "Team members hired" },
  { value: "30+", label: "Product launches" },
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
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden lg:block lg:w-[56%]">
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

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 pb-12 pt-10 lg:px-12 lg:pb-20 lg:pt-20">
          <p className="mb-6 flex flex-col gap-1.5 text-[13px] font-semibold uppercase tracking-[0.2em] sm:block sm:text-[15px]" style={{ color: GOLD }}>
            <span>Marketing Leadership</span><span className="mx-2 hidden sm:inline">•</span><span>Strategic Advisory</span><span className="mx-2 hidden sm:inline">•</span><span>AI Integration</span>
          </p>
          <h1 className="max-w-[900px] font-[family-name:var(--font-display)] text-[44px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[64px] lg:text-[84px]">
            Turn Complex <br className="hidden sm:block" />Marketing Ideas Into <br className="hidden sm:block" /><span style={{ color: GOLD }}>Measurable Results.</span>
          </h1>
          <p className="mt-8 max-w-[640px] text-[18px] leading-[1.6] text-white/75 sm:text-[22px]">
            I’m a Chicago based marketing executive and fractional CMO who has spent 20+ years building brands, teams and growth engines, including a decade as a CMO for technology and fintech companies.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/experience"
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
        <dl className="mx-auto grid max-w-[1280px] grid-cols-2 gap-x-8 gap-y-10 px-6 py-12 lg:grid-cols-[repeat(5,auto)] lg:justify-between lg:gap-x-0 lg:px-12 lg:py-20">
          {stats.map((s, i) => (
            <div key={s.label} className={`${i === 0 ? "col-span-2 lg:col-span-1 " : ""}lg:border-l lg:border-white/10 lg:pl-8 lg:first:border-l-0 lg:first:pl-0`}>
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
