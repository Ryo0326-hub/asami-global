export const site = {
  name: "Asami Global",
  nameJa: "アサミグローバル株式会社",
  legalName: "Asami Global Co., Ltd.",
  tagline: "Olympic Legacy in Action.",
  description:
    "Asami Global is a premium trans-Pacific diplomacy and commercialization platform — converting Olympic legacy, sports, culture, education, and commerce into scalable, government-aligned international systems.",
  url: "https://asamiglobal.com",
  bases: [
    { city: "Tokyo", region: "Japan", note: "Headquarters" },
    {
      city: "Makinohara",
      region: "Shizuoka",
      note: "Coastal office · Shizunami Beach",
    },
  ],
} as const;

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "Platform", href: "/platform" },
  { label: "Four Pillars", href: "/four-pillars" },
  { label: "Surf Exchange", href: "/surf-exchange" },
  { label: "Founder", href: "/founder" },
  { label: "Credentials", href: "/credentials" },
  { label: "Contact", href: "/contact" },
];

export type Pillar = {
  id: string;
  letter: string;
  name: string;
  role: string;
  summary: string;
  points: string[];
  primary?: boolean;
};

export const pillars: Pillar[] = [
  {
    id: "sports",
    letter: "A",
    name: "Sports Diplomacy",
    role: "Primary visibility engine",
    summary:
      "Elite athletes and Olympic programming drive public engagement and justify government funding — the entry point into every other pillar.",
    points: [
      "Hawaii–Japan Surf Exchange System",
      "Athlete-led bilateral exchange",
      "Olympic high-performance pipelines",
    ],
    primary: true,
  },
  {
    id: "cultural",
    letter: "B",
    name: "Cultural Diplomacy",
    role: "Soft power execution",
    summary:
      "Heritage exchange and regional identity programming — tea ceremony, coastal culture, and athlete-anchored storytelling across the Pacific.",
    points: [
      "Tea ceremony as cultural bridge",
      "Shizuoka · Hawaii · California identity",
      "Athlete-anchored narrative",
    ],
  },
  {
    id: "education",
    letter: "C",
    name: "Education Diplomacy",
    role: "Next-generation pipeline",
    summary:
      "Youth and institutional partnerships that turn exchange into durable leadership pipelines between Japanese and U.S. schools.",
    points: [
      "School integration (Japan ↔ USA)",
      "Youth leadership development",
      "Intercultural exchange models",
    ],
  },
  {
    id: "commerce",
    letter: "D",
    name: "Cultural Commerce Diplomacy",
    role: "Revenue activation",
    summary:
      "Export-driven economic activation — Makinohara green tea and tourism programming aligned with public-sector partners on both sides.",
    points: [
      "Makinohara green tea export",
      "Sport- and culture-led tourism",
      "Government-aligned revenue systems",
    ],
  },
];

export type Athlete = {
  name: string;
  role: string;
  location: string;
  bio: string;
};

export const athletes: Athlete[] = [
  {
    name: "Carissa Moore",
    role: "4× WSL World Champion",
    location: "Hawaii",
    bio: "First-ever women's Olympic surfing gold medalist (Tokyo 2020). Anchor athlete for global exchange visibility; trained at Shizunami pre-Games.",
  },
  {
    name: "Kolohe Andino",
    role: "Tokyo 2020 U.S. Olympian",
    location: "San Clemente, California",
    bio: "Represents one of the world's premier high-performance surf ecosystems and the U.S. coaching and athlete pipeline.",
  },
  {
    name: "Kei Kobayashi",
    role: "Japan National Surf Team",
    location: "Japan",
    bio: "Bridge between Japanese elite sport and local youth development across the exchange corridor.",
  },
];

export type Credential = {
  issuer: string;
  year: string;
  title: string;
  description: string;
  source?: string;
  legacy?: boolean;
};

export const credentials: Credential[] = [
  {
    issuer: "USOPC",
    year: "2021",
    title: "Official Thank-You Letter",
    description:
      "Recognizing support that helped Team USA prepare for and compete at the Tokyo 2020 Games. Signed by Rick Adams (Chief, Sport Performance & NGB Services) and Finbarr Kirwan (Chief, Olympic Sport).",
    source: "U.S. Olympic & Paralympic Committee",
    legacy: true,
  },
  {
    issuer: "Team USA",
    year: "2020",
    title: "Certificate of Appreciation",
    description:
      "Issued in recognition of contribution to Team USA's performance at the Olympic Games Tokyo 2020, bearing the official United States Olympic Team seal.",
    source: "United States Olympic Team",
    legacy: true,
  },
  {
    issuer: "Government of Japan",
    year: "2021",
    title: "14 of 24 Team USA Host Towns",
    description:
      "Personally secured and managed 14 of the 24 officially registered Team USA Host Towns — more than half the entire U.S. Host Town network nationwide.",
    source: "Official Host Town registration map",
    legacy: true,
  },
  {
    issuer: "USA Surfing",
    year: "2021",
    title: "Makinohara Pre-Olympic Camp",
    description:
      "Organized Team USA's pre-Games surf training camp at Shizunami, named as USOPC Japanese Special Advisor and key organizer alongside Mayor Sugimoto and USA Surfing CEO Greg Cruse.",
    source: "USA Surfing official release",
  },
  {
    issuer: "Bloomberg Japan",
    year: "2016",
    title: "Named Citigroup Hire",
    description:
      "Reported appointment as Head of Equity Execution Services at Citigroup Securities Japan, after a senior equity-execution role at Barclays.",
    source: "Bloomberg Japan, June 7, 2016",
  },
  {
    issuer: "Asahi Shimbun",
    year: "2022",
    title: "牧之原に移住 — Makinohara Legacy",
    description:
      "Profile of the Makinohara coastal office and intent to nurture the bonds built through the Olympic Host Town program.",
    source: "Asahi Shimbun, April 9, 2022",
  },
  {
    issuer: "Shizuoka Shimbun",
    year: "2022",
    title: "五輪の恩 牧之原に還元",
    description:
      "Front-page evening edition on returning Olympic gratitude to Makinohara through athlete recruitment and education activities toward LA 2028.",
    source: "Shizuoka Shimbun, May 25, 2022",
  },
  {
    issuer: "Yomiuri Shimbun",
    year: "2022",
    title: "牧之原の交流レガシーに",
    description:
      "Profile confirming the USOPC Japan Representative role (2018–2022) coordinating national governing bodies and Japanese municipalities.",
    source: "Yomiuri Shimbun, August 28, 2022",
  },
];

export type Network = { name: string; role: string };

export const networks: Network[] = [
  { name: "U.S.-Japan Council", role: "Member (米日カウンシル)" },
  { name: "TELL Japan", role: "Event Director — Tokyo Tower Climb" },
  { name: "Tokyo American Club", role: "Member — InTouch profile" },
  { name: "USOPC", role: "Former contracted Japan Special Advisor" },
];

export type Stat = { value: string; label: string };

export const stats: Stat[] = [
  { value: "14 / 24", label: "Team USA Host Towns secured & managed" },
  { value: "15", label: "Prefectures, Hokkaido to Miyazaki" },
  { value: "28", label: "Years in global investment banking" },
  { value: "4", label: "Integrated diplomacy pillars" },
];

export type CorridorNode = {
  id: string;
  label: string;
  sub: string;
};

export const corridorNodes: CorridorNode[] = [
  { id: "jp", label: "Makinohara · Shizuoka", sub: "Shizunami Beach" },
  { id: "hi", label: "Hawaii", sub: "Moore Aloha Foundation" },
  { id: "ca", label: "San Clemente, CA", sub: "High-performance surf" },
];
