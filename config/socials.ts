import type { SocialLink } from "@/config/types";

export const socialSectionConfig = {
  title: "Socials",
};

export const socialsConfig: SocialLink[] = [
  {
    id: "github",
    platform: "GitHub",
    handle: "@vijaynaidu16",
    href: "https://github.com/vijaynaidu16",
    icon: "github",
    action: "external",
    tooltipDefault: "Visit GitHub profile",
    order: 1,
    enabled: true,
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    handle: "in/vijay-pardhu",
    href: "https://www.linkedin.com/in/vijay-pardhu/",
    icon: "linkedin",
    action: "external",
    tooltipDefault: "Connect on LinkedIn",
    order: 2,
    enabled: true,
  },
  {
    id: "resume",
    platform: "Resume",
    handle: "View on Google Drive",
    href: "https://drive.google.com/file/d/1qwzHDvnxPYfmAPi0dSve9ci4Jgquy21c/view?usp=drive_link",
    icon: "resume",
    action: "external",
    tooltipDefault: "Open resume",
    order: 3,
    enabled: true,
  },
  {
    id: "website",
    platform: "First portfolio",
    handle: "vijaypardhu-portfolio",
    href: "https://vijaypardhu-portfolio.netlify.app/",
    icon: "website",
    action: "external",
    tooltipDefault: "Visit my first portfolio",
    order: 4,
    enabled: true,
  },
];
