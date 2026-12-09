import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import fs from "node:fs";
import path from "node:path";
import { featured } from "../caseStudies";
import { Arrow, CtaBand, display, Eyebrow, GOLD, NAVY, wrap } from "../../chrome";
import { AudienceMap, BrandGallery, CompareSlider, HeroSlides, Placeholder, VideoPoster, type Asset, type GalleryItem } from "./Parts";
import { HexPattern } from "./HexPattern";
import { K } from "./palette";

export const metadata: Metadata = {
  title: "#NewKadena | Michael Herron",
  description: "A full rebrand that took Kadena from a pink retail crypto brand to a blockchain institutions would take a meeting with.",
  robots: { index: false, follow: false },
};

/* Every image lives in /public/work/newkadena. If a file is not there yet, the slot renders a
   placeholder card with the filename so it is obvious what still needs exporting. */
const DIR = path.join(process.cwd(), "public", "work", "newkadena");
const EXTS = ["png", "webp", "jpg", "jpeg", "svg"];
function find(base: string): string | null {
  for (const e of EXTS) if (fs.existsSync(path.join(DIR, `${base}.${e}`))) return `/work/newkadena/${base}.${e}`;
  return null;
}
const asset = (base: string, alt: string): Asset => ({ name: `${base}.png`, src: find(base), alt });

function Shot({ a, ratio = 16 / 9, sizes = "(min-width:1024px) 580px, 100vw", fit = "object-cover object-top", priority = false }: { a: Asset; ratio?: number; sizes?: string; fit?: string; priority?: boolean }) {
  if (!a.src) return <Placeholder name={a.name} ratio={ratio} />;
  return (
    <div className="relative w-full overflow-hidden rounded-[10px] border border-white/10 bg-[#0B1D2E]" style={{ aspectRatio: ratio }}>
      <Image src={a.src} alt={a.alt} fill sizes={sizes} priority={priority} className={fit} />
    </div>
  );
}

const h2 = `${display} max-w-[860px] text-[32px] font-extrabold leading-[1.08] tracking-[-0.02em] sm:text-[44px]`;

function Stat({ v, l, todo }: { v: string; l: string; todo?: boolean }) {
  return (
    <div data-todo={todo ? "confirm-number" : undefined} className="lg:border-l lg:border-white/10 lg:pl-8 lg:first:border-l-0 lg:first:pl-0">
      <dt className={`${display} text-[40px] font-extrabold leading-none tracking-[-0.02em] sm:text-[48px]`} style={{ color: GOLD }}>{v}</dt>
      <dd className="mt-4 max-w-[260px] text-[15px] leading-[1.5] text-white/70">{l}</dd>
    </div>
  );
}

