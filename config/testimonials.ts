import type { Testimonial } from "@/config/types";

export const testimonialsSectionConfig = {
  seeMoreLabel: "View all",
};

export const testimonialsConfig: Testimonial[] = [
  {
    id: "placeholder-1",
    name: "Placeholder 1",
    role: "Their role",
    content: "Sample card. A real quote from someone you worked with goes here.",
    avatar: "1",
    image: "",
    order: 1,
    enabled: true,
  },
  {
    id: "placeholder-2",
    name: "Placeholder 2",
    role: "Their role",
    content: "Sample card. Ask a teammate for one line about working together.",
    avatar: "2",
    image: "",
    order: 2,
    enabled: true,
  },
  {
    id: "placeholder-3",
    name: "Placeholder 3",
    role: "Their role",
    content: "Sample card. A mentor or lead is a great person to ask.",
    avatar: "3",
    image: "",
    order: 3,
    enabled: true,
  },
  {
    id: "placeholder-4",
    name: "Placeholder 4",
    role: "Their role",
    content: "Sample card. Longer quotes work too, and the card grows to fit whatever they write about your work.",
    avatar: "4",
    image: "",
    order: 4,
    enabled: true,
  },
  {
    id: "placeholder-5",
    name: "Placeholder 5",
    role: "Their role",
    content: "Sample card. Link it to the original post if there is one.",
    avatar: "5",
    image: "",
    order: 5,
    enabled: true,
  },
  {
    id: "placeholder-6",
    name: "Placeholder 6",
    role: "Their role",
    content: "Sample card. Replace these in config/testimonials.ts.",
    avatar: "6",
    image: "",
    order: 6,
    enabled: true,
  },
];

/** Every testimonial in authored order. Used by the /testimonials page. */
export function getAllTestimonials(): Testimonial[] {
  return [...testimonialsConfig].sort((a, b) => a.order - b.order);
}

/** Only the published ones. Used by the home page marquee. */
export function getEnabledTestimonials(): Testimonial[] {
  return getAllTestimonials().filter((item) => item.enabled !== false);
}
