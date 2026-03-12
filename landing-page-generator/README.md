# Landing Page Generator

A **config-driven, reusable landing page generator** built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, and Zod validation.

## Architecture

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css         # Design tokens + base styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page (loads config, generates metadata)
├── components/
│   ├── sections/           # Section components (one per type)
│   │   ├── index.tsx       # Section registry + renderSection()
│   │   ├── HeroSection.tsx
│   │   ├── TextSection.tsx
│   │   ├── SplitSection.tsx
│   │   ├── VideoSection.tsx
│   │   ├── CardsSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── FaqSection.tsx
│   │   ├── CtaSection.tsx
│   │   └── FooterSection.tsx
│   ├── seo/
│   │   └── JsonLd.tsx      # Structured data injection
│   ├── ui/                 # Reusable UI primitives
│   │   ├── ActionButtons.tsx
│   │   ├── HeadingBlock.tsx
│   │   ├── SectionContainer.tsx
│   │   ├── SmartImage.tsx
│   │   └── SmartLink.tsx
│   └── LandingPageRenderer.tsx  # Main renderer
├── config/
│   └── example-landing.json     # Example config file
├── lib/
│   └── load-config.ts           # Config loader with validation
├── schemas/
│   └── sections.ts              # Zod schemas for config validation
└── types/
    └── sections.ts              # TypeScript interfaces
```

## How It Works

1. **Define** a JSON config file with SEO metadata and an array of sections
2. **Validate** the config at build time using Zod schemas
3. **Render** each section via the section registry (type → component mapping)
4. **Generate** SEO metadata from config using Next.js `generateMetadata()`

## Available Section Types

| Type           | Layout Options                        | Description                          |
|----------------|---------------------------------------|--------------------------------------|
| `hero`         | 1-column, with/without media          | Full-width hero with CTA buttons     |
| `text`         | 1-column                              | Rich text block                      |
| `split`        | 50/50, 30/70, 70/30, 40/60, 60/40    | Two-column text + media              |
| `video`        | 1-column                              | YouTube/Vimeo embed or self-hosted   |
| `cards`        | 1/2/3-column                          | Card grid with icons/images          |
| `features`     | 1/2/3-column                          | Feature highlights with icons        |
| `testimonials` | 1/2/3-column                          | Customer quotes with ratings         |
| `faq`          | 1-column (accordion)                  | Collapsible FAQ items                |
| `cta`          | 1-column centered                     | Call-to-action block                 |
| `footer`       | Multi-column                          | Footer with links, social, copyright |

## Adding a New Section Type

1. **Add types** in `src/types/sections.ts`:
   - Create a new interface extending `BaseSectionConfig`
   - Add it to the `SectionConfig` union type
   - Add the type string to `SectionType`

2. **Add Zod schema** in `src/schemas/sections.ts`:
   - Create a new schema object
   - Add it to the `sectionConfigSchema` discriminated union

3. **Create component** in `src/components/sections/YourSection.tsx`:
   - Accept `{ config: YourSectionConfig }` as props
   - Use `SectionContainer` as the wrapper
   - Use UI primitives (`HeadingBlock`, `ActionButtons`, `SmartImage`, etc.)

4. **Register** in `src/components/sections/index.tsx`:
   - Import the component
   - Add entry to `sectionRegistry`

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the example landing page.

## Creating a New Landing Page

1. Copy `src/config/example-landing.json` as a template
2. Edit the `seo` and `sections` fields
3. Register the new config in `src/lib/config-registry.ts`

## Using the AI Prompt

Use `landing-page-generator-prompt.md` as the source of truth when asking an AI to generate a new landing page config.

1. Open `landing-page-generator-prompt.md`
2. Paste the full prompt into your AI tool
3. Add your business context (offer, audience, tone, primary CTA)
4. Ask the AI to return **raw JSON only**
5. Save the output as `src/config/<your-slug>.json`
6. Import the file in `src/lib/config-registry.ts` and add it to `rawConfigs`

Example prompt tail:

```text
I'm a [type of business]. Create a landing page for [audience] focused on [main service].
Use [tone/style]. Primary CTA: [cta text + destination].
Return only valid JSON.
```

Recommended check before running:

- Required top-level fields exist: `slug`, `route`, `seo`, `sections`
- Every section has a unique `id`
- Every section `type` is supported by the schema
- Required fields per section are present
- Button `variant` values are valid

## SEO Features

- `generateMetadata()` for title, description, canonical, OpenGraph, Twitter
- JSON-LD structured data injection
- Semantic HTML (`header`, `main`, `section`, `article`, `footer`)
- Proper heading hierarchy (h1 → h2 → h3)
- `next/image` with alt text, sizes, lazy loading
- `next/link` for internal links, `rel="noopener noreferrer"` for external

## Responsive Strategy

- Mobile-first breakpoints via Tailwind
- Fluid typography using CSS `clamp()`
- CSS Grid/Flexbox layouts that stack on mobile
- `overflow-x: hidden` on sections to prevent horizontal scroll
- Responsive images with `sizes` attribute
