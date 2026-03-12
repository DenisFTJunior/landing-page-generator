import { z } from "zod";

/* ── Shared Schemas ── */

const actionButtonSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
  variant: z.enum([
    "primary",
    "secondary",
    "highlight",
    "success",
    "warning",
    "info",
    "danger",
    "purple",
    "teal",
    "sunset",
    "outline",
    "ghost",
  ]),
  external: z.boolean().optional(),
  backgroundColor: z.string().optional(),
  hoverBackgroundColor: z.string().optional(),
  textColor: z.string().optional(),
  borderColor: z.string().optional(),
});

const mediaItemSchema = z.object({
  type: z.enum(["image", "video"]),
  src: z.string().min(1),
  alt: z.string().min(1),
  width: z.number().positive().optional(),
  height: z.number().positive().optional(),
  poster: z.string().optional(),
  priority: z.boolean().optional(),
});

const cardItemSchema = z.object({
  icon: z.string().optional(),
  image: mediaItemSchema.optional(),
  title: z.string().min(1),
  description: z.string().min(1),
  actions: z.array(actionButtonSchema).optional(),
});

const faqItemSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});

const testimonialItemSchema = z.object({
  quote: z.string().min(1),
  author: z.string().min(1),
  role: z.string().optional(),
  avatar: mediaItemSchema.optional(),
  rating: z.number().min(1).max(5).optional(),
});

const featureItemSchema = z.object({
  icon: z.string().optional(),
  title: z.string().min(1),
  description: z.string().min(1),
});

const footerColumnSchema = z.object({
  title: z.string().min(1),
  links: z.array(actionButtonSchema),
});

const socialLinkSchema = z.object({
  platform: z.string().min(1),
  href: z.string().min(1),
  icon: z.string().optional(),
});

const sectionTypographySchema = z.object({
  textColor: z.string().optional(),
  mutedTextColor: z.string().optional(),
  textSize: z.string().optional(),
  bodyTextColor: z.string().optional(),
  bodyTextSize: z.string().optional(),
  lineHeight: z.string().optional(),
  titleColor: z.string().optional(),
  titleSize: z.string().optional(),
  titleLineHeight: z.string().optional(),
  subtitleColor: z.string().optional(),
  subtitleSize: z.string().optional(),
  subtitleLineHeight: z.string().optional(),
});

const headerConfigSchema = z.object({
  logoText: z.string().optional(),
  logoImage: z.string().optional(),
  logoAlt: z.string().optional(),
  maxVisibleItems: z.number().int().min(1).max(10).optional(),
});

/* ── Style Schema ── */

const sectionStyleSchema = z.object({
  theme: z.enum(["light", "dark", "primary", "secondary", "accent"]).optional(),
  spacing: z.enum(["none", "sm", "md", "lg", "xl"]).optional(),
  alignment: z.enum(["left", "center", "right"]).optional(),
  background: z.enum(["solid", "gradient", "image", "none"]).optional(),
  backgroundImage: z.string().optional(),
  backgroundGradient: z.string().optional(),
  maxWidth: z.string().optional(),
  typography: sectionTypographySchema.optional(),
  className: z.string().optional(),
});

const visibilitySchema = z.object({
  mobile: z.boolean().optional(),
  tablet: z.boolean().optional(),
  desktop: z.boolean().optional(),
});

const layoutVariantSchema = z.enum([
  "1-column",
  "2-column",
  "3-column",
  "split-50-50",
  "split-30-70",
  "split-70-30",
  "split-40-60",
  "split-60-40",
]);

/* ── Section Schemas ── */

const baseSectionFields = {
  id: z.string().min(1),
  layout: layoutVariantSchema.optional(),
  style: sectionStyleSchema.optional(),
  visibility: visibilitySchema.optional(),
};

const heroSectionSchema = z.object({
  ...baseSectionFields,
  type: z.literal("hero"),
  title: z.string().min(1),
  subtitle: z.string().optional(),
  body: z.string().optional(),
  media: mediaItemSchema.optional(),
  actions: z.array(actionButtonSchema).optional(),
});

