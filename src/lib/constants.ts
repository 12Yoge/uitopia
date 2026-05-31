import { SiteConfig } from "../types";

export const siteConfig: SiteConfig = {
  name: "UITopia",
  description: "Copy-ready UI components built with React & Tailwind CSS",
  url: "https://uitopia-navy.vercel.app/",
  github: "https://github.com/12Yoge/uitopia",
};

export const categories = [
  { label: "All", value: "all" },
  { label: "Forms", value: "forms" },
  { label: "Navigation", value: "navigation" },
  { label: "Feedback", value: "feedback" },
  { label: "Display", value: "display" },
  { label: "Overlay", value: "overlay" },
  { label: "Layout", value: "layout" },
] as const;
