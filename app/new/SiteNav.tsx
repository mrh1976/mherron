"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GOLD, links } from "./chrome";

/* The one site header. Lives in app/new/layout.tsx, so every page gets it. */
export default function SiteHeader() {
  const path = usePathname() ?? "";
  const active = path.startsWith("/new/work") ? "work" : path.startsWith("/new/experience") ? "experience" : "";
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
                <Link href={n.href} className={`text-[17px] transition-colors hover:text-[#e8a838] ${active === n.key ? "text-[#e8a838]" : ""}`}>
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
