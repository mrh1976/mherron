import type { Metadata } from "next";
import ServicePage, { type ServiceData } from "../_service/ServicePage";

const s: ServiceData = {
  path: "/ai-marketing-systems",
  name: "AI Marketing Systems",
  serviceType: "AI marketing consulting and AI agent development",
  eyebrow: "AI marketing systems",
  h1: { white: "AI marketing systems", gold: "that do real work." },
  lede:
    "I design and build AI agents, knowledge systems, content engines and automations that run inside real businesses. They take cost out, give your team hours back and grow pipeline, with a person in the loop checking the work and making the calls.",
  stats: [
    { v: "3x", l: "Leads in 60 days" },
    { v: "~80%", l: "Lower production cost" },
    { v: "5x", l: "Visits from AI assistants" },
    { v: "3.2x", l: "Blog traffic growth" },
  ],
  fit: {
    title: "Where AI pays back fastest.",
    items: [
      "Your team spends hours every week on content, reporting and updates that follow the same pattern.",
      "You are paying freelancers or agencies for repeatable production work.",
      "Customers and partners keep asking the same questions your docs already answer.",
      "Your website is not showing up in Google, ChatGPT or Perplexity answers.",
      "You have tried AI tools, but nothing is connected and nobody owns the results.",
    ],
  },
  offer: {
    title: "Systems I design and build.",
    intro:
      "Not a slide about what AI could do. I build the system myself, connect it to your content, data and tools, and train your team to run it.",
    items: [
      { t: "AI agent marketing teams", d: "A coordinated team of AI agents covering brand review, content strategy, website updates, search reporting and video, managed by a single coordinator." },
      { t: "Knowledge and support assistants", d: "Assistants trained on your content, brand guidelines and documentation, deployed where your customers and team already work." },
      { t: "Content engines", d: "Scripted calendars, AI voice and video and scheduled publishing that turn real customer wins into a steady stream of content." },
      { t: "SEO, AEO and GEO", d: "Websites and content structured to rank on Google and to be found and cited by ChatGPT, Perplexity, Claude and Google AI answers." },
      { t: "CRM and workflow automation", d: "Lead capture, segmentation, follow up email and SMS and reporting that run without manual work." },
      { t: "AI powered site and store rebuilds", d: "AI as the engineering team to diagnose, fix and rebuild websites and Shopify stores in weeks instead of months." },
    ],
  },
  results: {
    title: "Running inside real businesses today.",
    items: [
      { v: "3x", vl: "Leads in 60 days", who: "Boutique financial services firm", t: "A nine agent AI marketing team", d: "Nine agents now cover brand governance, executive voice, content, the website, search and AI answer optimization, reporting and video. One coordinator does the work of a four person freelance team at roughly 80% lower cost, while Google impressions grew 4x and blog traffic grew 3.2x." },
      { v: "+40%", vl: "Conversions in 60 days", who: "46 year old auto parts retailer", t: "AI as the engineering team", d: "AI diagnosed and rebuilt a Shopify store with thousands of products, automated inventory updates and returns and prepared it for agentic commerce. Within 60 days conversions rose nearly 40%, returns fell nearly 45% and sales grew 14%." },
      { v: "1", vl: "Person running the engine", who: "GetSorted Autos", t: "An AI content engine for a small business", d: "An animated spokesperson with an AI voice, a scripted content calendar, scheduled posting across four platforms and a Reddit monitoring dashboard turn real client deals into new posts and videos every week." },
    ],
    note: "AI does not replace judgment. Every system I build keeps a person in the loop who checks the work, owns the voice and makes the calls. The agents handle the volume. People still do the thinking.",
  },
  steps: [
    { t: "Find the work", d: "We map where the hours and money go today and pick the workflows where AI will pay back fastest." },
    { t: "Design the system", d: "Agents, data, guardrails and the human checkpoints that keep quality and voice on brand." },
    { t: "Build and launch", d: "I build it myself, test it on real work and train your team to run it." },
    { t: "Measure and expand", d: "We track hours saved, cost and pipeline, then add agents where the numbers say to." },
  ],
  proof: { title: "More work behind the systems.", slugs: ["lukka-unicorn", "chainweb-evm", "newkadena", "uscellular-psa"] },
  faqs: [
    { q: "What is an AI marketing system?", a: "A set of AI agents and automations, connected to your content, data and tools, that handles repeatable marketing work like content production, reporting, brand review and lead follow up. People set the direction and approve the output. The system handles the volume." },
    { q: "Will AI replace my marketing team?", a: "No. It replaces repetitive work, not judgment. The best results come from a small team that uses AI to do the work of a much larger one, with a person reviewing everything that goes out." },
    { q: "How long does it take to build?", a: "A focused first system is usually live in weeks, not months. Larger agent teams roll out in stages, so you see results along the way." },
    { q: "What are AEO and GEO?", a: "Answer engine optimization and generative engine optimization. They make your site and content easy for AI assistants like ChatGPT, Perplexity, Claude and Google AI answers to find, trust and cite, alongside classic SEO." },
    { q: "What tools do you use?", a: "Whatever fits the job and your stack, including large language models and AI agents, Google Search Console, CRM and email platforms, Shopify and AI voice and video tools like Riverside and Resemble AI." },
    { q: "Do I need a big budget?", a: "No. Some of the most useful systems I have built run on free or low cost tools. We start where the payback is fastest and grow from there." },
  ],
  related: [
    { href: "/fractional-cmo", label: "Fractional CMO" },
    { href: "/fintech-marketing", label: "Fintech and Web3 marketing" },
    { href: "/work", label: "Case studies" },
  ],
  formIntro: "Tell me where the hours and money go in your marketing today. If AI can take real cost out or grow pipeline, I will show you where to start.",
};

export const metadata: Metadata = {
  title: "AI Marketing Systems and AI Agents for Marketing",
  description: "Michael Herron designs and builds AI marketing systems, from AI agent teams to knowledge assistants and content engines, that cut cost and grow leads.",
  alternates: { canonical: s.path },
  openGraph: { url: s.path, title: "AI Marketing Systems | Michael Herron", description: "AI agents, knowledge systems and content engines that cut cost and grow pipeline, with a human in the loop.", images: ["/og-mherron-v2.jpg"] },
};

export default function Page() {
  return <ServicePage s={s} />;
}
