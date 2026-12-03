export type SocialId =
  | "github"
  | "linkedin"
  | "x"
  | "instagram"
  | "letterboxd"
  | "email";

export interface SocialProfile {
  id: SocialId;
  label: string;
  href: string;
  external: boolean;
  name: string;
  handle: string;
  bio: string;
  location: string;
  footer: string;
  avatarUrl: string;
}

const GITHUB_AVATAR_URL = "https://github.com/Rick7118.png";

export const SOCIAL_PROFILES: Record<SocialId, SocialProfile> = {
  github: {
    id: "github",
    label: "GitHub",
    href: "https://github.com/Rick7118",
    external: true,
    name: "Subhayu Sengupta",
    handle: "@Rick7118",
    bio: "Backend, systems & AI/ML builds",
    location: "Kolkata, India",
    footer: "Backend, systems & AI/ML",
    avatarUrl: GITHUB_AVATAR_URL,
  },
  linkedin: {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/subhayusg/",
    external: true,
    name: "Subhayu Sengupta",
    handle: "in/subhayusg",
    bio: "B.Tech CSE Business Systems · VIT-AP",
    location: "Kolkata, India",
    footer: "VIT-AP · B.Tech CSBS '27",
    avatarUrl: GITHUB_AVATAR_URL,
  },
  x: {
    id: "x",
    label: "X",
    href: "https://x.com/xRick1337",
    external: true,
    name: "Subhayu",
    handle: "@xRick1337",
    bio: "AI, systems, football & random thoughts",
    location: "Kolkata, India",
    footer: "AI · Systems · Football",
    avatarUrl: GITHUB_AVATAR_URL,
  },
  instagram: {
    id: "instagram",
    label: "Instagram",
    href: "https://instagram.com/subhayu__",
    external: true,
    name: "Subhayu",
    handle: "@subhayu__",
    bio: "Offline & touching grass",
    location: "Kolkata, India",
    footer: "Mountains, sea & offline",
    avatarUrl: GITHUB_AVATAR_URL,
  },
  letterboxd: {
    id: "letterboxd",
    label: "Letterboxd",
    href: "https://letterboxd.com/RICK1337",
    external: true,
    name: "Subhayu",
    handle: "@RICK1337",
    bio: "Very performative film logging",
    location: "Kolkata, India",
    footer: "Film logs & ratings",
    avatarUrl: GITHUB_AVATAR_URL,
  },
  email: {
    id: "email",
    label: "Email",
    href: "mailto:subhayusg.2004@gmail.com",
    external: false,
    name: "Email",
    handle: "subhayusg.2004@gmail.com",
    bio: "Say hi or talk shop",
    location: "Direct inbox",
    footer: "subhayusg.2004@gmail.com",
    avatarUrl: GITHUB_AVATAR_URL,
  },
};

export const ABOUT_SOCIAL_ORDER: SocialId[] = [
  "github",
  "x",
  "linkedin",
  "instagram",
  "letterboxd",
  "email",
];
