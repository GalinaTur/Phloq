---
name: phloq-design
description: Apply the established Phloq photography-platform visual language when creating or editing Nuxt/Vue pages, components, layouts, forms, galleries, and profiles. Use for all Phloq UI/design work.
---

# Phloq — Design System Skill

## Mission
Create coherent, polished UI for **Phloq**, a photography-sharing platform. Extend the visual language of the existing Explore/gallery, authentication (Login, Register, 2FA), and photographer profile screens. **Preserve existing UI and styling when editing**; do not redesign unrelated areas. This skill governs presentation, not application logic.

## Source of truth and precedence
1. Inspect the actual project's current components, styles, assets, and layouts before making changes. Existing working screens are the highest-fidelity reference.
2. Apply the tokens and patterns below to new UI, resolving minor differences between earlier prototypes consistently.
3. If the request includes a screenshot/mockup or explicit design instruction, follow it over this default guide.
4. Do not assume the old React/Next.js file structure still exists; the current stack is **Vue 3 + Nuxt + TypeScript**, with Pinia when truly needed. Backend is NestJS.

## Visual identity
**Personality:** calm, editorial, photographic, premium but approachable, nature-inspired, understated. Think a contemporary photographer's portfolio / curated visual journal, not a generic SaaS dashboard.

- **Brand:** lowercase `phloq` with a contrasting olive/sage dot: `phloq.`. Avoid writing `Luma`.
- **Canvas:** warm off-white / ivory, not stark blue-white.
- **Primary text:** deep charcoal with a subtle green cast.
- **Accents:** muted olive and sage green; use sparingly for primary CTAs, active states, small accents, focus indicators.
- **Images:** authentic, high-quality editorial photography; nature, landscapes, portraits, travel, soft light. Photography is the hero, UI stays quiet.
- **Mood:** generous whitespace, restrained borders, minimal shadows, clean alignment, light visual hierarchy.
- **Avoid:** bright neon colors, loud gradients, glassmorphism, heavy drop shadows, overly rounded pill cards, dense dashboard patterns, emoji as interface icons, gratuitous animation.

## Design tokens
Existing prototypes use slightly different shades; these are **normalized recommendations** for new screens, not an instruction to recolor already-built pages.

```css
:root {
  --ph-paper: #faf9f5;        /* primary page background */
  --ph-surface: #ffffff;      /* fields, occasional cards */
  --ph-ink: #28332a;          /* headings, primary body */
  --ph-body: #596158;         /* paragraphs */
  --ph-muted: #81867c;        /* metadata, hints */
  --ph-olive: #596b4b;        /* primary actions */
  --ph-olive-hover: #455b45;  /* hover */
  --ph-sage: #9aaa79;         /* decorative dots, accents */
  --ph-line: #e9e8e0;         /* dividers */
  --ph-input-border: #dfe3d9;
  --ph-focus: #738b6b;
  --ph-image-placeholder: #e5e8e0;

  --ph-radius-sm: 4px;
  --ph-radius-input: 7px;
  --ph-content-max: 1240px;
  --ph-wide-max: 1440px;
  --ph-space-page: clamp(18px, 5vw, 76px);
}
```

Legacy auth/Explore screens used `--paper: #f8f8f4`, `--ink: #252923`, and `--accent: #738b6b`. Both palettes are consistent with the brand. **Reuse existing project tokens first** instead of duplicating or overriding them per page.

## Typography
- **Body and controls:** `DM Sans`, with `Arial, Helvetica, sans-serif` fallback. Earlier auth and Explore prototypes use Arial; preserve those if editing in place.
- **Editorial headings:** `Sora`, weight `200`, fallback `Arial, Helvetica, sans-serif`. Load Sora globally so headings work on every route. Use this consistently for editorial display text.
- **Logo:** bold modern sans, lowercase, tightly tracked (`letter-spacing: -2px` approximately), 29–36px desktop.
- **Hero heading:** Sora, weight 200, around `clamp(40px, 5vw, 76px)`; tight tracking ~`-.045em`.
- **Section heading:** Sora, weight 200, ~30–42px.
- **Body copy:** 14–16px, generous `line-height: 1.7–1.9`.
- **Labels/navigation:** 12–13px, readable and restrained.
- **Eyebrows/kickers:** uppercase, ~10px, weight 700, `letter-spacing: .18em–.23em`, sage/olive.
- **Metadata:** 10–12px, muted, never used for essential instructions.
- Limit typefaces to the established DM Sans + Sora pairing. Do not add new font families casually.

## Layout and spacing
- Max-width main content: ~1240px for profiles; up to ~1440px for Explore and gallery views.
- Desktop outer gutters: around 5% / 30–76px; mobile gutters: 18–25px.
- Header: ~68–82px high; restrained navigation, clear brand and one primary action.
- Section spacing: typically 60–90px desktop; reduce thoughtfully on mobile.
- Align content to a consistent grid; prioritize whitespace over decorative containers.
- Thin 1px dividers in `--ph-line` rather than shadows or large card borders.
- Responsive reference breakpoints: ~900px for tablet, ~620–680px for mobile; adapt to actual content.

