import { projects } from "@/content/projectsData";

export type Stat = { v: string; l: string };
export type Step = { t: string; d: string };
export type Chapter = {
  id: string;
  name: string;
  org: string; // who I did it at
  period: string;
  kicker: string; // one line summary
  stats: Stat[];
  story: string[];
  did: string[];
  result: string;
  links?: { label: string; url: string }[];
  images: string[];
  videos: string[];
};
export type PressItem = { outlet: string; headline: string; url: string; date: string; tier?: "top" };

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
  press?: PressItem[];
  chapters?: Chapter[];
  /** Sections that currently hold placeholder copy and need real content */
  filler?: string[];
};

const byId = (id: string) => projects.find((p) => p.id === id)!;

const sportsChapters: Chapter[] = [
  {
    id: "patriots",
    name: "New England Patriots and Revolution",
    org: "Chain Global",
    period: "2022",
    kicker: "A multi year partnership with Kraft Sports + Entertainment, and the relationship that helped close Tiffany.",
    stats: [
      { v: "Multi year", l: "Official Web3 and blockchain partner" },
      { v: "4", l: "Properties: Patriots, Revolution, Gillette Stadium, Patriot Place" },
      { v: "Tiffany", l: "Deal opened and closed through this relationship" },
    ],
    story: [
      "Chain was a blockchain company most fans had never heard of. The Kraft Group owns one of the most recognizable franchises in professional sports, along with the New England Revolution, Gillette Stadium and the Patriot Place retail and entertainment district.",
      "I negotiated the partnership with Kraft Sports + Entertainment and built the activation plan: premium brand storytelling, stadium presence and fan facing campaign moments that connected blockchain technology to the game day experience.",
    ],
    did: [
      "Negotiated a multi year deal that covered the Patriots, the Revolution, Gillette Stadium and Patriot Place under one agreement",
      "Produced branded content and announcement assets for digital and live environments",
      "Built stadium presence and fan campaigns that gave supporters something to do, not just something to see",
      "Used the relationship to help open and close the Tiffany & Co. deal",
    ],
    result: "A multi year partnership with one of the most recognizable franchises in sports, and the relationship behind the Tiffany deal.",
    links: [
      { label: "Chain announces multi year partnership with Kraft Sports + Entertainment", url: "https://finance.yahoo.com/news/chain-announces-multi-partnership-kraft-170100496.html" },
      { label: "Chain becomes official Web3 sponsor of the Patriots", url: "https://www.cryptotimes.io/chain-becomes-official-web3-sponsor-of-nfls-new-england-patriots/" },
      { label: "Revolution names Chain official blockchain and Web3 sponsor", url: "https://blockchain.news/news/new-england-revolution-teams-up-with-chain-as-official-blockchain-and-web3-sponsor" },
    ],
    images: ["/images/newenglandpatriots-hero.png", "/images/chain1.gif", "/images/chain2.webp", "/images/chain3.webp"],
    videos: byId("new-england-patriots").videos,
  },
  {
    id: "heat",
    name: "Miami Heat",
    org: "Chain Global",
    period: "2022",
    kicker: "An exclusive Web3 partnership built around the community, not just the arena.",
    stats: [
      { v: "Exclusive", l: "Web3 and blockchain infrastructure partner" },
      { v: "Oct 2022", l: "Partnership announced, a week after the Patriots" },
      { v: "STEM", l: "Local school programs at the center of the activation" },
    ],
    story: [
      "Chain became the Heat's exclusive Web3 and blockchain infrastructure partner, with its logo on the players' shooting shirts. The harder question was what the partnership would mean to people who never read a crypto headline.",
      "I built the program around the community. The Heat work blended sports marketing, local business engagement and charitable initiatives, with a focus on supporting local schools and STEM programs.",
    ],
    did: [
      "Launched with announcement content and in game content across the Heat's channels",
      "Ran in stadium jumbotron signage for ticket giveaways",
      "Brought students and families directly into the experience through school and STEM programs",
      "Connected the partnership to local business engagement and charitable initiatives",
    ],
    result: "A partnership that moved past visibility into real engagement at both the fan and community level.",
    links: [
      { label: "CoinDesk: Chain inks Web3 sponsorship deal with Miami Heat", url: "https://www.coindesk.com/web3/2022/10/31/blockchain-startup-chain-inks-web3-sponsorship-deal-with-miami-heat" },
    ],
    images: ["/images/miamiheat-hero.png", "/images/chainheat1.gif", "/images/chainheat2.webp", "/images/chainheat3.webp"],
    videos: byId("miami-heat").videos,
  },
  {
    id: "croatia",
    name: "Croatian National Football Team",
    org: "Kadena",
    period: "2025",
    kicker: "A multi year partnership that put a blockchain in front of a World Cup audience and moved the numbers that matter.",
    stats: [
      { v: "200K+", l: "New user activations" },
      { v: "200%+", l: "Community engagement growth, at 6x the industry benchmark" },
      { v: "400%", l: "Growth in full funnel paid media" },
    ],
    story: [
      "Croatia reached the World Cup final in 2018 and the semifinals in 2022, and its supporters are among the most passionate in football. Kadena wanted that audience, and the federation wanted new ways to serve its fans.",
      "As CMO I negotiated and activated the multi year partnership with the Croatian Football Federation. It ran through the 2026 World Cup and Euro 2028 cycle and was built around fan experience and team visibility, including the move of the federation's fan token onto Kadena.",
    ],
    did: [
      "Negotiated the partnership and its activation rights, including Kadena placement on the national team jerseys and World Cup visibility",
      "Built mobile first fan campaigns and launch assets that drove app downloads and new user activations",
      "Scaled full funnel paid media 400% to turn the audience into developer and partner leads",
      "Grew community engagement 200%+, at rates 6x the industry benchmark",
    ],
    result: "200K+ new user activations, and a sports partnership that fed the developer and partner pipeline.",
    links: [
      { label: "Inside World Football: Croatian FA looks to Kadena blockchain deal", url: "https://www.insideworldfootball.com/2025/02/12/croatian-fa-looks-kadena-blockchain-deal-upscale-fan-experience/" },
      { label: "Croatian Football Federation: HNS and Kadena prepare new fan experiences", url: "https://budiponosan.hns-cff.hr/en/news/28963/hns-and-kadena-prepare-new-world-cup-and-euro-fan-experiences-using-ai-and-blockchain" },
    ],
    images: ["/images/croatianfootball-hero.png", "/images/croatia1.gif", "/images/croatia2.webp"],
    videos: byId("croatian-football").videos,
  },
];

