import { projects } from "@/content/projectsData";

export type Stat = { v: string; l: string };
export type Step = { t: string; d: string };
export type Img = { src: string; w: number; h: number; /** displayed aspect ratio (crops the photo) */ ar?: number; /** object-position for the crop */ pos?: string };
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
  /** Photos laid out in rows; images in a row share one height and fill the width */
  rows: Img[][];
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
  playbook?: Step[];
  /** Before and after pairs shown as a large visual section near the top */
  beforeAfter?: { title: string; intro?: string; items: { group?: string; src: string; w: number; h: number; tag: string; label: string; caption: string }[] };
  logos?: { name: string; src?: string }[];
  logosTitle?: string;
  alsoWork?: { name: string; org: string; goal: string; imgs?: Img[]; /** YouTube id, shown in place of photos */ video?: string }[];
  /** Small attribution line shown under the partner cards (licensed stock photos) */
  credits?: string;
  /** Image and text features shown after the outcome, e.g. a patent or an archive find */
  spotlights?: { eyebrow: string; title: string; text: string; img: Img; link?: { label: string; url: string } }[];
  /** Sections that currently hold placeholder copy and need real content */
  filler?: string[];
};

const byId = (id: string) => projects.find((p) => p.id === id)!;

const usccChapters: Chapter[] = [
  {
    id: "30-days-of-good",
    name: "30 Days of Good",
    org: "With MullenLowe",
    period: "Holiday season",
    kicker: "One RV. $100,000 in cash. Thirty days to find the people already making their towns better, and help them do more.",
    stats: [],
    story: [
      "Year end budget usually disappears into whatever can be booked fast. I saw a chance to do something bigger with it, a holiday campaign that would build the brand by giving back to the exact communities U.S. Cellular served.",
      "With MullenLowe we put a micro influencer behind the wheel of an RV loaded with $100,000 in cash and sent them across our markets. Their only job was to find people quietly doing good, tell their stories and hand them the money to go further. No product pitch and no fine print.",
      "The episodes landed because they were real. Neighbors, teachers and volunteers from towns that rarely see themselves in national advertising became the heroes of a carrier's holiday season, and the series became one of the most decorated programs in the company.",
    ],
    did: [
      "Turned leftover year end event budget into a flagship holiday content series",
      "Co-created the concept with MullenLowe around real people in real U.S. Cellular markets",
      "Released the stories as an episodic social series through the holidays",
    ],
    result: "Industry awards, including the TOPS award presented by the chairman of U.S. Cellular's parent company.",
    rows: [],
    videos: ["gTAk6zBPOVc", "EhanWit0WqE", "xTJpMsldiMc", "646nq8IdeNs", "f5f0SdWtJBI", "ttsjAJe5MRA"],
  },
  {
    id: "future-of-good",
    name: "The Future of Good",
    org: "With MullenLowe",
    period: "Season two",
    kicker: "Season two handed the spotlight to the next generation of changemakers.",
    stats: [],
    story: [
      "A one time holiday hit is a campaign. A second season is a platform. For year two we turned the lens on kids and teens who were already improving their communities and traveled the footprint with MullenLowe to tell their stories.",
      "Every story came with real support. We funded the causes these young people started and awarded scholarships to help them keep going, so the brand's role was proof rather than promise.",
    ],
    did: [
      "Extended the 30 Days of Good platform to a younger audience",
      "Funded causes and awarded scholarships to the young people featured",
      "Captured stories across the U.S. Cellular footprint",
    ],
    result: "A holiday idea grown into a lasting brand platform with a second season.",
    rows: [],
    videos: ["bjc7Gp3YLhQ", "4bYUeSm-U-o"],
  },
  {
    id: "season-of-traditions",
    name: "A Season of Traditions",
    org: "U.S. Cellular",
    period: "Football season",
    kicker: "In small towns, Friday night football is the main event. We made it the story.",
    stats: [],
    story: [
      "Most U.S. Cellular towns are far from big college programs. Their teams are the local high schools, and on Friday nights the whole town shows up. That made high school football the most authentic way to show the brand belonged there.",
      "The series followed the coaches, players and traditions behind those programs and showed how our local stores showed up for their schools. We supported the teams we featured, so the stores became part of the story rather than sponsors on the sideline.",
    ],
    did: [
      "Built a series around high school football programs in U.S. Cellular markets",
      "Put local retail stores at the center of the teams and schools they served",
      "Supported the programs, players and coaches featured",
    ],
    result: "Community storytelling that made local stores part of the hometown team.",
    rows: [],
    videos: ["0WqJNRvaEdw", "Eqx1aUx9RPE", "kzTvpe0e5Kg", "TkeMzInkZP8", "Snc_nI89Dsc", "ha9jS3RqfR0"],
  },
  {
    id: "middle-of-anywhere",
    name: "The Middle of Anywhere",
    org: "In house studio",
    period: "CES and beyond",
    kicker: "Customers doubted their phone would work outside town. We took it to the most remote places we could find.",
    stats: [],
    story: [
      "Research showed a real perception gap. Many customers believed a regional carrier could not keep them connected once they left their own city or state. Instead of arguing the point in ads, we set out to prove it on camera.",
      "At CES we partnered with Garmin, DJI and other device makers to field test their gear in the middle of anywhere. That work grew into a series of 360 adventures shot on brand new camera technology, from dog sledding to remote waterfalls, and made U.S. Cellular one of the first brands to publish 360 video on Facebook.",
    ],
    did: [
      "Partnered with Garmin, DJI and other tech brands to field test their products",
      "Produced 360 video adventures, among the first by any brand on Facebook",
      "Built the Anywhere Explored series in remote locations across the footprint",
    ],
    result: "Content that answered a coverage objection by showing the network everywhere.",
    rows: [],
    videos: ["34peid89W18", "ZJZIO7SdjvM", "Lv88nw4tZHg", "wGixKvEWXKw", "zkFUYBp1hBg", "qSsrQek9gyQ", "dFa4cRvH7Vs", "69ngW5vnnOc", "K8rH6ZE2Tec"],
  },
  {
    id: "brewers-takeover",
    name: "The Brewers Takeover",
    org: "In house studio",
    period: "Milwaukee Brewers partnership",
    kicker: "A Little League team, a tour bus and a day they will never forget.",
    stats: [],
    story: [
      "A logo on the outfield wall doesn't give anyone a story to tell. So we used our Milwaukee Brewers partnership to create one. A Little League team from Kenosha was picked up by a U.S. Cellular tour bus with no explanation, then driven to Miller Park to play their championship game. They got the full big league treatment, from a red carpet and time with Bernie Brewer to pre and post game press conferences.",
      "The day became a piece of content the community shared because it was about them, not about us.",
    ],
    did: [
      "Turned partnership assets into a one of a kind experience for a local youth team",
      "Produced the Takeover film in house, from the bus ride to the post game interviews",
    ],
    result: "A partnership moment that put the community, not the logo, at the center.",
    rows: [
      [{ src: "/images/summerfest/brewers-bus.webp", w: 1280, h: 720 }, { src: "/images/summerfest/brewers-mascot.webp", w: 1280, h: 720 }],
      [{ src: "/images/summerfest/brewers-field.webp", w: 1280, h: 720 }, { src: "/images/summerfest/brewers-kid.webp", w: 1280, h: 720 }],
    ],
    videos: ["4625JJ-h0rw"],
  },
  {
    id: "live-activations",
    name: "More live activations",
    org: "In house studio",
    period: "Pokémon Go and Iowa Speedway",
    kicker: "When the moment was big, the in house team was already there with cameras rolling.",
    stats: [],
    story: [
      "The same crew that covered Summerfest moved fast on whatever our communities were talking about. When Pokémon Go took over parks and downtowns in the summer of 2016, we built a U.S. Cellular activation around it. At Iowa Speedway, the team captured a race weekend for our NASCAR fans.",
    ],
    did: [
      "Turned the Pokémon Go craze into a branded activation while it was at its peak",
      "Produced race weekend content at Iowa Speedway",
    ],
    result: "Live content that kept the brand in the moment, produced entirely in house.",
    rows: [],
    videos: ["CoANsKll3mk", "WTTaKzoON-k"],
  },
  {
    id: "mysteries",
    name: "Mysteries of the Middle of Anywhere",
    org: "In house studio",
    period: "Halloween",
    kicker: "The Middle of Anywhere, with the lights turned off.",
    stats: [],
    story: [
      "Every small town has a story people only tell after dark. For Halloween we went looking for the legends inside our own footprint, from an old school in Maxwell, Iowa to a Wisconsin winery, and turned them into a three part series.",
      "It kept the brand rooted in the same local pride as the rest of the platform while giving our communities something fun to share in October.",
    ],
    did: [
      "Developed a seasonal series rooted in local legends from our markets",
      "Released three episodes across social for Halloween",
    ],
    result: "A seasonal series that kept the brand local, even in October.",
    rows: [],
    videos: ["cTFhc0oYlEU", "Lg_rs8Y9T7U", "3YBzth_xAjU"],
  },
  {
    id: "longest-pre-roll",
    name: "The World's Longest Pre-Roll",
    org: "With MullenLowe",
    period: "2016",
    kicker: "Everyone skips pre-roll. So we made one nobody could finish.",
    stats: [{ v: "7 hrs", l: "Running time" }],
    story: [
      "Pre-roll is the ad format people tolerate least. With MullenLowe we flipped that into the idea, a seven hour pre-roll designed to be talked about rather than skipped.",
      "The stunt did exactly that, earning national press and becoming one of the most remembered pieces of the partnership.",
    ],
    did: [
      "Partnered with MullenLowe on a pre-roll built to be noticed rather than skipped",
      "Turned a seven hour video into a national press story",
    ],
    result: "A 2017 Webby Award honoree with national press pickup, still cited in coverage of the brand's agency history.",
    links: [{ label: "Adweek on the MullenLowe and U.S. Cellular relationship, including the seven hour pre-roll", url: "https://www.adweek.com/agencies/u-s-cellular-sends-40-million-creative-account-to-leo-burnett/" }],
    rows: [],
    videos: [],
  },
  {
    id: "distracted-driving",
    name: "Distracted Driving PSA",
    org: "With MullenLowe",
    period: "Cannes Lions shortlist",
    kicker: "Drivers are seven times more likely to crash while texting than while driving under the influence.",
    stats: [],
    story: [
      "One NHTSA statistic was all the brief needed. Built with MullenLowe, the PSA puts that number in front of viewers in a way that is hard to shake.",
      "It sparked national conversation, earned a Cannes Lions shortlist and was donated to the Roadside Safety Alliance so the message could keep reaching drivers long after the campaign ended.",
    ],
    did: [
      "Built the PSA with MullenLowe around a single, startling statistic",
      "Donated the finished work to the Roadside Safety Alliance",
    ],
    result: "Shortlisted for a Cannes Lions award.",
    rows: [],
    videos: ["L-ddhlBMFz0"],
  },
];

