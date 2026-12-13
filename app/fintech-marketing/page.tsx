import type { Metadata } from "next";
import ServicePage, { type ServiceData } from "../_service/ServicePage";

const s: ServiceData = {
  path: "/fintech-marketing",
  name: "Fintech and Web3 Marketing",
  serviceType: "Fintech, crypto and Web3 marketing leadership",
  eyebrow: "Fintech, crypto and Web3",
  h1: { white: "Fintech and Web3 marketing", gold: "built on trust." },
  lede:
    "Selling to banks, asset managers and developers takes credibility, not hype. I have led marketing as a CMO for fintech and blockchain companies, helped take a crypto data company from near shutdown to a $1.3B valuation and repositioned a global blockchain for institutional finance.",
  stats: [
    { v: "~$178M", l: "Raised across three funding rounds" },
    { v: "$1.3B+", l: "Valuation reached in ten months" },
    { v: "30+", l: "Enterprise clients, including State Street and S&P" },
    { v: "75+", l: "Partners coordinated for a single launch" },
  ],
  fit: {
    title: "Built for companies that sell trust.",
    items: [
      "You sell to institutions, and your brand still reads like a retail crypto project.",
      "A funding round is coming and the growth story needs to hold up in the room.",
      "You are launching a product, network or protocol and need partners lined up before day one.",
      "Your developer community is growing faster than your team can support it.",
      "You need sponsorships and partnerships that open doors with buyers, not just impressions.",
    ],
  },
  offer: {
    title: "Marketing for regulated, technical and skeptical buyers.",
    intro:
      "Financial buyers move slowly and trust is everything. I build positioning, launches and teams that earn credibility with compliance teams, enterprise buyers, developers and investors.",
    items: [
      { t: "Positioning for institutions", d: "Messaging built around trust and credibility, so compliance teams, CFOs and enterprise buyers take you seriously." },
      { t: "Investor and board narrative", d: "The growth story behind your raise, built alongside the CEO and backed by real pipeline." },
      { t: "Launches that land", d: "Product and network launches with partners, testnets and ecosystems lined up before day one." },
      { t: "Developer and community growth", d: "Launch programs, documentation driven content and AI support that grow and keep a developer ecosystem." },
      { t: "Partnerships and sponsorships", d: "Sports and brand partnerships that work as sales tools, from the NFL and NBA to Formula E and international football." },
      { t: "Rebrands", d: "Brands that move a company from retail hype to institutional credibility, with guidelines and systems the team can keep using." },
    ],
  },
  steps: [
    { t: "Strategy session", d: "We define the audience that matters most, the goal behind it and where the brand stands with them today." },
    { t: "Position for trust", d: "Messaging and proof for each audience, from institutions and developers to investors and retail." },
    { t: "Launch and partner", d: "Launches, partnerships and content that put that position in front of buyers." },
    { t: "Prove the pipeline", d: "Reporting on enterprise pipeline, adoption and cost, so the story holds up in the boardroom." },
  ],
  proof: { title: "Fintech and Web3 work I have led.", slugs: ["lukka-unicorn", "newkadena", "chainweb-evm", "tiffany-nftiff"] },
  faqs: [
    { q: "Why hire a fintech marketing specialist?", a: "Financial buyers move slowly and trust is everything. A marketer who has sold to institutions like State Street and S&P knows how to earn credibility, work within compliance and tie marketing to enterprise pipeline." },
    { q: "Do you work with crypto and Web3 companies?", a: "Yes. I have led marketing for blockchain infrastructure, crypto data and digital asset companies, including protocol launches, rebrands, developer ecosystems and global partnerships." },
    { q: "Can you help with a funding round?", a: "Yes. At Lukka I partnered with the CEO on the investment narrative across three funding rounds totaling about $178M as the valuation grew from $200M to over $1.3B in ten months." },
    { q: "How do you balance institutional, developer and retail audiences?", a: "By giving each audience its own message and proof. The #NewKadena rebrand moved the brand from a retail only focus to three audiences, traditional finance, developers and retail, under one identity." },
    { q: "Can you lead marketing on a fractional basis?", a: "Yes. Most fintech and Web3 clients start with a paid strategy session, then choose a defined project, ongoing fractional CMO leadership or advisory time." },
  ],
  related: [
    { href: "/fractional-cmo", label: "Fractional CMO" },
    { href: "/ai-marketing-systems", label: "AI marketing systems" },
    { href: "/work/sports-partnerships", label: "Sports partnerships" },
  ],
  formIntro: "Tell me what you are building, who you need to win over and what is coming next, whether that is a launch, a rebrand or a raise.",
};

export const metadata: Metadata = {
  title: "Fintech, Crypto and Web3 Marketing Leadership",
  description: "Fractional CMO and marketing leadership for fintech, crypto and Web3 companies, from the marketing leader behind Lukka's growth to a $1.3B valuation.",
  alternates: { canonical: s.path },
  openGraph: { url: s.path, title: "Fintech and Web3 Marketing | Michael Herron", description: "Positioning, launches and growth for fintech and Web3 companies that sell to institutions.", images: ["/og-mherron-v2.jpg"] },
};

export default function Page() {
  return <ServicePage s={s} />;
}