/* ---------- The six selected work case studies ---------- */
export const featured: CaseStudy[] = [
  {
    slug: "tiffany-nftiff",
    title: "Tiffany & Co. NFTiff",
    category: "Luxury & Web3",
    client: "Tiffany & Co., with Alexandre Arnault and his team",
    role: "Chief Marketing Officer, Chain Global",
    period: "2022",
    result: "Sold out in about 20 minutes",
    thumb: "/images/nftiff-tmb.webp",
    hero: "/images/tiffanynftiff-hero.png",
    services: ["Launch strategy", "Partnership", "Press and PR", "Community"],
    stats: [
      { v: "~$12.5M", l: "Revenue at launch" },
      { v: "~20 min", l: "To sell out all 250 passes" },
      { v: "250", l: "Limited edition passes" },
      { v: "1B+", l: "Organic impressions on the story" },
    ],
    overview: [
      "NFTiff was Tiffany & Co.'s first Web3 initiative, built in collaboration with Yuga Labs and the CryptoPunks community. 250 limited edition digital passes let CryptoPunk holders convert their NFTs into custom luxury pendants.",
      "I worked directly with Alexandre Arnault, Tiffany & Co. Executive Vice President, and his team, and led marketing and sales planning for the launch. All 250 passes sold out in about 20 minutes and generated about $12.5 million. Coverage ran across Forbes, Bloomberg, The Wall Street Journal, WWD, Vogue Business, CoinDesk and The New York Times, and the project became a reference point for how legacy luxury brands can enter Web3 while protecting craftsmanship and brand equity.",
    ],
    challenge:
      "Bring a heritage luxury house into Web3 without cheapening the brand or alienating a community that is quick to spot anything inauthentic.",
    approach: [
      { t: "Align the partners", d: "Get a luxury house, an NFT pioneer and a passionate community pulling toward one clear idea and one launch date." },
      { t: "Design the launch mechanics", d: "Limited supply, a clear redemption path and a product worth owning, so scarcity felt earned rather than manufactured." },
      { t: "Lead the story across press and community", d: "Seed coverage in luxury, technology and financial media while the community carried the moment on its own channels." },
    ],
    outcomes: [
      "All 250 passes sold out in about 20 minutes",
      "About $12.5 million in revenue at launch",
      "Over 1 billion organic impressions and global coverage across luxury, tech and financial media",
    ],
    gallery: [],
    videos: byId("tiffany-nftiff").videos,
    press: [
      { outlet: "CNN", headline: "Tiffany's sells out custom CryptoPunk 'NFTiff' pendants for $50,000 each", url: "https://www.cnn.com/style/article/tiffanys-cryptopunk-nft-pendants-trnd/index.html", date: "Aug 2022", tier: "top" },
      { outlet: "Forbes", headline: "Tiffany & Co Releases Those CryptoPunk Pendants And They Are Expensive, Here's All The Intel", url: "https://www.forbes.com/sites/stephaniehirschmiller/2022/08/01/tiffany--co-releases-those-cryptopunk-pendants/", date: "Aug 2022", tier: "top" },
      { outlet: "Forbes", headline: "Tiffany Turns NFTs Into Wearable Jewelry", url: "https://www.forbes.com/sites/walterloeb/2022/08/02/tiffany-turns-nfts-into-wearable-jewelry/", date: "Aug 2022" },
      { outlet: "Bloomberg", headline: "Cryptopunks NFTs lurk in Tiffany's little blue box", url: "https://www.bloomberg.com/news/newsletters/2022-08-02/cryptopunks-nfts-lurk-in-tiffany-s-little-blue-box", date: "Aug 2022", tier: "top" },
      { outlet: "The Wall Street Journal", headline: "Alexandre Arnault on Tiffany & Co. and LVMH", url: "https://www.wsj.com/articles/alexandre-arnault-interview-tiffany-co-lvmh-11644326619", date: "Feb 2022", tier: "top" },
      { outlet: "Vogue", headline: "Tiffany is turning Cryptopunks into pendants with NFTiff", url: "https://www.vogue.com/article/tiffany-is-turning-cryptopunks-into-pendants-with-nftiff", date: "Aug 2022", tier: "top" },
      { outlet: "Fortune", headline: "Tiffany's is using CryptoPunk NFTs to sell $50,000 diamond necklaces", url: "https://fortune.com/crypto/2022/08/01/cryptopunk-nfts-tiffanys-necklaces/", date: "Aug 2022", tier: "top" },
      { outlet: "WWD", headline: "Tiffany & Co. Launches NFTiff Service to Turn NFTs Into Wearable Jewelry", url: "https://wwd.com/accessories-news/jewelry/tiffany-nft-wearable-jewelry-nftiff-1235265456/", date: "Aug 2022", tier: "top" },
      { outlet: "CoinDesk", headline: "Jewelry Brand Tiffany and Co. Unveils $50K CryptoPunk Necklaces", url: "https://www.coindesk.com/business/2022/08/01/jewelry-brand-tiffany-and-co-unveils-50k-cryptopunk-necklaces", date: "Aug 2022", tier: "top" },
      { outlet: "TechCrunch", headline: "Tiffany and Gucci's dip into crypto is a balance of reputation and revenue", url: "https://techcrunch.com/2022/08/02/tiffany-and-guccis-dip-into-crypto-is-a-balance-of-reputation-and-revenue/", date: "Aug 2022", tier: "top" },
      { outlet: "Adweek", headline: "Tiffany & Co. Releases $50K Replicas of NFT Collectibles", url: "https://www.adweek.com/commerce/tiffany-co-releases-50k-necklace-replicas-of-nft-collectibles-which-naturally-are-nftiffs/", date: "Aug 2022" },
      { outlet: "New York Post", headline: "Tiffany & Co. will turn NFTs into $50K custom pendants", url: "https://nypost.com/2022/08/02/tiffany-co-will-turn-nfts-into-50k-custom-pendants/", date: "Aug 2022" },
      { outlet: "The Independent", headline: "Tiffany & Co is turning NFTs into bespoke $50,000 pendants", url: "https://www.the-independent.com/life-style/tiffany-and-co-pendant-nfts-cryptopunks-b2136142.html", date: "Aug 2022" },
      { outlet: "Yahoo Lifestyle", headline: "Tiffany & Co. Goes All in on Digital Collectibles With a Limited-Edition Line of CryptoPunk Pendants", url: "https://www.yahoo.com/lifestyle/tiffany-co-goes-digital-collectibles-200000991.html", date: "Aug 2022" },
      { outlet: "CNA Luxury", headline: "Tiffany & Co to turn NFTs into wearable jewellery, for US$48,700 a piece", url: "https://cnaluxury.channelnewsasia.com/obsessions/tiffany-and-co-nft-wearable-jewellery-nftiff-205831", date: "Aug 2022" },
      { outlet: "Harper's Bazaar Arabia", headline: "Tiffany & Co.'s First NFT Collection Sells Out In 20 Minutes", url: "https://www.harpersbazaararabia.com/fashion/watches-jewellery/tiffany-co-nft-collection", date: "Aug 2022" },
      { outlet: "V Magazine", headline: "Tiffany & Co. enters the metaverse with NFTiff service", url: "https://vmagazine.com/article/tiffany-co-enters-the-metaverse-with-nftiff-service/", date: "Aug 2022" },
      { outlet: "National Jeweler", headline: "Tiffany Introduces CryptoPunk NFT Pendants", url: "https://nationaljeweler.com/articles/11143-tiffany-introduces-cryptopunk-nft-pendants", date: "Aug 2022" },
      { outlet: "Blockworks", headline: "Tiffany & Co. Turns CryptoPunks Into $12.5M Luxury Jewelry Sale", url: "https://www.blockworks.com/news/tiffany-co-turns-cryptopunks-into-12-5m-luxury-jewelry-sale", date: "Aug 2022" },
      { outlet: "The Block", headline: "Tiffany sells out all 250 'NFTiffs' for about $50,000 each", url: "https://www.theblock.co/post/161970/tiffany-sells-out-all-250-nftiffs-for-about-50000-each", date: "Aug 2022" },
      { outlet: "Investing.com", headline: "Tiffany & Co. NFT drop sells out in an instant", url: "https://www.investing.com/news/cryptocurrency-news/tiffany--co-nft-drop-sells-out-in-an-instant-2865690", date: "Aug 2022" },
      { outlet: "Crypto Briefing", headline: "Tiffany & Co. NFT Drop Raises $12.5M After Instant Sellout", url: "https://cryptobriefing.com/tiffany-co-nft-drop-raises-12-5m-after-instant-sellout", date: "Aug 2022" },
      { outlet: "Robb Report", headline: "Tiffany Unveils Limited-Edition 'NFTiff' Line of CryptoPunk Pendants", url: "https://robbreport.com/style/jewelry/tiffany-nftiff-cryptopunk-pendant-collection-1234732784/", date: "Aug 2022" },
      { outlet: "Artnet", headline: "Tiffany and Co.'s Customized CryptoPunk Pendants Set Off 2,200 Percent Leap in the NFT's Trading Volume", url: "https://news.artnet.com/market/tiffany-co-enters-nfts-with-cryptopunk-pendants-2154890", date: "Aug 2022" },
      { outlet: "Hypebeast", headline: "Tiffany & Co Announces NFT CryptoPunk Pendants", url: "https://hypebeast.com/2022/7/tiffany-co-crypto-punk-nft-pendant", date: "Jul 2022" },
      { outlet: "Highsnobiety", headline: "Tiffany & Co. Launches \"NFTiff\" NFTs, Cryptopunk Jewelry", url: "https://www.highsnobiety.com/p/tiffany-co-nft-nftiff-cryptopunk-jewelry/", date: "Aug 2022" },
      { outlet: "Vogue Singapore", headline: "Tiffany & Co. launches limited edition NFTiff CryptoPunks pendants", url: "https://vogue.sg/tiffany-nftiff-cryptopunks/", date: "Aug 2022" },
      { outlet: "National Jeweler", headline: "Tiffany & Co.'s CryptoPunk Pendant NFTs Are Sold Out", url: "https://nationaljeweler.com/articles/11159-tiffany-co-s-cryptopunk-pendant-nfts-are-sold-out", date: "Aug 2022" },
      { outlet: "Designboom", headline: "Tiffany & Co. enters the world of NFTs with exclusive CryptoPunk pendants", url: "https://www.designboom.com/design/cryptopunk-pendants-tiffany-nft-cryptocurrency-08-02-2022/", date: "Aug 2022" },
      { outlet: "JCK", headline: "For a Growing List of Jewelers, NFTs Add Utility and a Splash of Publicity", url: "https://www.jckonline.com/editorial-article/nfts-add-utility-and-publicity/", date: "2022" },
      { outlet: "The Block", headline: "Customers receive NFTiff diamond pendants worth $50,000", url: "https://www.theblock.co/post/198632/deepak-thapliyal-says-tiffanys-nftiffs-show-promise-of-luxury-web3-products", date: "Jan 2023" },
    ],
    filler: ["challenge", "approach"],
  },
  {
    slug: "lukka-unicorn",
    title: "Lukka: Turnaround and Unicorn Valuation",
    category: "Turnaround & Growth",
    client: "Lukka",
    role: "Global Head of Marketing",
    period: "Aug 2020 to May 2022",
    result: "From near shutdown to a $1.3B valuation",
    thumb: "/images/lukka-tmb.webp",
    hero: "/images/lukkaunicorn-hero.png",
    services: ["Positioning", "Go to market", "Team building", "Investor narrative"],
    stats: [
      { v: "$200M → $1.3B+", l: "Valuation in ten months" },
      { v: "~$178M", l: "Raised across three funding rounds" },
      { v: "6x", l: "Inbound lead growth" },
      { v: "1 → 16", l: "Marketing team in 12 months" },
    ],
    overview: [
      "I joined Lukka as its first real marketing leader, when the business was under $1M in ARR and investors were weighing a shutdown. I shut off paid media, rebuilt positioning around trust and credibility, and grew inbound leads 6x while landing 30+ enterprise clients including State Street and S&P.",
      "I partnered with the CEO on the investment narrative across three funding rounds totaling about $178M, as the valuation grew from $200M to over $1.3B in ten months.",
    ],
    challenge:
      "A data company serving the world's largest financial institutions was under $1M in ARR, with investors weighing a shutdown and no real marketing function.",
    approach: [
      { t: "Stop the waste, rebuild the story", d: "Shut off paid media and rebuilt positioning around trust and credibility, the thing institutional buyers care about most." },
      { t: "Build the engine", d: "Scaled the marketing team from 1 to 16 in 12 months and grew inbound leads 6x, landing 30+ enterprise clients including State Street and S&P." },
      { t: "Make credibility visible", d: "Secured a Bloomberg Terminal integration that validated the category with institutional buyers, and negotiated a multi year Formula E title sponsorship to support international expansion." },
    ],
    outcomes: [
      "Valuation from $200M to over $1.3B in ten months",
      "About $178M raised across three funding rounds",
      "30+ enterprise clients landed, including State Street and S&P",
    ],
    gallery: [],
    videos: byId("lukka-unicorn").videos,
    related: [{ slug: "lukka-driven-by-data", label: "Driven by Data, the Formula E campaign" }],
  },
  {
    slug: "sports-partnerships",
    title: "Sports Partnerships",
    category: "Sports Partnership",
    client: "New England Patriots, Miami Heat and Croatian National Football Team",
    role: "Chief Marketing Officer, Chain Global and Kadena",
    period: "2022 to 2025",
    result: "Patriots, Miami Heat and Croatian Football",
    thumb: "/images/pats-tmb.webp",
    hero: "/images/newenglandpatriots-hero.png",
    services: ["Partnership negotiation", "Activation", "Content", "Community"],
    stats: [
      { v: "4", l: "Teams and federations partnered with" },
      { v: "200K+", l: "New user activations from the Croatian partnership" },
      { v: "200%+", l: "Community engagement growth, at 6x the industry benchmark" },
      { v: "400%", l: "Growth in full funnel paid media" },
    ],
    overview: [
      "At Chain Global I negotiated sponsorships with the New England Patriots, Miami Heat and New England Revolution. The relationships built through the Patriots partnership helped open and close the Tiffany and Co. deal.",
      "At Kadena I negotiated and activated a multi year partnership with the Croatian National Football Federation, with jersey placement, World Cup visibility and mobile first fan campaigns. It drove 200K+ new user activations, grew community engagement 200%+ at rates 6x the industry benchmark, and scaled full funnel paid media 400% to drive developer and partner lead generation.",
    ],
    challenge:
      "Technology brands that few fans understand need to earn attention in places where attention is expensive and loyalty is already spoken for. Each of these partnerships had to give fans something real, not just a logo, and give the business a reason to exist beyond visibility.",
    outcomes: [
      "Sponsorships with the Patriots, Miami Heat and New England Revolution that helped close the Tiffany deal",
      "200K+ new user activations from the Croatian partnership",
      "Community engagement up 200%+, at 6x the industry benchmark",
    ],
    gallery: [],
    videos: [],
    chapters: sportsChapters,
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
      "I founded a patented golf products company that created a new category and launched on the PGA Tour. Zero Friction took profit from $200K to $8M in two years.",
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
    title: "U.S. Cellular",
    category: "Efficiency",
    client: "U.S. Cellular",
    role: "Senior Manager, Digital and Social Media",
    period: "Dec 2013 to Nov 2017",
    result: "Over $2M saved in year one",
    thumb: "/images/uscc-tmb.webp",
    hero: "/images/uscellularpsa-hero.png",
    services: ["Media mix", "In house creative agency", "Video", "Public service"],
    stats: [
      { v: "$2M+", l: "Saved in the in house agency's first year" },
      { v: "50M+", l: "Views from 200+ videos" },
      { v: "9 pt", l: "Lift in brand consideration" },
      { v: "Cannes", l: "Lions shortlisted PSA" },
    ],
    overview: [
      "I directed national digital, social and brand programs with a $20M+ annual budget and an 11 person team, growing annual revenue 14% through new partner acquisition programs.",
      "I led the marketing mix analysis that moved budget from television to digital, then built an in house creative agency that saved over $2 million in its first year while producing 200+ videos, 50M+ views and a 9 point lift in brand consideration.",
      "That team also produced a Webby Award honoree and a Cannes Lions shortlisted PSA. An NHTSA statistic showing drivers are seven times more likely to crash while texting than while driving under the influence became its creative spark. It was developed with our partners at MullenLowe, sparked national conversation, and was donated to the Roadside Safety Alliance for broader public impact.",
    ],
    challenge:
      "A national carrier was spending heavily on television and outside agencies while its customers were moving to digital and social.",
    approach: [
      { t: "Follow the data", d: "A marketing mix analysis showed where budget should move, and television dollars shifted to digital." },
      { t: "Build the agency in house", d: "An internal creative team replaced outside spend, saving over $2M in its first year while producing 200+ videos." },
      { t: "Make work worth sharing", d: "Content and activations with MLB, NBA, NCAA, Lucasfilm and Disney, plus a distracted driving PSA that earned a Cannes Lions shortlist." },
    ],
    outcomes: [
      "Over $2M saved in year one",
      "200+ videos and 50M+ views, with a 9 point lift in brand consideration",
      "A Webby Award honoree and a Cannes Lions shortlisted PSA",
    ],
    gallery: [],
    videos: byId("uscellular-psa").videos,
    related: [{ slug: "uscellular-activations", label: "U.S. Cellular brand activations" }],
  },
];

