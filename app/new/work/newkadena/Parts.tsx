"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { K } from "./palette";

export type Asset = { name: string; src: string | null; alt: string };

export function Placeholder({ name, ratio = 16 / 9, className = "" }: { name: string; ratio?: number; className?: string }) {
  return (
    <div
      data-placeholder={name}
      style={{ aspectRatio: ratio }}
      className={`flex w-full items-center justify-center rounded-[10px] border border-dashed border-white/30 bg-[#101B30] p-4 text-center ${className}`}
    >
      <span className="font-mono text-[12px] leading-snug text-white/60">Missing image<br />{name}</span>
    </div>
  );
}

/* ---------- Hero: three slides fanned, with a light parallax ---------- */
export function HeroSlides({ slides }: { slides: Asset[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(Math.max(window.scrollY, 0), 700);
        ref.current?.style.setProperty("--py", String(y));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // front to back: index 0 is the front slide
  const pos = [
    { rot: 5, x: "14%", y: "30%", z: 30, k: -0.09 },
    { rot: -2, x: "7%", y: "15%", z: 20, k: -0.05 },
    { rot: -8, x: "0%", y: "0%", z: 10, k: -0.02 },
  ];
  return (
    <div ref={ref} className="relative mx-auto aspect-[4/3] w-full max-w-[640px]" style={{ ["--py" as string]: 0 }}>
      {slides.map((s, i) => (
        <div
          key={s.name}
          className="absolute w-[78%] overflow-hidden rounded-[10px] border border-white/15 bg-[#101B30] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
          style={{
            left: pos[i].x,
            top: pos[i].y,
            zIndex: pos[i].z,
            transform: `translate3d(0, calc(var(--py) * ${pos[i].k}px), 0) rotate(${pos[i].rot}deg)`,
            aspectRatio: 16 / 9,
          }}
        >
          {s.src ? (
            <Image src={s.src} alt={s.alt} fill priority sizes="(min-width:1024px) 500px, 80vw" className="object-cover" />
          ) : (
            <Placeholder name={s.name} className="!h-full !rounded-none !border-0" />
          )}
        </div>
      ))}
    </div>
  );
}

/* ---------- Before and after drag slider (mouse, touch, keyboard) ---------- */
export function CompareSlider({ before, after }: { before: Asset; after: Asset }) {
  const [pos, setPos] = useState(50);
  const [focus, setFocus] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const userTookOver = useRef(false);

  /* Auto demo: sweep left to reveal the full after, hold, return to the middle, hold, repeat.
     Runs only while on screen, stops for good once the visitor touches the slider,
     and never runs with reduced motion. */
  useEffect(() => {
    const el = boxRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const steps: [number, number][] = [[50, 900], [0, 1400], [0, 1600], [50, 1400], [50, 2200]];
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    let raf = 0, visible = false, i = 0, from = 50, start = 0;
    const tick = (now: number) => {
      if (userTookOver.current || !visible) { raf = 0; return; }
      if (!start) start = now;
      const [to, dur] = steps[i];
      const t = Math.min(1, (now - start) / dur);
      setPos(from + (to - from) * ease(t));
      if (t >= 1) { from = to; i = (i + 1) % steps.length; start = now; }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf && !userTookOver.current) { start = 0; raf = requestAnimationFrame(tick); }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const takeOver = () => { userTookOver.current = true; };

  if (!before.src || !after.src) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        <Placeholder name={before.name} ratio={1357 / 879} />
        <Placeholder name={after.name} ratio={1357 / 879} />
      </div>
    );
  }
  return (
    <div ref={boxRef} onPointerDown={takeOver} className="relative w-full select-none overflow-hidden rounded-[10px] border border-white/10 bg-[#0B1D2E]" style={{ aspectRatio: 1357 / 879 }}>
      <Image src={after.src} alt={after.alt} fill sizes="(min-width:1280px) 1184px, 100vw" className="object-cover object-top" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before.src} alt={before.alt} fill sizes="(min-width:1280px) 1184px, 100vw" className="object-cover object-top" />
      </div>
      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-white">Before</span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full px-3 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-white" style={{ background: K.green }}>After</span>
      <div className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)]" style={{ left: `${pos}%` }}>
        <span
          className={`absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#0B1D2E] shadow-lg ${focus ? "ring-4 ring-[#E8A93A]" : ""}`}
          aria-hidden="true"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg>
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(pos)}
        onChange={(e) => { takeOver(); setPos(Number(e.target.value)); }}
        onFocus={() => { takeOver(); setFocus(true); }}
        onBlur={() => setFocus(false)}
        aria-label="Drag to compare the 2023 and 2025 kadena.io homepages"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        style={{ touchAction: "pan-y" }}
      />
    </div>
  );
}

/* ---------- Audience map ---------- */
const AUDIENCE = ["Community", "KDA buyers", "Developers", "Execs", "CTOs", "Analysts", "Institutional investors", "Partners", "Digital Asset Managers"];

