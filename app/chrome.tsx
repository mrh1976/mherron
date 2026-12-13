import Link from "next/link";

export const GOLD = "#e8a838";
export const NAVY = "#0a1220";
export const wrap = "mx-auto max-w-[1280px] px-6 lg:px-12";
export const display = "font-[family-name:var(--font-display)]";

export function Arrow({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-4 text-[13px] font-semibold uppercase tracking-[0.2em]" style={{ color: GOLD }}>
      {children}
      <span className="h-px w-14" style={{ background: GOLD }} />
    </p>
  );
}

/* Navigation map.
   Anchors (#...) live on the homepage, so from inner pages they must be /new#...
   Work and Experience are real pages. */
export const links = [
  { label: "Services", href: "/#services", key: "services" },
  { label: "Work", href: "/work", key: "work" },
  { label: "Experience", href: "/experience", key: "experience" },
  { label: "About", href: "/#about", key: "about" },
];

export function ExecBand() {
  return (
    <section className="border-t border-white/10 bg-[#0d1830]">
      <div className={`${wrap} flex flex-col items-start justify-center gap-3 py-5 sm:flex-row sm:items-center sm:gap-5`}>
        <p className="text-[16px] text-white/85 sm:text-[17px]">Hiring a full time marketing leader?</p>
        <Link href="/experience" className="inline-flex items-center gap-2 text-[16px] font-semibold sm:text-[17px]" style={{ color: GOLD }}>
          See my executive experience <Arrow />
        </Link>
      </div>
    </section>
  );
}

export function CtaBand({ title, text, button = "Start the Conversation" }: { title: string; text: string; button?: string }) {
  return (
    <section className="border-t border-white/10 bg-gradient-to-br from-[#12254f] to-[#0a1220]">
      <div className={`${wrap} flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-center lg:py-20`}>
        <div className="max-w-[640px]">
          <h2 className={`${display} text-[32px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[40px]`}>{title}</h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-white/70">{text}</p>
        </div>
        <Link
          href="/#contact"
          className="inline-flex shrink-0 items-center gap-3 rounded-[6px] px-8 py-4 text-[16px] font-semibold text-[#0a1220] transition-opacity hover:opacity-90"
          style={{ background: GOLD }}
        >
          {button} <Arrow />
        </Link>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#080e1a]">
      <div className={`${wrap} flex flex-col gap-8 py-10 lg:flex-row lg:items-center lg:justify-between`}>
        <div>
          <p className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/mh-monogram-white.svg" alt="" aria-hidden="true" className="h-10 w-auto" />
            <span className="h-7 w-px bg-white/25" />
            <span className="text-[14px] font-medium uppercase tracking-[0.22em]">Michael Herron</span>
          </p>
          <p className="mt-3 text-[14px] text-white/70">
            ©2026 Michael Herron LLC <span className="mx-2 text-white/30">|</span> Chicago, IL
          </p>
        </div>
        <nav className="grid grid-cols-2 gap-x-8 gap-y-4 border-t border-white/10 pt-8 sm:flex sm:flex-wrap sm:items-center sm:border-0 sm:pt-0">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="text-[16px] transition-colors hover:text-[#e8a838]">
              {l.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="col-span-2 mt-2 rounded-[6px] border px-6 py-3 text-center text-[16px] font-semibold transition-colors sm:mt-0 hover:bg-[#e8a838]/10"
            style={{ borderColor: GOLD, color: GOLD }}
          >
            Let’s Talk
          </Link>
        </nav>
      </div>
      <nav aria-label="Services" className={`${wrap} flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 py-6 text-[14px] text-white/70`}>
        <Link href="/fractional-cmo" className="transition-colors hover:text-[#e8a838]">Fractional CMO in Chicago</Link>
        <Link href="/ai-marketing-systems" className="transition-colors hover:text-[#e8a838]">AI Marketing Systems</Link>
        <Link href="/fintech-marketing" className="transition-colors hover:text-[#e8a838]">Fintech and Web3 Marketing</Link>
      </nav>
      <p className={`${wrap} pb-8 text-[11px] leading-[1.6] text-white/35 sm:text-[12px] sm:text-white/40`}>
        All trademarks, logos and brand names shown on this site are the property of their respective owners and are used only to identify companies I have worked for or partnered with. Their appearance does not imply endorsement or affiliation.
      </p>
    </footer>
  );
}
