import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allCaseStudies, getCaseStudy, featured } from "../caseStudies";
import { Arrow, CtaBand, display, Eyebrow, GOLD, NAVY, wrap } from "../../chrome";
import { JsonLd, clip, SITE, PERSON_ID } from "../../seo";

// newkadena has its own dedicated page at app/new/work/newkadena, so it must not be prerendered here
// (a prerendered newkadena.html from this route would shadow the dedicated page on the host).
const DEDICATED = new Set(["newkadena"]);

export function generateStaticParams() {
  return allCaseStudies.filter((c) => !DEDICATED.has(c.slug)).map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getCaseStudy(params.slug);
  if (!c) return {};
  const description = clip(`${c.title} case study${c.result ? `: ${c.result}.` : "."} ${c.overview[0] ?? ""}`);
  const image = c.hero ?? c.thumb;
  return {
    title: `${c.title} Case Study`,
    description,
    alternates: { canonical: `/work/${c.slug}` },
    openGraph: { type: "article", url: `/work/${c.slug}`, title: `${c.title} | Michael Herron`, description, images: image ? [image] : undefined },
    twitter: { card: "summary_large_image", title: `${c.title} | Michael Herron`, description, images: image ? [image] : undefined },
  };
}

function Meta({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div>
      <dt className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/50">{label}</dt>
      <dd className="mt-2 text-[16px] leading-[1.45] text-white/90">{value}</dd>
    </div>
  );
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const c = getCaseStudy(params.slug);
  if (!c || DEDICATED.has(c.slug)) notFound();

  // Prev / next walks the six featured studies in order; anything else loops through everything.
  const list = featured.some((f) => f.slug === c.slug) ? featured : allCaseStudies;
  const i = list.findIndex((x) => x.slug === c.slug);
  const prev = list[(i - 1 + list.length) % list.length];
  const next = list[(i + 1) % list.length];

  return (
    <main className="text-white" style={{ background: NAVY }}>
      <JsonLd
        data={[
          {
            "@type": "Article",
            "@id": `${SITE}/work/${c.slug}#case-study`,
            headline: `${c.title}${c.result ? `: ${c.result}` : ""}`,
            description: c.overview[0],
            image: `${SITE}${c.hero ?? c.thumb}`,
            url: `${SITE}/work/${c.slug}`,
            author: { "@id": PERSON_ID },
            publisher: { "@id": PERSON_ID },
            about: [{ "@type": "Organization", name: c.client }, ...c.services.map((x) => ({ "@type": "Thing", name: x }))],
            articleSection: c.category,
            inLanguage: "en-US",
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE },
              { "@type": "ListItem", position: 2, name: "Work", item: `${SITE}/work` },
              { "@type": "ListItem", position: 3, name: c.title, item: `${SITE}/work/${c.slug}` },
            ],
          },
        ]}
      />

      {/* Hero */}
      <section className="border-b border-white/10">
        <div className={`${wrap} pb-14 pt-10 lg:pb-20 lg:pt-14`}>
          <nav aria-label="Breadcrumb" className="text-[14px] text-white/55">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2 text-white/30">/</span>
            <Link href="/work" className="hover:text-white">Work</Link>
            <span className="mx-2 text-white/30">/</span>
            <span className="text-white/85">{c.title}</span>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-end">
            <div>
              <Eyebrow>{c.category}</Eyebrow>
              <h1 className={`${display} text-[40px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[56px] lg:text-[68px]`}>{c.title}</h1>
              {c.result && (
                <p className={`${display} mt-6 text-[22px] font-semibold leading-[1.3] sm:text-[26px]`} style={{ color: GOLD }}>
                  {c.result}
                </p>
              )}
            </div>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/15 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <Meta label="Client" value={c.client} />
              <Meta label="My role" value={c.role} />
              <Meta label="Years" value={c.period} />
              <Meta label="Services" value={c.services.join(", ")} />
            </dl>
          </div>

          {c.hero && (
            <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden rounded-[10px] border border-white/10 bg-[#0f1a2e]">
              <Image src={c.hero} alt={`${c.title}, ${c.result || c.category}`} fill priority sizes="(min-width:1280px) 1184px, 100vw" className="object-cover" />
            </div>
          )}
        </div>
      </section>

      {/* Results strip */}
      {c.stats.length > 0 && (
        <section className="border-b border-white/10 bg-[#080e1a]">
          <dl
            className={`${wrap} grid gap-y-10 py-14 sm:grid-cols-2 lg:py-16 ${
              c.stats.length >= 4 ? "lg:grid-cols-4" : c.stats.length === 3 ? "lg:grid-cols-3" : c.stats.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-1"
            }`}
          >
            {c.stats.map((s) => (
              <div key={s.l} className="lg:border-l lg:border-white/10 lg:pl-8 lg:first:border-l-0 lg:first:pl-0">
                <dt className={`${display} text-[40px] font-bold leading-none tracking-[-0.02em] sm:text-[48px]`} style={{ color: GOLD }}>{s.v}</dt>
                <dd className="mt-4 max-w-[260px] text-[15px] leading-[1.5] text-white/70">{s.l}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Before and after */}
      {c.beforeAfter && (
        <section className="border-b border-white/10">
          <div className={`${wrap} py-16 lg:py-24`}>
            <Eyebrow>Before and after</Eyebrow>
            <h2 className={`${display} max-w-[820px] text-[32px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[44px]`}>{c.beforeAfter.title}</h2>
            {c.beforeAfter.intro && <p className="mt-5 max-w-[700px] text-[18px] leading-[1.6] text-white/70">{c.beforeAfter.intro}</p>}
            <div className="mt-12 space-y-12">
              {c.beforeAfter.items
                .reduce<(typeof c.beforeAfter.items)[]>((acc, it) => {
                  const last = acc[acc.length - 1];
                  if (it.group && last && last[0].group === it.group) last.push(it);
                  else acc.push([it]);
                  return acc;
                }, [])
                .map((g) =>
                  g.length === 1 ? (
                    <div key={g[0].src} className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
                      <div className="relative w-full overflow-hidden rounded-[10px] border border-white/10 bg-[#0f1a2e]" style={{ aspectRatio: g[0].w / g[0].h }}>
                        <Image src={g[0].src} alt={`${g[0].label}, ${c.title}`} fill sizes="(min-width:1280px) 700px, 100vw" className="object-cover" />
                      </div>
                      <div>
                        <p className="text-[12px] font-bold uppercase tracking-[0.18em]" style={{ color: GOLD }}>{g[0].tag}</p>
                        <h3 className={`${display} mt-3 text-[24px] font-bold leading-snug`}>{g[0].label}</h3>
                        <p className="mt-3 text-[16px] leading-[1.65] text-white/65">{g[0].caption}</p>
                      </div>
                    </div>
                  ) : (
                    <div key={g[0].src} className="grid gap-8 md:grid-cols-2">
                      {g.map((it) => (
                        <div key={it.src}>
                          <div className="relative w-full overflow-hidden rounded-[10px] border border-white/10 bg-[#0f1a2e]" style={{ aspectRatio: 1357 / 879 }}>
                            <Image src={it.src} alt={`${it.label}, ${c.title}`} fill sizes="(min-width:1280px) 580px, (min-width:768px) 50vw, 100vw" className="object-cover object-top" />
                          </div>
                          <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.18em]" style={{ color: GOLD }}>{it.tag}</p>
                          <h3 className={`${display} mt-2 text-[22px] font-bold leading-snug`}>{it.label}</h3>
                          <p className="mt-2 text-[15px] leading-[1.65] text-white/65">{it.caption}</p>
                        </div>
                      ))}
                    </div>
                  ),
                )}
            </div>
          </div>
        </section>
      )}

      {/* Logo wall */}
      {c.logos && c.logos.length > 0 && (
        <section className="border-b border-white/10 bg-[#080e1a]">
          <div className={`${wrap} py-14 lg:py-16`}>
            <p className="text-center text-[13px] font-semibold uppercase tracking-[0.2em] text-white/55">{c.logosTitle ?? "Partners"}</p>
            <ul className="mt-10 grid grid-cols-2 items-center gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
              {c.logos.map((l) => (
                <li key={l.name} className="flex h-14 items-center justify-center">
                  {l.src ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={l.src} alt={l.name} loading="lazy" className="max-h-12 w-auto max-w-[150px] object-contain opacity-85" />
                  ) : (
                    <span className="text-center text-[13px] font-bold uppercase leading-tight tracking-[0.14em] text-white/75">{l.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Story */}
      <section className="py-16 lg:py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-20`}>
          <div>
            <Eyebrow>The story</Eyebrow>
            <p className="text-[15px] leading-[1.6] text-white/55">{c.client}</p>
          </div>
          <div className="max-w-[760px] space-y-16">
            <div>
              <h2 className={`${display} text-[28px] font-bold tracking-[-0.01em]`}>Overview</h2>
              <div className="mt-5 space-y-5 text-[18px] leading-[1.7] text-white/75">
                {c.overview.map((p, k) => (
                  <p key={k}>{p}</p>
                ))}
              </div>
            </div>

            {c.challenge && (
              <div>
                <h2 className={`${display} text-[28px] font-bold tracking-[-0.01em]`}>The challenge</h2>
                <p className="mt-5 text-[18px] leading-[1.7] text-white/75">{c.challenge}</p>
              </div>
            )}

            {c.approach && (
              <div>
                <h2 className={`${display} text-[28px] font-bold tracking-[-0.01em]`}>What I did</h2>
                <ol className="mt-6 divide-y divide-white/10 border-y border-white/10">
                  {c.approach.map((a, k) => (
                    <li key={a.t} className="grid gap-3 py-6 sm:grid-cols-[56px_1fr]">
                      <span className="text-[14px] font-semibold tracking-[0.15em]" style={{ color: GOLD }}>{String(k + 1).padStart(2, "0")}</span>
                      <div>
                        <h3 className={`${display} text-[21px] font-bold leading-snug`}>{a.t}</h3>
                        <p className="mt-2 text-[16px] leading-[1.65] text-white/65">{a.d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {c.outcomes && (
              <div>
                <h2 className={`${display} text-[28px] font-bold tracking-[-0.01em]`}>The outcome</h2>
                <ul className="mt-6 space-y-4">
                  {c.outcomes.map((o) => (
                    <li key={o} className="flex gap-4 text-[18px] leading-[1.55] text-white/80">
                      <span className="mt-[11px] h-[7px] w-[7px] shrink-0 rounded-full" style={{ background: GOLD }} />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Spotlights */}
      {c.spotlights && c.spotlights.length > 0 && (
        <section className="border-t border-white/10 bg-[#080e1a] py-16 lg:py-24">
          <div className={`${wrap} space-y-16 lg:space-y-24`}>
            {c.spotlights.map((x, k) => (
              <div key={x.title} className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${k % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className={`flex justify-center overflow-hidden rounded-[10px] border border-white/10 bg-[#0f1a2e] ${x.img.w < 600 ? "p-10" : ""}`}>
                  <Image src={x.img.src} alt={x.title} width={x.img.w} height={x.img.h} sizes="(min-width:1024px) 600px, 100vw" className="h-auto w-full" style={{ maxWidth: x.img.w }} />
                </div>
                <div>
                  <Eyebrow>{x.eyebrow}</Eyebrow>
                  <h2 className={`${display} text-[30px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[40px]`}>{x.title}</h2>
                  <p className="mt-6 text-[18px] leading-[1.7] text-white/75">{x.text}</p>
                  {x.link && (
                    <a href={x.link.url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-[16px] font-semibold" style={{ color: GOLD }}>
                      {x.link.label} <Arrow size={16} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Playbook */}
      {c.playbook && c.playbook.length > 0 && (
        <section className="border-t border-white/10 bg-[#080e1a] py-16 lg:py-24">
          <div className={wrap}>
            <Eyebrow>How I use it</Eyebrow>
            <h2 className={`${display} max-w-[760px] text-[32px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[44px]`}>
              Six ways sports becomes a <span style={{ color: GOLD }}>business tool.</span>
            </h2>
            <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {c.playbook.map((x, k) => (
                <li key={x.t} className="flex flex-col rounded-[10px] border border-white/10 bg-[#0f1a2e] p-7">
                  <span className="text-[14px] font-semibold tracking-[0.15em]" style={{ color: GOLD }}>{String(k + 1).padStart(2, "0")}</span>
                  <h3 className={`${display} mt-4 text-[21px] font-bold leading-snug`}>{x.t}</h3>
                  <p className="mt-3 text-[16px] leading-[1.65] text-white/65">{x.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Chapters: mini case studies */}
      {c.chapters && c.chapters.length > 0 && (
        <>
          {c.chapters.length > 1 && <nav aria-label="Chapters" className="z-20 border-y lg:sticky lg:top-0 border-white/10 bg-[#0a1220]/95 backdrop-blur">
            <ul className={`${wrap} flex flex-wrap gap-2 py-4`}>
              {c.chapters.map((ch, k) => (
                <li key={ch.id}>
                  <a href={`#${ch.id}`} className="inline-flex items-center gap-3 rounded-full border border-white/20 px-4 py-2 text-[14px] font-semibold transition-colors hover:border-[#e8a838] hover:text-[#e8a838]">
                    <span style={{ color: GOLD }}>{String(k + 1).padStart(2, "0")}</span>
                    {ch.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>}

          {c.chapters.map((ch, k) => (
            <section key={ch.id} id={ch.id} className={`scroll-mt-6 border-b border-white/10 py-16 lg:scroll-mt-36 lg:py-24 ${k % 2 ? "bg-[#080e1a]" : ""}`}>
              <div className={wrap}>
                <div className="grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-20">
                  <div>
                    {c.chapters!.length > 1 && <p className={`${display} text-[64px] font-bold leading-none`} style={{ color: GOLD }}>{String(k + 1).padStart(2, "0")}</p>}
                    <p className={`${c.chapters!.length > 1 ? "mt-6" : ""} text-[13px] font-semibold uppercase tracking-[0.18em] text-white/55`}>{ch.org} · {ch.period}</p>
                  </div>
                  <div className="max-w-[820px]">
                    <h2 className={`${display} text-[34px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[44px]`}>{ch.name}</h2>
                    <p className="mt-5 text-[20px] leading-[1.5] text-white/75">{ch.kicker}</p>

                    {ch.stats.length > 0 && <dl className="mt-10 grid gap-8 border-y border-white/10 py-8 sm:grid-cols-3">
                      {ch.stats.map((x) => (
                        <div key={x.l}>
                          <dt className={`${display} text-[30px] font-bold leading-none tracking-[-0.02em]`} style={{ color: GOLD }}>{x.v}</dt>
                          <dd className="mt-3 text-[14px] leading-[1.5] text-white/65">{x.l}</dd>
                        </div>
                      ))}
                    </dl>}

                    <div className="mt-10 space-y-5 text-[18px] leading-[1.7] text-white/75">
                      {ch.story.map((p, i) => <p key={i}>{p}</p>)}
                    </div>

                    <h3 className={`${display} mt-12 text-[22px] font-bold`}>What I did</h3>
                    <ul className="mt-5 space-y-3">
                      {ch.did.map((d) => (
                        <li key={d} className="flex gap-4 text-[17px] leading-[1.6] text-white/80">
                          <span className="mt-[10px] h-[6px] w-[6px] shrink-0 rounded-full" style={{ background: GOLD }} />
                          {d}
                        </li>
                      ))}
                    </ul>

                    <p className={`${display} mt-10 border-l-2 pl-5 text-[20px] font-semibold leading-[1.45]`} style={{ borderColor: GOLD }}>{ch.result}</p>

                    {ch.links && ch.links.length > 0 && (
                      <div className="mt-10">
                        <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/50">Coverage</p>
                        <ul className="mt-3 divide-y divide-white/10 border-y border-white/10">
                          {ch.links.map((l) => (
                            <li key={l.url}>
                              <a href={l.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-3 text-[16px] text-white/80 hover:text-white">
                                {l.label}
                                <span style={{ color: GOLD }} className="shrink-0 transition-transform group-hover:translate-x-1"><Arrow size={16} /></span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-14 space-y-5">
                  {ch.rows.map((row, ri) => (
                    <div key={ri} className="flex flex-col gap-5 sm:flex-row">
                      {row.map((m) => {
                        const ar = m.ar ?? m.w / m.h;
                        return (
                          <div
                            key={m.src}
                            style={{ aspectRatio: ar, ["--ar" as string]: ar }}
                            className="relative w-full overflow-hidden rounded-[10px] border border-white/10 bg-[#0f1a2e] sm:w-auto sm:[flex:var(--ar)_1_0%]"
                          >
                            <Image
                              src={m.src}
                              alt={`${ch.name}, ${c.title} case study by Michael Herron`}
                              fill
                              sizes={row.length > 1 ? "(min-width:1024px) 590px, 100vw" : "(min-width:1280px) 1184px, 100vw"}
                              priority={ri === 0}
                              unoptimized={m.src.endsWith(".gif")}
                              className="object-cover"
                              style={m.pos ? { objectPosition: m.pos } : undefined}
                            />
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>

                {ch.videos.length > 0 && (
                  <ul className={`mt-5 grid gap-5 ${ch.videos.length === 1 ? "" : ch.videos.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
                    {ch.videos.map((id) => (
                      <li key={id} className="relative aspect-video overflow-hidden rounded-[10px] border border-white/10 bg-black">
                        <iframe src={`https://www.youtube-nocookie.com/embed/${id}`} title={`${ch.name} video`} loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full" />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </>
      )}

      {/* Also work */}
      {c.alsoWork && c.alsoWork.length > 0 && (
        <section className="border-t border-white/10 bg-[#080e1a] py-16 lg:py-24">
          <div className={wrap}>
            <Eyebrow>And more</Eyebrow>
            <h2 className={`${display} text-[32px] font-bold tracking-[-0.02em] sm:text-[40px]`}>More sports work.</h2>
            <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {c.alsoWork.map((w) => (
                <li key={w.name} className="overflow-hidden rounded-[10px] border border-white/10 bg-[#0f1a2e]">
                  {w.video ? (
                    <div className="relative aspect-video bg-black">
                      <iframe src={`https://www.youtube-nocookie.com/embed/${w.video}`} title={w.name} loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full" />
                    </div>
                  ) : w.imgs && w.imgs.length > 0 && (
                    <div className={`grid aspect-[16/9] gap-px bg-white/10 ${w.imgs.length > 1 ? "grid-cols-2" : ""}`}>
                      {w.imgs.map((m) => (
                        <div key={m.src} className="relative h-full">
                          <Image src={m.src} alt={w.name} fill sizes="(min-width:1024px) 380px, (min-width:768px) 50vw, 100vw" className="object-cover" />
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="p-7">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: GOLD }}>{w.org}</p>
                  <h3 className={`${display} mt-3 text-[21px] font-bold leading-snug`}>{w.name}</h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-white/65">{w.goal}</p>
                  </div>
                </li>
              ))}
            </ul>
            {c.credits && <p className="mt-6 text-[12px] text-white/35">{c.credits}</p>}
          </div>
        </section>
      )}

      {/* Related (e.g. sports partnerships split out) */}
      {c.related && (
        <section className="border-t border-white/10 py-14 lg:py-16">
          <div className={wrap}>
            <p className="mb-6 text-[13px] font-semibold uppercase tracking-[0.2em] text-white/55">Related work</p>
            <ul className="grid gap-4 md:grid-cols-3">
              {c.related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/work/${r.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-[10px] border border-white/10 bg-[#0f1a2e] p-6 text-[17px] font-semibold transition-colors hover:border-[#e8a838]/60"
                  >
                    {r.label}
                    <span style={{ color: GOLD }} className="transition-transform group-hover:translate-x-1"><Arrow /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Press */}
      {c.press && c.press.length > 0 && (
        <section className="border-t border-white/10 bg-[#080e1a] py-16 lg:py-24">
          <div className={wrap}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <Eyebrow>In the press</Eyebrow>
                <h2 className={`${display} text-[32px] font-bold tracking-[-0.02em] sm:text-[40px]`}>
                  {c.press.length} stories across luxury, tech and finance.
                </h2>
              </div>
              <p className="max-w-[360px] text-[15px] leading-[1.6] text-white/55">A selection of the coverage. Each link opens the original article.</p>
            </div>

            <ul className="mt-12 grid gap-px overflow-hidden rounded-[10px] border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
              {c.press.filter((x) => x.tier === "top").map((x) => (
                <li key={x.url} className="bg-[#0f1a2e]">
                  <a href={x.url} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col p-7 transition-colors hover:bg-[#13213a]">
                    <p className={`${display} text-[26px] font-bold leading-none tracking-[-0.01em]`}>{x.outlet}</p>
                    <p className="mt-5 flex-1 text-[15px] leading-[1.55] text-white/70">{x.headline}</p>
                    <p className="mt-6 flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.16em]" style={{ color: GOLD }}>
                      {x.date}
                      <span className="transition-transform group-hover:translate-x-1"><Arrow size={16} /></span>
                    </p>
                  </a>
                </li>
              ))}
            </ul>

            <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {c.press.filter((x) => x.tier !== "top").map((x) => (
                <li key={x.url}>
                  <a href={x.url} target="_blank" rel="noopener noreferrer" className="group grid gap-1 py-5 sm:grid-cols-[200px_1fr_auto] sm:items-baseline sm:gap-8">
                    <span className="text-[13px] font-bold uppercase tracking-[0.16em]" style={{ color: GOLD }}>{x.outlet}</span>
                    <span className="text-[17px] leading-[1.45] text-white/85 transition-colors group-hover:text-white">{x.headline}</span>
                    <span className="text-[13px] text-white/45">{x.date}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Gallery */}
      {c.gallery.length > 0 && (
        <section className="border-t border-white/10 py-16 lg:py-24">
          <div className={wrap}>
            <Eyebrow>Selected visuals</Eyebrow>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {c.gallery.map((src) => (
                <li key={src} className="relative aspect-[4/3] overflow-hidden rounded-[10px] border border-white/10 bg-[#0f1a2e]">
                  <Image src={src} alt={`${c.title} case study visual`} fill sizes="(min-width:1024px) 380px, 50vw" className="object-cover" unoptimized={src.endsWith(".gif")} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Video */}
      {c.videos.length > 0 && (
        <section className="border-t border-white/10 py-16 lg:py-24">
          <div className={wrap}>
            <Eyebrow>Watch</Eyebrow>
            <ul className="mt-8 grid gap-5 md:grid-cols-2">
              {c.videos.map((id) => (
                <li key={id} className="relative aspect-video overflow-hidden rounded-[10px] border border-white/10 bg-black">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${id}`}
                    title={`${c.title} video`}
                    loading="lazy"
                    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Prev / next */}
      <section className="border-t border-white/10 bg-[#080e1a]">
        <div className={`${wrap} grid divide-white/10 md:grid-cols-2 md:divide-x`}>
          <Link href={`/work/${prev.slug}`} className="group py-10 md:pr-10">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/50">Previous</p>
            <p className={`${display} mt-3 text-[24px] font-bold leading-snug transition-colors group-hover:text-[#e8a838]`}>{prev.title}</p>
          </Link>
          <Link href={`/work/${next.slug}`} className="group border-t border-white/10 py-10 md:border-t-0 md:pl-10 md:text-right">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/50">Next</p>
            <p className={`${display} mt-3 text-[24px] font-bold leading-snug transition-colors group-hover:text-[#e8a838]`}>{next.title}</p>
          </Link>
        </div>
      </section>

      <CtaBand title="Want results like these?" text="Tell me the number you’re trying to move and I’ll tell you exactly where I’d start. I reply within one business day." />
    </main>
  );
}
