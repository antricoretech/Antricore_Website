export type ProductLinkKind =
  | "web"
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
  links: ProductLink[];
}

export const products: Product[] = [
  {
    number: "01",
    slug: "playndate",
    name: "PlayNDate",
    eyebrow: "Digital product",
    headline: "Make the first conversation feel more natural.",
    description:
      "A game-led social experience designed to help people connect through shared activities instead of relying on a cold introduction.",
    logo: "/assets/playndate-logo.webp",
    logoWidth: 190,
    logoHeight: 90,
    theme: "play",
    highlights: ["Game-led discovery", "Social connection", "Web experience"],
    links: [
      {
        kind: "web",
        label: "Official website",
        href: "https://playndate.in/",
      },
      {
        kind: "web",
        label: "Open web app",
        href: "https://web.playndate.in/",
        primary: true,
      },
      {
        kind: "android",
        label: "Get it on Google Play",
        href: "https://play.google.com/store/apps/details?id=com.playndate",
      },
      {
        kind: "instagram",
        label: "Instagram",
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
    logoWidth: 220,
    logoHeight: 100,
    theme: "quiet",
    highlights: ["Focused messaging", "Clean interface", "Web experience"],
    links: [
      {
        kind: "web",
        label: "Official website",
        href: "https://quietchat.in/",
      },
      {
        kind: "web",
        label: "Open web app",
        href: "https://web.quietchat.in/",
        primary: true,
      },
      {
        kind: "android",
        label: "Get it on Google Play",
        href: "https://play.google.com/store/apps/details?id=com.quietchat.video.live",
      },
      {
        kind: "instagram",
        label: "Instagram",
        href: "https://www.instagram.com/quiet_chat/",
      },
    ],
  },
];
