import { projects } from "@/content/projectsData";

export type Stat = { v: string; l: string };
export type Step = { t: string; d: string };

export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  client: string;
  role: string;
  period: string;
  result: string; // one line headline result
  thumb: string;
  hero?: string;
  services: string[];
  stats: Stat[];
  overview: string[];
  challenge?: string;
  approach?: Step[];
  outcomes?: string[];
  gallery: string[];
  videos: string[];
  related?: { slug: string; label: string }[];
  /** Sections that currently hold placeholder copy and need real content */
  filler?: string[];
};

const byId = (id: string) => projects.find((p) => p.id === id)!;

/* ---------- The six selected work case studies ---------- */
export const featured: CaseStudy[] = [
  {
    slug: "tiffany-nftiff",
    title: "Tiffany & Co. NFTiff",
    category: "Luxury & Web3",
    client: "Tiffany & Co. with Yuga Labs",
    role: "Chief Marketing Officer, Chain",
    period: "2022",
    result: "Sold out in under 15 minutes",
    thumb: "/images/nftiff-tmb.webp",
    hero: "/images/tiffanynftiff-hero.png",
    services: ["Launch strategy", "Partnership", "Press and PR", "Community"],
    stats: [
      { v: "$12.5M+", l: "Revenue at launch" },
      { v: "<15 min", l: "To sell out" },
      { v: "250", l: "Limited edition passes" },
      { v: "7", l: "Tier one press outlets" },
    ],
    overview: [
      "NFTiff was Tiffany & Co.'s first Web3 initiative, built in collaboration with Yuga Labs and the CryptoPunks community. 250 limited edition digital passes let CryptoPunk holders convert their NFTs into custom luxury pendants.",
      "The passes sold out in minutes and generated more than $12.5 million in revenue at launch. Coverage ran across Forbes, Bloomberg, The Wall Street Journal, WWD, Vogue Business, CoinDesk and The New York Times, and the project became a reference point for how legacy luxury brands can enter Web3 while protecting craftsmanship and brand equity.",
    ],
    challenge:
      "Bring a heritage luxury house into Web3 without cheapening the brand or alienating a community that is quick to spot anything inauthentic.",
    approach: [
      { t: "Align the partners", d: "Get a luxury house, an NFT pioneer and a passionate community pulling toward one clear idea and one launch date." },
      { t: "Design the launch mechanics", d: "Limited supply, a clear redemption path and a product worth owning, so scarcity felt earned rather than manufactured." },
      { t: "Lead the story across press and community", d: "Seed coverage in luxury, technology and financial media while the community carried the moment on its own channels." },
    ],
    outcomes: [
      "Sold out in under 15 minutes",
      "More than $12.5 million in revenue at launch",
      "Global coverage across luxury, tech and financial media",
    ],
    gallery: [],
    videos: byId("tiffany-nftiff").videos,
    filler: ["challenge", "approach"],
  },
  {
    slug: "lukka-unicorn",
    title: "Lukka: Turnaround and Unicorn Valuation",
    category: "Turnaround & Growth",
    client: "Lukka",
    role: "Global Head of Marketing",
    period: "2020 to 2022",
    result: "From near shutdown to a $1.3B valuation",
    thumb: "/images/lukka-tmb.webp",
    hero: "/images/lukkaunicorn-hero.png",
    services: ["Positioning", "Go to market", "Team building", "Investor marketing"],
    stats: [
      { v: "$12M → $1.35B", l: "Valuation" },
      { v: "$200M+", l: "Capital raised" },
      { v: "2 → 16", l: "Marketing team in one year" },
      { v: "100+", l: "Standardized processes built" },
    ],
    overview: [
      "When I joined Lukka, the company had just gone through a CEO transition and was preparing for its next phase of growth and funding. Working closely with the CEO, I led the marketing and positioning that supported more than $200 million in capital raised and helped establish Lukka as a unicorn with a $1.35 billion valuation.",
      "The effort brought together institutional partners including Marshall Wace, S&P, CPA.com, State Street, Liberty City Ventures and Soros, reinforcing Lukka's credibility as the institutional standard for crypto data.",
    ],
    challenge:
      "A company in transition needed a story investors, institutions and new hires could all believe in, and a marketing engine that did not yet exist.",
    approach: [
      { t: "Build the first real brand and go to market", d: "Positioning, messaging and segmentation that explained a highly technical product to institutional buyers." },
      { t: "Scale the team and the system", d: "Grew marketing from 2 people to 16 in a year and put more than 100 standardized processes in place." },
      { t: "Make credibility visible", d: "Used institutional partners and a multi year Formula E sponsorship to show scale and support international expansion." },
    ],
    outcomes: [
      "Unicorn valuation of $1.35 billion",
      "More than $200 million in capital raised",
      "An executive team seat through multiple funding rounds",
    ],
    gallery: [],
    videos: byId("lukka-unicorn").videos,
    related: [{ slug: "lukka-driven-by-data", label: "Driven by Data, the Formula E campaign" }],
    filler: ["challenge"],
  },
  {
    slug: "sports-partnerships",
    title: "Sports Partnerships",
    category: "Sports Partnership",
    client: "New England Patriots, Miami Heat and Croatian National Football Team",
    role: "Chief Marketing Officer, Chain and Kadena",
    period: "2022 to 2025",
    result: "Patriots, Miami Heat and Croatian Football",
    thumb: "/images/pats-tmb.webp",
    hero: "/images/newenglandpatriots-hero.png",
    services: ["Partnership negotiation", "Activation", "Content", "Community"],
    stats: [
      { v: "3", l: "Major sports partnerships" },
      { v: "2", l: "Companies, one playbook" },
      { v: "World Cup", l: "Visibility and jersey placement" },
    ],
    overview: [
      "At Chain I negotiated and activated partnerships with the New England Patriots and the Miami Heat. At Kadena I made the company an official partner of the Croatian Men's National Football Team, with jersey placement, World Cup visibility and mobile first fan campaigns.",
      "Each partnership was built to go past a logo on a banner: branded content, stadium presence, community programs and fan moments that connected blockchain technology to franchises people already love.",
    ],
    challenge:
      "Technology brands that few fans understand need to earn attention in places where attention is expensive and loyalty is already spoken for.",
    approach: [
      { t: "Pick partners that fit the story", d: "Franchises with reach, community roots and room for a technology brand to show up meaningfully." },
      { t: "Activate across digital and live", d: "Announcement content, in venue presence, giveaways and campaigns that drove real fan actions, including app downloads." },
      { t: "Give back locally", d: "With the Heat, programs supporting local schools and STEM brought students and families into the experience." },
    ],
    outcomes: [
      "Official partner of the New England Patriots, Miami Heat and Croatian national team",
      "Jersey placement and World Cup visibility",
      "Community programs supporting local schools and STEM",
    ],
    gallery: [
      "/images/chain1.gif",
      "/images/chainheat1.gif",
      "/images/croatia1.gif",
      "/images/chain2.webp",
      "/images/chainheat2.webp",
      "/images/croatia2.webp",
    ],
    videos: [...byId("new-england-patriots").videos, ...byId("miami-heat").videos, ...byId("croatian-football").videos].slice(0, 6),
    related: [
      { slug: "new-england-patriots", label: "New England Patriots" },
      { slug: "miami-heat", label: "Miami Heat" },
      { slug: "croatian-football", label: "Croatian Men's National Football Team" },
    ],
    filler: ["challenge", "approach"],
  },
  {
    slug: "zero-friction-golf-tees",
    title: "Zero Friction Golf Tees",
    category: "Inventor & Brand Builder",
    client: "Zero Friction",
    role: "Inventor and brand builder",
    period: "Placeholder",
    result: "$200K to $8M in profit in two years",
    thumb: "/images/zero-friction-tmb.webp",
    hero: "/images/zero-friction-tmb.webp",
    services: ["Product", "Brand", "Retail and e-commerce", "Growth"],
    stats: [{ v: "$200K → $8M", l: "Profit in two years" }],
    overview: [
      "Placeholder: the story of how a better golf tee became a real business. Zero Friction took profit from $200K to $8M in two years.",
      "Placeholder: add the origin of the product, what made it different on the course and how it reached retail shelves and online buyers.",
    ],
    challenge:
      "Placeholder: a crowded, commodity category where the product looks like every other tee on the rack and shelf space is hard to win.",
    approach: [
      { t: "Placeholder: invent the difference", d: "What the product does better and how that was proven to players and retail buyers." },
      { t: "Placeholder: build the brand", d: "Packaging, naming and story that made a small product feel like a premium one." },
      { t: "Placeholder: open the channels", d: "Retail, distribution and direct sales that took the business from $200K to $8M in profit." },
    ],
    outcomes: ["$200K to $8M in profit in two years", "Placeholder: retail and distribution wins", "Placeholder: awards or press"],
    gallery: [],
    videos: [],
    filler: ["overview", "challenge", "approach", "outcomes", "period", "stats", "gallery"],
  },
  {
    slug: "newkadena",
    title: "#NewKadena",
    category: "Brand & Identity",
    client: "Kadena",
    role: "Chief Marketing Officer",
    period: "2023 to 2025",
    result: "A full rebrand of a global blockchain platform",
    thumb: "/images/newkadena-tmb.webp",
    hero: "/images/newkadena-hero.png",
    services: ["Brand identity", "Website", "Messaging and positioning", "Campaign"],
    stats: [],
    overview: [
      "#NewKadena was a full rebrand and relaunch of the platform, built to reset how the community and the market understood Kadena's vision, technology and future. It covered a new logo and visual identity, a brand system, a website redesign, a messaging and positioning framework and refined ICPs.",
      "The campaign launched with a deliberate moment of disruption. Parts of the website began to glitch, signaling change before it was explained. That visual language carried across social channels, including individual profile imagery and coordinated community participation.",
      "The result was immediate attention, widespread discussion and strong organic reach. The momentum went past awareness: Kadena's token price broke out of its usual correlation with BTC and ETH, showing how a brand led narrative can shape perception, engagement and market behavior.",
    ],
    challenge:
      "Reposition a platform for institutional trust and developer adoption, and bring a skeptical community along instead of announcing a new look at them.",
    approach: [
      { t: "Reset the story", d: "A new positioning and messaging framework, sharper ICPs and a fundamentally new way of thinking about the Kadena brand." },
      { t: "Build the identity", d: "New logo, visual identity, brand system and a redesigned website that worked together." },
      { t: "Launch with disruption", d: "Glitching site elements and coordinated profile takeovers made the change feel like an event the community took part in." },
    ],
    outcomes: [
      "Immediate attention and widespread community discussion",
      "Strong organic reach across social channels",
      "Token price broke from its typical correlation with BTC and ETH",
    ],
    gallery: byId("newkadena").images.slice(1),
    videos: byId("newkadena").videos,
    related: [{ slug: "chainweb-evm", label: "Chainweb EVM launch" }],
    filler: ["challenge", "approach"],
  },
  {
    slug: "uscellular-psa",
    title: "U.S. Cellular: Distracted Driving PSA",
    category: "Efficiency",
    client: "U.S. Cellular with MullenLowe",
    role: "Senior Manager, Digital and Social Media",
    period: "2013 to 2017",
    result: "Over $2M saved in year one",
    thumb: "/images/uscc-tmb.webp",
    hero: "/images/uscellularpsa-hero.png",
    services: ["Creative direction", "Video", "Public service", "Digital and social"],
    stats: [
      { v: "7x", l: "More likely to crash while texting than driving impaired (NHTSA)" },
      { v: "Cannes Lions", l: "Shortlisted" },
      { v: "Donated", l: "To the Roadside Safety Alliance" },
    ],
    overview: [
      "An NHTSA statistic showing drivers are seven times more likely to crash while texting than while driving under the influence became the creative spark for this distracted driving PSA. It was developed while I was at U.S. Cellular, with our partners at MullenLowe.",
      "The campaign sparked national conversation, was shortlisted for a Cannes Lions award and was ultimately donated to the Roadside Safety Alliance for broader public impact.",
    ],
    challenge:
      "Get people to take a danger they already know about seriously, in a format they would actually watch and share.",
    approach: [
      { t: "Start with one hard fact", d: "A single NHTSA statistic anchored the idea so the message could not be argued with." },
      { t: "Make it watchable", d: "Creative developed with MullenLowe to land emotionally and travel on its own across digital and social." },
      { t: "Give it away", d: "Donating the work to the Roadside Safety Alliance extended its reach well past one carrier's customers." },
    ],
    outcomes: [
      "Sparked national conversation",
      "Shortlisted for a Cannes Lions award",
      "Donated to the Roadside Safety Alliance",
    ],
    gallery: [],
    videos: byId("uscellular-psa").videos,
    related: [{ slug: "uscellular-activations", label: "U.S. Cellular brand activations" }],
    filler: ["challenge", "approach", "the '$2M saved in year one' result on the homepage tile is not yet explained on this page"],
  },
];