const sportsChapters: Chapter[] = [
  {
    id: "patriots",
    name: "New England Patriots and Revolution",
    org: "Chain Global",
    period: "2022",
    kicker: "A multi year partnership with Kraft Sports + Entertainment, and the relationship that helped close Tiffany.",
    stats: [
      { v: "200M+", l: "TV broadcast impressions in the first season" },
      { v: "21.7M", l: "Earned media impressions from third party outlets" },
      { v: "4", l: "Properties: Patriots, Revolution, Gillette Stadium, Patriot Place" },
    ],
    story: [
      "Chain was a blockchain company most fans had never heard of. The Kraft Group owns one of the most recognizable franchises in sports, plus the New England Revolution, Gillette Stadium and the Patriot Place retail and entertainment district. Partnering with them gave Chain instant credibility and a seat at some very valuable tables.",
      "The audience fit was real. Patriots fans are 2.5x more likely than the national population to buy digital collectibles and far more likely to say they understand crypto well.",
      "I negotiated the deal with Kraft Sports + Entertainment and built an activation plan around premium storytelling, stadium presence and fan moments that tied blockchain to the game day experience. The partnership launched on September 22, 2022, and the first season ran from weekly game day sweepstakes and sponsored Scoring Drive and Scouting Report content to Chain presenting the final home game of the regular season against the Dolphins on January 1, 2023. By the end of that first season the partnership had generated more than 200 million TV broadcast impressions and 21.7 million earned media impressions.",
      "The relationships it opened also went on to help close the NFTiff project with Tiffany & Co.",
    ],
    did: [
      "Negotiated a multi year deal that covered the Patriots, the Revolution, Gillette Stadium and Patriot Place under one agreement",
      "Produced branded content and announcement assets for digital and live environments",
      "Built stadium presence and fan campaigns that gave supporters something to do, not just something to see",
      "Ran weekly game day and season ticket sweepstakes powered by the partnership's hospitality assets",
      "Took over Gillette Stadium as presenting sponsor of the final home game of the 2022 regular season",
      "Leveraged the partnership relationship to help close the NFTiff project with Tiffany & Co.",
    ],
    result: "A multi year partnership with one of the most recognizable franchises in sports, and the relationship behind the Tiffany deal.",
    links: [
      { label: "Chain announces multi year partnership with Kraft Sports + Entertainment", url: "https://finance.yahoo.com/news/chain-announces-multi-partnership-kraft-170100496.html" },
      { label: "Chain becomes official Web3 sponsor of the Patriots", url: "https://www.cryptotimes.io/chain-becomes-official-web3-sponsor-of-nfls-new-england-patriots/" },
      { label: "Revolution names Chain official blockchain and Web3 sponsor", url: "https://blockchain.news/news/new-england-revolution-teams-up-with-chain-as-official-blockchain-and-web3-sponsor" },
    ],
    rows: [
      [{ src: "/images/newenglandpatriots-hero.png", w: 2048, h: 1152 }],
      [{ src: "/images/chain1.gif", w: 984, h: 56 }],
      [{ src: "/images/sports/photos/pats-helmet.gif", w: 502, h: 668 }, { src: "/images/chain2.webp", w: 450, h: 800, ar: 502 / 668, pos: "50% 0%" }],
      [{ src: "/images/chain3.webp", w: 800, h: 800, ar: 16 / 9, pos: "50% 38%" }],
    ],
    videos: byId("new-england-patriots").videos,
  },
  {
    id: "heat",
    name: "Miami Heat",
    org: "Chain Global",
    period: "2022",
    kicker: "Miami was the capital of the blockchain boom. We built a partnership around that community, not just a logo.",
    stats: [
      { v: "First", l: "Brand with its logo on the Heat's shooting shirts and warm ups" },
      { v: "Global", l: "Warm ups sold through NBA outlets, logo included, just like the jerseys" },
      { v: "101", l: "Blockchain education series for Heat fans" },
    ],
    story: [
      "At the height of the crypto boom, Miami was its home base. The right city, the right audience and the right companies all lived in one market, which made the Heat the natural partner for a brand that wanted to belong there.",
      "Most negotiations start with the jersey. We wanted that visibility without the jersey price tag, so we asked for something nobody had sold before, the shooting shirts and warm ups players wear on camera before every game. The Heat took the idea to the NBA, the league approved it, and those warm ups went on sale worldwide through NBA outlets with the Chain logo on them, just like the jerseys.",
      "The apparel opened the door. The real work happened around it, with fan events, in arena signage, virtual in game logo placement, a Blockchain 101 series that explained the technology to Heat fans, collaborations with local blockchain businesses and partnerships celebrating kids in STEM.",
    ],
    did: [
      "Negotiated a first of its kind logo placement on the Heat's shooting shirts and warm ups and took it through NBA approval",
      "Put the brand on warm up apparel sold globally through NBA outlets",
      "Activated in the arena with signage, virtual in game logo placement and fan events",
      "Built a Blockchain 101 education series that taught Heat fans what the technology does",
      "Worked with local blockchain businesses and with organizations celebrating kids in STEM",
    ],
    result: "A first for the NBA, and a partnership built around Miami's blockchain community and the fans who were just learning about it.",
    links: [
      { label: "CoinDesk: Chain inks Web3 sponsorship deal with Miami Heat", url: "https://www.coindesk.com/web3/2022/10/31/blockchain-startup-chain-inks-web3-sponsorship-deal-with-miami-heat" },
    ],
    rows: [
      [{ src: "/images/sports/photos/heat-bam-ud.webp", w: 1800, h: 1200 }],
      [{ src: "/images/sports/photos/heat-partner.webp", w: 1400, h: 700 }],
      [{ src: "/images/chainheat1.gif", w: 1380, h: 64 }],
      [{ src: "/images/sports/photos/heat-warmup-tee.webp", w: 1200, h: 1200 }, { src: "/images/sports/photos/heat-warmup-hoodie.webp", w: 1200, h: 600 }],
      [{ src: "/images/sports/photos/heat-court.webp", w: 1350, h: 1800 }, { src: "/images/sports/photos/heat-haslem.webp", w: 1350, h: 1800 }, { src: "/images/sports/photos/heat-smile.webp", w: 739, h: 415 }],
      [{ src: "/images/sports/photos/heat-scoreboard.webp", w: 1284, h: 838, ar: 1.5 }, { src: "/images/chainheat2.webp", w: 800, h: 533, ar: 1.5 }, { src: "/images/sports/photos/heat-students.webp", w: 1800, h: 1350, ar: 1.5 }],
    ],
    videos: byId("miami-heat").videos,
  },
  {
    id: "formula-e",
    name: "Formula E",
    org: "Lukka",
    period: "2020 to 2022",
    kicker: "How do you make institutional crypto data exciting? Put it on a race car.",
    stats: [
      { v: "1M+", l: "Viewers of the content series across platforms" },
      { v: "2", l: "Deals closed with recognizable organizations from the partnership" },
      { v: "Title", l: "Sponsorship, grown from the first partnership" },
    ],
    story: [
      "Lukka needed three things. A global stage, a simple way to explain a complex product and a room full of companies that might buy it. Formula E delivered all three.",
      "A race car carries thousands of sensors. Engineers capture that data live on track and send it to team headquarters in Monaco, where it runs through the simulator. If the simulation finds an edge, the change goes back to the car and the lap times prove whether it worked. That is Lukka's story exactly. Better data makes a business faster, stronger and more reliable, the same way it makes a car faster around the track. That insight became our brand campaign, Driven by Data.",
      "We brought Driven by Data to life as a content series with Rokit Venturi Racing, featuring team principal Susie Wolff (now Managing Director of F1 Academy), assistant team principal Jérôme d'Ambrosio (now deputy team principal at Ferrari in Formula 1) and Brazilian racing legend Lucas di Grassi. The first release reached more than a million viewers across platforms.",
    ],
    did: [
      "Created Driven by Data, a campaign that turned a highly technical product into a story anyone could follow",
      "Built the content series and a library of content around the team, the drivers and the data",
      "Ran activations at races: VIP hospitality, surprise and delight moments, giveaways and driver meet and greets",
      "Negotiated the multi year title sponsorship that followed",
      "Used the partnership to open conversations with Formula E's existing partners, and closed two deals with recognizable organizations",
    ],
    result: "A content series that reached more than a million viewers, a title sponsorship, and two deals closed from the series' partner network.",
    links: [],
    rows: [
      [{ src: "/images/sports/photos/fe-lead.webp", w: 2000, h: 1333 }],
      [{ src: "/images/sports/photos/fe-grid.webp", w: 1800, h: 1013 }, { src: "/images/lukka-driven-1.webp", w: 800, h: 448, ar: 1800 / 1013 }],
      [{ src: "/images/sports/photos/fe-sim-control.webp", w: 1800, h: 1013 }, { src: "/images/sports/photos/fe-sim-tub.webp", w: 1800, h: 1013 }],
      [{ src: "/images/sports/photos/fe-behind-scenes.webp", w: 1800, h: 1013 }, { src: "/images/sports/photos/fe-sponsor-wall.webp", w: 1013, h: 1800, ar: 1800 / 1013, pos: "50% 44%" }],
      [{ src: "/images/lukka-driven-2.webp", w: 800, h: 439, ar: 1800 / 1013 }, { src: "/images/lukkadrivenbydata-hero.png", w: 2048, h: 1152, ar: 1800 / 1013 }],
    ],
    videos: byId("lukka-driven-by-data").videos,
  },
  {
    id: "croatia",
    name: "Croatian National Football Team",
    org: "Kadena",
    period: "2025",
    kicker: "A multi year partnership that put Kadena in front of a World Cup audience and moved the numbers that matter.",
    stats: [
      { v: "200K+", l: "New user activations" },
      { v: "200%+", l: "Community engagement growth, at 6x the industry benchmark" },
      { v: "400%", l: "Growth in full funnel paid media" },
    ],
    story: [
      "Croatia reached the World Cup final in 2018 and the semifinals in 2022, and its supporters are among the most passionate in the game. Kadena wanted that audience, and the federation wanted new ways to serve its fans. It was a fit on both sides.",
      "As CMO I negotiated and activated a multi year partnership with the Croatian Football Federation spanning the 2026 World Cup and Euro 2028 cycle. It was built around fan experience and team visibility, including moving the federation's fan token onto Kadena.",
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
    rows: [
      [{ src: "/images/croatianfootball-hero.png", w: 2048, h: 1152 }],
      [{ src: "/images/croatia1.gif", w: 960, h: 90 }],
      [{ src: "/images/sports/photos/cro-boards.webp", w: 1800, h: 1350 }, { src: "/images/sports/photos/cro-anthem.webp", w: 1800, h: 1350 }],
      [{ src: "/images/sports/photos/cro-sleeve.webp", w: 1125, h: 1361 }, { src: "/images/sports/photos/cro-corner.webp", w: 1350, h: 1800, ar: 1125 / 1361, pos: "50% 45%" }],
      [{ src: "/images/croatia2.webp", w: 800, h: 450, ar: 16 / 9 }, { src: "/images/sports/photos/cro-stadium.webp", w: 1800, h: 1350, ar: 16 / 9, pos: "50% 55%" }],
    ],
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
      "NFTiff was Tiffany & Co.'s first step into Web3, built with Yuga Labs and the CryptoPunks community. Just 250 digital passes gave CryptoPunk holders the chance to turn their NFT into a one of a kind Tiffany pendant.",
      "Working directly with Tiffany & Co. Executive Vice President Alexandre Arnault and his team, I led marketing and sales planning for the launch. Every pass sold out in about 20 minutes, generating about $12.5 million. The story ran in Forbes, Bloomberg, The Wall Street Journal, WWD, Vogue Business, CoinDesk and The New York Times, and NFTiff became the reference point for how a heritage luxury house can enter Web3 without compromising its craft or its brand.",
    ],
    challenge:
      "Take a 185 year old luxury house into Web3 without cheapening the brand, and win over a community that can spot anything inauthentic from a mile away.",
    approach: [
      { t: "Align the partners", d: "Get a luxury house, an NFT pioneer and a fiercely loyal community pulling toward one clear idea and one launch date." },
      { t: "Design the launch mechanics", d: "Just 250 passes at 30 ETH each, available only to CryptoPunks holders, with wallet verification and a simple path from NFT to pendant. Scarcity felt earned rather than manufactured." },
      { t: "Run a tight countdown", d: "A teaser on July 31 named the date and the price and let the community do the rest. Five days later the launch video went live, followed the same afternoon by a carousel that explained exactly how it worked." },
      { t: "Lead the story across press and community", d: "Seed coverage across luxury, technology and financial media while the community carried the moment on its own channels." },
      { t: "Carry the experience past the sale", d: "Buyers were kept close through the long build, with a digital render delivered as each pendant's certificate of authenticity and the finished piece arriving months later in the iconic blue box." },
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
      "Lukka built crypto data and software for the world's largest financial institutions, but when I joined it was under $1M in ARR and its investors were weighing whether to shut it down. There was no real marketing function, paid media was burning cash and the market didn't yet trust crypto data enough to buy it.",
      "As Lukka's first real marketing leader, I rebuilt the company's story around the one thing institutional buyers need before anything else, trust. Inbound leads grew 6x, 30+ enterprise clients signed on including State Street and S&P, and alongside the CEO I shaped the investment narrative across three funding rounds totaling about $178M. In ten months the valuation climbed from $200M to more than $1.3B.",
    ],
    challenge:
      "Lukka's buyers were banks, asset managers, auditors and regulators, people paid to be skeptical of anything crypto. The product was strong, but the company was spending on paid media to reach an audience that doesn't buy from ads, with no proof points a risk committee would accept. It needed credibility faster than it could earn it the usual way, before the money ran out.",
    approach: [
      { t: "Stop the waste", d: "Turned off paid media on day one. Institutional buyers don't click ads, and every dollar saved extended the runway." },
      { t: "Rebuild the story around trust", d: "Repositioned Lukka as the dependable standard for crypto data, speaking the language of accounting, audit and compliance rather than crypto." },
      { t: "Borrow credibility from the best", d: "Put Lukka data on the Bloomberg Terminal, the screen institutional finance already trusts, and instantly validated the category for every buyer watching." },
      { t: "Teach the market", d: "Launched Lukka Academy to teach developers and customers how to use the technology, and relaunched the developer documentation to make adoption easier." },
      { t: "Build the engine", d: "Scaled the marketing team from 1 to 16 in 12 months, turning a one person function into a full team across brand, content, product marketing and demand." },
      { t: "Take it global", d: "Negotiated a multi year Formula E title sponsorship and built Driven by Data, a campaign that made institutional data easy to understand and opened doors with the series' partners." },
    ],
    outcomes: [
      "Valuation grew from $200M to over $1.3B in ten months",
      "About $178M raised across three funding rounds",
      "Inbound leads grew 6x with paid media turned off",
      "30+ enterprise clients landed, including State Street and S&P",
      "A Bloomberg Terminal integration that validated the category with institutional buyers",
      "Marketing team scaled from 1 to 16 in 12 months",
    ],
    gallery: [],
    videos: byId("lukka-unicorn").videos,
    related: [{ slug: "lukka-driven-by-data", label: "Driven by Data, the Formula E campaign" }],
  },
  {
    slug: "sports-partnerships",
    title: "Sports Partnerships",
    category: "Sports Marketing",
    client: "Chain Global, Kadena, Lukka and U.S. Cellular",
    role: "Chief Marketing Officer and marketing executive",
    period: "2013 to 2025",
    result: "Sports as a business tool, not a logo on a jersey",
    thumb: "/images/sports-tmb.webp",
    hero: "/images/sports-hero.png",
    services: ["Partnership strategy", "Negotiation and licensing", "Activation", "Content", "Business development"],
    stats: [],
    overview: [
      "For two decades and across four companies, I've used sports to solve business problems, partnering with dozens of teams, leagues, federations and athletes. A logo on a jersey was never the goal. Every deal started with three questions. Who do we need to be in the room with? Where is our audience already paying attention? And what do we need them to do once they see us?",
      "Sometimes the answer was business development, picking the team whose existing sponsors were the companies we wanted as customers. Sometimes it was audience, meeting a community where it already gathers. Sometimes it was a hard conversion target like wallet connects and app downloads. And sometimes it was content and access, the athletes, events and moments that tell a story no ad buy can.",
    ],
    challenge:
      "Most sponsorship dollars buy visibility and stop there. The real work is designing each partnership around one specific business goal, then building the activation, content and measurement to deliver it.",
    playbook: [
      { t: "Open doors with existing partners", d: "Choose the team or league because of who already sponsors it. The Patriots relationship helped close Tiffany & Co., and the Formula E title sponsorship became a way into the series' existing partners." },
      { t: "Reach the market where its attention already is", d: "Put the brand where the target audience is already focused, from Croatian football fans to the motorsport audience around data and simulation." },
      { t: "Drive an action, not an impression", d: "Design the activation around wallet connects, app downloads and new user activations, and measure it that way." },
      { t: "Create something the league has not sold before", d: "Go after the asset nobody asked for. At the Heat that meant the shooting shirt and warm ups, a first that needed NBA approval and gave the league a new kind of inventory to sell." },
      { t: "Use athletes and access as content", d: "Player sponsorships, in arena video, events and AMAs that produce proof and stories a media buy never could." },
      { t: "Show up for the community", d: "Local programs, youth sports and school partnerships that give the brand a reason to be there beyond the signage." },
    ],
    gallery: [],
    videos: [],
    related: [
      { slug: "new-england-patriots", label: "New England Patriots and Revolution" },
      { slug: "miami-heat", label: "Miami Heat" },
      { slug: "lukka-driven-by-data", label: "Formula E, Driven by Data" },
      { slug: "croatian-football", label: "Croatian National Football Team" },
    ],
    logosTitle: "Teams, leagues and partners I have worked with",
    logos: [
      { name: "New England Patriots", src: "/images/Pats-white.png" },
      { name: "Miami Heat", src: "/images/sports/miami-heat-white.png" },
      { name: "New England Revolution", src: "/images/sports/new-england-revolution-white.png" },
      { name: "Croatian Football Federation", src: "/images/sports/hns-crest-white.png" },
      { name: "Formula E", src: "/images/sports/formula-e-white.png" },
      { name: "Formula 1", src: "/images/sports/formula-1-white.png" },
      { name: "McLaren", src: "/images/sports/mclaren-white.png" },
      { name: "Oracle Red Bull Racing", src: "/images/sports/red-bull-racing-white.png" },
      { name: "Chicago White Sox", src: "/images/sports/chicago-white-sox-white.png" },
      { name: "MLB", src: "/images/sports/mlb-white.png" },
      { name: "Milwaukee Brewers", src: "/images/sports/milwaukee-brewers-roundel-white.png" },
      { name: "NBA", src: "/images/sports/nba-white.png" },
      { name: "Oklahoma City Thunder", src: "/images/sports/okc-thunder-white.png" },
      { name: "NCAA", src: "/images/sports/ncaa-white.png" },
      { name: "Nebraska Cornhuskers", src: "/images/sports/nebraska-white.png" },
      { name: "Green Bay Packers", src: "/images/sports/green-bay-packers-white.png" },
      { name: "PGA Tour", src: "/images/sports/pga-tour-white.png" },
      { name: "Re/Max World Long Drive Championship", src: "/images/sports/remax-white.png" },
    ],
    credits: "McLaren photo by Timfilbert, CC BY-SA 4.0, via Wikimedia Commons.",
    alsoWork: [
      { name: "CAA / McLaren F1", org: "Global activation events", goal: "Brought one of McLaren's partners to life through a series of activation events around the world.", imgs: [{ src: "/images/sports/photos/mclaren.webp", w: 1600, h: 1067 }] },
      { name: "Formula 1 and Oracle Red Bull Racing", org: "Chain Global", goal: "Opened conversations with Formula 1 and Oracle Red Bull Racing about using blockchain to deepen fan engagement.", imgs: [{ src: "/images/sports/photos/rb-garage.webp", w: 1800, h: 1013 }, { src: "/images/sports/photos/rb-max.webp", w: 1800, h: 1800 }] },
      { name: "Chicago White Sox stadium naming rights", org: "U.S. Cellular", goal: "U.S. Cellular held the naming rights to a stadium in a market it no longer served. I developed original activation concepts to keep a major asset delivering value.", imgs: [{ src: "/images/sports/photos/whitesox.webp", w: 1800, h: 1344 }] },
      { name: "MLB and the Milwaukee Brewers", org: "U.S. Cellular", goal: "A youth baseball surprise and delight activation with MLB and the Brewers, built around the community and captured on video.", imgs: [{ src: "/images/sports/photos/brewers-takeover.webp", w: 1600, h: 900 }] },
      { name: "NBA and the Oklahoma City Thunder", org: "U.S. Cellular", goal: "A live, pre game 360 degree video shot on the court before an NBA playoff game and streamed to fans in real time.", imgs: [{ src: "/images/sports/photos/thunder.webp", w: 1080, h: 608 }] },
      { name: "Russell Westbrook and Victor Oladipo", org: "U.S. Cellular", goal: "Two NBA stars, one brand story. We sponsored both and put them to work across every channel: television, radio, local and regional, out of home, social, fan engagement and surprise and delight. A Reddit AMA from the woods, on the U.S. Cellular network, proved the product works in the middle of nowhere, and it caught SportsCenter's attention.", imgs: [{ src: "/images/sports/photos/westbrook-team.webp", w: 1056, h: 594 }] },
      { name: "NCAA and the Nebraska Cornhuskers", org: "U.S. Cellular", goal: "As a Cornhuskers sponsor, we turned the stadium into a stage for on site activations and surprise and delight moments for fans.", imgs: [{ src: "/images/sports/photos/nebraska.webp", w: 1080, h: 760 }] },
      { name: "NFL and the Green Bay Packers", org: "U.S. Cellular", goal: "Shaped the early activation strategy for a U.S. Cellular partnership with the Packers.", imgs: [{ src: "/images/sports/photos/packers.webp", w: 1600, h: 1067 }] },
      { name: "PGA Tour and Re/Max World Long Drive", org: "Excel Golf Products (Zero Friction Golf Tees)", goal: "Through Zero Friction Golf Tees, the official golf tee of the Re/Max World Long Drive Championship, I worked inside the professional golf ecosystem: a PGA Tour rep, event presence, player sponsorships, licensing deals, television coverage and commercial spots.", imgs: [{ src: "/images/sports/photos/longdrive.webp", w: 1600, h: 1063 }] },
    ],
  },
  {
    slug: "zero-friction-golf-tees",
    title: "Zero Friction Golf Tees",
    category: "Inventor & Brand Builder",
    client: "Excel Golf Products (formerly Excel Golf Tee)",
    role: "Inventor and founder",
    period: "20+ years, still sold today",
    result: "40x profit growth in two years",
    thumb: "/images/zero-friction-tmb.webp",
    hero: "/images/zf-tee-in-play.webp",
    services: ["Product invention", "Brand and positioning", "PGA Tour strategy", "Retail and distribution"],
    stats: [
      { v: "40x", l: "Profit growth in two years" },
      { v: "+4 yds", l: "Longer than a wooden tee, with 5 yds tighter dispersion" },
      { v: "27 wins", l: "And 160 top 10s on the PGA Tour by 2007" },
      { v: "Week 1", l: "Winner and runner up on the PGA Tour both teed up with it" },
    ],
    overview: [
      "The golf tee is as old as the game, and nobody had questioned it. Zero Friction started as a joke over lunch and became a patented product that created the performance tee category and the winningest non wooden tee in PGA Tour history. Profit grew 40x in two years, and every competitor since has been chasing it.",
      "I was at Excel Golf Tee, then the second largest tee manufacturer in the United States, when a distributor mentioned over lunch that he was carrying a magnetic golf glove the USGA had ruled non conforming. We joked about making a tee that couldn't pass USGA standards either. Back at the office, the joke turned into research, and the research turned into Zero Friction, a business I founded inside Excel that grew into its own company.",
    ],
    challenge:
      "Most golfers can't remember the last time they bought a tee. In an industry where every driver, ball and glove came with a technology story, the tee had none. It was a sliver of wood sold by the bag, with no reason to pick one over another, and the few alternatives on the market were novelties. The challenge was to find a real, provable difference and convince the people who test equipment, the players who make a living with it and the buyers who decide what reaches the shelf.",
    approach: [
      {
        t: "Question the oldest product on the course",
        d: "USGA rules (Rule 6.2 of the Equipment Rules today) say a tee must not unduly influence the movement of the ball. My hypothesis was that the wooden tee already did. At impact the ball compresses into an egg shape, and every golfer has seen the lip of a wooden tee snap off on a good drive. If the ball can break the tee, the tee is pushing back on the ball.",
      },
      {
        t: "Build it, then prove it",
        d: "We took the idea to a local injection molder and Zero Friction was born. Independent testing by Golf Labs showed that at a 100 mph swing speed it sent the ball 4 yards farther than a wooden tee and tightened dispersion by 5 yards, 2.5 yards either side of the target line. On the course, that's the difference between the fairway and the rough.",
      },
      {
        t: "Turn the science into a promise",
        d: "Test data doesn't sell tees. A promise does. \"Less Resistance Equals More Distance\" turned a lab result into something every golfer understood in a second.",
      },
      {
        t: "Win the Tour before the shelf",
        d: "We hired a PGA Tour rep to work the Tour week to week, put the tee in players' hands for feedback and earn their trust. We never paid a single player to use it. In our very first week on Tour, the winner and the runner up both teed up with Zero Friction, and Konica Minolta's SwingVision camera caught it in slow motion for the world to see.",
      },
      {
        t: "Let the proof scale",
        d: "Thousands of professionals around the world put it in play, and Zero Friction still holds the record as the winningest non wooden tee in PGA Tour history.",
      },
      {
        t: "Create the category, and let the market follow",
        d: "The alternative tees before us were gimmicks. Zero Friction gave the category a credible technology story, and within a few years competitors were rushing out lookalikes to keep up. A commodity most golfers never thought about became one of the most talked about products in the game.",
      },
    ],
    outcomes: [
      "40x profit growth in two years",
      "4 yards longer and 5 yards tighter dispersion than a wooden tee, independently tested at a 100 mph swing speed",
      "Winner and runner up on the PGA Tour both used the tee in its first week",
      "27 PGA Tour wins and 160 top 10 finishes by 2007, without paying a single player to use it",
      "Protected by U.S. Design Patent D516,146, with me as a named inventor",
      "Created the performance tee category, with competitors following with similar products",
      "Played by thousands of professional golfers, and still the winningest non wooden tee in PGA Tour history",
      "Still sold today with the original design intact after more than 20 years, and the brand has since grown into Zero Friction Golf, with balls and gloves alongside the tee",
    ],
    spotlights: [
      {
        eyebrow: "The design",
        title: "Less contact. Less resistance.",
        text: "A wooden tee cradles the ball in a cup. Zero Friction holds it on three narrow prongs, so far less of the tee touches the ball at impact. These are the drawings filed with the U.S. Patent Office in March 2005, the design that went on to become the winningest non wooden tee in PGA Tour history.",
        img: { src: "/images/zf-patent-drawings.webp", w: 1624, h: 1134 },
      },
      {
        eyebrow: "The patent",
        title: "On the record with the U.S. Patent Office.",
        text: "The three prong design is protected by U.S. Design Patent D516,146, granted in February 2006 with me as a named inventor. It has since been cited by 37 later patents, and the original design is still the one on shelves today. It is one of three patents I hold.",
        img: { src: "/images/zf-patent-plaque.webp", w: 1600, h: 1120 },
        link: { label: "View the patent record", url: "https://patents.google.com/patent/USD516146S1/en" },
      },
      {
        eyebrow: "From the archive",
        title: "27 wins. 160 top 10s.",
        text: "By 2007 the Zero Friction website could claim 27 PGA Tour wins and 160 top 10 finishes, making it the winningest performance tee on Tour. Every one of them was earned on merit. We never paid a player to put it in play.",
        img: { src: "/images/zf-2007-header.webp", w: 740, h: 90 },
      },
      {
        eyebrow: "The original brand",
        title: "Built to win the wall.",
        text: "Tees were sold in plain bags hung on a wall of identical bags. I built the original Zero Friction logo and packaging to break that pattern, with a clear clamshell that put the three prong design front and center so golfers could see the difference before they ever read a word.",
        img: { src: "/images/zf-original-pack.webp", w: 275, h: 300 },
      },
    ],
    gallery: ["/images/zf-tee-yellow.webp", "/images/zf-tee-green.webp", "/images/zero-friction-tmb.webp"],
    videos: [],
  },
  {
    slug: "newkadena",
    title: "#NewKadena",
    category: "Brand & Identity",
    client: "Kadena",
    role: "Chief Marketing Officer",
    period: "2023 to 2025",
    result: "A full rebrand from retail crypto to institutional finance",
    thumb: "/images/newkadena-tmb.webp",
    hero: "/images/newkadena-hero.png",
    services: ["Brand strategy", "Brand identity and guidelines", "Messaging and positioning", "Website", "Launch campaign"],
    stats: [
      { v: "3", l: "Audiences served by one brand, retail, builders and institutions" },
      { v: "6 days", l: "Of site glitching, with a hidden letter each day spelling out the new brand idea" },
      { v: "0 to 1", l: "From no brand guidelines to a complete brand system" },
      { v: "100,000s", l: "Of social impressions from the logo teaser campaign" },
    ],
    overview: [
      "Kadena was changing what kind of company it was. It had been a crypto company working to promote a token inside the government regulations of the time. It was becoming a blockchain technology and infrastructure company, built for traditional financial institutions to build financial systems for the digital world. That meant a completely different buyer, and the brand had to change with the business.",
      "The old brand was bright pink with heavy gradients, built by builders for the retail crypto crowd. There were no brand guidelines, colors changed from one asset to the next, the type was hard to read and the look was far from ADA compliance. It was loud, playful and very degen. #NewKadena was the full rebrand. It covered a brand strategy, a new positioning and messaging framework, a logo and visual identity, the company's first brand guidelines, a redesigned website and a launch the community could take part in.",
      "The launch opened with a deliberate moment of disruption. For a week the homepage glitched with growing urgency, hiding a new clue in its source code each day, while teasers on social revealed the new logo a sliver at a time. That visual language carried across social, including coordinated profile takeovers by the community, and it drove hundreds of thousands of impressions. Like any bold rebrand it divided part of the community, but the audience it was built for responded the way we hoped. The financial institutions we showed it to reacted very positively. We went on to close institutional buyers and hire a full team around the brand to sell. It worked.",
    ],
    challenge:
      "The business was pivoting, and the brand had to serve three audiences at once. The retail investor, the traditional crypto buyer looking for returns, was still part of the community. The developer and software engineer, the builder layer, was the heart of the ecosystem. And the infrastructure arm of traditional finance was the key target for the new strategy. The old look told institutional buyers this was not for them, with no guidelines no two assets looked alike, and accessibility had never been a consideration. I had to build one brand that earned institutional trust without losing the builders or the community, and without announcing it at them.",
    approach: [
      {
        t: "Diagnose where we were, and name where we were going",
        d: "I opened the work by framing the shift for the whole company. Past: pink, builder focused, technology first, everything to everyone and siloed. Future: green, investor and institution focused, marketing first, goal oriented and transparent. Getting leadership to agree on that contrast made every later decision easier.",
      },
      {
        t: "Build a brand platform for institutional buyers",
        d: "Working through a mission, vision, purpose, positioning and personality, we landed on a mission to be the infrastructure for the world's infrastructure, and a purpose to provide the foundation for global business. The personality was four words, smart, direct, visionary and mature. The positioning was clear: for businesses leaning into blockchain, Kadena is the infrastructure for your infrastructure, because we have the support, stability and security you and the world need.",
      },
      {
        t: "Design one brand for three ICPs, and aim marketing at one",
        d: "The brand had to work for retail investors, for developers and for traditional finance, so the system was built to flex across all three. Marketing then focused on the buyer who mattered most to the pivot. Within institutions, the Digital Asset Manager became the primary persona, with the CTO, analyst and institutional investor as secondary. We mapped their mindset and the funnel from awareness through to a blockchain project on their roadmap, and set the message to match, Kadena Means Business.",
      },
      {
        t: "Design an identity that says stability, focus and balance",
        d: "The new mark was built from three ideas, stability, focus and balance, with progress as the direction. The pink gave way to a restrained navy and green palette, and the logo came in a controlled set of lockups. Readability and accessibility were designed in from the start, alongside the credibility the new look needed to carry with institutions. For the first time, Kadena had real brand guidelines, carried through the website, decks, merchandise and community channels.",
      },
      {
        t: "Launch it as a mystery the community could solve",
        d: "Before anything was explained, the homepage began to glitch. Each day for a week the glitch arrived sooner, after 45 seconds on the page on day one and after just 5 seconds on the last. Each day a single letter, drawn as ASCII art, was hidden in the homepage source code. Over six days the letters spelled out Powering the Human Layer of Blockchain, the idea behind Layer H, and the team tied community quests to every discovery. On launch day the glitch resolved into a new headline, Welcome to the #NewKadena, replacing the pink starry hero image for good.",
      },
      {
        t: "Tease the logo, one sliver at a time",
        d: "Alongside the glitching site, we posted teasers across social that revealed the new logo a little at a time. A pink cloth swayed in the wind as the camera slowly pushed in, showed a hint of what was underneath, then faded out. The old brand's color became the curtain, and the audience leaned in to see what was behind it. The campaign drove hundreds of thousands of impressions on social.",
      },
      {
        t: "Turn the last old Campfire into the reveal",
        d: "Kadena's regular community livestream was called Campfire, and I made the last one of the old era part of the story. Our host, Tyler, recorded a normal open. In post, the stream glitched over to me at my desk, where I spoke for ten minutes about the changes and what was coming next. It then glitched back to Tyler for the close. It told the community the old Kadena was ending and that #NewKadena was on the way.",
      },
      {
        t: "Build the full system behind the mystery",
        d: "The takeover bought time to build everything behind it. The website, style guide, brand book, messaging, swag and launch materials moved forward in parallel. The new site went live in early January, followed by a livestream that officially introduced the new brand to the community. Many people praised the direction right away. Others pushed back, as people do when something they love changes. What mattered most was the reaction from the financial institutions we showed the new brand to, which was very positive.",
      },
      {
        t: "Move the whole company, not just the logo",
        d: "A rebrand only works if the company behaves differently. The channels and tools moved too, with LinkedIn alongside X and HubSpot alongside Discord, so the way we showed up matched the new identity.",
      },
    ],
    outcomes: [
      "Closed institutional buyers, the customers the pivot was built to win",
      "Hired a full team around the brand to sell it",
      "A very positive response from the financial institutions the new brand was shown to",
      "The company's first brand guidelines and a consistent brand system with readability and accessibility built in",
      "A clear brand platform, positioning and message built for institutional buyers",
      "Hundreds of thousands of social impressions from the logo teaser campaign, plus active community discussion with strong support and honest pushback",
    ],
    gallery: [],
    videos: [],
    related: [{ slug: "chainweb-evm", label: "Chainweb EVM launch" }],
    filler: ["challenge", "approach"],
  },
  {
    slug: "uscellular-psa",
    title: "U.S. Cellular",
    category: "Brand Content",
    client: "U.S. Cellular",
    role: "Senior Manager, Digital and Social Media",
    period: "Dec 2013 to Nov 2017",
    result: "Over $2M saved in year one",
    thumb: "/images/uscc-tmb.webp",
    hero: "/images/uscellularpsa-hero.png",
    services: ["In house creative studio", "Content series", "360 video", "Activations"],
    stats: [
      { v: "$2M+", l: "Saved in the in house studio's first year" },
      { v: "50M+", l: "Views from 200+ videos" },
      { v: "9 pt", l: "Lift in brand consideration" },
      { v: "Cannes", l: "Lions shortlisted PSA" },
    ],
    overview: [
      "U.S. Cellular was the big player in hundreds of small markets. The challenge was making a national carrier feel like it belonged in every one of them.",
      "I led national digital, social and brand programs with a $20M+ annual budget and an 11 person team. We moved spend from television to digital based on a marketing mix analysis, then built an in house creative studio that saved more than $2M in its first year while producing 200+ videos, 50M+ views and a 9 point lift in brand consideration.",
      "Some programs were built with our agency partners at MullenLowe and others were produced entirely by my team. Together they turned the brand into the storyteller for the towns it served.",
    ],
    challenge:
      "Budget was concentrated in television and outside agencies while customers had moved to digital and social. Many of them also doubted a regional carrier could keep them connected beyond their own town.",
    approach: [
      { t: "Follow the data", d: "A marketing mix analysis showed where dollars were working, and television budget moved to digital." },
      { t: "Build the studio in house", d: "An internal creative team replaced outside spend, saving more than $2M in year one while producing 200+ videos." },
      { t: "Make local stories national", d: "Episodic series built around the people and places in our footprint, released across social all year long." },
    ],
    outcomes: [
      "Over $2M saved in year one",
      "200+ videos and 50M+ views, with a 9 point lift in brand consideration",
      "Industry awards including the TOPS award, plus a Webby Award honoree and a Cannes Lions shortlisted PSA",
    ],
    gallery: [],
    videos: [],
    chapters: usccChapters,
    related: [{ slug: "summerfest", label: "Summerfest, from a test to a backstage studio" }],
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
    "Chainweb EVM was the biggest product milestone in Kadena's history, opening the network to the world's largest community of smart contract developers. As CMO I led the go to market, coordinating 75+ partner companies into a single launch. Within three months it reached 8,000+ testnet users and 1,000+ deployed smart contracts.",
    "The campaign built anticipation before it explained anything. It brought back the hidden logo idea from #NewKadena, showing partner logos under cover and revealing them in stages so the scale and credibility of the ecosystem landed before launch day did.",
  ],
  hrblock: [
    "At Fusion92 I led one of the agency's longest running partnerships, helping H&R Block reinvent how people buy and use tax software. Together we built a direct to consumer channel that put software in people's homes, introduced patented authentication technology and raised the bar for the in store and online experience.",
    "When the account was at risk, I stepped in as client lead. Retaining it protected a $3M to $4M a year relationship that spanned 19 tax seasons and more than $100M in software sales, and secured several more seasons of revenue.",
  ],
  "croatian-football": [
    "Croatia plays some of the most watched football on the planet, and its fans are among the most passionate. As CMO at Kadena I negotiated and activated a multi year partnership with the Croatian National Football Federation, putting the brand on the national team jerseys and in front of a World Cup audience.",
    "The partnership drove 200K+ new user activations and grew community engagement more than 200%, at rates 6x the industry benchmark. Mobile first campaigns drove app downloads, and full funnel paid media scaled 400% to turn that audience into developer and partner leads.",
  ],
  "new-england-patriots": [
    "Chain needed credibility with an audience that had never heard of it. A partnership with the New England Patriots, one of the most recognizable franchises in sports, delivered it overnight.",
    "I built and activated the partnership across branded content, stadium presence and fan moments that connected blockchain technology to the game day experience, in the stadium and online. The relationships it created also helped open the door to Tiffany & Co.",
  ],
  "miami-heat": [
    "Miami was the center of the blockchain boom, and Chain wanted to be part of the community, not just on the scoreboard. The partnership with the Miami Heat was built to connect the technology to real impact in the city.",
    "Alongside the in game content, jumbotron ticket giveaways and announcement campaign, the program put local schools and STEM programs at its center, bringing students and families into the arena experience. It showed how a sports partnership can earn goodwill well beyond visibility.",
  ],
  "chain-wallet": [
    "Self custody was where crypto was heading, but most wallets were built for people who already understood it. Chain Wallet was designed to change that, giving people full control of their digital assets through an experience that felt secure and simple from the first tap.",
    "I led it end to end, from positioning, UX and UI direction and visual design to user education, production and go to market. The result was a wallet built around clarity and trust that helped bring a broader audience into Web3.",
  ],
  "lukka-driven-by-data": [
    "Crypto data for financial institutions is a hard story to tell. Driven by Data made it simple by putting it on a race track, through a global partnership with Rokit Venturi Racing in Formula E.",
    "The campaign showed how race teams capture data, run models and use simulation to make the car faster, the same way institutions depend on reliable crypto data to run their businesses. It generated qualified business development leads and paid for itself, turning a profit in its very first season.",
  ],
};

