export type Job = {
  id: string;
  company: string;
  role: string;
  period: string;
  tagline: string;
  achievements: string[];
};

// Source: Mike Herron Resume 2027
export const jobs: Job[] = [
  {
    id: "herron-llc",
    company: "Michael Herron LLC",
    role: "Founder and Principal",
    period: "Nov 2025 to Present",
    tagline: "Fractional marketing leadership and AI marketing systems | Chicago, IL (Remote)",
    achievements: [
      "Designed and built a nine agent AI marketing system for a boutique financial services firm covering brand governance, executive and company voice, content strategy, website management, search and AI answer optimization, performance reporting and video production. Replaced a four person freelance team with one coordinator, cutting production cost by about 80% while increasing output and launching a new LinkedIn channel.",
      "Within 60 days of launch, leads were running 3x the monthly average, Google impressions grew 4x, blog traffic rose 3.2x, engaged visits from AI assistants grew 5x, and site performance improved from a C to an A grade (mobile PageSpeed 68 to 94, desktop 80 to 100).",
      "Used AI as the full engineering team to diagnose and rebuild the Shopify storefront of a 46 year old family owned auto parts retailer with about 4,800 products in five weeks. Traced dozens of reported bugs to a single root cause, automated 538 product collections so new inventory files itself, removed a hidden Google penalty risk from every product page, doubled SEO coverage across collections, automated inventory and returns, connected the store to eBay and Facebook Marketplace, and identified about $26K a year in platform and app savings. Within 60 days, conversions rose nearly 40%, returns fell nearly 45% and sales grew 14%.",
      "Completed projects for nine additional organizations across fintech, recruiting, payments, medical technology, premium food, youth sports, athletic training and local business, ranging from naming and rebrands to full builds covering brand strategy, content, lead generation and marketing automation.",
    ],
  },
  {
    id: "kadena",
    company: "Kadena",
    role: "Chief Marketing Officer",
    period: "Sept 2023 to Oct 2025",
    tagline: "Blockchain infrastructure for developers and institutions | New York, NY (Remote)",
    achievements: [
      "Designed and deployed an AI support and knowledge system trained on company content, brand guidelines and technical documentation, reducing the community team from four people to one and a half and redirecting over $200K a year into loyalty and user generated content programs. Extended it to developers, cutting developer relations support from about 11 hours a week to under 3 hours a month.",
      "Built AI tools that pressure tested positioning against three core audiences before launch and automated brand compliance review for both internal and community created content.",
      "Built the marketing organization from the ground up to a 10 person team across demand generation, product marketing, brand, content and community, and led a complete company rebrand for institutional and developer audiences.",
      "Led go to market for the Chainweb EVM launch, coordinating 75+ partner companies and reaching 8,000+ testnet users and 1,000+ deployed smart contracts within three months.",
      "Negotiated and activated a multi year partnership with the Croatian National Football Federation that drove 200K+ new user activations, grew community engagement 200%+ at rates 6x the industry benchmark, and scaled full funnel paid media 400% to drive developer and partner lead generation.",
    ],
  },
  {
    id: "chain",
    company: "Chain Global",
    role: "Chief Marketing Officer",
    period: "May 2022 to Sept 2023",
    tagline: "Blockchain technology company running digital asset programs for global brands | Chicago, IL (Remote)",
    achievements: [
      "Led marketing and sales planning for the Tiffany and Co. NFTiff launch, the brand's first digital collectible, which sold out all 250 passes in about 20 minutes, generated about $12.5M and earned global coverage across luxury, technology and mainstream media.",
      "Built and led the marketing organization across brand, PR, events and partnerships, and negotiated sponsorships with the New England Patriots, Miami Heat and New England Revolution. Relationships built through the Patriots partnership helped close the Tiffany and Co. deal.",
    ],
  },
  {
    id: "lukka",
    company: "Lukka",
    role: "Global Head of Marketing",
    period: "Aug 2020 to May 2022",
    tagline: "Enterprise data and software for financial institutions | New York, NY (Remote)",
    achievements: [
      "Joined as the first real marketing leader when the business was under $1M ARR and investors were weighing a shutdown. Shut off paid media, rebuilt positioning around trust and credibility, and grew inbound leads 6x while landing 30+ enterprise clients including State Street and S&P.",
      "Partnered with the CEO on the investment narrative across three funding rounds totaling about $178M, as the valuation grew from $200M to over $1.3B in ten months.",
      "Scaled the marketing team from 1 to 16 in 12 months, secured a Bloomberg Terminal integration that validated the category with institutional buyers, and negotiated a multi year Formula E title sponsorship to support international expansion.",
    ],
  },
  {
    id: "fusion92",
    company: "Fusion92",
    role: "Group Account Director and Head of Accounts",
    period: "June 2019 to Aug 2020",
    tagline: "Marketing agency serving Fortune 500 clients | Chicago, IL",
    achievements: [
      "Led a $16M+ annual client portfolio including H&R Block, AT&T and Zurich. Stepped in as client lead to retain H&R Block, a $3M to $4M a year account in a relationship spanning 19 tax seasons and over $100M in software sales, securing several more seasons of revenue.",
      "Led the Rivers Casino brand launch from positioning and creative through go to market, growing it into an ongoing digital and paid media account.",
    ],
  },
  {
    id: "mcs",
    company: "MCS Consulting",
    role: "Head of Marketing",
    period: "Nov 2017 to June 2019",
    tagline: "Digital marketing consultancy serving global enterprise clients | Chicago, IL (Remote)",
    achievements: [
      "Launched MileagePlusGolf.com for United Airlines, unlocking $800K in private investment and beating pre launch sales goals by 230% at an 8 to 1 return on ad spend.",
      "Managed a 7M+ opt in CRM database for United, Choice Hotels and Mastercard programs, lifting click through 62.5% and open rates 57% through segmentation and personalization.",
    ],
  },
  {
    id: "uscc",
    company: "U.S. Cellular",
    role: "Senior Manager, Digital and Social Media",
    period: "Dec 2013 to Nov 2017",
    tagline: "One of the largest wireless providers in the United States | Chicago, IL",
    achievements: [
      "Directed national digital, social and brand programs with a $20M+ annual budget and an 11 person team, growing annual revenue 14% through new partner acquisition programs.",
      "Led the marketing mix analysis that moved budget from television to digital, then built an in house creative agency that saved over $2M in its first year while producing 200+ videos, 50M+ views and a 9 point lift in brand consideration.",
      "Produced a Webby Award honoree and a Cannes Lions shortlisted PSA, and ran sports and entertainment activations with MLB, NBA, NCAA, Lucasfilm and Disney.",
    ],
  },
  {
    id: "xfo",
    company: "XFO Mixed Martial Arts",
    role: "Partner",
    period: "Jan 2011 to May 2017",
    tagline: "One of the longest running regional MMA promotions in the United States | Midwest",
    achievements: [
      "Helped build XFO into the Midwest's leading MMA organization, a proving ground that sent more than 100 fighters to the UFC.",
      "Led attendee experience and audience growth marketing, raising regional visibility and lifting average event attendance by an estimated 30%.",
      "Grew sponsorship revenue through local and regional brand partnerships, securing six figure annual commitments.",
      "Grew ticket sales year over year with targeted promotion, fighter storytelling and market specific activations.",
      "Managed promotion, sponsorships and operations across more than a decade of live events, culminating in the UFC acquiring the full fight library for exclusive distribution on UFC Fight Pass.",
    ],
  },
];

export const earlier =
  "Influencer and community programs for the Solo Cup brand redesign, launch and brand marketing for 30+ golf destinations at KemperSports including Bandon Dunes and Chambers Bay, and founding Zero Friction, a patented golf tee business that created a new category, launched on the PGA Tour and grew into its own company.";

export const strengths = [
  "AI Marketing Systems and Agents",
  "Marketing Organization Design",
  "Revenue and Pipeline Growth",
  "Go to Market Strategy",
  "Brand Positioning",
  "SEO and AI Answer Optimization",
  "Partnerships",
  "Board Communication",
];

export const education = "Business Administration, Waubonsee College";