/* ---------- Everything else, generated from existing project data ---------- */
const extraStats: Record<string, Stat[]> = {
  "chainweb-evm": [
    { v: "75+", l: "Partner companies coordinated" },
    { v: "8,000+", l: "Testnet users in three months" },
    { v: "1,000+", l: "Smart contracts deployed" },
  ],
  hrblock: [
    { v: "19", l: "Tax seasons" },
    { v: "$100M+", l: "In software sales" },
    { v: "$3M–4M", l: "A year account, retained" },
  ],
  "croatian-football": [
    { v: "200K+", l: "New user activations" },
    { v: "200%+", l: "Community engagement growth" },
    { v: "400%", l: "Growth in full funnel paid media" },
  ],
  "lukka-driven-by-data": [{ v: "Year 1", l: "Profitable in its first season" }],
};

/* Copy that replaces the generated overview where the old write-up conflicts with the resume */
const overviewOverride: Record<string, string[]> = {
  "chainweb-evm": [
    "At Kadena, I led go to market for the Chainweb EVM launch, a major product milestone designed to expand the ecosystem and accelerate developer adoption. I coordinated 75+ partner companies, and within three months the launch reached 8,000+ testnet users and 1,000+ deployed smart contracts.",
    "The launch combined product storytelling, partner momentum and a coordinated teaser strategy that built anticipation before revealing the full scope of the platform. It reintroduced the hidden logo motif from #NewKadena, using covered partner logos and staged reveals to signal credibility and scale before launch.",
  ],
  hrblock: [
    "At Fusion92, I led the strategic partnership with H&R Block to reinvent how consumers experience tax preparation. We built a direct to consumer sales channel that delivered software to people's homes, introduced patented authentication technology, and elevated in store and online customer experiences.",
    "I stepped in as client lead to retain H&R Block, a $3M to $4M a year account in a relationship spanning 19 tax seasons and over $100M in software sales, securing several more seasons of revenue.",
  ],
  "croatian-football": [
    "At Kadena, I negotiated and activated a multi year partnership with the Croatian National Football Federation. It brought blockchain technology into global football through jersey placement, World Cup visibility and digital fan engagement.",
    "The partnership drove 200K+ new user activations, grew community engagement 200%+ at rates 6x the industry benchmark, and scaled full funnel paid media 400% to drive developer and partner lead generation. The work included mobile first campaigns to drive app downloads, plus announcement and launch assets for a global audience.",
  ],
};

