import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { jobs } from "./jobs";
import { Arrow, CtaBand, display, Eyebrow, GOLD, NAVY, SiteFooter, SiteHeader, wrap } from "../chrome";

export const metadata: Metadata = {
  title: "Executive Experience | Michael Herron",
  description: "25+ years building marketing organizations for Fortune 500 brands, startups and everything in between.",
  robots: { index: false, follow: false },
};

const stats = [
  { v: "25+", l: "Years in marketing" },
  { v: "$12M → $1.35B", l: "Unicorn valuation" },
  { v: "$300M+", l: "Funds raised" },
  { v: "150+", l: "Team members hired" },
  { v: "30+", l: "Product launches" },
];

const bring = [
  {
    t: "Build the team",
    d: "Hired and led marketing organizations that did not exist yet.",
    p: ["Built a 10 person in house team at Kadena", "Scaled Lukka marketing from 2 to 16 in one year"],
  },
  {
    t: "Set the strategy",
    d: "Brand, positioning and go to market that the whole company can run on.",
    p: ["Led a complete rebrand at Kadena", "Launched three B2B products and a consumer wallet at Chain"],
  },
  {
    t: "Prove the revenue",
    d: "Marketing measured against pipeline, revenue and cost.",
    p: ["$12M to $1.35B valuation at Lukka", "$12.5M+ NFTiff launch that sold out in under 15 minutes"],
  },
];

const logoFor = (id: string) => (["kadena", "chain", "lukka", "fusion92", "mcs", "uscc", "solo", "xfo"].includes(id) ? `/images/${id}.png` : null);

export default function ExperiencePage() {
  return (
    <main className="text-white" style={{ background: NAVY }}>
      <SiteHeader active="experience" />

      {/* Hero */}
      <section className="border-b border-white/10">
        <div className={`${wrap} grid gap-10 pb-16 pt-14 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:pb-24 lg:pt-20`}>
          <div>
            <Eyebrow>Executive experience</Eyebrow>
            <h1 className={`${display} text-[42px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[58px] lg:text-[72px]`}>
              25 years building marketing teams that <span style={{ color: GOLD }}>grow companies.</span>
            </h1>
            <p className="mt-8 max-w-[620px] text-[19px] leading-[1.65] text-white/70">
              Fortune 500 brands, venture backed startups, agencies and ventures of my own. If you are hiring a full time marketing leader, here is the complete record.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/new#contact"
                className="inline-flex items-center gap-3 rounded-[6px] px-7 py-4 text-[16px] font-semibold text-[#0a1220]"
                style={{ background: GOLD }}
              >
                Start the Conversation <Arrow />
              </Link>
              <a
                href="https://www.linkedin.com/in/mherron54"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-[6px] border px-7 py-4 text-[16px] font-semibold transition-colors hover:bg-white/5"
                style={{ borderColor: GOLD, color: GOLD }}
              >
                Connect on LinkedIn <Arrow />
              </a>
            </div>
          </div>
          <div className="relative hidden aspect-[4/5] overflow-hidden rounded-[10px] border border-white/10 lg:block">
            <Image src="/images/mike-herron-office.webp" alt="Michael Herron" fill sizes="420px" className="object-cover object-[50%_15%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1220]/70 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-white/10 bg-[#080e1a]">
        <dl className={`${wrap} grid grid-cols-2 gap-x-8 gap-y-10 py-14 lg:grid-cols-5`}>
          {stats.map((s) => (
            <div key={s.l} className="lg:border-l lg:border-white/10 lg:pl-8 lg:first:border-l-0 lg:first:pl-0">
              <dt className={`${display} whitespace-nowrap text-[30px] font-bold leading-none tracking-[-0.02em] sm:text-[36px]`}>{s.v}</dt>
              <dd className="mt-3 text-[12px] font-medium uppercase leading-[1.7] tracking-[0.14em] text-white/60">{s.l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* What I bring */}
      <section className="py-16 lg:py-24">
        <div className={wrap}>
          <Eyebrow>What I bring to a full time seat</Eyebrow>
          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {bring.map((b) => (
              <li key={b.t} className="rounded-[10px] border border-white/10 bg-[#0f1a2e] p-8">
                <h2 className={`${display} text-[24px] font-bold`}>{b.t}</h2>
                <p className="mt-3 text-[16px] leading-[1.6] text-white/65">{b.d}</p>
                <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                  {b.p.map((x) => (
                    <li key={x} className="flex gap-3 text-[15px] font-semibold leading-[1.5]">
                      <span className="mt-[9px] h-[6px] w-[6px] shrink-0 rounded-full" style={{ background: GOLD }} />
                      {x}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-t border-white/10 py-16 lg:py-24">
        <div className={wrap}>
          <h2 className={`${display} text-[34px] font-bold tracking-[-0.02em] sm:text-[44px]`}>The full timeline</h2>
          <ol className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {jobs.map((j) => {
              const logo = logoFor(j.id);
              return (
                <li key={j.id} className="grid gap-6 py-10 lg:grid-cols-[280px_1fr] lg:gap-16 lg:py-12">
                  <div>
                    <p className="text-[14px] font-semibold uppercase tracking-[0.15em]" style={{ color: GOLD }}>{j.period}</p>
                    <div className="mt-5 flex h-10 items-center">
                      {logo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={logo} alt={j.company} className="max-h-10 w-auto max-w-[160px] object-contain brightness-0 invert opacity-90" />
                      ) : j.id === "herron-llc" ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src="/brand/mh-monogram-white.svg" alt={j.company} className="h-10 w-auto" />
                      ) : null}
                    </div>
                  </div>
                  <div className="max-w-[780px]">
                    <h3 className={`${display} text-[26px] font-bold leading-tight`}>
                      {j.role}, <span className="text-white/70">{j.company}</span>
                    </h3>
                    <p className="mt-4 text-[17px] leading-[1.65] text-white/65">{j.description}</p>
                    <ul className="mt-6 space-y-3">
                      {j.achievements.map((a) => (
                        <li key={a} className="flex gap-4 text-[16px] leading-[1.6] text-white/80">
                          <span className="mt-[10px] h-[6px] w-[6px] shrink-0 rounded-full" style={{ background: GOLD }} />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <CtaBand title="Hiring a marketing leader?" text="Send me the role and what success looks like in the first year. I will tell you honestly whether I am the right person." button="Let's Talk" />
      <SiteFooter />
    </main>
  );
}
