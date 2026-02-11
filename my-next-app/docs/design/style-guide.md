# Banzai Restaurant - Style Guide

## Brand Personality

Banzai is a premium Japanese restaurant that bridges tradition and modern dining culture. The brand voice is **confident, warm, and unhurried** - like a master chef who lets the craft speak for itself.

**Brand Pillars:**

- **Craft** - Every detail is intentional, from plating to typography
- **Warmth** - Approachable luxury, never cold or pretentious
- **Rooted** - Deep respect for Japanese culinary tradition
- **Sensory** - The website should feel like stepping into the restaurant

**Tone of Voice:** Poetic but grounded. Short sentences. Evocative descriptions that appeal to the senses. Avoid exclamation marks and hyperbole.

---

## Color System

### Primary Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Forest** | `#1A2B1A` | Primary backgrounds, navigation, hero sections, footer |
| **Forest Light** | `#243524` | Hover states on dark backgrounds, card surfaces |
| **Forest Deep** | `#111E11` | Deepest backgrounds, overlays |
| **Amber** | `#E2762A` | Primary CTA buttons, section labels, active indicators |
| **Amber Hover** | `#C9631D` | Button hover states |
| **Amber Glow** | `rgba(226, 118, 42, 0.15)` | Subtle accent backgrounds, label pills |

### Neutral Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Cream** | `#FAF7F2` | Light section backgrounds |
| **Warm White** | `#FFFDF9` | Card backgrounds on cream sections |
| **Ivory** | `#F0EBE3` | Borders, dividers on light backgrounds |
| **Stone 400** | `#A39E95` | Secondary text on light backgrounds |
| **Stone 600** | `#6B6560` | Body text on light backgrounds |
| **Charcoal** | `#2C2926` | Headings on light backgrounds |
| **Ink** | `#1A1816` | Darkest text |

### On-Dark Text

| Role | Hex | Usage |
|------|-----|-------|
| **White** | `#FFFFFF` | Primary headings on dark backgrounds |
| **White/80** | `rgba(255,255,255,0.80)` | Body text on dark backgrounds |
| **White/50** | `rgba(255,255,255,0.50)` | Tertiary text, captions on dark |
| **White/10** | `rgba(255,255,255,0.10)` | Borders, dividers on dark backgrounds |

### Color Usage Rules

1. **Dark sections dominate.** The majority of the page uses `Forest` backgrounds. Light `Cream` sections create breathing room between them.
2. **Amber is surgical.** Use it only for: CTA buttons, section label pills, price highlights, and active navigation indicators. Never as a background fill for large areas.
3. **Never use pure black** (`#000000`) for backgrounds. Always use `Forest Deep` or `Forest` greens to maintain warmth.
4. **Never use pure white** (`#FFFFFF`) for section backgrounds. Use `Cream` or `Warm White` to keep the palette cohesive.
5. **Maintain contrast ratios.** All text must meet WCAG AA (4.5:1 for body, 3:1 for large text). The amber on forest green passes at large sizes only - never use amber for small body text on dark backgrounds.

---

## Typography

### Font Stack

| Role | Font | Fallback | Weight | Load Strategy |
|------|------|----------|--------|---------------|
| **Display** | Playfair Display | Georgia, serif | 400, 500, 600 | `next/font/google`, `display: swap` |
| **Body** | DM Sans | system-ui, sans-serif | 400, 500, 600 | `next/font/google`, `display: swap` |

**Why these fonts:**
- **Playfair Display** has the editorial elegance and high-contrast strokes that match the reference's serif headings. It feels literary and refined without being stuffy.
- **DM Sans** is geometric and clean with excellent readability at small sizes. It complements Playfair's ornateness without competing.

### Type Scale

| Token | Size | Line Height | Weight | Usage |
|-------|------|-------------|--------|-------|
| `display-xl` | 72px / 4.5rem | 1.05 | 400 | Hero headline only |
| `display-lg` | 56px / 3.5rem | 1.10 | 400 | Major section headings |
| `display-md` | 40px / 2.5rem | 1.15 | 400 | Sub-section headings |
| `heading-lg` | 32px / 2rem | 1.20 | 500 | Card titles, menu category names |
| `heading-md` | 24px / 1.5rem | 1.30 | 500 | Subsection titles |
| `heading-sm` | 20px / 1.25rem | 1.35 | 600 | Menu item names, small headings |
| `body-lg` | 18px / 1.125rem | 1.70 | 400 | Lead paragraphs, descriptions |
| `body-md` | 16px / 1rem | 1.65 | 400 | Standard body text |
| `body-sm` | 14px / 0.875rem | 1.60 | 400 | Captions, metadata, descriptions |
| `label` | 12px / 0.75rem | 1.40 | 600 | Section labels, overlines (always uppercase, tracked +0.15em) |

### Typography Rules

1. **Display sizes always use Playfair Display.** Body sizes always use DM Sans. Never mix.
2. **Section labels** (e.g., "SERVE QUALITY FOOD & THING", "APPETIZER MENU") are always: `label` size, DM Sans, `font-weight: 600`, `letter-spacing: 0.15em`, `text-transform: uppercase`, amber color.
3. **Serif headings follow labels.** The pattern is always: small amber label above, then large Playfair heading below. This is the signature typographic motif.
4. **Menu item names** use `heading-sm` in DM Sans (not Playfair) to stay legible at the smaller size.
5. **Prices** use `heading-sm` weight 600, right-aligned, in charcoal or white depending on background.
6. **Never go below 14px** for any visible text.
7. **Mobile scaling:** Display sizes reduce by ~30% on screens below 768px. Body sizes stay the same.

---

## Spacing System

Built on a **4px base unit** with a practical scale:

