export type ProductLinkKind =
  | "web"
  | "safari"
  | "android"
  | "ios"
  | "instagram"
  | "facebook"
  | "linkedin"
  | "youtube"
  | "x";

export interface ProductLink {
  kind: ProductLinkKind;
  label: string;
  detail: string;
  href: string;
  primary?: boolean;
}

export interface Product {
  number: string;
  slug: string;
  name: string;
  eyebrow: string;
  headline: string;
  description: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  theme: "play" | "quiet";
  highlights: string[];
  actionHeading: string;
  actionPrompt: string;
  preview: {
    kicker: string;
    title: string;
    description: string;
    features: { title: string; detail: string }[];
  };
  links: ProductLink[];
}

export const products: Product[] = [
  {
    number: "01",
    slug: "playndate",
    name: "PlaynDate",
    eyebrow: "Digital product",
    headline: "Make the first conversation feel more natural.",
    description:
      "A game-led social experience designed to help people connect through shared activities instead of relying on a cold introduction.",
    logo: "/assets/playndate-logo.webp",
    logoWidth: 440,
    logoHeight: 440,
    theme: "play",
    highlights: ["Game-led discovery", "Social connection", "Web experience"],
    actionHeading: "Choose your PlaynDate experience",
    actionPrompt: "Your next connection can start here",
    preview: {
      kicker: "A different first move",
      title: "Connect through play, not pressure.",
      description:
        "Start with a shared activity that gives both people something natural to talk about.",
      features: [
        { title: "Choose", detail: "Pick a game" },
        { title: "Play", detail: "Break the ice" },
        { title: "Connect", detail: "Continue naturally" },
      ],
    },
    links: [
      {
        kind: "web",
        label: "Discover PlaynDate",
        detail: "Explore the product vision",
        href: "https://playndate.in/",
      },
      {
        kind: "safari",
        label: "Enter PlaynDate",
        detail: "Start connecting online",
        href: "https://web.playndate.in/",
        primary: true,
      },
      {
        kind: "android",
        label: "PlaynDate for Android",
        detail: "Install the mobile experience",
        href: "https://play.google.com/store/apps/details?id=com.playndate",
      },
      {
        kind: "instagram",
        label: "Join the PlaynDate vibe",
        detail: "Stories, updates, and community",
        href: "https://www.instagram.com/playndate_/",
      },
    ],
  },
  {
    number: "02",
    slug: "quiet-chat",
    name: "Quiet Chat",
    eyebrow: "Product collaboration",
    headline: "A calmer space for focused conversations.",
    description:
      "A streamlined messaging experience with a clean interface designed to keep attention on the conversation.",
    logo: "/assets/quietchat-logo.webp",
    logoWidth: 440,
    logoHeight: 440,
    theme: "quiet",
    highlights: ["Focused messaging", "Clean interface", "Web experience"],
    actionHeading: "Choose your Quiet Chat experience",
    actionPrompt: "Continue the conversation your way",
    preview: {
      kicker: "Conversation without clutter",
      title: "Keep the focus on the message.",
      description:
        "A clean communication experience designed around straightforward, purposeful conversation.",
      features: [
        { title: "Open", detail: "Start simply" },
        { title: "Message", detail: "Stay focused" },
        { title: "Continue", detail: "Keep talking" },
      ],
    },
    links: [
      {
        kind: "web",
        label: "Explore Quiet Chat",
        detail: "Learn about focused messaging",
        href: "https://quietchat.in/",
      },
      {
        kind: "safari",
        label: "Open Quiet Chat Web",
        detail: "Continue in your browser",
        href: "https://web.quietchat.in/",
        primary: true,
      },
      {
        kind: "android",
        label: "Quiet Chat for Android",
        detail: "Take conversations mobile",
        href: "https://play.google.com/store/apps/details?id=com.quietchat.video.live",
      },
      {
        kind: "instagram",
        label: "Follow Quiet Chat",
        detail: "Product news and updates",
        href: "https://www.instagram.com/quiet_chat/",
      },
    ],
  },
];