export function AudienceMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(rm);
    // Reduced motion: show the end state straight away
    if (rm) {
      setFocused(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setFocused(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setFocused(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    // Already on screen when the page loads: do not wait for a scroll event
    const r = el.getBoundingClientRect();
    const visible = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
    if (r.height > 0 && visible >= r.height * 0.4) {
      setFocused(true);
      io.disconnect();
    }
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="rounded-[10px] border border-white/10 bg-[#0B1D2E] px-6 py-14 sm:px-12 sm:py-20">
      <ul className="mx-auto flex max-w-[900px] flex-wrap items-center justify-center gap-3 sm:gap-4">
        {AUDIENCE.map((a) => {
          const hero = a === "Digital Asset Managers";
          return (
            <li
              key={a}
              className={`rounded-full border px-4 py-2 text-[14px] font-semibold sm:px-5 sm:py-2.5 sm:text-[16px] ${reduced ? "" : "transition-all duration-700 ease-out"}`}
              style={{
                opacity: focused && !hero ? 0.14 : 1,
                transform: focused && hero ? "scale(1.35)" : "scale(1)",
                margin: focused && hero ? "0.75rem 1.25rem" : undefined,
                background: focused && hero ? K.green : "transparent",
                borderColor: focused && hero ? K.green : "rgba(255,255,255,0.3)",
                color: focused && hero ? K.white : "rgba(255,255,255,0.85)",
              }}
            >
              {a}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ---------- Masonry gallery with lightbox ---------- */
export type GalleryItem = Asset & { caption: string; ratio: number };

export function BrandGallery({ items }: { items: GalleryItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [cols, setCols] = useState(3);

  useEffect(() => {
    const m3 = window.matchMedia("(min-width: 1024px)");
    const m2 = window.matchMedia("(min-width: 640px)");
    const f = () => setCols(m3.matches ? 3 : m2.matches ? 2 : 1);
    f();
    m3.addEventListener("change", f);
    m2.addEventListener("change", f);
    return () => {
      m3.removeEventListener("change", f);
      m2.removeEventListener("change", f);
    };
  }, []);

  // Masonry that keeps left to right reading order: each item goes to the shortest column,
  // so tall assets like the one pagers naturally take about two tiles of height.
  const columns = useMemo(() => {
    const c = Array.from({ length: cols }, () => ({ h: 0, items: [] as { it: GalleryItem; i: number }[] }));
    items.forEach((it, i) => {
      let k = 0;
      for (let j = 1; j < cols; j++) if (c[j].h < c[k].h - 0.001) k = j;
      c[k].items.push({ it, i });
      c[k].h += 1 / it.ratio + 0.1;
    });
    return c.map((x) => x.items);
  }, [items, cols]);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const close = () => {
    setOpen(null);
    opener.current?.focus();
  };
  const step = (dir: number) => setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length));
  const cur = open !== null ? items[open] : null;

  return (
    <>
      <div className="grid items-start gap-5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {columns.map((col, ci) => (
          <ul key={ci} className="flex flex-col gap-5">
            {col.map(({ it, i }) => (
              <li key={it.name}>
                <button
                  type="button"
                  onClick={(e) => {
                    opener.current = e.currentTarget;
                    setOpen(i);
                  }}
                  aria-label={`Open ${it.caption}: ${it.alt}`}
                  className="group block w-full overflow-hidden rounded-[10px] border border-white/10 bg-[#101B30] text-left transition-colors hover:border-[#E8A93A]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8A93A]"
                >
                  {it.src ? (
                    <Image src={it.src} alt={it.alt} width={1200} height={Math.round(1200 / it.ratio)} sizes="(min-width:1024px) 380px, (min-width:640px) 50vw, 100vw" style={{ width: "100%", height: "auto" }} />
                  ) : (
                    <Placeholder name={it.name} ratio={it.ratio} className="!rounded-none !border-0" />
                  )}
                  <span className="block px-4 py-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-white/70">{it.caption}</span>
                </button>
              </li>
            ))}
          </ul>
        ))}
      </div>

      <dialog
        ref={dlg}
        onClose={() => setOpen(null)}
        onCancel={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === dlg.current) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        aria-label="Image viewer"
        className="m-auto max-h-[92vh] w-[min(1200px,94vw)] overflow-hidden rounded-[12px] border border-white/15 bg-[#0a1220] p-0 text-white backdrop:bg-black/80"
      >
        {cur && (
          <div className="relative">
            <button type="button" onClick={close} className="absolute right-3 top-3 z-10 rounded-full bg-black/70 px-4 py-2 text-[13px] font-semibold text-white hover:bg-black" autoFocus>
              Close
            </button>
            <div className="flex max-h-[80vh] items-center justify-center bg-[#050a14]">
              {cur.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={cur.src} alt={cur.alt} className="max-h-[80vh] w-auto max-w-full object-contain" />
              ) : (
                <div className="w-full p-8"><Placeholder name={cur.name} ratio={cur.ratio} /></div>
              )}
            </div>
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <p className="text-[14px] text-white/80">{cur.caption}</p>
              <div className="flex gap-2">
                <button type="button" onClick={() => step(-1)} className="rounded-full border border-white/25 px-4 py-2 text-[13px] font-semibold hover:border-[#E8A93A]">Previous</button>
                <button type="button" onClick={() => step(1)} className="rounded-full border border-white/25 px-4 py-2 text-[13px] font-semibold hover:border-[#E8A93A]">Next</button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

/* ---------- Video poster, loads the YouTube embed only after a click ---------- */
export function VideoPoster({ poster, id, title }: { poster: Asset; id: string; title: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-[10px] border border-white/10 bg-black">
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button type="button" onClick={() => setOn(true)} aria-label={`Play video: ${title}`} className="group absolute inset-0 block h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#E8A93A]">
          {poster.src ? (
            <Image src={poster.src} alt="" fill sizes="(min-width:1024px) 640px, 100vw" className="object-cover" />
          ) : (
            <Placeholder name={poster.name} className="!h-full !rounded-none !border-0" />
          )}
          <span className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/10" aria-hidden="true" />
          <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-[0_8px_30px_rgba(0,0,0,0.45)] transition-transform group-hover:scale-105 motion-reduce:transition-none" style={{ background: K.green }} aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}