| Token | Value | Usage |
|-------|-------|-------|
| `space-1` | 4px | Tight internal gaps (icon-to-text) |
| `space-2` | 8px | Compact element spacing |
| `space-3` | 12px | Small padding, list gaps |
| `space-4` | 16px | Standard padding, element gaps |
| `space-5` | 20px | Medium gaps |
| `space-6` | 24px | Card padding, input padding |
| `space-8` | 32px | Section internal padding |
| `space-10` | 40px | Large gaps between content groups |
| `space-12` | 48px | Section padding (mobile) |
| `space-16` | 64px | Section padding (tablet) |
| `space-20` | 80px | Component separation |
| `space-24` | 96px | Section padding (desktop) |
| `space-32` | 128px | Major section vertical spacing |

### Spacing Rules

1. **Sections use generous vertical padding.** Desktop: 96-128px top/bottom. Mobile: 48-64px.
2. **Content max-width is 1280px**, centered with auto margins.
3. **Grid gutter is 24px** on desktop, 16px on mobile.
4. **Heading-to-body gap** is always 16-24px. Label-to-heading gap is 12-16px.
5. **Card internal padding** is 24-32px.

---

## Imagery Guidelines

### Photography Style

- **Overhead or 30-degree angle** shots of plated dishes on dark surfaces
- **Moody, warm lighting** - never flat or clinical
- **Dark plates and surfaces** (black ceramic, dark slate) to match the forest backgrounds
- **Shallow depth of field** to create focus
- **Natural garnishes visible** - wasabi, ginger, fresh herbs, citrus
- **Tropical leaf elements** used as decorative framing, not as subjects

### Image Treatment

1. **Hero images** should be large, atmospheric, and bleed to edges. They sit directly on the forest green background with no visible container.
2. **Menu section images** are contained, with rounded corners (`border-radius: 12px`).
3. **Blog card images** have a 3:2 aspect ratio with `object-fit: cover`.
4. **Chef/testimonial images** are warmly toned, candid (not posed stock photos).
5. **All images** must have meaningful `alt` text. Decorative leaf images use `alt=""` and `aria-hidden="true"`.
6. **Use `next/image`** for all images to get automatic optimization, lazy loading, and responsive sizing.

### Decorative Elements

- **Tropical leaves** appear as semi-transparent overlays in corners of dark sections (hero, footer). They use `opacity: 0.3-0.5` and `mix-blend-mode: luminosity` to stay subtle.
- **Never overuse decorative elements.** Maximum 2-3 leaf images per page, positioned at the edges where they won't interfere with content.

---

## Iconography

- **Style:** Outlined, 1.5px stroke weight, rounded line caps
- **Size:** 20px (small), 24px (default), 32px (large)
- **Color:** Inherits from text color (`currentColor`)
- **Source:** Use Lucide React icons for consistency
- **Common icons:** MapPin (location), Phone, Mail, Clock, ChevronDown (dropdowns), ArrowRight (links), Star (ratings), Menu/X (mobile nav)

---

## Borders & Dividers

| Context | Style |
|---------|-------|
| On dark backgrounds | `1px solid rgba(255,255,255,0.10)` |
| On light backgrounds | `1px solid #F0EBE3` (Ivory) |
| Menu item separators | `1px solid` with matching context color |
| Card borders | None - use shadow or background contrast instead |

---

## Shadows

| Token | Value | Usage |
|-------|-------|-------|
| `shadow-sm` | `0 1px 2px rgba(26,24,22,0.05)` | Subtle lift on light backgrounds |
| `shadow-md` | `0 4px 12px rgba(26,24,22,0.08)` | Cards, dropdowns |
| `shadow-lg` | `0 12px 32px rgba(26,24,22,0.12)` | Modals, elevated elements |
| `shadow-glow` | `0 0 24px rgba(226,118,42,0.20)` | Amber CTA hover state |

---

## Motion & Transitions

| Property | Duration | Easing | Usage |
|----------|----------|--------|-------|
| Color, background, border | 200ms | `ease` | All interactive state changes |
| Transform (scale, translate) | 300ms | `cubic-bezier(0.22, 1, 0.36, 1)` | Hover lifts, card interactions |
| Opacity | 400ms | `ease-out` | Fade-ins, reveal animations |
| Page-load reveal | 600ms | `cubic-bezier(0.22, 1, 0.36, 1)` | Staggered entrance animations |

### Motion Rules

1. **Scroll-triggered reveals** use `opacity: 0` + `translateY(20px)` as the start state, animating to `opacity: 1` + `translateY(0)`.
2. **Stagger delay** between sibling elements is 80-120ms.
3. **Buttons** scale to `1.02` on hover, never more.
4. **Images** in cards scale to `1.05` on hover within an `overflow: hidden` container.
5. **Reduce motion:** Wrap all animations in `@media (prefers-reduced-motion: no-preference)`. Use the `motion-safe:` Tailwind variant.

---

## Do's and Don'ts

### Do

- Use the amber label + serif heading pattern for every section intro
- Maintain generous whitespace between sections
- Use high-quality, moody food photography
- Keep the navigation simple and unobtrusive
- Use the dark forest palette as the dominant visual identity
- Test all text against its background for contrast compliance
- Use semantic HTML (`nav`, `main`, `section`, `article`, `footer`)

### Don't

- Use amber/orange for large background fills
- Place small amber text on dark backgrounds (fails contrast)
- Use more than 2 font families
- Add drop shadows on dark backgrounds (they disappear)
- Use stock photography with white/bright backgrounds
- Center-align body paragraphs longer than 3 lines
- Use rounded corners larger than 16px (keep them refined, not bubbly)
- Animate layout-triggering properties (width, height, top, left)
