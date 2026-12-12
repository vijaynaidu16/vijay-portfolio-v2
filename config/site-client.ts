import type {
  FooterConfig,
  PersonalInfo,
  PortfolioConfig,
  TrazoColophonConfig,
} from "@/config/types";

/** Set NEXT_PUBLIC_SITE_URL to the final domain when deploying. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://vijaypardhu-portfolio.netlify.app"
).replace(/\/+$/, "");

/** Features that stay hidden until the account behind them is connected. */
export const featureFlags: { sponsors: boolean; discord: boolean } = {
  /** Needs Dodo Payments keys. Shows the sponsor page, nav item and section. */
  sponsors: false,
  /** Needs DISCORD_USER_ID. Shows live Discord status in the footer. */
  discord: false,
};

export const personalClientConfig: PersonalInfo = {
  fullName: "Vijay Pardhu",
  firstName: "Vijay",
  avatar: {
    src: "/favicon.svg",
    alt: "Blue dithered V mark",
    fallback: "VP",
  },
  location: {
    label: "Hyderabad, India",
    timeZone: "Asia/Kolkata",
  },
  githubUsername: "vijaynaidu16",
};

export const bannerClientConfig: PortfolioConfig["banner"] = {
  imageSrc: "/images/profile-banner-cutout.webp",
  imageAlt: "Paper cutouts of a keyboard, notebook, paper plane, and coffee cup",
  openSourceUrl: "https://github.com/vijaynaidu16/vijaynaidu16",
  openSourceTooltip: "My GitHub",
  themeToggleLabel: "Toggle theme",
  themeShortcut: "D",
  themeTooltip: "Toggle theme",
  switchAudioSrc: "/switch.mp3",
};

export const footerClientConfig: FooterConfig = {
  quote: "The soul becomes dyed with the color of its thoughts.",
  attribution: "Marcus Aurelius",
  credit: "Made with <3 and lots of coffee.",
  artwork: {
    src: "/images/footer-garden-strip.webp",
    width: 1264,
    height: 600,
  },
};

export const trazoColophonConfig: TrazoColophonConfig = {
  label: "Original design by Aditya Ojha, MIT licensed",
  ctaLabel: "Design by Aditya Ojha",
  href: "https://github.com/AdityaKodez/adityaojha",
};
