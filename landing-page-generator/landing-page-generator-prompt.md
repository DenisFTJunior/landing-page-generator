# Landing Page Generator — JSON Prompt Context for AI

Use this document as the **source of truth** to generate valid JSON for the landing page generator.

## Goal

Generate a complete JSON config that renders a full landing page using the available section types and style system.

The output must be:
- valid JSON (no comments, no markdown inside)
- schema-compatible
- ready to save as `src/config/<name>.json`

---

## 1) Top-Level Structure

```json
{
  "slug": "string",
  "route": "string",
  "header": {
    "logoText": "string (optional)",
    "logoImage": "string (optional)",
    "logoAlt": "string (optional)",
    "maxVisibleItems": 5
  },
  "seo": {
    "title": "string",
    "description": "string",
    "canonical": "string (optional)",
    "openGraph": {
      "title": "string (optional)",
      "description": "string (optional)",
      "image": "string (optional)",
      "url": "string (optional)",
      "siteName": "string (optional)",
      "type": "string (optional)"
    },
    "twitter": {
      "card": "summary | summary_large_image (optional)",
      "site": "string (optional)",
      "creator": "string (optional)"
    },
    "structuredData": [
      { "any": "valid object" }
    ]
  },
  "sections": [
    { "type": "hero", "...": "..." }
  ]
}
```

---

## 2) Shared Concepts

### 2.1 Section Base Fields (for every section)
- `id: string` (required, unique)
- `type: one of section types` (required)
- `layout` (optional, where supported)
- `style` (optional)
- `visibility` (optional)

### 2.2 `visibility`
```json
{
  "mobile": true,
  "tablet": true,
  "desktop": true
}
```
Any `false` hides section on that breakpoint.

### 2.3 `style`
```json
{
  "theme": "light | dark | primary | secondary | accent",
  "spacing": "none | sm | md | lg | xl",
  "alignment": "left | center | right",
  "background": "solid | gradient | image | none",
  "backgroundImage": "url string",
  "backgroundGradient": "css gradient string",
  "maxWidth": "css width string",
  "className": "string",
  "typography": {
    "textColor": "css color",
    "mutedTextColor": "css color",
    "textSize": "css size",
    "bodyTextColor": "css color",
    "bodyTextSize": "css size",
    "lineHeight": "css line-height",
    "titleColor": "css color",
    "titleSize": "css size",
    "titleLineHeight": "css line-height",
    "subtitleColor": "css color",
    "subtitleSize": "css size",
    "subtitleLineHeight": "css line-height"
  }
}
```

---

## 3) Buttons (`actions`) — Full Capability

Action button shape:

```json
{
  "label": "string",
  "href": "string",
  "variant": "primary | secondary | highlight | success | warning | info | danger | purple | teal | sunset | outline | ghost",
  "external": true,
  "backgroundColor": "css color (optional)",
  "hoverBackgroundColor": "css color (optional)",
  "textColor": "css color (optional)",
  "borderColor": "css color (optional)"
}
```

Use in: hero, split, cards (inside each card), cta, footer links.

---

## 4) Media Item Format

```json
{
  "type": "image | video",
  "src": "string",
  "alt": "string",
  "width": 800,
  "height": 600,
  "poster": "string (optional)",
  "priority": true
}
```

---

## 5) Available Section Types + Features

### 5.1 `hero`
Purpose: top intro section with headline + optional media + CTA buttons.

Required:
- `id`, `type: "hero"`, `title`

Optional:
- `subtitle`, `body`, `media`, `actions`, `style`, `visibility`

Example:
```json
{
  "id": "hero",
  "type": "hero",
  "title": "Main headline",
  "subtitle": "Support line",
  "body": "Description paragraph",
  "media": { "type": "image", "src": "...", "alt": "...", "width": 800, "height": 600 },
  "actions": [{ "label": "Start", "href": "#cta", "variant": "primary" }],
  "style": { "theme": "light", "spacing": "xl" }
}
```

---

### 5.2 `text`
Purpose: rich content section.

Required:
- `id`, `type: "text"`, `body` (HTML string accepted)

Optional:
- `title`, `subtitle`, `style`, `visibility`

Example:
```json
{
  "id": "intro-text",
  "type": "text",
  "title": "Why this matters",
  "body": "<p>Formatted HTML content.</p>",
  "style": { "alignment": "left", "spacing": "md" }
}
```

---

### 5.3 `split`
Purpose: two-column text + media.

Required:
- `id`, `type: "split"`, `layout`, `media`

`layout` must be one of:
- `split-50-50`
- `split-30-70`
- `split-70-30`
- `split-40-60`
- `split-60-40`

Optional:
- `title`, `subtitle`, `body`, `actions`, `mediaPosition: "left" | "right"`, `style`, `visibility`

---

### 5.4 `video`
Purpose: embedded video section.

Required:
- `id`, `type: "video"`, `videoUrl`

Optional:
- `title`, `subtitle`, `poster`, `autoplay`, `controls`, `style`, `visibility`

---