const extraMeta: Record<string, { category: string; result: string; role: string; period: string; services: string[] }> = {
  "chainweb-evm": { category: "Product Launch", result: "75+ partners and 1,000+ smart contracts in three months", role: "Chief Marketing Officer, Kadena", period: "2023 to 2025", services: ["Product launch", "Partnerships", "Teaser campaign"] },
  "croatian-football": { category: "Sports Partnership", result: "200K+ new user activations from one partnership", role: "Chief Marketing Officer, Kadena", period: "2023 to 2025", services: ["Partnership", "Mobile campaign", "Content"] },
  "chain-wallet": { category: "Product Launch", result: "A self custody wallet built around clarity and trust", role: "Chief Marketing Officer, Chain", period: "2022", services: ["Positioning", "UX direction", "Go to market"] },
  "miami-heat": { category: "Sports Partnership", result: "A partnership that put local schools first", role: "Chief Marketing Officer, Chain", period: "2022", services: ["Partnership", "Community", "In game content"] },
  "new-england-patriots": { category: "Sports Partnership", result: "Blockchain meets one of sports' biggest franchises", role: "Chief Marketing Officer, Chain", period: "2022", services: ["Partnership", "Stadium presence", "Content"] },
  "lukka-driven-by-data": { category: "Partnership", result: "Profitable in its first season", role: "Global Head of Marketing, Lukka", period: "2020 to 2022", services: ["Sponsorship", "Campaign", "Lead generation"] },
  hrblock: { category: "Retail & E-Commerce", result: "19 tax seasons and $100M+ in software sales", role: "Group Account Director, Fusion92", period: "2019 to 2020", services: ["Strategy", "Retail", "Product innovation"] },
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
      overview: overviewOverride[p.id] ?? p.description.split(/(?<=\.)\s+(?=[A-Z])/).reduce<string[]>((acc, s, i) => {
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
