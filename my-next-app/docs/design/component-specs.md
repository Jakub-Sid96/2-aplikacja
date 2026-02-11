# Banzai Restaurant - Component Specifications

Reference: `docs/design/references/restaurant.png` and `whole-restaurant.png`
Tech stack: Next.js 16 + Tailwind CSS 4 + TypeScript

---

## Table of Contents

1. [Navigation Bar](#1-navigation-bar)
2. [Hero Section](#2-hero-section)
3. [Section Header](#3-section-header)
4. [CTA Buttons](#4-cta-buttons)
5. [Partner Logo Bar](#5-partner-logo-bar)
6. [About / Feature Block](#6-about--feature-block)
7. [Category Cards](#7-category-cards)
8. [Menu Section](#8-menu-section)
9. [Testimonial Block](#9-testimonial-block)
10. [Blog Cards](#10-blog-cards)
11. [Footer](#11-footer)

---

## 1. Navigation Bar

### Description
Fixed top navigation with transparent background that gains a solid forest backdrop on scroll. Logo on the left, text links centered, and an amber "MENU" CTA button on the right. Collapses to a hamburger menu on mobile.

### Structure
```
<nav>
  <Logo />                          <!-- Left -->
  <NavLinks />                      <!-- Center: HOME, ABOUT, PAGES+, CONTACT -->
  <Button variant="primary">MENU</Button>  <!-- Right -->
</nav>
```

### Tailwind Classes
```tsx
// Outer nav
"fixed top-0 left-0 right-0 z-50 transition-colors duration-300"
// Default state: "bg-transparent"
// Scrolled state: "bg-forest-deep/95 backdrop-blur-md"

// Inner container
"mx-auto flex max-w-[var(--content-max-width)] items-center justify-between px-6 lg:px-12 h-20"

// Logo
"font-display text-2xl text-on-dark tracking-tight"

// Nav links
"hidden lg:flex items-center gap-10"

// Individual link
"font-body text-sm font-medium tracking-wide text-on-dark-secondary
 hover:text-on-dark transition-colors duration-200"

// Active link
"text-on-dark"

// MENU button (see CTA Button spec, small variant)
"rounded-full bg-amber px-6 py-2.5 text-sm font-semibold text-white
 hover:bg-amber-hover transition-colors duration-200"
```

### Responsive Behavior
| Breakpoint | Behavior |
|------------|----------|
| `< lg` (1024px) | Hide text links. Show hamburger icon button (right side). MENU CTA hidden. |
| `>= lg` | Full horizontal layout with all links visible. |

**Mobile menu:** Full-screen overlay with `bg-forest-deep` background. Links stack vertically, centered, with `text-display-md` sizing. Close button (X icon) top-right.

### States
| State | Treatment |
|-------|-----------|
| Default | Transparent background, white text links |
| Scrolled | `bg-forest-deep/95` + `backdrop-blur-md`, subtle bottom border `border-on-dark-border` |
| Link hover | Text transitions to full white |
| Link active/current | Full white text, optional amber dot indicator below |
| Dropdown (PAGES+) | `ChevronDown` icon rotates 180deg on open. Dropdown panel uses `bg-forest-light` with `shadow-lg` |

### Accessibility
- Use `<nav aria-label="Main navigation">`
- Mobile hamburger: `<button aria-label="Open menu" aria-expanded="false/true">`
- Dropdown triggers: `aria-haspopup="true"`, `aria-expanded`
- All links must have visible focus rings: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber`
- Skip-to-content link as first focusable element

---

## 2. Hero Section

### Description
Full-viewport height section with a forest green background. Large serif headline centered above the fold, a subtitle line, and a "BOOK A TABLE" CTA. Below the text, a large overhead photo of a sushi platter on a dark plate. Decorative tropical leaves in the top-right and bottom-left corners.

### Structure
```
<section>
  <LeafDecoration position="top-right" />
  <div class="content">
    <h1>Delicious food &<br/>wonderful eating experience</h1>
    <p>We serve food, harmony, & laughter since 1998</p>
    <Button variant="primary">BOOK A TABLE</Button>
  </div>
  <Image src="hero-sushi.jpg" />
  <LeafDecoration position="bottom-left" />
</section>
```

### Tailwind Classes
```tsx
// Section wrapper
"relative min-h-screen bg-forest overflow-hidden flex flex-col items-center
 justify-start pt-32 md:pt-40 pb-0"

// Leaf decorations
"absolute top-0 right-0 w-48 md:w-72 opacity-40 mix-blend-luminosity
 pointer-events-none select-none"

// Content container
"relative z-10 flex flex-col items-center text-center px-6 max-w-3xl"

// Headline
"font-display text-[var(--text-display-xl-mobile)] md:text-display-xl
 text-on-dark leading-[1.05] tracking-tight"

// Subtitle
"mt-5 font-body text-body-md text-on-dark-secondary"

// CTA (see CTA Button spec)
"mt-8"

// Hero image container
"relative z-10 mt-12 w-full max-w-2xl mx-auto"

// Hero image
"w-full h-auto object-contain"
```

### Responsive Behavior
| Breakpoint | Behavior |
|------------|----------|
| `< md` | Headline shrinks to `3rem` (48px). Leaves scale down to `w-32`. Padding-top reduced. |
| `md - lg` | Headline at `3.5rem`. Standard layout. |
| `>= lg` | Full `4.5rem` headline. Leaves at full `w-72` size. |

### States
- **On load:** Content fades up with stagger (heading first, subtitle +100ms, button +200ms). Use `motion-safe:animate-` utilities or custom keyframes.
- **Parallax (optional):** Leaf decorations translate slightly on scroll for depth.

### Accessibility
- `<section aria-label="Welcome">` or use a visually hidden heading
- Hero image: descriptive `alt` text, e.g., `alt="Assorted sushi and sashimi platter artfully arranged on a dark ceramic plate"`
- Decorative leaves: `alt="" aria-hidden="true"`
- CTA button must be reachable via keyboard

---

## 3. Section Header

### Description
The signature typographic pattern used to introduce every major content section. Consists of a small uppercase amber label (often with a small decorative circle or emoji prefix) above a large Playfair Display heading.

### Structure
```
<div>
  <span class="label">SERVE QUALITY FOOD & THING</span>
  <h2>Immerse yourself in an<br/>asian experience.</h2>
</div>
```

### Tailwind Classes
```tsx
// Container - centered variant
"flex flex-col items-center text-center gap-3"

// Container - left-aligned variant
"flex flex-col items-start text-left gap-3"

// Label
"font-body text-label font-semibold uppercase tracking-[0.15em] text-amber"

// Label with dot prefix
// Render: <span className="..."><span className="inline-block w-2 h-2 rounded-full bg-amber mr-2 align-middle" />LABEL TEXT</span>

// Heading (on dark background)
"font-display text-display-lg md:text-display-xl text-on-dark"

// Heading (on light background)
"font-display text-display-lg md:text-display-xl text-charcoal"
```

### Variants
| Variant | Label alignment | Heading size | Background |
|---------|----------------|--------------|------------|
| Hero-level | Center | `display-xl` | Dark |
| Section-level | Center | `display-lg` | Either |
| Content-level | Left | `display-md` | Either |

### Accessibility
- The label `<span>` should be visually styled but not a heading element
- The `<h2>` (or appropriate heading level) carries the semantic weight
- Maintain heading hierarchy: don't skip from `<h1>` to `<h3>`

---

## 4. CTA Buttons

### Description
Two button variants: **Primary** (solid amber fill) and **Secondary** (outlined). Both use pill/rounded-full shape. A third **text link** variant with arrow is used for "READ MORE" and "FOOD MENU" actions.

### Primary Button
```tsx
"inline-flex items-center justify-center gap-2
 rounded-full bg-amber px-8 py-3.5
 font-body text-sm font-semibold uppercase tracking-[0.1em] text-white
 hover:bg-amber-hover active:bg-amber-active
 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber
 transition-colors duration-200
 motion-safe:hover:scale-[1.02] motion-safe:transition-transform"
```

### Secondary Button (Outline)
```tsx
// On dark backgrounds
"inline-flex items-center justify-center gap-2
 rounded-full border border-on-dark-border px-8 py-3.5
 font-body text-sm font-semibold uppercase tracking-[0.1em] text-on-dark
 hover:border-on-dark-border-hover hover:bg-white/5
 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber
 transition-all duration-200"

// On light backgrounds
"... border-ivory-dark text-charcoal hover:border-stone-400 hover:bg-charcoal/5 ..."
```

### Text Link Button
```tsx
"inline-flex items-center gap-1.5
 font-body text-sm font-semibold uppercase tracking-[0.1em]
 text-amber hover:text-amber-hover
 transition-colors duration-200
 group"

// Arrow icon within
"w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
```

### Size Variants
| Size | Padding | Font Size |
|------|---------|-----------|
| Small (nav) | `px-6 py-2.5` | `text-sm` |
| Default | `px-8 py-3.5` | `text-sm` |
| Large | `px-10 py-4` | `text-base` |

### States
| State | Primary | Secondary |
|-------|---------|-----------|
| Default | `bg-amber` | `border-on-dark-border` |
| Hover | `bg-amber-hover`, `scale-[1.02]` | `border-on-dark-border-hover`, `bg-white/5` |
| Active | `bg-amber-active`, `scale-[0.98]` | `bg-white/10` |
| Focus | `outline-amber` ring | `outline-amber` ring |
| Disabled | `opacity-50 cursor-not-allowed` | `opacity-50 cursor-not-allowed` |

### Accessibility
- Use `<button>` for actions, `<a>` for navigation
- If `<a>` styled as button: include `role="button"` only if it triggers an action, not navigation
- Disabled buttons: `aria-disabled="true"` (preferred over `disabled` for screen reader announcements)
- Icon-only buttons: `aria-label` required
- Minimum touch target: 44x44px

---

## 5. Partner Logo Bar

### Description
A horizontal row of grayscale partner/press logos displayed on a cream or dark background. Logos are desaturated and low-opacity to stay subtle.

### Tailwind Classes
```tsx
// Container
"w-full bg-cream py-12 md:py-16"

// Inner
"mx-auto max-w-[var(--content-max-width)] px-6
 flex flex-wrap items-center justify-center gap-10 md:gap-16"

// Individual logo
"h-8 md:h-10 w-auto opacity-40 grayscale
 hover:opacity-70 hover:grayscale-0
 transition-all duration-300"
```

### Responsive Behavior
| Breakpoint | Behavior |
|------------|----------|
| `< md` | Logos wrap into 2-3 rows, smaller `h-8` size, `gap-8` |
| `>= md` | Single row, `h-10`, `gap-16` |

### Accessibility
- Each logo image: `alt="Partner Name logo"`
- If logos are links: wrap in `<a>` with accessible name
- Container: `<section aria-label="Our partners">`

---

## 6. About / Feature Block

### Description
A two-column layout with a food image on the left and text content on the right. The text side includes a section header (label + heading), body paragraphs, and two CTA buttons (primary + secondary or text link). Used for the "Immerse yourself in an asian experience" section.

### Structure
```
<section>
  <div class="grid">
    <Image />
    <div class="content">
      <SectionHeader label="..." heading="..." />
      <p>...</p>
      <div class="buttons">
        <Button variant="primary">FOOD MENU</Button>
        <Button variant="secondary">+123 456 789 00</Button>
      </div>
    </div>
  </div>
</section>
```

### Tailwind Classes
```tsx
// Section
"bg-cream py-24 md:py-32"

// Grid container
"mx-auto max-w-[var(--content-max-width)] px-6
 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"

// Image wrapper
"relative overflow-hidden rounded-lg"

// Image
"w-full h-auto object-cover aspect-[4/5]"

// Content
"flex flex-col gap-6"

// Body text
"font-body text-body-lg leading-relaxed text-stone-600 max-w-lg"

// Button group
"flex flex-wrap items-center gap-4 mt-2"
```

### Responsive Behavior
| Breakpoint | Behavior |
|------------|----------|
| `< lg` | Single column. Image on top, content below. Image aspect ratio changes to `aspect-[16/10]`. |
| `>= lg` | Two columns, image left, content right. Image `aspect-[4/5]`. |

### Accessibility
- Image: descriptive `alt` text
- Phone number button: `<a href="tel:+12345678900">` for direct dialing

---

## 7. Category Cards

### Description
A row of 3 category cards with circular food images, category name below in serif font. Used for "Soup & Ramen", "Sushi & Sashimi", "Meat & Dishes". Displayed on a dark forest background.

### Structure
```
<div class="cards-row">
  {categories.map(cat => (
    <a class="card" href={cat.href}>
      <div class="image-wrapper">
        <Image src={cat.image} />
      </div>
      <h3>{cat.name}</h3>
    </a>
  ))}
</div>
```

### Tailwind Classes
```tsx
// Section
"bg-forest py-24 md:py-32"

// Section header above cards
// Use SectionHeader component (centered, on dark)

// Cards container
"mx-auto max-w-[var(--content-max-width)] px-6
 grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 mt-16"

// Individual card
"flex flex-col items-center gap-5 group cursor-pointer"

// Image wrapper (circular)
"relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden
 ring-2 ring-on-dark-border
 group-hover:ring-amber
 transition-all duration-300"

// Image
"w-full h-full object-cover
 group-hover:scale-105
 transition-transform duration-500 ease-smooth"

// Category name
"font-display text-heading-lg text-on-dark text-center
 group-hover:text-amber
 transition-colors duration-200"
```

### States
| State | Treatment |
|-------|-----------|
| Default | Subtle white/10 ring, white text |
| Hover | Amber ring, image scales 1.05, text turns amber |
| Focus | Amber outline ring (focus-visible) |

### Accessibility
- Each card is an `<a>` wrapping the image and text
- Image `alt` should describe the food category
- `<h3>` maintains heading hierarchy under the section's `<h2>`

---

## 8. Menu Section

### Description
Menu items displayed in a two-column layout: text list on the left (item name, description, price) and a food image on the right. Items are separated by horizontal dividers. Each menu category (e.g., "Famous sushi's", "Sea fish & dishes") has its own section header.

### Structure
```
<section>
  <div class="grid">
    <div class="menu-list">
      <SectionHeader label="APPETIZER MENU" heading="Famous sushi's" align="left" />
      {items.map(item => (
        <div class="menu-item">
          <div class="item-info">
            <h4>{item.name}</h4>
            <p>{item.description}</p>
          </div>
          <span class="price">${item.price}</span>
        </div>
      ))}
    </div>
    <Image />
  </div>
</section>
```

### Tailwind Classes
```tsx
// Section (on light background)
"bg-cream py-24 md:py-32"

// Grid
"mx-auto max-w-[var(--content-max-width)] px-6
 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start"

// Menu list container
"flex flex-col"

// Menu item row
"flex items-baseline justify-between gap-4
 py-5 border-b border-ivory"

// First item (no top border)
"pt-8"

// Item name
"font-body text-heading-sm font-semibold text-charcoal"

// Item description
"font-body text-body-sm text-stone-500 mt-1"

// Item info wrapper (left side)
"flex flex-col flex-1"

// Price
"font-body text-heading-sm font-semibold text-charcoal whitespace-nowrap"

// Accompanying image
"rounded-lg overflow-hidden sticky top-24"

// Image itself
"w-full aspect-[3/4] object-cover"
```

### Responsive Behavior
| Breakpoint | Behavior |
|------------|----------|
| `< lg` | Single column. Menu items full width. Image displayed below the list (or hidden). |
| `>= lg` | Two columns. Menu list left, image right (sticky on scroll). |

**Alternating layout:** For the second menu category, swap columns: image left, list right. Use `lg:order-1` / `lg:order-2` classes.

### States
| State | Treatment |
|-------|-----------|
| Default | Standard text colors |
| Hover on row | Background shifts to `bg-ivory/50` with smooth transition |
| Dotted leaders (optional) | Between name and price, a `border-b border-dotted` flex-grow element |

### Accessibility
- Use `<dl>` (description list) or `<table>` with proper semantics as an alternative to `<div>` rows
- If using divs: `role="list"` on container, `role="listitem"` on each row
- Prices should be programmatically associated with item names
- Currency: include `<span class="sr-only">dollars</span>` or use `aria-label` on price

---

## 9. Testimonial Block

### Description
A full-width dark section with a large testimonial quote in serif italic, the person's name/title, and a warm-toned photograph. Uses the section header pattern with an amber label ("OUR MISSION" or similar).

### Structure
```
<section>
  <div class="grid">
    <div class="content">
      <SectionHeader label="OUR MISSION" />
      <blockquote>
        <p>"Authentic sushi and rolls, expertly crafted with care, tradition, and exceptional flavors"</p>
        <footer>
          <cite>Natalia T. Morgan</cite>
          <span>HEAD OF DEV</span>
        </footer>
      </blockquote>
    </div>
    <Image />
  </div>
</section>
```

### Tailwind Classes
```tsx
// Section
"bg-forest py-24 md:py-32"

// Grid
"mx-auto max-w-[var(--content-max-width)] px-6
 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"

// Quote text
"font-display text-display-md md:text-display-lg text-on-dark italic leading-snug"

// Opening/closing quotation marks (decorative)
"text-amber text-6xl font-display leading-none opacity-60"

// Citation name
"font-body text-heading-sm font-semibold text-on-dark mt-8"

// Citation title
"font-body text-body-sm text-on-dark-tertiary uppercase tracking-label mt-1"

// Image wrapper
"relative overflow-hidden rounded-lg"

// Image
"w-full aspect-[3/4] object-cover"
```

### Responsive Behavior
| Breakpoint | Behavior |
|------------|----------|
| `< lg` | Stack vertically. Quote above, image below. Quote size reduces. |
| `>= lg` | Two columns. Content left, image right. |

### Accessibility
- Use `<blockquote>` with `<footer>` and `<cite>` for proper quote semantics
- Image: `alt="Natalia T. Morgan, Head of Development, smiling in the restaurant kitchen"`
- Section: `<section aria-label="Testimonial">`

---

## 10. Blog Cards

### Description
A grid of 3 blog post preview cards. Each card has a top image, a date, a title, and a "READ MORE" text link. Displayed on a cream or dark background. The section is introduced with the standard section header pattern.

### Structure
```
<section>
  <SectionHeader label="NEWS & INSIGHTS" heading="Restaurant blog & update" />
  <div class="grid">
    {posts.map(post => (
      <article class="card">
        <div class="image-wrapper">
          <Image src={post.image} />
          <span class="date-badge">{post.date}</span>
        </div>
        <div class="content">
          <h3>{post.title}</h3>
          <TextLinkButton>READ MORE</TextLinkButton>
        </div>
      </article>
    ))}
  </div>
</section>
```

### Tailwind Classes
```tsx
// Section
"bg-cream py-24 md:py-32"

// Cards grid
"mx-auto max-w-[var(--content-max-width)] px-6
 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16"

// Card
"group bg-warm-white rounded-lg overflow-hidden
 shadow-sm hover:shadow-md
 transition-shadow duration-300"

// Image wrapper
"relative overflow-hidden aspect-[3/2]"

// Image
"w-full h-full object-cover
 group-hover:scale-105
 transition-transform duration-500"

// Date badge (positioned on image)
"absolute top-4 left-4
 bg-amber px-3 py-1 rounded-sm
 font-body text-label font-semibold uppercase text-white"

// Card content
"p-6"

// Card title
"font-body text-heading-sm font-semibold text-charcoal
 line-clamp-2 leading-snug"

// READ MORE link
"mt-4 inline-flex items-center gap-1.5
 font-body text-body-sm font-semibold uppercase tracking-label
 text-charcoal hover:text-amber
 transition-colors duration-200"
```

### States
| State | Treatment |
|-------|-----------|
| Default | Subtle shadow, no transform |
| Hover | Shadow deepens to `shadow-md`, image zooms 1.05 |
| Focus within | Card receives visible focus ring on the link |

### Accessibility
- Each card is an `<article>` with a heading
- The card title link should be the primary interactive element
- Date: use `<time datetime="2025-07-24">JUL 24, 2025</time>`
- Image: descriptive `alt` or `alt=""` if purely decorative (with title providing context)
- "READ MORE" links need unique accessible names: `aria-label="Read more about {post.title}"`

---

## 11. Footer

### Description
A dark, full-width footer with a large background food image, the tagline "Timeless recipes to savor & enjoy" in serif, contact information (address, email, phone), a bottom bar with copyright, brand logo, and legal links.

### Structure
```
<footer>
  <div class="main-footer">
    <div class="hero-area">
      <Image class="bg-image" />
      <h2>Timeless recipes to<br/>savor & enjoy</h2>
    </div>
    <div class="contact-bar">
      <ContactItem icon={MapPin} text="150 North Newport Avenue..." />
      <ContactItem icon={Mail} text="info@banzai.com" />
      <ContactItem icon={Phone} text="+123 (456) 789 00" />
    </div>
  </div>
  <div class="bottom-bar">
    <span>Copyright & design by @FramerDevs</span>
    <Logo />
    <nav>
      <a>PRIVACY POLICY</a>
      <a>CAREERS</a>
      <a>FAQ</a>
    </nav>
  </div>
</footer>
```

### Tailwind Classes
```tsx
// Footer wrapper
"bg-forest-deep"

// Hero area (image + tagline)
"relative overflow-hidden py-24 md:py-32"

// Background image
"absolute inset-0 w-full h-full object-cover opacity-50"

// Dark overlay on image
"absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/80 to-forest-deep/40"

// Tagline
"relative z-10 font-display text-display-lg md:text-display-xl text-on-dark
 max-w-xl mx-auto text-center px-6"

// Contact bar
"relative z-10 mx-auto max-w-[var(--content-max-width)] px-6
 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16
 py-8 border-t border-on-dark-border"

// Contact item
"flex items-center gap-3"

// Contact icon (circle background)
"flex items-center justify-center w-10 h-10 rounded-full bg-amber"

// Contact icon svg
"w-5 h-5 text-white"

// Contact text
"font-body text-body-sm text-on-dark-secondary"

// Bottom bar
"mx-auto max-w-[var(--content-max-width)] px-6
 flex flex-col md:flex-row items-center justify-between gap-4
 py-6 border-t border-on-dark-border
 font-body text-body-sm text-on-dark-tertiary"

// Bottom nav links
"flex items-center gap-6"

// Bottom link
"hover:text-on-dark transition-colors duration-200 uppercase tracking-label text-label"
```

### Responsive Behavior
| Breakpoint | Behavior |
|------------|----------|
| `< md` | Contact items stack vertically, centered. Bottom bar stacks: copyright, logo, links each on own row, centered. |
| `>= md` | Contact items in a row. Bottom bar horizontal with justify-between. |

### Accessibility
- Use `<footer role="contentinfo">`
- Contact links: `<a href="mailto:...">`, `<a href="tel:...">`
- Address: wrap in `<address>` element
- Legal nav: `<nav aria-label="Legal">`
- All links must have visible focus states

---

## Global Patterns

### Scroll-Triggered Reveal Animation

Apply to all sections on page load / scroll into view:

```tsx
// Initial state (set via CSS or Intersection Observer)
"opacity-0 translate-y-5"

// Revealed state
"opacity-100 translate-y-0 transition-all duration-600 ease-smooth"

// Stagger children with animation-delay
// Child 1: delay-0, Child 2: delay-100, Child 3: delay-200
```

Implementation: Use Intersection Observer API in a custom `useReveal` hook, or a lightweight library like `motion` (Framer Motion). Apply `motion-safe:` prefix to respect user preferences.

### Container Pattern

Reusable max-width container:

```tsx
// Standard container
"mx-auto max-w-[var(--content-max-width)] px-6 lg:px-12"

// Narrow container (for text-heavy sections)
"mx-auto max-w-[var(--content-narrow)] px-6"
```

### Section Rhythm

Sections alternate between dark (`bg-forest`) and light (`bg-cream`) backgrounds. The standard vertical padding pattern:

```tsx
// Standard section
"py-16 md:py-24 lg:py-32"
```

### Divider

```tsx
// On dark
"w-full h-px bg-on-dark-border"

// On light
"w-full h-px bg-ivory"
```

### Image Loading

All images use `next/image` with:
- `placeholder="blur"` for local images (requires static import)
- `sizes` prop set correctly for responsive rendering
- `priority` only on above-the-fold images (hero, nav logo)
- `loading="lazy"` (default) for everything else

---

## File Organization Recommendation

```
app/
  globals.css              # Tokens + Tailwind config
  layout.tsx               # Root layout with fonts
  page.tsx                 # Home page composition

components/
  ui/
    Button.tsx             # CTA button variants
    SectionHeader.tsx      # Label + heading pattern
    Container.tsx          # Max-width wrapper
  layout/
    Navbar.tsx             # Navigation bar
    Footer.tsx             # Footer
    MobileMenu.tsx         # Mobile navigation overlay
  sections/
    Hero.tsx               # Hero section
    Partners.tsx           # Partner logo bar
    About.tsx              # About / feature block
    Categories.tsx         # Category cards
    Menu.tsx               # Menu section
    Testimonial.tsx        # Testimonial block
    Blog.tsx               # Blog cards grid
```