const extraMeta: Record<string, { category: string; result: string; role: string; period: string; services: string[] }> = {
  "chainweb-evm": { category: "Product Launch", result: "75+ partners and 1,000+ smart contracts in three months", role: "Chief Marketing Officer, Kadena", period: "2023 to 2025", services: ["Product launch", "Partnerships", "Teaser campaign"] },
  "croatian-football": { category: "Sports Partnership", result: "200K+ new user activations from one partnership", role: "Chief Marketing Officer, Kadena", period: "2023 to 2025", services: ["Partnership", "Mobile campaign", "Content"] },
  "chain-wallet": { category: "Product Launch", result: "A self custody wallet built around clarity and trust", role: "Chief Marketing Officer, Chain", period: "2022", services: ["Positioning", "UX direction", "Go to market"] },
  "miami-heat": { category: "Sports Partnership", result: "A partnership that put local schools first", role: "Chief Marketing Officer, Chain", period: "2022", services: ["Partnership", "Community", "In game content"] },
  "new-england-patriots": { category: "Sports Partnership", result: "Instant credibility from one of sports' biggest franchises", role: "Chief Marketing Officer, Chain", period: "2022", services: ["Partnership", "Stadium presence", "Content"] },
  "lukka-driven-by-data": { category: "Partnership", result: "Profitable in its first season", role: "Global Head of Marketing, Lukka", period: "2020 to 2022", services: ["Sponsorship", "Campaign", "Lead generation"] },
  hrblock: { category: "Retail & E-Commerce", result: "19 tax seasons and $100M+ in software sales", role: "Group Account Director, Fusion92", period: "2019 to 2020", services: ["Strategy", "Retail", "Product innovation"] },
  "uscellular-activations": { category: "Brand Content", result: "Content that made a carrier feel local", role: "Senior Manager, Digital and Social Media", period: "2013 to 2017", services: ["Content", "Activations", "360 video"] },
};

