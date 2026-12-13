import Image from "next/image";
import Link from "next/link";
import ContactForm from "../ContactForm";
import { allCaseStudies } from "../work/caseStudies";
import { Arrow, display, Eyebrow, GOLD, NAVY, wrap } from "../chrome";
import { JsonLd, ORG_ID, PERSON_ID, SITE } from "../seo";

/* Shared layout for the service landing pages (fractional CMO, AI marketing systems, fintech and Web3).
   Each page passes its own copy; this file handles layout, schema and the lead form. */

export type ServiceData = {
  path: string;
  name: string; // schema Service name and breadcrumb label
  serviceType: string;
  eyebrow: string;
  h1: { white: string; gold: string };
  lede: string;
  stats: { v: string; l: string }[];
  fit: { title: string; items: string[] };
  offer: { title: string; intro: string; items: { t: string; d: string }[] };
  results?: { title: string; intro?: string; items: { who: string; t: string; d: string; v: string; vl: string }[]; note?: string };
  steps: { t: string; d: string }[];
  proof: { title: string; slugs: string[] };
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
  formIntro: string;
};

const card = "rounded-[10px] border border-white/10 bg-[#0f1a2e]";

function Check() {
  return (
    <svg className="mt-1 shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className={`${display} text-[clamp(28px,8vw,36px)] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[44px] lg:text-[52px]`}>{children}</h2>;
}

export default function ServicePage({ s }: { s: ServiceData }) {
  const url = `${SITE}${s.path}`;
  const proof = s.proof.slugs.map((slug) => allCaseStudies.find((c) => c.slug === slug)).filter(Boolean) as typeof allCaseStudies;

  return (
    <main className="text-white" style={{ background: NAVY }}>
      <JsonLd
        data={[
          {
            "@type": "Service",
            "@id": `${url}#service`,
            name: s.name,
            serviceType: s.serviceType,
            description: s.lede,
            url,
            provider: { "@id": ORG_ID },
            areaServed: [{ "@type": "City", name: "Chicago" }, { "@type": "Country", name: "United States" }],
          },
          {
            "@type": "WebPage",
            "@id": url,
            url,
            name: `${s.name} | Michael Herron`,
            about: { "@id": `${url}#service` },
            author: { "@id": PERSON_ID },
            inLanguage: "en-US",
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE },
              { "@type": "ListItem", position: 2, name: s.name, item: url },
            ],
          },
          { "@type": "FAQPage", mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        ]}
      />

      {/* Hero */}
      <section className="border-b border-white/10 bg-gradient-to-br from-[#0a1220] via-[#0e1c38] to-[#14306a]">
        <div className={`${wrap} pb-14 pt-10 lg:pb-20 lg:pt-14`}>
          <nav aria-label="Breadcrumb" className="mb-10 text-[13px] text-white/55">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white/80">{s.name}</span>
          </nav>
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <h1 className={`${display} max-w-[980px] text-[40px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[60px] lg:text-[72px]`}>
            {s.h1.white} <span style={{ color: GOLD }}>{s.h1.gold}</span>
          </h1>
          <p className="mt-8 max-w-[720px] text-[18px] leading-[1.7] text-white/75 sm:text-[19px]">{s.lede}</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#contact" className="inline-flex items-center justify-center gap-3 rounded-[6px] px-8 py-4 text-[16px] font-semibold text-[#0a1220] transition-opacity hover:opacity-90" style={{ background: GOLD }}>
              Start the Conversation <Arrow />
            </a>
            <Link href="/work" className="inline-flex items-center justify-center gap-3 rounded-[6px] border border-white/30 px-8 py-4 text-[16px] font-semibold transition-colors hover:border-white">
              See the Work <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-white/10 bg-[#080e1a]">
        <dl className={`${wrap} grid grid-cols-2 gap-x-8 gap-y-10 py-12 lg:grid-cols-4 lg:py-14`}>
          {s.stats.map((st, i) => (
            <div key={st.l} className={i === 0 && st.v.length > 8 ? "col-span-2 lg:col-span-1" : ""}>
              <dt className={`${display} text-[30px] font-bold leading-none tracking-[-0.02em] sm:text-[40px]`} style={{ color: GOLD }}>{st.v}</dt>
              <dd className="mt-3 max-w-[220px] text-[13px] font-medium uppercase leading-[1.6] tracking-[0.12em] text-white/65">{st.l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Fit */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20`}>
          <div>
            <Eyebrow>Is this you</Eyebrow>
            <H2>{s.fit.title}</H2>
          </div>
          <ul className="space-y-5">
            {s.fit.items.map((i) => (
              <li key={i} className="flex gap-4 border-b border-white/10 pb-5 text-[17px] leading-[1.6] text-white/80">
                <Check />
                <span>{i}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Offer */}
      <section className="border-t border-white/10 py-14 sm:py-20 lg:py-24">
        <div className={wrap}>
          <Eyebrow>What you get</Eyebrow>
          <H2>{s.offer.title}</H2>
          <p className="mt-6 max-w-[680px] text-[18px] leading-[1.7] text-white/70">{s.offer.intro}</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {s.offer.items.map((o) => (
              <article key={o.t} className={`${card} p-8`}>
                <h3 className={`${display} text-[22px] font-bold leading-tight`}>{o.t}</h3>
                <p className="mt-4 text-[16px] leading-[1.65] text-white/70">{o.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      {s.results && (
        <section className="border-t border-white/10 py-14 sm:py-20 lg:py-24">
          <div className={wrap}>
            <Eyebrow>Results</Eyebrow>
            <H2>{s.results.title}</H2>
            {s.results.intro && <p className="mt-6 max-w-[680px] text-[18px] leading-[1.7] text-white/70">{s.results.intro}</p>}
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {s.results.items.map((r) => (
                <article key={r.t} className={`${card} flex flex-col p-8`}>
                  <p className={`${display} text-[44px] font-bold leading-none`} style={{ color: GOLD }}>{r.v}</p>
                  <p className="mt-3 text-[13px] uppercase tracking-[0.16em] text-white/65">{r.vl}</p>
                  <p className="mt-8 text-[12px] font-semibold uppercase tracking-[0.18em]" style={{ color: GOLD }}>{r.who}</p>
                  <h3 className={`${display} mt-3 text-[22px] font-bold leading-[1.2]`}>{r.t}</h3>
                  <p className="mt-4 text-[16px] leading-[1.65] text-white/70">{r.d}</p>
                </article>
              ))}
            </div>
            {s.results.note && <p className="mt-10 max-w-[760px] border-l-2 pl-6 text-[18px] leading-[1.7] text-white/80" style={{ borderColor: GOLD }}>{s.results.note}</p>}
          </div>
        </section>
      )}

      {/* How it works */}
      <section className="border-t border-white/10 bg-gradient-to-r from-[#0a1220] via-[#0e1c38] to-[#1b3a78] py-14 sm:py-20 lg:py-24">
        <div className={wrap}>
          <Eyebrow>How it works</Eyebrow>
          <H2>
            Ideas are easy. <span style={{ color: GOLD }}>Execution is hard.</span>
          </H2>
          <ol className="mt-12 grid gap-8 border-t border-white/15 pt-10 md:grid-cols-2 lg:grid-cols-4">
            {s.steps.map((st, i) => (
              <li key={st.t}>
                <p className="text-[14px] font-semibold tracking-[0.15em]" style={{ color: GOLD }}>0{i + 1}</p>
                <h3 className={`${display} mt-3 text-[22px] font-bold leading-tight`}>{st.t}</h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-white/70">{st.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Proof */}
      {proof.length > 0 && (
        <section className="border-t border-white/10 py-14 sm:py-20 lg:py-24">
          <div className={wrap}>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <Eyebrow>Proof</Eyebrow>
                <H2>{s.proof.title}</H2>
              </div>
              <Link href="/work" className="inline-flex items-center gap-2 text-[16px] font-semibold" style={{ color: GOLD }}>
                All case studies <Arrow size={16} />
              </Link>
            </div>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {proof.map((c) => (
                <li key={c.slug}>
                  <Link href={`/work/${c.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-white/10 bg-[#0f1a2e] transition-colors hover:border-[#e8a838]/60">
                    <div className="relative aspect-[4/3] bg-[#0a1220]">
                      <Image src={c.thumb} alt={`${c.title} case study`} fill sizes="(min-width:1024px) 290px, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: GOLD }}>{c.category}</p>
                      <h3 className={`${display} mt-3 text-[20px] font-bold leading-tight`}>{c.title}</h3>
                      <p className="mt-3 flex-1 text-[15px] leading-[1.5] text-white/70">{c.result}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="border-t border-white/10 py-14 sm:py-20 lg:py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20`}>
          <div>
            <Eyebrow>Questions</Eyebrow>
            <H2>
              Good questions <span style={{ color: GOLD }}>before we talk.</span>
            </H2>
            <ul className="mt-10 space-y-3">
              {s.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="inline-flex items-center gap-2 text-[16px] font-semibold" style={{ color: GOLD }}>
                    {r.label} <Arrow size={16} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {s.faqs.map((f, i) => (
              <details key={f.q} className="group py-6" open={i === 0}>
                <summary className={`${display} flex cursor-pointer list-none items-center justify-between gap-6 text-[20px] font-bold leading-snug sm:text-[22px]`}>
                  <h3>{f.q}</h3>
                  <span className="shrink-0 text-[26px] font-normal transition-transform group-open:rotate-45" style={{ color: GOLD }} aria-hidden="true">+</span>
                </summary>
                <p className="mt-4 max-w-[680px] text-[17px] leading-[1.7] text-white/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-8 border-t border-white/10 bg-gradient-to-b from-[#0a1220] to-[#10204a] py-14 sm:py-20 lg:py-24">
        <div className={`${wrap} grid items-start gap-14 lg:grid-cols-[1fr_1.1fr]`}>
          <div>
            <Eyebrow>Let’s talk</Eyebrow>
            <H2>
              Where do you want <span style={{ color: GOLD }}>your business to go?</span>
            </H2>
            <p className="mt-6 max-w-[520px] text-[18px] leading-[1.6] text-white/70">{s.formIntro}</p>
            <p className="mt-6 max-w-[520px] text-[16px] leading-[1.6] text-white/55">Every engagement begins with a paid strategy session to define your goals. I reply to every note within one business day.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
