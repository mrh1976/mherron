import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { featured, more } from "./caseStudies";
import { Arrow, CtaBand, display, Eyebrow, GOLD, NAVY, wrap } from "../chrome";
import { JsonLd, SITE, PERSON_ID } from "../seo";

export const metadata: Metadata = {
  title: "Work and Case Studies",
  description: "Marketing case studies from Michael Herron, including Tiffany & Co. NFTiff, Lukka's $1.3B valuation, #NewKadena, sports partnerships, Zero Friction Golf Tees and U.S. Cellular.",
  alternates: { canonical: "/work" },
  openGraph: { url: "/work", title: "Work and Case Studies | Michael Herron", description: "Turnarounds, launches, partnerships and products built from the ground up.", images: ["/og-image-2026.jpg"] },
};

export default function WorkIndex() {
  return (
    <main className="text-white" style={{ background: NAVY }}>
      <JsonLd data={{ "@type": "CollectionPage", url: `${SITE}/work`, name: "Michael Herron, Work and Case Studies", author: { "@id": PERSON_ID }, mainEntity: { "@type": "ItemList", itemListElement: [...featured, ...more].map((c, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/work/${c.slug}`, name: c.title })) } }} />

      <section className="border-b border-white/10">
        <div className={`${wrap} grid gap-8 pb-14 pt-14 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:pb-20 lg:pt-20`}>
          <div>
            <Eyebrow>Work</Eyebrow>
            <h1 className={`${display} text-[44px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[60px] lg:text-[76px]`}>
              The work behind <span style={{ color: GOLD }}>the numbers.</span>
            </h1>
          </div>
          <p className="max-w-[460px] text-[18px] leading-[1.6] text-white/70">
            Turnarounds, launches, partnerships and products built from scratch. Six case studies first, then the rest of the archive.
          </p>
        </div>
      </section>

      {/* Featured */}
      <section className="py-16 lg:py-24">
        <div className={wrap}>
          <p className="mb-8 text-[13px] font-semibold uppercase tracking-[0.2em] text-white/55">Selected case studies</p>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/work/${c.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-white/10 bg-[#0f1a2e] transition-colors hover:border-[#e8a838]/60"
                >
                  <div className="relative aspect-[4/3] bg-[#0a1220]">
                    <Image src={c.thumb} alt={c.title} fill sizes="(min-width:1024px) 380px, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: GOLD }}>{c.category}</p>
                    <h2 className={`${display} mt-3 text-[24px] font-bold leading-tight`}>{c.title}</h2>
                    <p className="mt-3 flex-1 text-[16px] leading-[1.5] text-white/70">{c.result}</p>
                    <p className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold" style={{ color: GOLD }}>
                      Read the case study <Arrow size={16} />
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Archive */}
      <section className="border-t border-white/10 bg-[#080e1a] py-16 lg:py-24">
        <div className={wrap}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className={`${display} text-[32px] font-bold tracking-[-0.02em] sm:text-[40px]`}>More work</h2>
            <p className="max-w-[420px] text-[16px] leading-[1.6] text-white/60">More launches, partnerships and campaigns from Kadena, Chain, Lukka, Fusion92 and U.S. Cellular.</p>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {more.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/work/${c.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-white/10 bg-[#0f1a2e] transition-colors hover:border-[#e8a838]/60"
                >
                  <div className={`relative aspect-[400/405] overflow-hidden ${c.slug === "chain-wallet" ? "bg-black" : "bg-[#0a1220]"}`}>
                    <Image
                      src={c.thumb}
                      alt={c.title}
                      fill
                      sizes="(min-width:1024px) 280px, 50vw"
                      className={`object-cover transition-transform duration-500 ${
                        c.slug === "chain-wallet"
                          ? "origin-right scale-[1.05] group-hover:scale-[1.08]"
                          : "group-hover:scale-[1.03]"
                      }`}
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: GOLD }}>{c.category}</p>
                    <h3 className={`${display} mt-2 text-[19px] font-bold leading-tight`}>{c.title}</h3>
                    {c.result && <p className="mt-2 text-[14px] leading-[1.5] text-white/60">{c.result}</p>}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Have something like this in mind?" text="Tell me the number you’re trying to move and I’ll tell you exactly where I’d start." />
    </main>
  );
}