const featuredSlugs = new Set(featured.map((f) => f.slug));
const folded = new Set(["tiffany-nftiff", "lukka-unicorn", "newkadena", "uscellular-psa", "uscellular-activations"]);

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


/* ---------- Summerfest and live activations (U.S. Cellular) ---------- */
const sf = (n: string) => `/images/summerfest/${n}.webp`;
const summerfest: CaseStudy = {
  slug: "summerfest",
  title: "Summerfest",
  category: "Experiential",
  client: "U.S. Cellular",
  role: "Senior Manager, Digital and Social Media",
  period: "2014 to 2017",
  result: "A self funded test that became a permanent backstage studio",
  thumb: "/images/summerfest-tmb.webp",
  hero: sf("sf-main-stage-night"),
  services: ["Experiential", "Real time social", "Content production", "Sponsorship activation"],
  stats: [
    { v: "14 days", l: "On the ground at the world's largest music festival" },
    { v: "Year 1", l: "Funded entirely from my budget as a test" },
    { v: "Tent → Studio", l: "From a 10x10 pop up to a permanent backstage studio" },
  ],
  overview: [
    "U.S. Cellular had its name on a stage at Summerfest in Milwaukee, and every year the events team brought the mobile tour, a few prizes and a table of giveaways. Meanwhile local social was exploding, and for two weeks the festival was the biggest conversation in the market. The sponsorship was buying a logo on a stage, not a place in that conversation.",
    "I offered the events team a deal. Let my team work the festival in real time, and I would pay for all of it. We went further than anyone expected, becoming the festival's own voice on social. What was planned as a small test beat every goal the events team had, and it grew into a program the business funded for years, ending with a permanent content studio built backstage that is still in use today.",
  ],
  challenge:
    "Once the gates opened, Summerfest's own social channels went quiet. The entire festival team was working the grounds, so the questions, complaints and problems fans posted to Summerfest went unanswered for hours. Thousands of people were talking to the festival, and nobody was talking back. For a sponsor, that silence was the opportunity.",
  approach: [
    { t: "Start with their goals, not ours", d: "I sat down with the events and activation team to understand what they needed the festival to deliver, then showed how real time social could move their numbers." },
    { t: "Take the risk off the table", d: "They were reluctant, so I funded the entire first year from my own budget. If it failed, it cost them nothing." },
    { t: "Become the festival's voice", d: "We offered to act as Summerfest's social arm. My team monitored the festival's pages and answered fans as U.S. Cellular, the official partner, solving problems and answering questions for people who never addressed us at all." },
    { t: "Listen, then show up", d: "Social listening across the grounds found fans who needed help, and the team surprised them on the spot, customers first." },
    { t: "Become the newsroom", d: "Once the in house studio existed, we shifted from responding to producing, capturing the festival and the city and publishing as close to real time as we could." },
  ],
  outcomes: [
    "Year one beat every goal the events team set, and they asked us to come back",
    "Engagement on U.S. Cellular's channels surged and traffic to the stage climbed, because the brand was answering everyone at the festival",
    "Earned the credibility of being the brand that showed up when fans needed help, and showed Summerfest the opportunity so clearly that it later staffed its own social team to take the role back",
    "The events team took over the cost of the program from year two on",
    "Grew from a table and a 10x10 tent to a backstage trailer, then a permanent studio I planned and saw built, still in use today",
    "Every piece of content produced in house, part of more than $2M saved in the studio's first year",
  ],
  chapters: [
    {
      id: "year-one",
      name: "Year one: the test that took over",
      org: "U.S. Cellular",
      period: "2014",
      kicker: "A small test with a table and a tent turned into the best performing part of the festival.",
      stats: [],
      story: [
        "The first year was deliberately simple. A small team on site, a social listening dashboard and a supply of the things festival goers run out of, from U.S. Cellular branded portable chargers to sunscreen, sunglasses, lip balm and ponchos. When someone posted a problem, we found them and fixed it.",
        "The bigger move was online. With Summerfest's team busy on the grounds, we monitored the festival's pages and replied as U.S. Cellular, the official partner, answering questions and solving problems that had nothing to do with us. Fans got help fast, and they got it from us. Our engagement took off, and so did the traffic to our stage.",
        "One post changed everything. A young woman had brought her sister to her first concert, Bruno Mars, only to learn at the gate that the tickets they bought online were fake. Her sister posted about it, and within minutes my team reached out with free tickets to get them inside. We didn't know they were U.S. Cellular customers. They were.",
        "Bruno Mars' team was watching social too. They thanked U.S. Cellular publicly and upgraded the sisters to the front row, seats we never could have offered. It was the kind of moment no media plan can buy, and it showed the events team exactly what real time social could do.",
      ],
      did: [
        "Funded the full test from my own budget to remove the risk for the events team",
        "Took over as Summerfest's social arm, answering fans on the festival's pages as the official partner",
        "Ran social listening across the festival to find fans who needed help",
        "Delivered on the spot rescues with chargers, sun gear and ponchos",
        "Turned a ticket scam into a front row Bruno Mars moment",
      ],
      result: "Every event goal beaten, and a program the events team asked to keep and paid for from then on.",
      rows: [
        [{ src: sf("sf-crowd-golden-hour"), w: 640, h: 640 }, { src: sf("sf-stage-booth"), w: 1280, h: 720 }],
        [{ src: sf("sf-grounds-aerial"), w: 1280, h: 720 }, { src: sf("sf-crowd-day"), w: 1280, h: 720 }],
      ],
      videos: [],
    },
    {
      id: "newsroom",
      name: "Running the festival like a newsroom",
      org: "In house studio",
      period: "2015 to 2017",
      kicker: "Once we had our own studio, we stopped reacting to the festival and started covering it.",
      stats: [],
      story: [
        "With the in house video team in place, the focus shifted to capturing Summerfest and Milwaukee as they happened. We celebrated the city at landmarks like Mader's, Kopp's Frozen Custard, the Miller Caves and the Bronze Fonz, sampled food from every booth on the grounds and interviewed customers about why they came back every year.",
        "We filmed some of the biggest artists of the moment, including Walk the Moon, Dustin Lynch and Lauren Alaina, on 360 cameras and shared it with our communities. While Shut Up and Dance was the number one song in the country, we set up a backstage interview with Walk the Moon for our radio partner, FM 106.1, and produced both the video and the audio. We also arranged interviews for local news stations, hosted meet and greets and staged surprise activations around town.",
        "Speed was the whole point. The crew shot all day, then edited from a backstage trailer or the hotel bar at night so the content went out while the festival was still talking about it.",
      ],
      did: [
        "Produced festival and city content at Mader's, Kopp's, the Miller Caves, the Bronze Fonz and every food booth",
        "Captured Walk the Moon, Dustin Lynch and Lauren Alaina in 360 video",
        "Arranged and produced a backstage Walk the Moon interview for FM 106.1, on video and audio",
        "Set up local news interviews, meet and greets and surprise activations around Milwaukee",
      ],
      result: "Agency quality festival coverage at newsroom speed, produced entirely in house.",
      rows: [
        [{ src: sf("sf-wtm-interview"), w: 640, h: 640 }, { src: sf("sf-wtm-backstage"), w: 960, h: 540 }],
        [{ src: sf("sf-bts-food-shoot"), w: 1080, h: 1080 }, { src: sf("sf-food-tour"), w: 1280, h: 720 }],
        [{ src: sf("sf-public-enemy"), w: 960, h: 540 }, { src: sf("sf-crowd-night"), w: 1280, h: 720 }],
        [{ src: sf("sf-grounds-camera"), w: 960, h: 540 }, { src: sf("sf-bts-edit"), w: 1080, h: 1080 }],
      ],
      videos: [],
    },
    {
      id: "backstage-studio",
      name: "From a tent to a studio",
      org: "U.S. Cellular",
      period: "2014 to 2017",
      kicker: "The footprint grew every year, until it became part of the venue itself.",
      stats: [],
      story: [
        "In 2014 the whole operation was a table and a 10x10 pop up tent. From 2015 through 2017 the team worked out of a dedicated trailer backstage at the U.S. Cellular Connection Stage.",
        "When U.S. Cellular renewed its sponsorship for a new stage, my team was deeply involved in the renewal. I wrote the plan for a permanent studio backstage, built for interviewing guests and hosting celebrity Q&As, oversaw its construction and was there for the public announcement. I moved on before the next festival, so I never got to use it myself, but the space is still there today.",
      ],
      did: [
        "Scaled the on site footprint from a pop up tent to a backstage trailer",
        "Helped shape the sponsorship renewal for the updated venue",
        "Planned a permanent backstage studio for interviews and celebrity Q&As and oversaw its construction",
      ],
      result: "A permanent studio at the festival, built from a test that started with a folding table.",
      rows: [
        [{ src: sf("sf-connection-stage-day"), w: 1080, h: 1080 }, { src: sf("sf-connection-stage-night"), w: 1080, h: 1080 }],
        [{ src: sf("sf-old-stage"), w: 640, h: 480 }, { src: sf("sf-stage-skyline"), w: 1080, h: 1080 }],
        [{ src: sf("sf-new-stage"), w: 1600, h: 1600, ar: 16 / 9, pos: "50% 42%" }],
      ],
      videos: [],
    },

  ],
  gallery: [],
  videos: ["lgOeBKoVmRk", "wO4LHT4jD7Y"],
  related: [{ slug: "uscellular-psa", label: "U.S. Cellular content series" }],
};

