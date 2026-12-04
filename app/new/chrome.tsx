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
const links = [
  { label: "Services", href: "/new#services", key: "services" },
  { label: "Work", href: "/new/work", key: "work" },
  { label: "Experience", href: "/new/experience", key: "experience" },
  { label: "About", href: "/new#about", key: "about" },
];

export function SiteHeader({ active }: { active?: "work" | "experience" }) {
  return (
    <header className="border-b border-white/10 bg-[#0a1220]">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-5 lg:px-12 lg:py-6">
        <Link href="/new" className="flex items-center gap-4" aria-label="Michael Herron home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/mh-monogram-white.svg" alt="" aria-hidden="true" className="h-12 w-auto" />
          <span className="h-8 w-px bg-white/25" />
          <span className="hidden text-[14px] font-medium uppercase tracking-[0.22em] sm:inline">Michael Herron</span>
        </Link>
        <nav className="flex items-center gap-10">
          <ul className="hidden items-center gap-10 lg:flex">
            {links.map((n) => (
              <li key={n.label}>
                <Link
                  href={n.href}
                  className={`text-[17px] transition-colors hover:text-[#e8a838] ${active === n.key ? "text-[#e8a838]" : ""}`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/new#contact"
            className="rounded-[6px] border px-6 py-3 text-[16px] font-semibold transition-colors hover:bg-[#e8a838] hover:text-[#0a1220]"
            style={{ borderColor: GOLD, color: GOLD }}
          >
            Let’s Talk
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function ExecBand() {
  return (
    <section className="border-t border-white/10 bg-[#0d1830]">
      <div className={`${wrap} flex flex-col items-start justify-center gap-3 py-5 sm:flex-row sm:items-center sm:gap-5`}>
        <p className="text-[16px] text-white/85 sm:text-[17px]">Hiring a full time marketing leader?</p>
        <Link href="/new/experience" className="inline-flex items-center gap-2 text-[16px] font-semibold sm:text-[17px]" style={{ color: GOLD }}>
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
          href="/new#contact"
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
        <nav className="flex flex-wrap items-center gap-x-8 gap-y-4">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="text-[16px] transition-colors hover:text-[#e8a838]">
              {l.label}
            </Link>
          ))}
          <Link
            href="/new#contact"
            className="rounded-[6px] border px-6 py-3 text-[16px] font-semibold transition-colors hover:bg-[#e8a838] hover:text-[#0a1220]"
            style={{ borderColor: GOLD, color: GOLD }}
          >
            Let’s Talk
          </Link>
        </nav>
      </div>
      <p className={`${wrap} pb-8 text-[12px] leading-[1.6] text-white/40`}>
        All trademarks, logos and brand names shown on this site are the property of their respective owners and are used only to identify companies I have worked for or partnered with. Their appearance does not imply endorsement or affiliation.
      </p>
    </footer>
  );
}
