/* ── Landing Page Config Types ── */

export type SectionType =
  | "hero"
  | "text"
  | "split"
  | "video"
  | "cards"
  | "features"
  | "testimonials"
  | "faq"
  | "cta"
  | "footer";

export type LayoutVariant =
  | "1-column"
  | "2-column"
  | "3-column"
  | "split-50-50"
  | "split-30-70"
  | "split-70-30"
  | "split-40-60"
  | "split-60-40";

export type ThemeVariant = "light" | "dark" | "primary" | "secondary" | "accent";

export type SpacingVariant = "none" | "sm" | "md" | "lg" | "xl";

export type AlignmentVariant = "left" | "center" | "right";

export type BackgroundVariant = "solid" | "gradient" | "image" | "none";

export interface SectionTypography {
  textColor?: string;
  mutedTextColor?: string;
  textSize?: string;
  bodyTextColor?: string;
  bodyTextSize?: string;
  lineHeight?: string;
  titleColor?: string;
  titleSize?: string;
  titleLineHeight?: string;
  subtitleColor?: string;
  subtitleSize?: string;
  subtitleLineHeight?: string;
}

/* ── Shared Sub-types ── */

export interface ActionButton {
  label: string;
  href: string;
  variant:
    | "primary"
    | "secondary"
    | "highlight"
    | "success"
    | "warning"
    | "info"
    | "danger"
    | "purple"
    | "teal"
    | "sunset"
    | "outline"
    | "ghost";
  external?: boolean;
  backgroundColor?: string;
  hoverBackgroundColor?: string;
  textColor?: string;
  borderColor?: string;
}

export interface MediaItem {
  type: "image" | "video";
  src: string;
  alt: string;
  width?: number;
  height?: number;
  poster?: string;
  priority?: boolean;
}

export interface CardItem {
  icon?: string;
  image?: MediaItem;
  title: string;
  description: string;
  actions?: ActionButton[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role?: string;
  avatar?: MediaItem;
  rating?: number;
}

export interface FeatureItem {
  icon?: string;
  title: string;
  description: string;
}

export interface FooterColumn {
  title: string;
  links: ActionButton[];
}

export interface SocialLink {
  platform: string;
  href: string;
  icon?: string;
}

/* ── Section Style Config ── */

export interface SectionStyle {
  theme?: ThemeVariant;
  spacing?: SpacingVariant;
  alignment?: AlignmentVariant;
  background?: BackgroundVariant;
  backgroundImage?: string;
  backgroundGradient?: string;
  maxWidth?: string;
  typography?: SectionTypography;
  className?: string;
}

export interface HeaderConfig {
  logoText?: string;
  logoImage?: string;
  logoAlt?: string;
  maxVisibleItems?: number;
}

/* ── Section Configs (discriminated union) ── */

interface BaseSectionConfig {
  id: string;
  type: SectionType;
  layout?: LayoutVariant;
  style?: SectionStyle;
  visibility?: {
    mobile?: boolean;
    tablet?: boolean;
    desktop?: boolean;
  };
}

export interface HeroSectionConfig extends BaseSectionConfig {
  type: "hero";
  title: string;
  subtitle?: string;
  body?: string;
  media?: MediaItem;
  actions?: ActionButton[];
}

export interface TextSectionConfig extends BaseSectionConfig {
  type: "text";
  title?: string;
  subtitle?: string;
  body: string;
}

export interface SplitSectionConfig extends BaseSectionConfig {
  type: "split";
  layout: "split-50-50" | "split-30-70" | "split-70-30" | "split-40-60" | "split-60-40";
  title?: string;
  subtitle?: string;
  body?: string;
  media: MediaItem;
  actions?: ActionButton[];
  mediaPosition?: "left" | "right";
}

export interface VideoSectionConfig extends BaseSectionConfig {
  type: "video";
  title?: string;
  subtitle?: string;
  videoUrl: string;
  poster?: string;
  autoplay?: boolean;
  controls?: boolean;
}

export interface CardsSectionConfig extends BaseSectionConfig {
  type: "cards";
  title?: string;
  subtitle?: string;
  cardVariant?: "white" | "gradient";
  items: CardItem[];
}

export interface FeaturesSectionConfig extends BaseSectionConfig {
  type: "features";
  title?: string;
  subtitle?: string;
  items: FeatureItem[];
}

export interface TestimonialsSectionConfig extends BaseSectionConfig {
  type: "testimonials";
  title?: string;
  subtitle?: string;
  items: TestimonialItem[];
}

export interface FaqSectionConfig extends BaseSectionConfig {
  type: "faq";
  title?: string;
  subtitle?: string;
  items: FaqItem[];
}

export interface CtaSectionConfig extends BaseSectionConfig {
  type: "cta";
  title: string;
  subtitle?: string;
  body?: string;
  actions: ActionButton[];
}

export interface FooterSectionConfig extends BaseSectionConfig {
  type: "footer";
  logo?: MediaItem;
  companyName?: string;
  description?: string;
  columns?: FooterColumn[];
  social?: SocialLink[];
  copyright?: string;
}

export type SectionConfig =
  | HeroSectionConfig
  | TextSectionConfig
  | SplitSectionConfig
  | VideoSectionConfig
  | CardsSectionConfig
  | FeaturesSectionConfig
  | TestimonialsSectionConfig
  | FaqSectionConfig
  | CtaSectionConfig
  | FooterSectionConfig;

/* ── Page-Level Config ── */

export interface SeoConfig {
  title: string;
  description: string;
  canonical?: string;
  openGraph?: {
    title?: string;
    description?: string;
    image?: string;
    url?: string;
    siteName?: string;
    type?: string;
  };
  twitter?: {
    card?: "summary" | "summary_large_image";
    site?: string;
    creator?: string;
  };
  structuredData?: Record<string, unknown>[];
}

export interface LandingPageConfig {
  slug: string;
  route: string;
  header?: HeaderConfig;
  seo: SeoConfig;
  sections: SectionConfig[];
}