more.push(summerfest);

/* ---------- Chainweb EVM, full case study layered on the generated entry ---------- */
const chainwebEvmDetail: Partial<CaseStudy> = {
  overview: [
    "Chainweb EVM was the biggest product moment in Kadena's history. A network that had run without a single interruption since 2020 was adding 20 new chains running fully standard Solidity and EVM, doubling its capacity and opening the door to the largest developer community in crypto. As CMO I led the go to market.",
    "We unveiled it at ETHDenver 2025, brought 75+ partner companies into a single coordinated launch and, within three months, reached 8,000+ testnet users and 1,000+ deployed smart contracts.",
  ],
  challenge:
    "Ethereum developers had no reason to look at Kadena. Most of the market knew the name Chainweb, very few knew Pact, and every chain in crypto was claiming to have solved scaling. The launch had to give Solidity builders a reason to care, prove the technology was real and show an ecosystem big enough to bet on.",
  approach: [
    { t: "Lead with the builder's pain", d: "No more fighting to get into a block, no gas spikes and no need to run your own appchain. The message spoke to what Solidity developers deal with every day rather than to Kadena's architecture." },
    { t: "Prove it on day one", d: "A developer preview with two EVM chains was live at launch and demoed on stage and at the booth at ETHDenver, backed by a DevKit and a dedicated landing page for every builder who stopped by." },
    { t: "Give developers a reason to move now", d: "A $50M grants program and an early access developer community turned interest into projects." },
    { t: "Show the ecosystem before the product", d: "The teaser campaign brought back the hidden logo idea from #NewKadena, revealing partner logos in stages so the scale and credibility of the ecosystem landed before launch day did." },
  ],
  outcomes: [
    "75+ partner companies coordinated into one launch",
    "8,000+ testnet users and 1,000+ deployed smart contracts within three months",
    "Unveiled at ETHDenver 2025 alongside a $50M developer grants program",
  ],
};
const hrblockDetail: Partial<CaseStudy> = {
  overview: [
    "For 19 tax seasons, Fusion92 and H&R Block worked together to change how people buy and use tax software. The partnership built a direct to consumer channel that put software in people's homes, introduced patented authentication technology and raised the bar for the in store and online experience, adding up to more than $100M in software sales.",
    "I led the account as Group Account Director, running the retail tax software program end to end, from package design through printing, distribution and point of purchase. When the relationship was at risk, I stepped in as client lead and kept a $3M to $4M a year account, securing several more seasons of revenue.",
  ],
  challenge:
    "Tax software lives or dies in a few short months. Every season the packaging, printing, shipping and in store displays had to land on time, in every retail location, with no room for a slip. And after nearly two decades, a long running agency relationship was at risk of ending.",
  approach: [
    { t: "Own the relationship", d: "Stepped in as client lead, rebuilt trust with the H&R Block team and made the agency accountable for outcomes again, not just deliverables." },
    { t: "Run retail end to end", d: "Managed the full retail software program in one place, from package design and printing to distribution and point of purchase displays, so nothing fell between vendors." },
    { t: "Keep innovating inside a mature program", d: "Supported the direct to consumer channel and the in store and online experience, keeping a 19 season partnership feeling current." },
  ],
  outcomes: [
    "Retained a $3M to $4M a year account and secured several more seasons of revenue",
    "A relationship spanning 19 tax seasons and more than $100M in software sales",
    "Retail tax software delivered end to end, from design and print to distribution and point of purchase",
  ],
};
for (let k = 0; k < more.length; k++) if (more[k].slug === "hrblock") more[k] = { ...more[k], ...hrblockDetail };
/* Sports partnerships each get their own page, built from the chapter content */
const sportsPage: Record<string, string> = { "new-england-patriots": "patriots", "miami-heat": "heat", "lukka-driven-by-data": "formula-e", "croatian-football": "croatia" };
for (let k = 0; k < more.length; k++) {
  const ch = sportsChapters.find((c) => c.id === sportsPage[more[k].slug]);
  if (ch) more[k] = { ...more[k], stats: ch.stats, chapters: [ch], gallery: [], videos: [], related: [{ slug: "sports-partnerships", label: "Sports Partnerships, the full playbook" }] };
}
for (let k = 0; k < more.length; k++) if (more[k].slug === "chainweb-evm") more[k] = { ...more[k], ...chainwebEvmDetail };

export const allCaseStudies: CaseStudy[] = [...featured, ...more];

export const getCaseStudy = (slug: string) => allCaseStudies.find((c) => c.slug === slug);
