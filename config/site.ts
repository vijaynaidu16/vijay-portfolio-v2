import {
  bannerClientConfig,
  featureFlags,
  footerClientConfig,
  personalClientConfig,
  siteUrl,
  trazoColophonConfig as trazoColophon,
} from "@/config/site-client";
import { socialsConfig } from "@/config/socials";
import type {
  AboutGreetings,
  AboutItem,
  FooterConfig,
  PortfolioConfig,
  TrazoColophonConfig,
} from "@/config/types";
import { BookmarkCheckIcon } from "@/components/shared/site-icons";

export const aboutGreetings: AboutGreetings = {
  morning: "Good morning !",
  afternoon: "Good afternoon !",
  evening: "Good evening !",
};

export const aboutItems: AboutItem[] = [
  {
    id: "build",
    lead: "I'm Vijay. I build web apps",
    illustration: "browser",
    body: "with JavaScript, React and Node.js, from the first screen to the API behind it.",
  },
  {
    id: "share",
    lead: "I learn by shipping small projects",
    illustration: "notebook",
    body: "like a movie finder, a weather app, and a food delivery front end, then putting them online.",
  },
  {
    id: "learn",
    lead: "Right now, I'm exploring the backend",
    illustration: "plane",
    body: "and cloud side of things, and I'm open to collaborations.",
  },
];

export const footerConfig: FooterConfig = footerClientConfig;

export const trazoColophonConfig: TrazoColophonConfig = trazoColophon;

export const siteConfig: PortfolioConfig = {
  meta: {
    url: siteUrl,
    title: "Vijay Pardhu | Full-Stack Developer",
    titleTemplate: "%s | Vijay Pardhu",
    shortTitle: "Vijay Pardhu",
    description:
      "Vijay Pardhu is a full-stack developer from Hyderabad building web apps with JavaScript, React and Node.js.",
    keywords: [
      "Vijay Pardhu",
      "Full-Stack Developer",
      "React Developer",
      "Node.js",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "Hyderabad",
      "India",
    ],
    authors: [{ name: "Vijay", url: siteUrl }],
    creator: "Vijay",
    publisher: "Vijay",
    classification: "Portfolio",
    category: "technology",
    locale: "en_US",
    ogImage: {
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: "Vijay Pardhu in white type over blue dithered clouds, with a blue V mark in the top-right corner",
    },
    twitterCreator: "",
    icon: "/favicon.svg",
    appleIcon: "/apple-touch-icon.png",
    googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
    manifest: {
      name: "Vijay Pardhu | Building SaaS in Public",
      short_name: "Vijay",
      description: "Web apps built with JavaScript, React and Node.js.",
      start_url: "/",
      display: "standalone",
      background_color: "#fafafa",
      theme_color: "#18181b",
      icons: [
        {
          src: "/favicon.ico",
          sizes: "any",
          type: "image/x-icon",
        },
        {
          src: "/android-chrome-192x192.png",
          sizes: "192x192",
          type: "image/png",
        },
        {
          src: "/android-chrome-512x512.png",
          sizes: "512x512",
          type: "image/png",
        },
      ],
    },
    robots: {
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      sitemap: `${siteUrl}/sitemap.xml`,
    },
    sitemap: [
      { url: siteUrl, changeFrequency: "monthly", priority: 1 },
      {
        url: `${siteUrl}/testimonials`,
        changeFrequency: "monthly",
        priority: 0.6,
      },
      ...(featureFlags.sponsors
        ? [
            {
              url: `${siteUrl}/sponsor`,
              changeFrequency: "monthly" as const,
              priority: 0.6,
            },
          ]
        : []),
    ],
  },
  personal: personalClientConfig,
  sectionOrder: [
    "projects",
    "socials",
    "components",
    "skills",
    "about",
    "sponsors",
    "insights",
    "github",
    "testimonials",
    "bookshelf",
    "bookmarks",
    "certifications",
  ],
  sectionFlags: {
    socials: true,
    skills: true,
    components: true,
    about: true,
    testimonials: true,
    projects: true,
    bookmarks: true,
    bookshelf: true,
    certifications: false,
    insights: true,
    sponsors: featureFlags.sponsors,
    experience: false,
    services: false,
    workflow: false,
    github: true,
    contact: false,
  },
  banner: bannerClientConfig,
  about: {
    title: "Hello there !",
    body: aboutItems.map(({ lead, body }) => `${lead} ${body}`).join(" "),
  },
  services: {
    title: "What I build",
    items: [],
  },
  workflow: {
    title: "How I work",
    items: [],
  },
  contact: {
    title: "Get in touch",
    description: "Open to collaborations, discussions, and networking.",
    pricing: [],
    channels: socialsConfig.filter((item) =>
      ["github", "linkedin"].includes(item.id),
    ),
  },
  bookmarks: {
    title: "Bookmarks",
    items: [
      {
        id: "1",
        url: "https://react.dev/learn",
        title: "React documentation",
        domain: "react.dev",
        icon: BookmarkCheckIcon,
      },
      {
        id: "2",
        url: "https://developer.mozilla.org/en-US/docs/Web",
        title: "MDN Web Docs",
        domain: "developer.mozilla.org",
        icon: BookmarkCheckIcon,
      },
      {
        id: "3",
        url: "https://nodejs.org/en/learn",
        title: "Node.js guides",
        domain: "nodejs.org",
        icon: BookmarkCheckIcon,
      },
      {
        id: "4",
        url: "https://tailwindcss.com/docs",
        title: "Tailwind CSS documentation",
        domain: "tailwindcss.com",
        icon: BookmarkCheckIcon,
      },
      {
        id: "5",
        url: "https://www.mongodb.com/docs/",
        title: "MongoDB documentation",
        domain: "mongodb.com",
        icon: BookmarkCheckIcon,
      },
      {
        id: "6",
        url: "https://redux-toolkit.js.org/",
        title: "Redux Toolkit",
        domain: "redux-toolkit.js.org",
        icon: BookmarkCheckIcon,
      },
    ],
  },
  certifications: {
    title: "Certificates",
    // Add real certificates here, then set sectionFlags.certifications to true.
    items: [],
  },
};
