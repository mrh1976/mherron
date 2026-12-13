/* Shared SEO, AEO and GEO helpers: site constants, JSON-LD entities and a renderer */
export const SITE = "https://mherron.com";
export const PERSON_ID = `${SITE}/#michael-herron`;
export const ORG_ID = `${SITE}/#michael-herron-llc`;

export const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Michael Herron",
  alternateName: "Mike Herron",
  url: SITE,
  image: `${SITE}/headshot2026.png`,
  jobTitle: "Fractional CMO and Marketing Executive",
  description:
    "Chicago based marketing executive and fractional CMO with 25+ years of experience. Former CMO at Kadena and Chain Global and Global Head of Marketing at Lukka. Builds AI powered marketing systems that grow revenue.",
  worksFor: { "@id": ORG_ID },
  address: { "@type": "PostalAddress", addressLocality: "Chicago", addressRegion: "IL", addressCountry: "US" },
  sameAs: ["https://www.linkedin.com/in/mherron54", "https://x.com/mherron54"],
  alumniOf: ["Kadena", "Chain Global", "Lukka", "Fusion92", "U.S. Cellular", "KemperSports", "Solo Cup Company"].map((name) => ({ "@type": "Organization", name })),
  knowsAbout: [
    "Fractional CMO",
    "AI marketing systems",
    "AI agents for marketing",
    "Brand strategy",
    "Go to market strategy",
    "Product launches",
    "Sports partnerships and sponsorship",
    "Fintech marketing",
    "Blockchain and Web3 marketing",
    "SaaS marketing",
    "SEO, AEO and GEO",
    "Marketing team building",
  ],
};

export const org = {
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: "Michael Herron LLC",
  url: SITE,
  image: `${SITE}/og-mherron-v2.jpg`,
  logo: `${SITE}/MH-logo.png`,
  founder: { "@id": PERSON_ID },
  description:
    "Fractional CMO, marketing consulting and AI marketing systems for technology, fintech, SaaS and blockchain companies and growing small businesses.",
  address: { "@type": "PostalAddress", addressLocality: "Chicago", addressRegion: "IL", addressCountry: "US" },
  areaServed: [{ "@type": "City", name: "Chicago" }, { "@type": "Country", name: "United States" }],
  knowsAbout: person.knowsAbout,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Marketing services",
    itemListElement: [
      { name: "Fractional CMO", url: `${SITE}/fractional-cmo` },
      { name: "AI marketing systems and automation", url: `${SITE}/ai-marketing-systems` },
      { name: "Fintech, crypto and Web3 marketing", url: `${SITE}/fintech-marketing` },
      { name: "Go to market and launches" },
      { name: "Brand and positioning" },
      { name: "Marketing team building" },
      { name: "Websites and content" },
      { name: "Marketing advisory" },
    ].map((sv) => ({ "@type": "Offer", itemOffered: { "@type": "Service", ...sv } })),
  },
};

export const website = {
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  url: SITE,
  name: "Michael Herron",
  publisher: { "@id": PERSON_ID },
  inLanguage: "en-US",
};

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const body = Array.isArray(data) ? { "@context": "https://schema.org", "@graph": data } : { "@context": "https://schema.org", ...data };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(body).replace(/</g, "\\u003c") }} />;
}

/** Trim to a search friendly length on a word boundary */
export function clip(text: string, max = 158) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:]$/, "") + "…";
}

export const faqs = [
  { q: "What does a fractional CMO do?", a: "A fractional CMO is a senior marketing executive who leads your marketing on a part time basis. I set the strategy, build or lead the team, put the right tools and AI systems in place and report on pipeline, revenue and cost, without the expense of a full time executive." },
  { q: "Who does Michael Herron work with?", a: "Technology, SaaS, fintech and blockchain companies, plus growing small businesses that want marketing tied directly to revenue. Past work spans four person startups to Fortune 500 brands like Tiffany & Co., AT&T, H&R Block and United Airlines." },
  { q: "How does an engagement start?", a: "Every engagement begins with a paid strategy session to define your goals. From there you choose the model that fits, a defined project, ongoing fractional CMO leadership or advisory time." },
  { q: "Do you build AI marketing systems?", a: "Yes. I design and build AI agents, knowledge bots, content engines and CRM automation myself. One nine agent system replaced a four person freelance team at about 80% lower cost and tripled leads within 60 days." },
  { q: "Where are you based?", a: "Chicago, Illinois. I work with clients across the United States, remotely and in person." },
  { q: "Are you open to full time marketing leadership roles?", a: "Yes, for the right CMO, VP of Marketing or Head of Marketing role. The experience page has the complete record." },
];