/* ---------- Everything else, generated from existing project data ---------- */
const extraStats: Record<string, Stat[]> = {
  "chainweb-evm": [
    { v: "70+", l: "Development partners in 90 days" },
    { v: "50K+", l: "Transactions" },
    { v: "7,500+", l: "Users onboarded" },
    { v: "1,000+", l: "Smart contracts deployed" },
  ],
  hrblock: [
    { v: "19", l: "Tax seasons" },
    { v: "45M+", l: "Software products distributed" },
    { v: "$100Ms", l: "In revenue" },
  ],
  "lukka-driven-by-data": [{ v: "Year 1", l: "Profitable in its first season" }],
};

const extraMeta: Record<string, { category: string; result: string; role: string; period: string; services: string[] }> = {
  "chainweb-evm": { category: "Product Launch", result: "70+ development partners in the first 90 days", role: "Chief Marketing Officer, Kadena", period: "2023 to 2025", services: ["Product launch", "Partnerships", "Teaser campaign"] },
  "croatian-football": { category: "Sports Partnership", result: "Official partner of Croatia's national team", role: "Chief Marketing Officer, Kadena", period: "2023 to 2025", services: ["Partnership", "Mobile campaign", "Content"] },
  "chain-wallet": { category: "Product Launch", result: "A self custody wallet built around clarity and trust", role: "Chief Marketing Officer, Chain", period: "2022 to 2023", services: ["Positioning", "UX direction", "Go to market"] },
  "miami-heat": { category: "Sports Partnership", result: "A partnership that put local schools first", role: "Chief Marketing Officer, Chain", period: "2022 to 2023", services: ["Partnership", "Community", "In game content"] },
  "new-england-patriots": { category: "Sports Partnership", result: "Blockchain meets one of sports' biggest franchises", role: "Chief Marketing Officer, Chain", period: "2022 to 2023", services: ["Partnership", "Stadium presence", "Content"] },
  "lukka-driven-by-data": { category: "Partnership", result: "Profitable in its first season", role: "Global Head of Marketing, Lukka", period: "2020 to 2022", services: ["Sponsorship", "Campaign", "Lead generation"] },
  hrblock: { category: "Retail & E-Commerce", result: "19 tax seasons and 45M+ products distributed", role: "Group Account Director, Fusion92", period: "2019 to 2020", services: ["Strategy", "Retail", "Product innovation"] },
  "uscellular-activations": { category: "Brand Content", result: "Content that made a carrier feel local", role: "Senior Manager, Digital and Social Media", period: "2013 to 2017", services: ["Content", "Activations", "360 video"] },
};

const featuredSlugs = new Set(featured.map((f) => f.slug));
const folded = new Set(["tiffany-nftiff", "lukka-unicorn", "newkadena", "uscellular-psa"]);

export const more: CaseStudy[] = projects
  .filter((p) => !folded.has(p.id) && !featuredSlugs.has(p.id))
  .map((p) => {
    const m = extraMeta[p.id];
    return {
      slug: p.id,
      title: p.title,
      category: m?.category ?? p.company,
      client: p.company,
      role: m?.role ?? "",
      period: m?.period ?? "",
      result: m?.result ?? "",
      thumb: p.thumbnail,
      hero: p.images[0],
      services: m?.services ?? [],
      stats: extraStats[p.id] ?? [],
      overview: p.description.split(/(?<=\.)\s+(?=[A-Z])/).reduce<string[]>((acc, s, i) => {
        if (i % 3 === 0) acc.push(s);
        else acc[acc.length - 1] += " " + s;
        return acc;
      }, []),
      gallery: p.images.slice(1),
      videos: p.videos,
    } satisfies CaseStudy;
  });

export const allCaseStudies: CaseStudy[] = [...featured, ...more];

export const getCaseStudy = (slug: string) => allCaseStudies.find((c) => c.slug === slug);
