import type { SectionId, SectionNoteConfig } from "@/config/types";

export const sectionNotes: Partial<Record<SectionId, SectionNoteConfig>> = {
  components: {
    text: "Open source kit\nby Aditya Ojha",
    side: "right",
  },
  insights: {
    text: "Demo numbers until\nanalytics is connected",
    side: "right",
  },
  testimonials: {
    text: "Sample cards,\nreal quotes soon",
    side: "left",
  },
  bookshelf: {
    text: "A sample shelf,\nclick a book",
    side: "right",
  },
};
