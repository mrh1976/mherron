import Image from "next/image";
import Link from "next/link";
import ContactForm from "./ContactForm";
import { JsonLd, faqs } from "./seo";

const GOLD = "#e8a838";
const wrap = "mx-auto max-w-[1280px] px-6 lg:px-12";
const card = "rounded-[10px] border border-white/10 bg-[#0f1a2e]";
const display = "font-[family-name:var(--font-display)]";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-4 text-[13px] font-semibold uppercase tracking-[0.2em]" style={{ color: GOLD }}>
      {children}
      <span className="h-px w-14" style={{ background: GOLD }} />
    </p>
  );
}

function H2({ white, gold }: { white: string; gold?: string }) {
  return (
    <h2 className={`${display} text-[clamp(28px,8vw,36px)] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[48px] lg:text-[56px]`}>
      {white}
      {gold && (
        <>
          <br />
          <span style={{ color: GOLD }}>{gold}</span>
        </>
      )}
    </h2>
  );
}

function SectionHead({ eyebrow, white, gold, aside }: { eyebrow: string; white: string; gold?: string; aside?: string }) {
  return (
    <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <H2 white={white} gold={gold} />
      </div>
      {aside && <p className="max-w-[460px] text-[17px] leading-[1.6] text-white/65">{aside}</p>}
    </div>
  );
}