export default function NewKadenaPage() {
  const slides = [
    asset("after-slide-blockchain-for-business", "Kadena sales deck cover reading The Blockchain for Business, in white, navy and green"),
    asset("after-slide-purpose-built", "Kadena sales deck slide reading Purpose-built infrastructure and innovative solutions"),
    asset("after-slide-250-years", "Kadena sales deck slide reading Combining 250 Years of Blockchain and Traditional Financial Experience, with partner logos"),
  ];

  const R = 16 / 9;
  const gallery: GalleryItem[] = [
    { ...asset("after-slide-blockchain-for-business", "Sales deck cover, The Blockchain for Business"), caption: "Sales deck", ratio: R },
    { ...asset("after-istanbul-blockchain-week", "Kadena event graphic for Istanbul Blockchain Week 2025"), caption: "Event graphic", ratio: R },
    { ...asset("blog-header-rwa-compliance", "Blog header about real world asset compliance in the Kadena brand"), caption: "Blog header", ratio: 2000 / 1021 },
    { ...asset("quote-card-25m-fund", "Quote card announcing a 25 million dollar fund"), caption: "Quote card", ratio: R },
    { ...asset("slide-meet-the-visionaries", "Sales deck slide introducing Kadena's founders"), caption: "Sales deck", ratio: R },
    { ...asset("event-why-web3", "Social graphic titled Why Web3"), caption: "Social", ratio: 1601 / 1600 },
    { ...asset("one-pager-we-are-kadena-dark", "One pager titled We Are Kadena, dark version"), caption: "One pager", ratio: 1347 / 1800 },
    { ...asset("slide-building-the-foundation-light", "Sales deck slide, Building the Foundation, light version"), caption: "Sales deck", ratio: R },
    { ...asset("social-480k-tps", "Social graphic about 480 thousand transactions per second"), caption: "Social", ratio: 1601 / 1600 },
    { ...asset("blog-header-rwa-compliance-dark", "Blog header about real world asset compliance, dark version"), caption: "Blog header", ratio: 2000 / 1021 },
    { ...asset("swag-tee-vegas", "Kadena event t-shirt made for Las Vegas"), caption: "Event swag", ratio: 1 },
    { ...asset("after-slide-tech-specs", "Sales deck slide listing Kadena technical specifications on a dark blue background"), caption: "Sales deck", ratio: R },
    { ...asset("social-ethdenver", "Social graphic for ETHDenver"), caption: "Social", ratio: 1601 / 1600 },
    { ...asset("one-pager-we-are-kadena-light", "One pager titled We Are Kadena, light version"), caption: "One pager", ratio: 1347 / 1800 },
  ];

  const swatches = [
    ["Kadena Green", "#4A9079", K.green, true],
    ["Alt Green", "#92BCAE", K.altGreen, false],
    ["Kadena Dark Blue", "#0B1D2E", K.dark, true],
    ["Alt Blue", "#2C3B4A", K.altBlue, true],
    ["White", "#FEFDFD", K.white, false],
    ["Floral Gray", "#F8F8F8", K.gray, false],
    ["Gainsboro", "#E9E9EB", K.gainsboro, false],
  ] as const;

  const i = featured.findIndex((x) => x.slug === "newkadena");
  const prev = featured[(i - 1 + featured.length) % featured.length];
  const next = featured[(i + 1) % featured.length];

  return (
    <main className="text-white" style={{ background: NAVY }}>
      {/* 1. Hero */}
      <section className="relative isolate overflow-hidden border-b border-white/10" style={{ background: K.dark }}>
        <HexPattern variant="dark" animate className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-[0.3]" />
        <div className={`${wrap} grid items-center gap-14 pb-20 pt-10 lg:grid-cols-[1.05fr_1fr] lg:pb-28 lg:pt-14`}>
          <div>
            <nav aria-label="Breadcrumb" className="mb-10 text-[14px] text-white/55">
              <Link href="/new" className="hover:text-white">Home</Link>
              <span className="mx-2 text-white/30">/</span>
              <Link href="/new/work" className="hover:text-white">Work</Link>
              <span className="mx-2 text-white/30">/</span>
              <span className="text-white/85">#NewKadena</span>
            </nav>
            <Eyebrow>#NewKadena</Eyebrow>
            <h1 className={`${display} text-[44px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[64px] lg:text-[76px]`}>Kadena Means Business</h1>
            <p className="mt-6 max-w-[560px] text-[19px] leading-[1.55] text-white/80">
              A full rebrand that took Kadena from a pink retail crypto brand to a blockchain institutions would take a meeting with.
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/15 pt-6 sm:grid-cols-4">
              {[
                ["Client", "Kadena"],
                ["Role", "Chief Marketing Officer"],
                ["Timeline", "2023 to 2025"],
              ].map(([t, v]) => (
                <div key={t}>
                  <dt className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/50">{t}</dt>
                  <dd className="mt-2 text-[16px] leading-[1.4] text-white/90">{v}</dd>
                </div>
              ))}
              <div>
                <dt className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/50">Creative partner</dt>
                <dd className="mt-2 text-[16px] leading-[1.4]">
                  <a href="https://geletkaplus.com" target="_blank" rel="noopener noreferrer" className="underline decoration-white/40 underline-offset-4 hover:decoration-[#E8A93A]">
                    Geletka+<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <HeroSlides slides={slides} />
        </div>
      </section>

      {/* 2. Stat band */}
      <section className="border-b border-white/10 bg-[#080e1a]">
        <dl className={`${wrap} grid gap-y-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-16`}>
          <Stat v="0 to 1" l="First brand guidelines in company history" />
          <Stat v="1" l="Primary buyer the whole brand was built around" />
          <Stat v="3 months" l="For the new site to pass all of 2023's traffic" todo />
          <Stat v="4x" l="Engagement rate on X after the rebrand" todo />
        </dl>
      </section>

      {/* 3. Before and after */}
      <section className="border-b border-white/10 py-16 lg:py-24">
        <div className={wrap}>
          <Eyebrow>The shift</Eyebrow>
          <h2 className={h2}>Same company. Different conversation.</h2>
          <div className="mt-12">
            <CompareSlider
              before={asset("site-2023", "The kadena.io homepage in June 2023, with a pink gradient hero and the headline Build the future on Kadena")}
              after={asset("site-2024", "The kadena.io homepage in March 2024, with the headline Powering the Human Layer of Blockchain on a navy background")}
            />
          </div>
          <figure className="mt-8 grid items-center gap-6 rounded-[10px] border border-white/10 bg-[#101B30] p-5 md:grid-cols-[1.2fr_1fr] md:p-6">
            <Shot a={asset("site-2025-home", "The kadena.io homepage in 2025, in the refined Kadena brand")} ratio={2000 / 1450} sizes="(min-width:1024px) 640px, 100vw" fit="object-cover object-top" />
            <figcaption>
              <p className="text-[12px] font-bold uppercase tracking-[0.18em]" style={{ color: K.altGreen }}>Later</p>
              <p className={`${display} mt-3 text-[24px] font-bold leading-snug`}>2025 homepage</p>
            </figcaption>
          </figure>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {[
              {
                key: "logo",
                a: asset("logo-before-pink", "The old Kadena logo, a black and magenta K with the word Kadena in pink"),
                b: asset("logo-after", "The new Kadena logo, a green K with the word KADENA on navy"),
                ratio: 1,
                cap: null,
              },
              {
                key: "event",
                a: asset("before-devconnect-istanbul-cover", "Cover slide of the 2023 Devconnect Istanbul conference plan, in hot pink"),
                b: asset("after-istanbul-blockchain-week", "Istanbul Blockchain Week 2025 event graphic in the new Kadena brand"),
                ratio: 16 / 9,
                cap: "Same city, same kind of event, two years apart.",
              },
            ].map((p) => (
              <div key={p.key} className="rounded-[10px] border border-white/10 bg-[#101B30] p-5">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    ["Before", p.a],
                    ["After", p.b],
                  ].map(([label, a]) => (
                    <figure key={label as string}>
                      <Shot a={a as Asset} ratio={p.ratio} sizes="(min-width:1024px) 280px, 45vw" fit="object-cover" />
                      <figcaption className="mt-3 text-[12px] font-bold uppercase tracking-[0.18em]" style={{ color: label === "After" ? K.altGreen : "rgba(255,255,255,0.55)" }}>
                        {label as string}
                        {p.key === "event" && <span className="ml-2 font-medium normal-case tracking-normal text-white/50">{label === "Before" ? "Devconnect Istanbul, 2023" : "Istanbul Blockchain Week, 2025"}</span>}
                      </figcaption>
                    </figure>
                  ))}
                </div>
                {p.cap && <p className="mt-5 text-[15px] leading-[1.55] text-white/65">{p.cap}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Past and future */}
      <section className="border-b border-white/10 bg-[#080e1a] py-16 lg:py-24">
        <div className={wrap}>
          <div className="overflow-hidden rounded-[12px] border border-white/10 bg-[#101B30]">
            <div className="grid grid-cols-2 border-b border-white/10 text-[13px] font-bold uppercase tracking-[0.2em]">
              <p className="px-6 py-5 text-white/60 sm:px-10">Before</p>
              <p className="px-6 py-5 sm:px-10" style={{ color: K.green }}>After</p>
            </div>
            <ul className="divide-y divide-white/10">
              {[
                ["Pink, energetic, sweet", "Green, professional, confident"],
                ["Technology first", "Marketing first"],
                ["Everything to everyone", "Goal oriented"],
                ["Siloed", "Transparent"],
                ["Builder focused", "Institution focused"],
              ].map(([a, b]) => (
                <li key={a} className="grid grid-cols-2">
                  <p className="px-6 py-6 text-[17px] text-white/60 sm:px-10 sm:text-[22px]">{a}</p>
                  <p className={`${display} px-6 py-6 text-[17px] font-bold sm:px-10 sm:text-[22px]`} style={{ color: K.altGreen }}>{b}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. The problem */}
      <section className="border-b border-white/10 py-16 lg:py-24">
        <div className={wrap}>
          <Eyebrow>The challenge</Eyebrow>
          <h2 className={h2}>A brand built for builders, asked to sell to institutions.</h2>
          <p className="mt-6 max-w-[760px] text-[18px] leading-[1.7] text-white/75">
            Kadena had world class technology and a founding team out of JPMorgan, but the brand was talking to everyone at once. Retail holders, developers and financial institutions all landed on the same pink homepage and none of them saw themselves in it. We had a short runway to fix it.
          </p>
          <div className="mt-12">
            <AudienceMap />
            <p className={`${display} mt-6 text-[20px] font-bold leading-[1.4]`}>We picked one buyer, the Digital Asset Manager, and built everything around them.</p>
          </div>
        </div>
      </section>

      {/* 6. The platform */}
      <section className="border-b border-white/10 bg-[#080e1a] py-16 lg:py-24">
        <div className={wrap}>
          <Eyebrow>The strategy</Eyebrow>
          <h2 className={h2}>Infrastructure for your infrastructure.</h2>
          <dl className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {[
              ["Mission", "Be the infrastructure for the world's infrastructure."],
              ["Vision", "To build the blockchain on which the future of global business is built."],
              ["Position", "For businesses leaning into blockchain, Kadena is the infrastructure for your infrastructure because we have the support, stability and security you and the world need."],
              ["Personality", "Smart. Direct. Visionary. Mature."],
            ].map(([t, d]) => (
              <div key={t} className="grid gap-3 py-7 md:grid-cols-[200px_1fr] md:gap-10">
                <dt className="text-[13px] font-bold uppercase tracking-[0.2em]" style={{ color: GOLD }}>{t}</dt>
                <dd className={`${display} max-w-[820px] text-[20px] font-bold leading-[1.4] sm:text-[24px]`}>{d}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-24 text-center lg:mt-32">
            <p className={`${display} text-[44px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[72px] lg:text-[96px]`}>Kadena Means Business</p>
            <p className="mx-auto mt-6 max-w-[560px] text-[16px] leading-[1.6] text-white/60">The only enterprise designed blockchain that can support your financial infrastructure.</p>
          </div>
        </div>
      </section>

      {/* 7. Three swaps */}
      <section className="border-b border-white/10 py-16 lg:py-24">
        <div className={wrap}>
          <Eyebrow>The operating shift</Eyebrow>
          <h2 className={h2}>We didn&apos;t just change the logo. We changed how the company showed up.</h2>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              ["X", "LinkedIn", "Where the buyer actually spends time."],
              ["Discord", "HubSpot", "From community chatter to a real sales pipeline."],
              ["Everyone", "One buyer", "Every message aimed at the Digital Asset Manager."],
            ].map(([from, to, d]) => (
              <li key={from} className="flex flex-col rounded-[12px] border border-white/10 bg-[#101B30] p-8">
                <p className={`${display} text-[22px] font-bold text-white/40 line-through decoration-white/25`}>{from}</p>
                <p className="my-3 text-[#E8A93A]" aria-label="to"><Arrow size={26} /></p>
                <p className={`${display} text-[34px] font-extrabold leading-[1.05] tracking-[-0.02em] sm:text-[40px]`} style={{ color: K.altGreen }}>{to}</p>
                <p className="mt-5 text-[16px] leading-[1.6] text-white/65">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. The launch */}
      <section className="border-b border-white/10 bg-[#080e1a] py-16 lg:py-24">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16`}>
          <div>
            <Eyebrow>The launch</Eyebrow>
            <h2 className={h2}>We didn&apos;t announce it. We broke the website.</h2>
            <p className="mt-6 text-[18px] leading-[1.7] text-white/75">
              For six days the Kadena homepage glitched a little sooner each day, with a hidden piece of code dropped in the source every morning for the community to find. On day seven the new brand took over the page and #NewKadena went live. Geletka+ built the foundation with us, from the logo to the glitch campaign.
            </p>
          </div>
          <VideoPoster poster={asset("after-slide-blockchain-for-business", "Kadena sales deck cover, The Blockchain for Business")} id="T4Dmpk3Q_mE" title="New Kadena teaser video" />
        </div>
      </section>

      {/* 9. The system */}
      <section className="border-b border-white/10 py-16 lg:py-24">
        <div className={wrap}>
          <Eyebrow>The system</Eyebrow>
          <h2 className={h2}>One system for every touchpoint.</h2>
          <p className="mt-6 max-w-[760px] text-[18px] leading-[1.7] text-white/75">
            Built with John Geletka and the Geletka+ team in a run of long working sessions in Chicago, then pushed further in house into the system below.
          </p>

          <div className="mt-12 rounded-[14px] p-5 sm:p-8" style={{ background: K.gray, color: K.dark }}>
            {/* palette */}
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {swatches.map(([name, hexv, bg, dark]) => (
                <li key={hexv} className="overflow-hidden rounded-[10px] border" style={{ borderColor: K.gainsboro, background: K.white }}>
                  <div className="h-24" style={{ background: bg }} role="img" aria-label={`${name} swatch, ${hexv}`} />
                  <div className="p-3">
                    <p className="text-[13px] font-bold leading-tight">{name}</p>
                    <p className="mt-1 font-mono text-[12px]" style={{ color: dark ? K.altBlue : K.altBlue }}>{hexv}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {/* type specimen, light and dark */}
              {[
                { bg: K.white, fg: K.dark, accent: K.green, label: "Light" },
                { bg: K.dark, fg: K.white, accent: K.altGreen, label: "Dark" },
              ].map((t) => (
                <div key={t.label} className="rounded-[10px] border p-7 sm:p-9" style={{ background: t.bg, color: t.fg, borderColor: K.gainsboro }}>
                  <p className="text-[12px] font-bold uppercase tracking-[0.18em]" style={{ color: t.accent }}>Inter · {t.label}</p>
                  <p className="mt-5 text-[34px] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[44px]">
                    The Blockchain <span style={{ color: t.accent }}>for Business</span>
                  </p>
                  <p className="mt-5 max-w-[420px] text-[16px] leading-[1.6] opacity-80">
                    Kadena is the only blockchain capable of powering global finance. Build your future on Kadena.
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {(["light", "dark"] as const).map((v) => (
                <div key={v} className="overflow-hidden rounded-[10px] border" style={{ borderColor: K.gainsboro }}>
                  <HexPattern variant={v} bg className="block aspect-[16/9] h-full w-full" />
                </div>
              ))}
            </div>

            <div className="mx-auto mt-5 grid max-w-[760px] grid-cols-2 gap-5">
              {[
                asset("icon-grid-light", "Grid of Kadena brand icons on a light background"),
                asset("icon-grid-dark", "Grid of Kadena brand icons on a dark background"),
              ].map((a) => (
                <Shot key={a.name} a={a} ratio={985 / 1800} sizes="(min-width:1024px) 370px, 45vw" fit="object-cover" />
              ))}
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {[
                asset("infographic-1", "Kadena infographic in the Kadena brand style"),
                asset("infographic-2", "A second Kadena infographic in the Kadena brand style"),
                asset("infographic-3", "A third Kadena infographic in the Kadena brand style"),
              ].map((a) => (
                <Shot key={a.name} a={a} ratio={1601 / 1600} sizes="(min-width:1024px) 380px, 100vw" fit="object-cover" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Brand in use */}
      <section className="border-b border-white/10 bg-[#080e1a] py-16 lg:py-24">
        <div className={wrap}>
          <Eyebrow>In market</Eyebrow>
          <h2 className={h2}>The brand at work.</h2>
          <div className="mt-12">
            <BrandGallery items={gallery} />
          </div>
        </div>
      </section>

      {/* 11. Outcome */}
      <section className="py-16 lg:py-24">
        <div className={wrap}>
          <Eyebrow>The outcome</Eyebrow>
          <h2 className={h2}>A brand the sales team could take into any room.</h2>
          <dl className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Jan 3, 2024", "Rebrand shipped on the date we committed to.", false],
              ["159K", "Website users in Q1 2024, more than all of 2023.", true],
              ["59M", "Impressions on X in Q1 2024 alone, up from 22M in all of H1 2023.", true],
              ["19", "Press pickups for the Chainweb EVM launch, including Forbes, Messari and a Blockworks exclusive.", false],
            ].map(([v, l, todo]) => (
              <div key={v as string} data-todo={todo ? "confirm-number" : undefined} className="rounded-[12px] border border-white/10 bg-[#101B30] p-7">
                <dt className={`${display} text-[38px] font-extrabold leading-none tracking-[-0.02em]`} style={{ color: GOLD }}>{v as string}</dt>
                <dd className="mt-4 text-[15px] leading-[1.55] text-white/70">{l as string}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-12 max-w-[820px] space-y-4">
            {[
              "Closed institutional conversations the old brand couldn't open.",
              "Built and hired the marketing team around one buyer.",
              "Created Kadena's first full brand guidelines and design system.",
            ].map((o) => (
              <li key={o} className="flex gap-4 text-[18px] leading-[1.55] text-white/80">
                <span className="mt-[11px] h-[7px] w-[7px] shrink-0 rounded-full" style={{ background: GOLD }} />
                {o}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 12. Related work and CTA */}
      <section className="border-t border-white/10 py-14 lg:py-16">
        <div className={wrap}>
          <p className="mb-6 text-[13px] font-semibold uppercase tracking-[0.2em] text-white/55">Related work</p>
          <ul className="grid gap-4 md:grid-cols-3">
            <li>
              <Link href="/new/work/chainweb-evm" className="group flex items-center justify-between gap-4 rounded-[10px] border border-white/10 bg-[#101B30] p-6 text-[17px] font-semibold transition-colors hover:border-[#e8a838]/60">
                Chainweb EVM launch
                <span style={{ color: GOLD }} className="transition-transform group-hover:translate-x-1"><Arrow /></span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#080e1a]">
        <div className={`${wrap} grid divide-white/10 md:grid-cols-2 md:divide-x`}>
          <Link href={`/new/work/${prev.slug}`} className="group py-10 md:pr-10">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/50">Previous</p>
            <p className={`${display} mt-3 text-[24px] font-bold leading-snug transition-colors group-hover:text-[#e8a838]`}>{prev.title}</p>
          </Link>
          <Link href={`/new/work/${next.slug}`} className="group border-t border-white/10 py-10 md:border-t-0 md:pl-10 md:text-right">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/50">Next</p>
            <p className={`${display} mt-3 text-[24px] font-bold leading-snug transition-colors group-hover:text-[#e8a838]`}>{next.title}</p>
          </Link>
        </div>
      </section>

      <CtaBand title="Want results like these?" text="Tell me what you are trying to move and I will tell you where I would start. I reply within one business day." />
    </main>
  );
}
