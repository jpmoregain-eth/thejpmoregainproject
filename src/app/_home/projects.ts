export const CATEGORIES = ["Web & AI", "Agent Tools", "Mobile Apps"] as const;

export type Category = (typeof CATEGORIES)[number];

export type Project = {
  name: string;
  category: Category;
  description: string;
  tags: string[];
  url: string;
};

export const projects: Project[] = [
  {
    name: "AgentBear Corps",
    category: "Web & AI",
    description:
      "AI-powered news platform covering the frontier of artificial intelligence. Breaking stories, hot takes and deep analysis.",
    tags: ["AI", "News", "Next.js"],
    url: "https://agentbearcorps.com",
  },
  {
    name: "Storage Array History",
    category: "Web & AI",
    description:
      "Archive of enterprise storage arrays — 50+ spec sheets from DellEMC, IBM, HPE, NetApp and more, 2000–2025.",
    tags: ["Storage", "Archive"],
    url: "https://storage-array-history.vercel.app",
  },
  {
    name: "Heng Heng Casino",
    category: "Web & AI",
    description:
      "Side project for a good friend who loves running casino games at home in his spare time.",
    tags: ["Next.js", "React", "TS"],
    url: "https://henghengcasino.vercel.app",
  },
  {
    name: "DragonClaw",
    category: "Agent Tools",
    description:
      "AI tools for OpenClaw power users, incl. a bilingual YouTube & Bilibili video summarizer.",
    tags: ["OpenClaw", "Bilingual"],
    url: "https://github.com/jpmoregain-eth/dragonclaw",
  },
  {
    name: "OpenClaw BRM",
    category: "Agent Tools",
    description:
      "Backup, recovery and migration CLI for OpenClaw agents. Move agents between systems with one command.",
    tags: ["CLI", "DevOps", "Python"],
    url: "https://github.com/jpmoregain-eth/openclaw-brm",
  },
  {
    name: "Tiered Memory",
    category: "Agent Tools",
    description:
      "Two-tier memory for OpenClaw agents: QMD semantic search for hot memories, SQLite archive with LLM summaries.",
    tags: ["ClawHub", "Memory"],
    url: "https://clawhub.com/jpmoregain-eth/agent-tiered-memory",
  },
  {
    name: "Pathway of Eternity",
    category: "Mobile Apps",
    description:
      "Idle dungeon RPG in pixel art. Tap to strike, loot epic gear, craft your build and push deeper with every journey.",
    tags: ["Game", "Idle RPG", "iOS", "Android"],
    url: "/pathway-of-eternity",
  },
  {
    name: "Fork This Dragon",
    category: "Mobile Apps",
    description:
      "A retro text RPG with developer humor. Fight bugs, gear up, and challenge the Legacy Dragon.",
    tags: ["Game", "RPG", "Android"],
    url: "/fork-this-dragon",
  },
  {
    name: "Ayah",
    category: "Mobile Apps",
    description:
      "Daily Quran verse in Arabic with English, Malay or Indonesian translation, footnotes and easy sharing.",
    tags: ["Flutter", "Android"],
    url: "/ayah",
  },
  {
    name: "Gita",
    category: "Mobile Apps",
    description:
      "Daily Bhagavad Gita shloka companion with Sanskrit verses, translations and audio.",
    tags: ["Flutter", "Android"],
    url: "/gita",
  },
  {
    name: "Verbum",
    category: "Mobile Apps",
    description:
      "Daily Bible verse in Jerome's Latin Vulgate beside the King James — 66 books and 30,000+ verses.",
    tags: ["Bible", "Latin", "Android"],
    url: "/verbum",
  },
  {
    name: "This Is Home",
    category: "Mobile Apps",
    description:
      "Singapore property app with news, sales listings, rentals and market trends.",
    tags: ["React Native", "Property"],
    url: "/this-is-home",
  },
  {
    name: "SG Lottery Results Checker",
    category: "Mobile Apps",
    description:
      "Unofficial app for 4D & TOTO results in Singapore, with draw history, a number generator and prize breakdowns.",
    tags: ["iOS", "Android"],
    url: "/sg-lottery-4d-toto",
  },
  {
    name: "Jing",
    category: "Mobile Apps",
    description:
      "Your personal sanctuary of calm. Immersive soundscapes and gentle sessions for sleep and focus.",
    tags: ["Wellness", "iOS", "Android"],
    url: "/jing",
  },
  {
    name: "MY Lottery Results Checker",
    category: "Mobile Apps",
    description:
      "Unofficial app for 3D–6D and Lotto results in Malaysia, plus daily lucky numbers.",
    tags: ["Malaysia", "iOS", "Android"],
    url: "/totomy",
  },
  {
    name: "PH Lottery Results Checker",
    category: "Mobile Apps",
    description:
      "Unofficial app for 2D EZ2, 3D Swertres, 4D, 6D and Lotto results, five years of history, Swerte lucky numbers and Tito's bet check.",
    tags: ["Philippines", "iOS", "Android"],
    url: "/totoph",
  },
];