const icon = { width: 44, height: 44, viewBox: "0 0 24 24", fill: "none", stroke: "#4c8dff", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
const Icons = {
  chip: (<svg {...icon}><rect x="7" y="7" width="10" height="10" rx="1.5" /><rect x="10" y="10" width="4" height="4" /><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" /></svg>),
  trend: (<svg {...icon}><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6" /></svg>),
  rocket: (<svg {...icon}><path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2" /><path d="M12 15l-3-3a22 22 0 0 1 2-4 12 12 0 0 1 11-5c0 3-1.5 8-5 11a22 22 0 0 1-5 1z" /><path d="M9 12H4s.5-3 2-4c1.6-1 5 0 5 0M12 15v5s3-.5 4-2c1-1.6 0-5 0-5" /></svg>),
  star: (<svg {...icon}><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" /></svg>),
  users: (<svg {...icon}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2.2.6 3.5 2.6 3.5 5.5" /></svg>),
  monitor: (<svg {...icon}><rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M8 20h8M12 16v4M7 9l2.5 2L7 13M12 13h4" /></svg>),
};

const logos = [
  { src: "/images/tiffany.png", alt: "Tiffany & Co.", w: 150 },
  { src: "/images/Pats-white.png", alt: "New England Patriots", w: 100, white: true },
  { src: "/images/hrb-white.png", alt: "H&R Block", w: 72, white: true },
  { src: "/images/att-white.png", alt: "AT&T", w: 110, white: true },
  { src: "/images/uscc.png", alt: "US Cellular", w: 100 },
  { src: "/images/united.png", alt: "United Airlines", w: 140 },
];

const steps = [
  { n: "01", t: "Define the Goals", d: "More pipeline, bigger deals or lower costs. We agree on the one number that matters before a dollar is spent.", v: "$2M+", l: "Saved in year one after a marketing mix analysis moved budget to digital" },
  { n: "02", t: "Deploy the Right Tools", d: "Strategy, creative, websites, CRM and AI. I choose what will move that number, then build it myself.", v: "$200K+", l: "Redirected a year by an AI support system at Kadena" },
  { n: "03", t: "Prove the Revenue", d: "Pipeline, revenue and cost, tracked from the first dollar. If it doesn’t show up in the numbers, it doesn’t count.", v: "6x", l: "Inbound lead growth at Lukka" },
];

const tools = [
  { icon: Icons.chip, t: "AI Integration and Automation", d: "Strategy is only half of it. I design and build the knowledge bots, content engines, CRM automations and workflow tools that give your team hours back and take real cost out of the business.", v: "60%+", l: "fewer human hours on community support", featured: true, href: "/ai-marketing-systems", more: "AI marketing systems" },
  { icon: Icons.trend, t: "Fractional CMO", d: "Executive marketing leadership without the full time salary. I set the strategy, build the team and the systems behind it, and own the results.", v: "3x", l: "full time Chief Marketing Officer", href: "/fractional-cmo", more: "Fractional CMO services" },
  { icon: Icons.rocket, t: "Go to Market and Launches", d: "Positioning, messaging, channel plans and sales enablement for launches that only get one shot to land.", v: "75+", l: "partners coordinated for a single launch" },
  { icon: Icons.star, t: "Brand and Positioning", d: "Rebrands and repositioning built around the customer you most want to win, with messaging your sales team will actually use.", v: "15+", l: "rebrands led" },
  { icon: Icons.users, t: "Marketing Team Building", d: "Hiring, structure and process for your first marketing team, or for the team that has to carry you to the next stage of growth.", v: "1 → 16", l: "team built in 12 months" },
  { icon: Icons.monitor, t: "Websites and Content", d: "Fast, search friendly websites and content engines that keep publishing long after launch, without a full team behind them.", v: "100+", l: "websites built" },
];

const ai = [
  { v: "3x", vl: "Leads in 60 days", who: "Boutique financial services firm", t: "A 9 agent AI marketing team", d: "Nine AI agents now cover brand review, content strategy, website updates, search reporting and video editing, managed by a single coordinator agent. The system replaced a four person freelance team at roughly 80% lower cost. Within 60 days leads tripled, blog traffic grew 3.2x and visits from AI assistants grew 5x.", tags: ["AI agents", "Google Search Console", "Riverside", "SEO - AEO - GEO"] },
  { v: "$200K+", vl: "Saved per year", who: "Kadena", t: "Community and developer knowledge system", d: "Trained on company content, brand guidelines and technical documentation, then deployed inside Telegram and Discord. It took on the work of a four person team, cut developer support from about 11 hours a week to under 3 hours a month and freed that budget for growth programs.", tags: ["LLM knowledge base", "Discord", "Telegram"] },
  { v: "1", vl: "Person running the whole engine", who: "GetSorted Autos", t: "AI content engine for a small business", d: "An animated spokesperson with an AI voice, a scripted content calendar, scheduled posting across four platforms and a Reddit monitoring dashboard. Every week, real client deals become new blog posts and videos without a marketing team.", tags: ["Resemble AI", "Character Animator", "Python", "Buffer"] },
  { v: "$0", vl: "Monthly software cost", who: "Vince Thomas Basketball", t: "Player CRM and automation", d: "A lightweight CRM that captures players straight from the website, tracks alumni status and level of play and sends segmented email and SMS with automatic confirmations. Built entirely on free tools.", tags: ["CRM", "Email and SMS", "Website capture"] },
];

const work = [
  { cat: "Luxury & Web3", t: "Tiffany & Co. NFTiff", result: "Sold out in about 20 minutes", img: "/images/nftiff-tmb.webp", href: "/work/tiffany-nftiff" },
  { cat: "Turnaround & Growth", t: "Lukka", result: "From near shutdown to a $1.3B valuation", img: "/images/lukka-tmb.webp", href: "/work/lukka-unicorn" },
  { cat: "Sports partnership", t: "Sports Partnerships", result: "Sports turned into a sales tool, from the Patriots and Heat to Formula E", img: "/images/sports-tmb.webp", href: "/work/sports-partnerships" },
  { cat: "Inventor & Brand Builder", t: "Zero Friction Golf Tees", result: "40x profit growth in two years", img: "/images/zero-friction-tmb.webp", href: "/work/zero-friction-golf-tees" },
  { cat: "Brand & identity", t: "#NewKadena", result: "Repositioned a global blockchain for institutional finance", img: "/images/newkadena-tmb.webp", href: "/work/newkadena" },
  { cat: "Efficiency", t: "US Cellular", result: "Over $2M saved in year one", img: "/images/uscc-tmb.webp", href: "/work/uscellular-psa" },
];

const ways = [
  { k: "Project", t: "A defined build with a clear finish line", items: ["A website that turns visitors into leads", "A brand and message your buyers understand", "AI tools that save hours every week", "A launch plan with real targets"], best: "businesses with a specific problem to solve" },
  { k: "Fractional CMO", t: "Ongoing executive leadership, part time", items: ["Marketing strategy and planning", "Team leadership and hiring", "Hands on execution", "Monthly reporting tied to revenue"], best: "growing companies not ready for a full time CMO", featured: true },
  { k: "Advisory", t: "Senior expertise, on call", items: ["Pressure test a plan or launch", "Review campaigns and spend", "Coach your marketing lead", "Board and investor narrative"], best: "founders and marketing leads who want a sounding board" },
];

const quotes = [
  { q: "Mike completely transformed how we think about our brand and positioning. He helped us define our ideal customer, sharpen our messaging, and build a strategic foundation behind everything we do.", n: "Emily Landon", r: "Founder, The Tech Recruiter" },
  { q: "Mike always came prepared, understood the bigger picture, and knew how to keep things moving without creating unnecessary noise.", n: "Brian Oates", r: "Executive Director of Corporate Sales, New England Patriots" },
  { q: "He’s smart, direct, dependable, and knows how to get things done. He has a strong marketing mind, but he also understands people.", n: "Mark Skroch", r: "SVP Client Leadership, RAPP" },
];

const process = [
  { t: "Share your goals", d: "Tell me what success looks like for you and the business." },
  { t: "Hop on a quick call", d: "A short conversation to talk through your goals and see if we’re a fit." },
  { t: "Build the strategy", d: "We review where your marketing stands and build a plan tied to measurable revenue." },
  { t: "Execute the plan", d: "I put the right tools to work and build them myself. Hands on, never handed off." },
  { t: "Track success", d: "A live dashboard or monthly report on pipeline, revenue and cost, so you always know what’s working." },
];

function Arrow() {
  return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
}
function Check() {
  return (<svg className="mt-1 shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>);
}

export default function Sections() {
  return (
    <>
      {/* Trusted by */}
      <section className="border-y border-white/10 bg-[#080e1a]">
        <div className={`${wrap} flex flex-col items-start gap-8 py-10 lg:flex-row lg:py-12 lg:items-center lg:gap-12`}>
          <p className="shrink-0 border-white/20 text-[12px] font-medium uppercase leading-[1.8] tracking-[0.2em] text-white/70 lg:border-r lg:pr-10">
            Trusted by <br className="hidden lg:block" />leading brands
          </p>
          <ul className="grid w-full grid-cols-3 items-center justify-items-center gap-x-6 gap-y-8 lg:flex lg:w-auto lg:flex-1 lg:flex-wrap lg:justify-between lg:gap-x-10 lg:gap-y-6">
            {logos.map((l) => (
              <li key={l.alt}>
                <Image src={l.src} alt={l.alt} width={l.w} height={48} className={`h-auto max-h-8 w-auto max-w-full opacity-90 lg:max-h-10 ${l.white ? "" : "brightness-0 invert"}`} style={{ maxWidth: l.w }} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How I work */}
      <section className="bg-gradient-to-r from-[#0a1220] via-[#0e1c38] to-[#1b3a78] py-14 sm:py-20 lg:py-28">
        <div className={wrap}>
          <Eyebrow>How I work</Eyebrow>
          <H2 white="Ideas are easy." gold="Execution is hard." />
          <p className="mt-8 max-w-[620px] text-[18px] leading-[1.7] text-white/70">
            Most marketing starts with tactics. A new website, an ad budget, a social push, and a hope that it all adds up. I start with the number your business needs to hit, choose the tools that move it, build them myself and measure every dollar against revenue.
          </p>
          <ol className="mt-10 lg:mt-14 grid border-t border-white/15 lg:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.n} className={`flex flex-col py-8 lg:py-12 ${i > 0 ? "lg:border-l lg:border-white/15 lg:pl-10" : "lg:pr-10"} ${i === 1 ? "lg:pr-10" : ""}`}>
                <p className="mb-4 text-[14px] font-semibold tracking-[0.15em]" style={{ color: GOLD }}>{s.n}</p>
                <h3 className={`${display} text-[28px] font-bold leading-tight`}>{s.t}</h3>
                <p className="mt-4 max-w-[380px] text-[16px] leading-[1.6] text-white/65">{s.d}</p>
                <div className="mt-auto pt-10">
                  <div className="border-t border-white/10 pt-6">
                    <p className={`${display} text-[48px] font-bold leading-none tracking-[-0.02em]`} style={{ color: GOLD }}>{s.v}</p>
                    <p className="mt-3 max-w-[300px] text-[15px] leading-[1.5] text-white/75 lg:min-h-[45px]">{s.l}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Tools to deploy */}
      <section id="services" className="scroll-mt-8 py-14 sm:py-20 lg:py-28">
        <div className={wrap}>
          <SectionHead eyebrow="Services" white="Tools to Deploy." aside="Every engagement starts with your goals. These are the tools I use to reach them, built by me rather than handed off." />
          <div className="mt-10 lg:mt-14 grid gap-5 md:grid-cols-2 lg:auto-rows-fr lg:grid-cols-3">
            {tools.map((t) => (
              <article
                key={t.t}
                className={`relative flex flex-col rounded-[10px] border p-8 ${t.featured ? "border-[#2a4a9a] bg-gradient-to-br from-[#12254f] to-[#0f1a2e]" : "border-white/10 bg-[#0f1a2e]"}`}
              >
                {t.featured && (
                  <span className="absolute right-5 top-5 rounded-[3px] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#0a1220]" style={{ background: GOLD }}>Most requested</span>
                )}
                <div className="mb-5">{t.icon}</div>
                <h3 className={`${display} text-[24px] font-bold leading-tight lg:min-h-[60px]`}>{t.t}</h3>
                <p className="mt-4 flex-1 text-[16px] leading-[1.65] text-white/65">{t.d}</p>
                {t.href && (
                  <Link href={t.href} className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold" style={{ color: GOLD }}>
                    Explore {t.more} <Arrow />
                  </Link>
                )}
                <p className="mt-6 flex items-center gap-3 border-t border-white/10 pt-6 lg:min-h-[100px]">
                  <span className={`${display} text-[24px] font-bold`} style={{ color: GOLD }}>{t.v}</span>
                  <span className="text-[15px] font-semibold">{t.l}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AI in practice */}
      <section className="border-t border-white/10 py-14 sm:py-20 lg:py-28">
        <div className={wrap}>
          <SectionHead eyebrow="AI in practice" white="Real AI work." gold="Real results." aside="Not a slide about what AI could do. These are systems I designed and built that are running inside real businesses today." />
          <div className="mt-10 lg:mt-14 grid gap-5 lg:auto-rows-fr lg:grid-cols-2">
            {ai.map((a) => (
              <article key={a.t} className={`${card} grid gap-6 p-8 sm:grid-cols-[170px_1fr] sm:p-10`}>
                <div>
                  <p className={`${display} text-[44px] font-bold leading-none`} style={{ color: GOLD }}>{a.v}</p>
                  <p className="mt-3 text-[13px] uppercase leading-[1.5] tracking-[0.16em] text-white/70">{a.vl}</p>
                </div>
                <div className="flex flex-col">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.18em]" style={{ color: GOLD }}>{a.who}</p>
                  <h3 className={`${display} mt-3 text-[26px] font-bold leading-[1.2]`}>{a.t}</h3>
                  <p className="mt-4 text-[16px] leading-[1.65] text-white/65">{a.d}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                    {a.tags.map((g) => (
                      <li key={g} className="rounded-full border border-white/25 px-4 py-1.5 text-[13px]">{g}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="scroll-mt-8 border-t border-white/10 py-14 sm:py-20 lg:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[320px_1fr]`}>
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <h2 className={`${display} text-[36px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[44px]`}>The work behind the numbers.</h2>
            <p className="mt-6 text-[17px] leading-[1.6] text-white/65">Turnarounds, launches, partnerships and products I built from the ground up.</p>
            <Link href="/work" className="mt-6 inline-flex items-center gap-2 text-[16px] font-semibold" style={{ color: GOLD }}>
              View More Work <Arrow />
            </Link>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {work.map((w) => {
              const inner = (
                <>
                  <div className="relative aspect-[4/3] bg-[#0a1220]">
                    {w.img ? (
                      <Image src={w.img} alt={w.t} fill sizes="(min-width:1280px) 280px, (min-width:640px) 45vw, 100vw" className="object-cover" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#16274d] to-[#0a1220]">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/35">Image coming soon</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: GOLD }}>{w.cat}</p>
                    <h3 className={`${display} mt-2 text-[21px] font-bold leading-tight`}>{w.t}</h3>
                    <p className="mt-2 text-[15px] leading-[1.45] text-white/70">{w.result}</p>
                  </div>
                </>
              );
              return (
                <li key={w.t} className={`${card} overflow-hidden`}>
                  {w.href ? <Link href={w.href} className="block transition-opacity hover:opacity-90">{inner}</Link> : inner}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Ways to work together */}
      <section className="border-t border-white/10 py-14 sm:py-20 lg:py-28">
        <div className={wrap}>
          <SectionHead eyebrow="Ways to work together" white="Marketing expertise" gold="at the level you need." aside="Every engagement begins with a paid strategy session to define your goals. From there, choose the model that fits where your business is today." />
          <div className="mt-10 lg:mt-14 grid gap-5 lg:grid-cols-3">
            {ways.map((w) => (
              <article key={w.k} className={`flex flex-col rounded-[10px] border bg-[#0f1a2e] p-8 sm:p-9 ${w.featured ? "" : "border-white/10"}`} style={w.featured ? { borderColor: GOLD } : undefined}>
                <p className="text-[14px] font-semibold uppercase tracking-[0.16em]" style={{ color: GOLD }}>{w.k}</p>
                <h3 className={`${display} mt-5 text-[26px] font-bold leading-[1.2]`}>{w.t}</h3>
                <ul className="mt-6 flex-1 space-y-3">
                  {w.items.map((i) => (
                    <li key={i} className="flex gap-3 text-[16px] text-white/80"><Check />{i}</li>
                  ))}
                </ul>
                <p className="mt-8 border-t border-white/10 pt-6 text-[15px] leading-[1.5] text-white/65"><strong className="font-semibold text-white">Best for</strong> {w.best}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-white/10 py-14 sm:py-20 lg:py-28">
        <div className={wrap}>
          <Eyebrow>In their words</Eyebrow>
          <H2 white="Trusted by founders" gold="and global brands." />
          <div className="mt-10 lg:mt-14 grid gap-5 lg:grid-cols-3">
            {quotes.map((q) => (
              <figure key={q.n} className={`${card} flex flex-col p-8 sm:p-10`}>
                <span className={`${display} text-[56px] font-bold leading-none`} style={{ color: GOLD }} aria-hidden="true">“</span>
                <blockquote className={`${display} mt-2 flex-1 text-[20px] font-medium leading-[1.5]`}>{q.q}</blockquote>
                <figcaption className="mt-8 border-t border-white/10 pt-6">
                  <p className="font-semibold">{q.n}</p>
                  <p className="mt-1 text-[14px] text-white/60">{q.r}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-8 border-t border-white/10 py-14 sm:py-20 lg:py-28">
        <div className={`${wrap} grid items-start gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20`}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] border border-white/10 bg-[#13234a]">
            <Image src="/images/mike-herron-office.webp" alt="Michael Herron" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover object-[50%_15%]" />
          </div>
          <div>
            <Eyebrow>About me</Eyebrow>
            <H2 white="Chicago based." gold="Builder by nature." />
            <div className="mt-8 space-y-6 text-[18px] leading-[1.7] text-white/70">
              <p>I’ve been a builder my whole life. LEGO sets, computers, classic cars. If it could come apart, I took it apart and put it back together better than I found it.</p>
              <p>For more than 20 years I’ve brought that same instinct to marketing, building brands, teams, products and now AI systems for Fortune 500 companies, four person startups and businesses of my own. Along the way I invented and patented products that helped create a new category and are still sold around the world.</p>
              <p>I take on a small number of clients at a time, so every one of them works with me directly, not a junior team.</p>
            </div>
            <Link href="/experience" className="mt-8 inline-flex items-center gap-2 text-[16px] font-semibold" style={{ color: GOLD }}>
              View Full Experience <Arrow />
            </Link>
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {[["3", "Patents"], ["7", "Businesses founded"], ["50+", "Global brands"]].map(([v, l]) => (
                <div key={l}>
                  <dd className={`${display} text-[32px] font-bold leading-none sm:text-[40px]`}>{v}</dd>
                  <dt className="mt-3 text-[11px] uppercase leading-[1.5] tracking-[0.14em] text-white/60 sm:text-[12px] sm:tracking-[0.18em]">{l}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-8 border-t border-white/10 py-14 sm:py-20 lg:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20`}>
          <div>
            <Eyebrow>Questions</Eyebrow>
            <H2 white="Good questions" gold="before we talk." />
          </div>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className={`${display} flex cursor-pointer list-none items-center justify-between gap-6 text-[20px] font-bold leading-snug sm:text-[22px]`}>
                  <h3>{f.q}</h3>
                  <span className="shrink-0 text-[26px] font-normal transition-transform group-open:rotate-45" style={{ color: GOLD }} aria-hidden="true">+</span>
                </summary>
                <p className="mt-4 max-w-[680px] text-[17px] leading-[1.7] text-white/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <JsonLd data={{ "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-8 border-t border-white/10 bg-gradient-to-b from-[#0a1220] to-[#10204a] py-14 sm:py-20 lg:py-28">
        <div className={`${wrap} grid items-start gap-14 lg:grid-cols-[1.1fr_1fr]`}>
          <div>
            <Eyebrow>Let’s talk</Eyebrow>
            <H2 white="Where do you want" gold="your business to go?" />
            <p className="mt-6 max-w-[520px] text-[18px] leading-[1.6] text-white/70">Tell me where your marketing stands today and where you want it to go. If it looks like a fit, we&apos;ll set up a call.</p>
            <ol className="mt-10 space-y-6">
              {process.map((p, i) => (
                <li key={p.t} className="flex gap-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border text-[16px] font-semibold" style={{ borderColor: GOLD, color: GOLD }}>{i + 1}</span>
                  <div>
                    <h3 className={`${display} text-[21px] font-bold`}>{p.t}</h3>
                    <p className="mt-1 max-w-[520px] text-[16px] leading-[1.5] text-white/65">{p.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* Executive opportunities */}
      <section className="border-t border-white/10 bg-[#0d1830]">
        <div className={`${wrap} flex flex-col items-start justify-center gap-3 py-5 sm:flex-row sm:items-center sm:gap-5`}>
          <p className="text-[16px] text-white/85 sm:text-[17px]">Hiring a full time marketing leader?</p>
          <Link href="/experience" className="inline-flex items-center gap-2 text-[16px] font-semibold sm:text-[17px]" style={{ color: GOLD }}>
            See my executive experience <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}