const textSectionSchema = z.object({
  ...baseSectionFields,
  type: z.literal("text"),
  title: z.string().optional(),
  subtitle: z.string().optional(),
  body: z.string().min(1),
});

const splitSectionSchema = z.object({
  ...baseSectionFields,
  type: z.literal("split"),
  layout: z.enum(["split-50-50", "split-30-70", "split-70-30", "split-40-60", "split-60-40"]),
  title: z.string().optional(),
  subtitle: z.string().optional(),
  body: z.string().optional(),
  media: mediaItemSchema,
  actions: z.array(actionButtonSchema).optional(),
  mediaPosition: z.enum(["left", "right"]).optional(),
});

const videoSectionSchema = z.object({
  ...baseSectionFields,
  type: z.literal("video"),
  title: z.string().optional(),
  subtitle: z.string().optional(),
  videoUrl: z.string().min(1),
  poster: z.string().optional(),
  autoplay: z.boolean().optional(),
  controls: z.boolean().optional(),
});

const cardsSectionSchema = z.object({
  ...baseSectionFields,
  type: z.literal("cards"),
  title: z.string().optional(),
  subtitle: z.string().optional(),
  cardVariant: z.enum(["white", "gradient"]).optional(),
  items: z.array(cardItemSchema).min(1),
});

const featuresSectionSchema = z.object({
  ...baseSectionFields,
  type: z.literal("features"),
  title: z.string().optional(),
  subtitle: z.string().optional(),
  items: z.array(featureItemSchema).min(1),
});

const testimonialsSectionSchema = z.object({
  ...baseSectionFields,
  type: z.literal("testimonials"),
  title: z.string().optional(),
  subtitle: z.string().optional(),
  items: z.array(testimonialItemSchema).min(1),
});

const faqSectionSchema = z.object({
  ...baseSectionFields,
  type: z.literal("faq"),
  title: z.string().optional(),
  subtitle: z.string().optional(),
  items: z.array(faqItemSchema).min(1),
});

const ctaSectionSchema = z.object({
  ...baseSectionFields,
  type: z.literal("cta"),
  title: z.string().min(1),
  subtitle: z.string().optional(),
  body: z.string().optional(),
  actions: z.array(actionButtonSchema).min(1),
});

const footerSectionSchema = z.object({
  ...baseSectionFields,
  type: z.literal("footer"),
  logo: mediaItemSchema.optional(),
  companyName: z.string().optional(),
  description: z.string().optional(),
  columns: z.array(footerColumnSchema).optional(),
  social: z.array(socialLinkSchema).optional(),
  copyright: z.string().optional(),
});

/* ── Discriminated Union ── */

export const sectionConfigSchema = z.discriminatedUnion("type", [
  heroSectionSchema,
  textSectionSchema,
  splitSectionSchema,
  videoSectionSchema,
  cardsSectionSchema,
  featuresSectionSchema,
  testimonialsSectionSchema,
  faqSectionSchema,
  ctaSectionSchema,
  footerSectionSchema,
]);

/* ── SEO Schema ── */

const seoConfigSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  canonical: z.string().optional(),
  openGraph: z
    .object({
      title: z.string().optional(),
      description: z.string().optional(),
      image: z.string().optional(),
      url: z.string().optional(),
      siteName: z.string().optional(),
      type: z.string().optional(),
    })
    .optional(),
  twitter: z
    .object({
      card: z.enum(["summary", "summary_large_image"]).optional(),
      site: z.string().optional(),
      creator: z.string().optional(),
    })
    .optional(),
  structuredData: z.array(z.record(z.unknown())).optional(),
});

/* ── Full Page Config Schema ── */

export const landingPageConfigSchema = z.object({
  slug: z.string().min(1),
  route: z.string().min(1),
  header: headerConfigSchema.optional(),
  seo: seoConfigSchema,
  sections: z.array(sectionConfigSchema).min(1),
});

/* ── Validation helper ── */

export function validateConfig(data: unknown) {
  const result = landingPageConfigSchema.safeParse(data);
  if (!result.success) {
    console.error("[Config Validation Error]", result.error.format());
    return { success: false as const, errors: result.error.format() };
  }
  return { success: true as const, data: result.data };
}
