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
  audience: string;
  experienceLabel: string;
  capabilities: { title: string; detail: string }[];
  mobileScreens?: { src: string; alt: string }[];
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
      "A game-first social experience for meeting new people through playful interaction—not an endless cycle of profiles and awkward opening lines.",
    logo: "/assets/playndate-logo.webp",
    logoWidth: 440,
    logoHeight: 440,
    theme: "play",
    highlights: ["No-pressure introductions", "Playful discovery", "Meaningful connection"],
    audience:
      "For people who want a more active, natural way to discover compatible connections and start talking.",
    experienceLabel: "Why people choose PlaynDate",
    capabilities: [
      {
        title: "Start with a game",
        detail: "A shared activity gives both people an easy, natural first move.",
      },
      {
        title: "Discover the person",
        detail: "Interaction reveals personality and chemistry beyond a static profile.",
      },
      {
        title: "Connect without pressure",
        detail: "Move from play to conversation when the interaction feels right.",
      },
    ],
    actionHeading: "Choose your PlaynDate experience",
    actionPrompt: "Your next connection can start here",
    preview: {
      kicker: "The game-first journey",
      title: "Challenge. Play. Connect.",
      description:
        "Turn the first interaction into a shared moment instead of searching for the perfect opening line.",
      features: [
        { title: "Discover", detail: "Find a new connection" },
        { title: "Challenge", detail: "Break the ice through play" },
        { title: "Connect", detail: "Keep the conversation going" },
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
    headline: "A more interactive way to meet, talk and connect.",
    description:
      "A live chat and video communication experience for meeting new people, building friendships and enjoying real-time social interaction.",
    logo: "/assets/quietchat-logo.webp",
    logoWidth: 440,
    logoHeight: 440,
    theme: "quiet",
    highlights: ["Live video", "Random matching", "Interactive messaging"],
    audience:
      "For people looking for spontaneous conversation, new friendships and engaging social experiences in one place.",
    experienceLabel: "What you can experience",
    capabilities: [
      {
        title: "Meet people live",
        detail: "Use live video to make online introductions feel immediate and human.",
      },
      {
        title: "Discover new conversations",
        detail: "Random matching makes it simple to meet someone new.",
      },
      {
        title: "Go beyond text",
        detail: "Interactive messaging and virtual gifting make conversations more expressive.",
      },
    ],
    // Optimized copies of screenshots published on the official Quiet Chat Google Play listing.
    mobileScreens: [
      {
        src: "/assets/quietchat-google-play-01.webp",
        alt: "Quiet Chat mobile app welcome screen",
      },
      {
        src: "/assets/quietchat-google-play-02.webp",
        alt: "Quiet Chat mobile app discovery screen with audio, video, and live options",
      },
    ],
    actionHeading: "Choose your Quiet Chat experience",
    actionPrompt: "Continue the conversation your way",
    preview: {
      kicker: "Real-time social connection",
      title: "Meet. Talk. Share the moment.",
      description:
        "Choose the kind of interaction that feels right and move naturally between discovery and conversation.",
      features: [
        { title: "Discover", detail: "Find someone new" },
        { title: "Connect", detail: "Chat or meet on video" },
        { title: "Engage", detail: "React, share and keep talking" },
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