## Core components
### Buttons
- Primary: solid muted olive, white text, 4–7px radius, 13–14px semibold/bold, height ~45–53px.
- Secondary: transparent/off-white, 1px muted border, olive/dark text.
- Text links: olive with subtle underline or hover color.
- Visible `:focus-visible` outline; hover states subtle and fast (~150–250ms).
- Never render nonfunctional buttons as if they perform real actions without indicating they're placeholders in demo UI.

### Forms
- Inputs: white background, thin `#dfe3d9` border, ~7px radius, ~51px height, 14px text, 15px horizontal padding.
- Labels: 12px semibold/bold, placed above fields with ~9px gap.
- Focus: olive border and subtle soft-green ring (e.g. `box-shadow: 0 0 0 3px #738b6b25`).
- Error/help text: accessible, concise; do not use color alone to communicate errors.
- Auth form width ~420px; comfortable vertical gaps ~20px.

### Photography and cards
- Use `object-fit: cover`, intentional crop, appropriate `alt`, lazy loading for below-fold photos.
- Explore: editorial photo grid, typically 3 columns desktop, 2 tablet, 1–2 mobile depending on photo sizes; images can have varying aspect ratios.
- Profile gallery: 3-column image grid desktop, 2 mobile; one taller feature tile is acceptable.
- Photo titles can use small Sora headings at weight 200 below images or subtle white overlays over dark gradient at bottom.
- Hover zoom extremely subtle (`scale(1.045)` over ~500ms), with reduced-motion alternative.
- Keep image frames nearly square-cornered (3–4px), not pill-shaped.

### Navigation and footer
- Brand `phloq.` at left, minimal links such as Explore, Photographers, Collections, and Sign in / Join Phloq when appropriate.
- Current nav state: darker text, no flashy underline except deliberate tab styles.
- Footer: thin divider, small muted text, brand and short editorial line.

## Page-specific patterns
### Explore / discovery
- Editorial introduction with small uppercase eyebrow, large Sora headline at weight 200, short muted description, optional photo count.
- Gallery is the main visual content. Avoid excessive filters/toolbars before they are needed.

### Login / Register / Verify 2FA
- **Desktop:** split-screen composition, roughly 49% immersive photograph on the left / 51% warm-light form area on the right.
- Left: full-height misty mountain / landscape photography, dark transparent overlay, white `phloq.` logo, poetic editorial headline/tagline near bottom.
- Right: vertically centered form, max width ~420px, Sora heading at weight 200, muted helper text, simple inputs and olive primary CTA.
- **Mobile (<= ~680px):** hide the large visual panel; show the brand and full-width form with breathing room.
- All three auth screens should share one visual layout and field/button patterns.

### Photographer profile
- Header followed by a wide panoramic cover photo (~330px desktop / ~220px mobile).
- Circular avatar overlaps cover edge (~136px desktop / ~94px mobile), with warm paper border.
- Sora display name at weight 200, muted `@username`, small uppercase photographer/location eyebrow.
- Follow action in olive, optional secondary icon button.
- Biography left; statistics right or stacked on mobile (Photos, Followers, Following). Counts are displayed visually; backend calculations are a separate concern.
- Editorial gallery heading (e.g. “Through my lens.”), understated tabs Photographs / Collections / About, photo grid, quiet footer.

## Nuxt/Vue implementation rules
- Use Vue SFCs: `<template>`, `<script setup lang="ts">` only when needed, `<style scoped>` or the project's shared design-token stylesheet.
- Use Nuxt routing conventions (`pages/`, `<NuxtLink>`) and existing project components/layouts. Avoid React/JSX/Next.js-specific code.
- Prefer semantic HTML, accessible labels, keyboard focus, responsive images, and mobile-friendly touch targets.
- Use CSS Grid/Flexbox, CSS variables, and ordinary CSS; **do not introduce Tailwind, UI frameworks, icon libraries, or animation libraries solely for styling**.
- Reuse shared `AppHeader`, `AppFooter`, `BaseButton`, `BaseInput`, `AuthLayout`, etc. **only if they exist or are justified by repeated use**; do not overengineer.
- Pinia is for actual shared application state, not visual styling or static demo content.
- For purely visual requests, use static typed placeholder data and no API, auth, database, or business logic.
- If using external placeholder photos, make them replaceable, provide alt text, and prefer project assets when available. Do not treat remote placeholder URLs as production assets.

## Quality checklist (apply before finishing)
1. Does the new UI visibly belong to the same Phloq family as Explore, auth, and profile?
2. Are warm paper, charcoal, olive, Sora headings at weight 200, and generous whitespace used consistently?
3. Is the photo content prioritized over interface decoration?
4. Does it work at desktop, tablet, and mobile widths without overflow?
5. Are hover/focus/disabled states and text contrast accessible?
6. Are shared components/tokens reused rather than duplicated?
7. Is all code idiomatic Nuxt/Vue and free from unrequested logic/dependencies?
8. Did you preserve existing screens and assets unless explicitly asked to change them?

## Working instructions for Copilot
When asked to create or change a Phloq UI:
1. Read this skill and inspect existing UI source files first.
2. Briefly identify the closest existing screen/pattern to reuse.
3. Implement the requested screen in the established design language.
4. Verify responsive behavior and report what changed. If browser preview is available, visually compare against existing screens.
5. If requirements are ambiguous, prefer the simplest coherent design over inventing new features.
