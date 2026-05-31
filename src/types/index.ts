export interface Component {
  slug: string;
  name: string;
  description: string;
  category: ComponentCategory;
  tags: string[];
  framework: Framework;
  code: string;
  preview?: string;
  copyCount?: number;
  createdAt: string;
}

export type ComponentCategory =
  | "forms"
  | "navigation"
  | "feedback"
  | "display"
  | "overlay"
  | "layout";

export type Framework = "react" | "html" | "vue";

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  github: string;
}