### 5.5 `cards`
Purpose: feature/pricing/offer cards grid.

Required:
- `id`, `type: "cards"`, `items` (min 1)

Optional:
- `title`, `subtitle`, `layout`, `cardVariant`, `style`, `visibility`

`cardVariant`:
- `white`
- `gradient`

Each card item:
```json
{
  "icon": "emoji optional",
  "image": { "type": "image", "src": "...", "alt": "..." },
  "title": "string",
  "description": "string",
  "actions": [{ "label": "Learn", "href": "#", "variant": "outline" }]
}
```

---

### 5.6 `features`
Purpose: icon + title + description grid.

Required:
- `id`, `type: "features"`, `items` (min 1)

Optional:
- `title`, `subtitle`, `layout`, `style`, `visibility`

Feature item:
```json
{
  "icon": "emoji optional",
  "title": "string",
  "description": "string"
}
```

---

### 5.7 `testimonials`
Purpose: customer quotes with author and optional rating/avatar.

Required:
- `id`, `type: "testimonials"`, `items` (min 1)

Optional:
- `title`, `subtitle`, `layout`, `style`, `visibility`

Testimonial item:
```json
{
  "quote": "string",
  "author": "string",
  "role": "string (optional)",
  "avatar": { "type": "image", "src": "...", "alt": "..." },
  "rating": 1
}
```
`rating` range: 1..5

---

### 5.8 `faq`
Purpose: accordion questions/answers.

Required:
- `id`, `type: "faq"`, `items` (min 1)

Optional:
- `title`, `subtitle`, `style`, `visibility`

FAQ item:
```json
{
  "question": "string",
  "answer": "string"
}
```

---

### 5.9 `cta`
Purpose: conversion-focused call-to-action.

Required:
- `id`, `type: "cta"`, `title`, `actions` (min 1)

Optional:
- `subtitle`, `body`, `style`, `visibility`

---

### 5.10 `footer`
Purpose: brand info + columns + social + legal.

Required:
- `id`, `type: "footer"`

Optional:
- `logo`, `companyName`, `description`, `columns`, `social`, `copyright`, `style`, `visibility`

Footer column:
```json
{
  "title": "string",
  "links": [{ "label": "Docs", "href": "/docs", "variant": "ghost" }]
}
```

Social item:
```json
{
  "platform": "Twitter",
  "href": "https://...",
  "icon": "optional text/icon"
}
```

---

## 6) Output Format Expected (for AI)

When asked to generate, output **only** a JSON object in this exact shape:

```json
{
  "slug": "my-landing",
  "route": "/my-landing",
  "header": {
    "logoImage": "/assets/logo.svg",
    "logoAlt": "Brand logo",
    "maxVisibleItems": 5
  },
  "seo": {
    "title": "Brand — Headline",
    "description": "SEO description",
    "canonical": "https://example.com/my-landing",
    "openGraph": {
      "title": "Brand — Headline",
      "description": "Open Graph description",
      "image": "https://example.com/og.jpg",
      "url": "https://example.com/my-landing",
      "siteName": "Brand",
      "type": "website"
    },
    "twitter": {
      "card": "summary_large_image",
      "site": "@brand",
      "creator": "@brand"
    },
    "structuredData": []
  },
  "sections": [
    {
      "id": "hero",
      "type": "hero",
      "title": "Headline",
      "subtitle": "Subheadline",
      "body": "Body copy",
      "actions": [
        { "label": "Get Started", "href": "#cta", "variant": "highlight" }
      ],
      "style": { "theme": "light", "spacing": "xl" }
    },
    {
      "id": "features",
      "type": "features",
      "title": "Features",
      "items": [
        { "title": "Fast", "description": "Very fast", "icon": "⚡" }
      ]
    },
    {
      "id": "cta",
      "type": "cta",
      "title": "Ready?",
      "actions": [
        { "label": "Start", "href": "/signup", "variant": "secondary", "external": false }
      ]
    },
    {
      "id": "footer",
      "type": "footer",
      "companyName": "Brand"
    }
  ]
}
```

---

## 7) Validation Rules the AI Must Respect

1. Always include: `slug`, `route`, `seo`, `sections`.
2. Every section needs unique `id`.
3. `type` must be one of the supported section types only.
4. Required fields by section must be present.
5. `variant` for buttons must be one allowed value.
6. Numeric constraints:
   - `header.maxVisibleItems`: integer 1..10 (if provided)
   - `testimonial.rating`: 1..5 (if provided)
7. Return raw JSON only (no comments, no markdown).

---

## 8) Recommended Section Order

Common high-conversion order:

1. hero  
2. features  
3. split  
4. video  
5. cards  
6. testimonials  
7. faq  
8. cta  
9. footer

---

## 9) Generator-Specific Notes

- Header menu is auto-built from section IDs/titles.
- If there are too many menu items, overflow uses `...`.
- Mobile uses hamburger menu.
- Typography/colors can be globally controlled per section via `style.typography`.
- Non-heading body text is softened by default (e.g., ~90% white/black tone), while headings can stay stronger.
