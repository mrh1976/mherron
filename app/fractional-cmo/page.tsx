import type { Metadata } from "next";
import ServicePage, { type ServiceData } from "../_service/ServicePage";

const s: ServiceData = {
  path: "/fractional-cmo",
  name: "Fractional CMO",
  serviceType: "Fractional CMO services",
  eyebrow: "Fractional CMO in Chicago",
  h1: { white: "Fractional CMO leadership", gold: "that builds what it plans." },
  lede:
    "Executive marketing leadership without the full time salary. I'm a Chicago based marketing executive who has spent a decade as a CMO for technology and fintech companies. I set the strategy, build the team and the systems behind it, and report on pipeline, revenue and cost every month.",
  stats: [
    { v: "$200M → $1.3B+", l: "Lukka valuation in ten months" },
    { v: "6x", l: "Inbound lead growth at Lukka" },
    { v: "1 → 16", l: "Marketing team built in 12 months" },
    { v: "3x", l: "Leads in 60 days with an AI marketing system" },
  ],
  fit: {
    title: "When a fractional CMO makes sense.",
    items: [
      "You have outgrown founder led marketing and need a real plan tied to revenue.",
      "You are paying for agencies, ads and tools, and nobody owns the results.",
      "You need senior leadership now, before a full time CMO salary makes sense.",
      "A launch, rebrand or funding round is coming and it has to land the first time.",
      "Your marketing lead needs a senior partner to coach them and fight for budget.",
    ],
  },
  offer: {
    title: "A CMO who plans it and builds it.",
    intro:
      "Most fractional CMOs hand you a strategy deck and a list of vendors. I lead the work hands on, from the plan and the team to the AI systems that let a small group do the work of a much larger one.",
    items: [
      { t: "A plan built on one number", d: "A focused 90 day plan around the number that matters most, whether that is more pipeline, bigger deals or lower acquisition cost." },
      { t: "The right team, kept lean", d: "The right mix of in house talent, freelancers and project partners, hired and led by me, without paying for agency retainers you do not need." },
      { t: "Systems and AI", d: "CRM, reporting, content engines and AI agents that take cost out of the business and give your team hours back every week." },
      { t: "Brand and messaging", d: "Positioning built around the customer you most want to win, with messaging your sales team will actually use." },
      { t: "Reporting tied to revenue", d: "A live dashboard or monthly report on pipeline, revenue and cost. If it does not show up in the numbers, it does not count." },
      { t: "Board and investor story", d: "The growth narrative behind your next raise, built alongside the CEO and backed by real pipeline." },
    ],
  },
  steps: [
    { t: "Strategy session", d: "A paid working session to define your goals, review where marketing stands and agree on what success looks like." },
    { t: "90 day plan", d: "Clear targets, owners and a budget tied to revenue, with a review checkpoint built in." },
    { t: "Build and lead", d: "I run the work hands on, from team and tools to campaigns and AI systems." },
    { t: "Review and scale", d: "Monthly reviews on pipeline, revenue and cost. We double down on what works and cut what does not." },
  ],
  proof: { title: "Growth I have led as a CMO.", slugs: ["lukka-unicorn", "tiffany-nftiff", "newkadena", "uscellular-psa"] },
  faqs: [
    { q: "What does a fractional CMO do?", a: "A fractional CMO is a senior marketing executive who leads your marketing part time. I own the strategy, build and lead the team, put the right tools and AI systems in place and report on pipeline, revenue and cost, at a fraction of the cost of a full time executive." },
    { q: "When should a company hire a fractional CMO instead of a full time CMO?", a: "When you need senior strategy and leadership but cannot yet justify a full time executive salary. It is also the fastest way to get a plan, a team and real reporting in place before you make a full time hire." },
    { q: "How much time does a fractional CMO spend with my company?", a: "It depends on your stage and goals. Most engagements are a set number of hours each month with a clear monthly cap, scaling up around launches and funding rounds and down once the engine is running." },
    { q: "How does an engagement start?", a: "With a paid strategy session. We define your goals and where marketing stands today, then choose the model that fits, a defined project, ongoing fractional CMO leadership or advisory time." },
    { q: "What industries do you work with?", a: "Technology, SaaS, fintech, blockchain and Web3, financial services and growing small businesses. My background also includes Fortune 500 brands like Tiffany & Co., AT&T, H&R Block and United Airlines." },
    { q: "Do you only work with companies in Chicago?", a: "No. I am based in Chicago and work with clients across the United States, remotely or on site." },
  ],
  related: [
    { href: "/ai-marketing-systems", label: "AI marketing systems" },
    { href: "/fintech-marketing", label: "Fintech and Web3 marketing" },
    { href: "/experience", label: "Full executive experience" },
  ],
  formIntro: "Tell me where your marketing stands today, what you need it to deliver and when. If it looks like a fit, we will set up a call.",
};

export const metadata: Metadata = {
  title: "Fractional CMO in Chicago",
  description: "Hire a Chicago fractional CMO with 25+ years of experience. Michael Herron sets the strategy, builds the team and AI systems, and ties every dollar to revenue.",
  alternates: { canonical: s.path },
  openGraph: { url: s.path, title: "Fractional CMO in Chicago | Michael Herron", description: "Executive marketing leadership without the full time salary, from strategy to the systems that carry it out.", images: ["/og-mherron-v2.jpg"] },
};

export default function Page() {
  return <ServicePage s={s} />;
}
