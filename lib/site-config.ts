export type ConfiguredLink = {
  label: string;
  href: string;
};

export type Game = {
  slug: string;
  title: string;
  genre: string;
  tagline: string;
  description: string;
  artwork: string;
  artworkAlt: string;
  platforms: string[];
  storeLinks: ConfiguredLink[];
  availabilityNote: string;
};

export const siteConfig = {
  name: "RoA Interactive",
  shortName: "RoA",
  description:
    "Independent minds. Creative worlds. Unforgettable experiences. RoA Interactive makes games designed to bring people together.",
  url: "https://roa.co.in",
  contactEmail: "support@roa.co.in",
  legalEntity: "RoA Interactive (individual / sole proprietorship)",
  privacyPolicyLastUpdated: "15 December 2026",
  socials: [] as ConfiguredLink[],
};

export const games: Game[] = [
  {
    slug: "move-your-butt",
    title: "Move Your Butt",
    genre: "Multiplayer party game",
    tagline: "A little movement. A lot of together.",
    description:
      "A multiplayer party-game experience built for quick rounds, friendly competition, and big-room energy.",
    artwork: "/move-your-butt-art.svg",
    artworkAlt:
      "Original abstract concept illustration for Move Your Butt, not a gameplay screenshot.",
    platforms: [],
    storeLinks: [],
    availabilityNote:
      "Platform and release details will be shared when they are confirmed.",
  },
];
