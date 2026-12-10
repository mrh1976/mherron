import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { jobs, earlier, strengths, education } from "./jobs";
import { Arrow, CtaBand, display, Eyebrow, GOLD, NAVY, wrap } from "../chrome";
import { JsonLd, SITE, PERSON_ID } from "../seo";

export const metadata: Metadata = {
  title: "Executive Experience, CMO and Head of Marketing",
  description: "Michael Herron's executive record as CMO at Kadena and Chain Global and Global Head of Marketing at Lukka. Builds AI powered marketing organizations that grow revenue with a fraction of the headcount.",
  alternates: { canonical: "/experience" },
  openGraph: { url: "/experience", title: "Executive Experience | Michael Herron", description: "CMO at Kadena and Chain Global, Global Head of Marketing at Lukka, and builder of AI powered marketing organizations.", images: ["/og-mherron-v2.jpg"] },
};

const stats = [
  { v: "$200M → $1.3B+", l: "Lukka valuation in ten months" },
  { v: "~$178M", l: "Raised across three funding rounds" },
  { v: "6x", l: "Lukka inbound lead growth" },
  { v: "80%", l: "Production cost cut with an AI marketing system" },
  { v: "$2M+", l: "Saved in year one by an in house agency" },
];

const bring = [
  {
    t: "Build the team",
    d: "Marketing organizations built from a blank org chart into teams that deliver.",
    p: ["Built Kadena's marketing team from zero to 10 people", "Scaled Lukka marketing from 1 to 16 in 12 months"],
  },
  {
    t: "Run it on AI",
    d: "AI systems that give a small team the output of a much larger one.",
    p: ["Nine agent system replaced a four person freelance team and cut production cost about 80%", "AI support system took Kadena's community team from four people to one and a half"],
  },
  {
    t: "Prove the revenue",
    d: "Every program measured against pipeline, revenue and cost.",
    p: ["Lukka valuation from $200M to over $1.3B in ten months", "Tiffany and Co. NFTiff generated about $12.5M at launch"],
  },
];

const logoFor = (id: string) => (["kadena", "chain", "lukka", "fusion92", "mcs", "uscc"].includes(id) ? `/images/${id}.png` : null);

export default function ExperiencePage() {
  return (
    <main className="text-white" style={{ background: NAVY }}>
      <JsonLd data={{ "@type": "ProfilePage", url: `${SITE}/experience`, name: "Michael Herron, Executive Experience", mainEntity: { "@id": PERSON_ID }, about: { "@id": PERSON_ID } }} />

      {/* Hero */}
      <section className="border-b border-white/10">
        <div className={`${wrap} grid gap-10 pb-16 pt-14 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:pb-24 lg:pt-20`}>
          <div>
            <Eyebrow>Executive experience</Eyebrow>
            <h1 className={`${display} text-[40px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[54px] lg:text-[64px]`}>
              I build AI powered marketing organizations that <span style={{ color: GOLD }}>grow revenue.</span>
            </h1>
            <p className="mt-8 max-w-[640px] text-[18px] leading-[1.65] text-white/70">
              And I do it with a fraction of the usual headcount. I’m as comfortable presenting to a CEO and board as I am building the system myself. If you’re hiring a full time marketing leader, here is the complete record.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/#contact"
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
        <dl className={`${wrap} grid grid-cols-2 gap-x-8 gap-y-10 py-14 lg:grid-cols-[repeat(5,auto)] lg:justify-between lg:gap-x-0 lg:py-16`}>
          {stats.map((s, i) => (
            <div key={s.l} className={`${i === 0 ? "col-span-2 lg:col-span-1 " : ""}lg:border-l lg:border-white/10 lg:pl-8 lg:first:border-l-0 lg:first:pl-0`}>
              <dt className={`${display} whitespace-nowrap text-[28px] font-bold leading-none tracking-[-0.02em] sm:text-[32px]`}>{s.v}</dt>
              <dd className="mt-4 max-w-[170px] text-[12px] font-medium uppercase leading-[1.7] tracking-[0.14em] text-white/60">{s.l}</dd>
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
              <li key={b.t} className="flex flex-col rounded-[10px] border border-white/10 bg-[#0f1a2e] p-8">
                <h2 className={`${display} text-[24px] font-bold`}>{b.t}</h2>
                <p className="mt-3 text-[16px] leading-[1.6] text-white/65">{b.d}</p>
                <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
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
                      {j.id === "xfo" ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src="/images/xfo-white.png" alt={j.company} className="max-h-10 w-auto max-w-[160px] object-contain opacity-95" />
                      ) : logo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={logo} alt={j.company} className="max-h-10 w-auto max-w-[160px] object-contain opacity-90 brightness-0 invert" />
                      ) : j.id === "herron-llc" ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src="/brand/mh-monogram-white.svg" alt={j.company} className="h-10 w-auto" />
                      ) : null}
                    </div>
                  </div>
                  <div className="max-w-[800px]">
                    <h3 className={`${display} text-[26px] font-bold leading-tight`}>
                      {j.role}, <span className="text-white/70">{j.company}</span>
                    </h3>
                    <p className="mt-3 text-[15px] italic leading-[1.6] text-white/55">{j.tagline}</p>
                    <ul className="mt-6 space-y-4">
                      {j.achievements.map((a) => (
                        <li key={a} className="flex gap-4 text-[16px] leading-[1.65] text-white/80">
                          <span className="mt-[10px] h-[6px] w-[6px] shrink-0 rounded-full" style={{ background: GOLD }} />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}

            {/* Earlier experience */}
            <li className="grid gap-6 py-10 lg:grid-cols-[280px_1fr] lg:gap-16 lg:py-12">
              <div>
                <p className="text-[14px] font-semibold uppercase tracking-[0.15em]" style={{ color: GOLD }}>Earlier</p>
                <div className="mt-5 flex h-10 items-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/solo-white.png" alt="Solo Cup" className="max-h-9 w-auto max-w-[140px] object-contain opacity-90" />
                </div>
              </div>
              <div className="max-w-[800px]">
                <h3 className={`${display} text-[26px] font-bold leading-tight`}>Earlier experience</h3>
                <p className="mt-4 text-[16px] leading-[1.65] text-white/80">{earlier}</p>
              </div>
            </li>
          </ol>

          {/* Strengths and education */}
          <div className="mt-14 grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-16">
            <p className="text-[14px] font-semibold uppercase tracking-[0.15em]" style={{ color: GOLD }}>Core strengths</p>
            <ul className="flex max-w-[800px] flex-wrap gap-2">
              {strengths.map((s) => (
                <li key={s} className="rounded-full border border-white/25 px-4 py-1.5 text-[14px]">{s}</li>
              ))}
            </ul>
            <p className="text-[14px] font-semibold uppercase tracking-[0.15em]" style={{ color: GOLD }}>Education</p>
            <p className="text-[16px] text-white/80">{education}</p>
          </div>
        </div>
      </section>

      <CtaBand title="Hiring a marketing leader?" text="Send me the role and what success looks like in year one. I’ll give you an honest answer on whether I’m the right person for it." button="Let's Talk" />
    </main>
  );
}
