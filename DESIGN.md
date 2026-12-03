# Portfolio Redesign — Technical & Design Specification (`DESIGN.md`)

**Project:** Subhayu Sengupta — Personal Portfolio  
**Reference:** `https://byraj.dev/`  
**Design Direction:** Creative Minimalism  
**Phase:** Phase 8/9 — Synchronized Design Specification  
**Source Inputs:** `PORTFOLIO_AUDIT.md`, `index.html`, `resume.pdf`, `byraj-dev-rebuild-spec.md` (visual/typographic reference only), and authoritative updated résumé details

---

## 1. Design Philosophy & Scope

The redesigned site replaces the dark terminal-first portfolio (`index.html`) with a calm, typography-first, content-oriented personal page inspired by `https://byraj.dev/`.

### Core Principles
- **Editorial typography-first:** Three-font hierarchy (`Newsreader` editorial serif headings, `Inter` body/navigation copy, `JetBrains Mono` metadata/theme controls), `max-width: 680px` reading measure, and generous whitespace (`48px–64px` vertical rhythm) carry the design instead of cards or visual chrome.
- **Warm, paper-like minimalism:** Calm, tactile surface tones, crisp horizontal dividers, understated text links, and subtle visual hierarchy inspired by `byraj.dev` without copying its multi-page structure or personal branding.
- **Content over decoration:** Direct, unhurried personal writing grounded strictly in the authoritative résumé details.
- **Restrained color & motion:** Subtle seasonal identity layered via CSS design tokens and lightweight CSS ambient effects that activate automatically per theme without competing with reading.
- **Layout invariance:** Structure, typography, spacing, and component hierarchy remain identical across all four seasonal themes.

### Explicitly Excluded (Removed from `index.html` & Not Borrowed from Reference)
- `#terminal-mode` fake CLI interface and boot sequence (`#L497-L572`, `#L832-L1114`).
- `#projects` project showcase cards, pipeline diagrams, and background numbers (`#L700-L811`).
- `#skills` 2x2 skill card grid and tag pills (`#L658-L698`).
- Typewriter text animation (`#typed-text`), `VT323` retro font, `body::before` grid overlay, `status-dot` internship banner, `100vh` forced hero height, photographs, stock images, and generic illustrations.
- **Excluded from `byraj.dev` reference:** Multi-page routes (`/projects`, `/blog`, `/board`), pinned notes board, GitHub contribution heatmap, live page-view counter, backend/KV endpoints, and any of Raj's content, bonsai branding, or personal details.

---

## 2. Final Architecture Decision

### Decision: Retain Zero-Build Vanilla HTML/CSS/JS (Modularized)

Retain the existing framework-free static architecture (`index.html` + `./resume.pdf` at repository root) and refactor the monolithic 1,116-line `index.html` into small, clean, purpose-specific static files:

```text
/
├── index.html          # Semantic HTML5 document + tiny inline anti-FOUC theme script in <head>
├── resume.pdf          # Existing root-level downloadable résumé (unchanged path)
├── favicon.svg         # Minimal monogram/symbol SVG favicon
├── css/
│   ├── base.css        # Reset, typography, layout, spacing, components, a11y focus & reduced-motion
│   ├── themes.css      # Centralized CSS custom properties for Winter, Summer, Autumn, Spring
│   └── effects.css     # CSS-only automatic seasonal ambient animations & reduced-motion/coarse-pointer guards
└── js/
    └── theme.js        # Theme switching, localStorage persistence, ARIA radiogroup state updates
```

### Architectural Evaluation: Vanilla Modular vs. Next.js

| Criterion | Modular Vanilla HTML/CSS/JS (Chosen) | Next.js Migration (Rejected) |
| :--- | :--- | :--- |
| **Runtime & Payload** | Zero framework JS (~0 KB runtime); fast static delivery | React + Next.js client runtime (~85–100+ KB JS baseline) for a single static page |
| **Build & Dependencies** | Zero `node_modules`, zero bundler, zero dependency CVE surface | Requires Node.js, `package.json`, build pipeline, and lockfile maintenance |
| **Routing & Content Needs** | 1 static page (`~400–500` words), no CMS, no MDX blog, no API routes | App Router, SSR/ISR, and React hydration solve problems this site does not have |
| **Theme & Anti-FOUC** | Native CSS `[data-theme]` tokens + 6-line inline `<head>` script | Requires hydration-safe theme wrapper (`next-themes` or custom script) |
| **Deployment Parity** | Preserves existing GitHub Pages / Vercel static root deployment & `./resume.pdf` | Requires switching build settings and moving `./resume.pdf` to `public/resume.pdf` |

**Concrete criteria that would justify Next.js in the future:** multi-page content (e.g., an MDX writing/blog system), server-side data fetching, or shared layouts across many routes. Because this redesign is a single content-focused page with no backend or database, migrating to Next.js adds complexity without user-facing benefit.

---

## 3. Content Specification (Authoritative Résumé Source)

All factual claims are sourced strictly from the authoritative updated résumé details and verified existing links (`GitHub`, `LinkedIn`, `Email`). No achievements, metrics, dates, or technical details are invented. Project details inform the **About** and **Currently Exploring** sections concisely without adding a projects showcase, project cards, or a skills section.

### Verified Facts & Links
- **Education:** B.Tech CSE Business Systems, VIT-AP University (2023–2027), CGPA 7.95
- **Technical Positioning:** Backend and systems development, Python, C++17, AI/ML integration
- **Project Context (Background Only):**
  - *BadBT* — C++17, Win32 Raw Input, ONNX Runtime, Random Forest
  - *PixelParse* — Python, FastAPI, Pydantic, Vision-Language Models
  - *F1-ML* — Formula 1 data analysis and machine learning
- **GitHub:** `https://github.com/Rick7118`
- **LinkedIn:** `https://www.linkedin.com/in/subhayusg/`
- **Email:** `subhayusg.2004@gmail.com` (`mailto:subhayusg.2004@gmail.com`)
- **Résumé:** `./resume.pdf` (root-level path preserved)

### Section Copy Outline
1. **Navigation (`<header>` / `<nav>`):**
   - No monogram, logo, or wordmark.
   - Links: `About` (`#about`), `GitHub` (external), `LinkedIn` (external), `Resume` (`./resume.pdf`, downloadable)
   - Controls: Compact 4-season selector (`Winter`, `Summer`, `Autumn`, `Spring`)
2. **Hero (`#hero`):**
   - `<h1>`: `Hey, I'm Subhayu.` (with only `Subhayu` styled in the active theme's `--accent` color)
   - Lead paragraph: B.Tech CSE Business Systems undergraduate at VIT-AP University (2023–2027), focused on backend and systems development with Python, C++17, and AI/ML integration.
   - Secondary paragraph: I build software that connects backend services, lower-level system workflows, and practical machine learning.
   - Primary text links (inline, underlined/hover-accented, no oversized button boxes): `GitHub ↗`, `Download Resume ↓`, `LinkedIn ↗`, `Email →`
3. **About (`#about`):**
   - Short, factual prose covering:
     - Studying B.Tech in CSE Business Systems at VIT-AP University (2023–2027, CGPA 7.95).
     - Focusing on backend and systems development alongside AI/ML integration in Python and C++17.
     - Working across Win32 system-level input and local ONNX Runtime inference with Random Forest models, structured FastAPI and Pydantic backends for Vision-Language Models, and Formula 1 data analysis and machine learning.
4. **Currently Exploring (`#exploring`):**
   - Presented as plain, well-spaced typographic text/list (no skill cards, tags, or bars):
     - Backend development with Python, FastAPI, and Pydantic
     - Systems programming with C++17 and Win32 Raw Input
     - Local model inference with ONNX Runtime and Random Forest
     - Vision-Language Models and applied machine learning
5. **Contact (`#contact`):**
   - Brief closing line + clean text links for Email (`subhayusg.2004@gmail.com`), GitHub, LinkedIn, and Résumé PDF.
6. **Footer (`<footer>`):**
   - `Subhayu Sengupta · 2026` and a subtle `Back to top ↑` anchor (`#top`).

---

## 4. Component Hierarchy & Semantic HTML

Every section uses semantic HTML5 landmarks and an unbroken heading hierarchy (`h1` → `h2`), replacing the previous `<div>`-based section labels and hidden `#gui-content`.

```text
body#top
├── a.skip-link ("Skip to content" -> #main-content)
├── div.ambient-layer[aria-hidden="true"]        # Pointer-events-none seasonal particles/glow
├── header.site-header
│   └── nav.site-nav[aria-label="Primary"]
│       ├── ul.nav-links                         # About, GitHub, LinkedIn, Resume
│       └── div.theme-switcher[role="radiogroup"]# 4-season selector (Winter, Summer, Autumn, Spring)
├── main#main-content
│   ├── section#hero[aria-labelledby="hero-heading"]
│   │   ├── h1#hero-heading                      # "Hey, I'm " + span.hero-name ("Subhayu" in --accent)
│   │   ├── p.hero-lead
│   │   ├── p.hero-sub
│   │   └── ul.link-row                          # GitHub, Download Resume, LinkedIn, Email
│   ├── hr.section-divider
│   ├── section#about[aria-labelledby="about-heading"]
│   │   ├── h2#about-heading
│   │   └── div.prose                            # 2–3 concise paragraphs
│   ├── hr.section-divider
│   ├── section#exploring[aria-labelledby="exploring-heading"]
│   │   ├── h2#exploring-heading
│   │   └── ul.plain-list                        # Simple typographic list, no cards
│   ├── hr.section-divider
│   └── section#contact[aria-labelledby="contact-heading"]
│       ├── h2#contact-heading
│       ├── p.contact-intro
│       └── ul.contact-list                      # Email, GitHub, LinkedIn
└── footer.site-footer
    ├── p.footer-copy                            # "© 2026 Subhayu Sengupta"
    └── a.back-to-top (href="#top")              # "Back to top ↑"
```

---

## 5. Typography & Spacing System

### Three-Font System & Loading (Resolves Audit Finding)
In the existing `index.html`, `--font-sans` referenced `Inter` without loading it. Adopting the editorial three-font system inspired by `byraj-dev-rebuild-spec.md`, the redesign explicitly loads **Newsreader**, **Inter**, and **JetBrains Mono** via Google Fonts with `display=swap` and preconnect hints:
- `<link rel="preconnect" href="https://fonts.googleapis.com" />`
- `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />`
- `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,500..600;1,6..72,400..500&display=swap" rel="stylesheet" />`

### Font Stacks & Role Assignment
- `--font-serif: 'Newsreader', Georgia, 'Times New Roman', serif;` — **Headings (`h1`, `h2`) and prominent editorial text** (e.g., optional emphasized hero/closing editorial line).
- `--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;` — **Body copy, navigation links, and inline text links.**
- `--font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;` — **Small metadata, seasonal theme controls, footer copy, and subtle labels** (`12px–13px`).

### Type Scale (`clamp()` for fluid desktop/mobile scaling)
| Role | Token / Element | Font Family | Size | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Heading** | `h1` (`.hero-name` in `--accent`) | `--font-serif` (`Newsreader`) | `clamp(2rem, 1.35rem + 2.5vw, 2.5rem)` | `500` | `1.14` | `-0.025em` |
| **Section Heading** | `h2` | `--font-serif` (`Newsreader`) | `clamp(1.25rem, 1.1rem + 0.65vw, 1.45rem)` | `500` | `1.3` | `-0.015em` |
| **Lead / Editorial** | `.hero-lead` | `--font-sans` (`Inter`) | `clamp(1.05rem, 0.98rem + 0.35vw, 1.125rem)` | `400` | `1.65` | `-0.005em` |
| **Body Prose & Links** | `p`, `li`, `.nav-links a` | `--font-sans` (`Inter`) | `1rem` (`16px`) / `0.9375rem` nav | `400–500` | `1.7` | `0` |
| **Metadata & Controls** | `.theme-switcher`, `footer`, subtle labels | `--font-mono` (`JetBrains Mono`) | `0.71875rem–0.75rem` (`11.5px–12px`) | `400–500` | `1.5` | `0` |

### Layout, Paper Aesthetic & Vertical Rhythm
- **Container:** Single column, `max-width: 680px` (`~65ch` optimal reading measure), `margin-inline: auto`, `padding-inline: clamp(20px, 5vw, 28px)`.
- **Alignment:** Left-aligned throughout (no full-viewport centering, no `100vh` hero).
- **Spacing Scale (generous vertical rhythm):**
  - Header top padding: `24px–32px`; bottom spacing before `#hero`: `clamp(48px, 8vw, 80px)`.
  - Section vertical padding: `48px–64px` separated by subtle `1px solid var(--border)` horizontal dividers (`.section-divider`) or clean whitespace.
  - Paragraph stack gap: `16px–20px`.
  - Understated links: inline links in `--font-sans` with subtle `1px` bottom underlines (`text-underline-offset: 3px`, `text-decoration-color: var(--border)` transitioning to `var(--accent)` on hover/focus).
  - Contact section accent: optional `2px solid var(--accent)` left-bordered callout treatment (`padding-left: 16px`) for the closing contact note, echoing the reference's understated paper aesthetic.
  - Footer top padding: `32px`, bottom padding: `56px`.

---

## 6. Seasonal Color Palettes & Contrast Verification

Winter is the default theme (`:root` fallback and `[data-theme="winter"]`) and is calibrated to feel crisp, restrained, and nearly monochromatic so the page looks complete even with ambient effects disabled.

All foreground tokens are verified against each theme's `--bg` surface to exceed **WCAG 2.1 AA (4.5:1)** for normal text and **AAA (7:1+)** for primary body copy.

| Token | Winter (Default) | Summer | Autumn | Spring |
| :--- | :--- | :--- | :--- | :--- |
| **`--bg`** (Page Canvas) | `#f7f9fc` (Cool white) | `#fcf9f0` (Warm cream) | `#fbf8f4` (Warm white) | `#f7faf7` (Soft white) |
| **`--surface`** (Subtle pill/hover) | `#eef3f9` (Frost tint) | `#f6efdc` (Soft cream) | `#f4ece3` (Warm sand) | `#edf4ee` (Pale sage) |
| **`--text`** (Primary prose) | `#111827` (**16.82:1**) | `#1c1917` (**16.61:1**) | `#1f1612` (**16.78:1**) | `#142018` (**15.98:1**) |
| **`--text-soft`** (Lead/headings) | `#334155` (**9.82:1**) | `#44403c` (**9.76:1**) | `#4a3b33` (**10.10:1**) | `#36493c` (**9.18:1**) |
| **`--muted`** (Nav/footer/meta) | `#526071` (**6.09:1**) | `#665f55` (**5.98:1**) | `#6b584e` (**6.33:1**) | `#546659` (**5.84:1**) |
| **`--accent`** (Links/active/focus) | `#2c5282` (Icy slate blue, **7.55:1**) | `#8a5a00` (Muted amber, **5.63:1**) | `#9c4221` (Terracotta, **6.17:1**) | `#2f6b4b` (Sage green, **6.01:1**) |
| **`--border`** (Dividers) | `#d8e1ec` | `#e6dcc3` | `#e4d5c7` | `#d6e4d9` |
| **`--ambient-1`** (Decorative only) | `rgba(147, 197, 253, 0.55)` | `rgba(250, 204, 21, 0.28)` | `rgba(194, 65, 12, 0.38)` | `rgba(134, 189, 150, 0.45)` |
| **`--ambient-2`** (Decorative only) | `rgba(203, 213, 225, 0.5)` | `rgba(245, 158, 11, 0.16)` | `rgba(180, 105, 58, 0.35)` | `rgba(219, 148, 168, 0.42)` |

### Contrast Guardrails
- `--ambient-1` and `--ambient-2` (soft yellow, light pink petals, frost/glow) are strictly for non-text decorative elements (particles, radial glow, subtle frosted highlight) and **never** for readable text or icons conveying required information.
- Underline decorations on links use `text-underline-offset: 3px` and `text-decoration-color: var(--border)` transitioning to `var(--accent)` on hover/focus so links remain distinguishable without relying on color alone.

---

## 7. Responsive Navigation Design (Resolves Mobile Nav Debt)

The previous stylesheet hid `.nav-links` entirely below `760px` (`display: none`). The redesign keeps navigation lightweight, non-sticky (or minimally integrated at the top of the flow to maximize reading space), and **visible, keyboard-operable, and free of horizontal overflow across viewports from `320px` to `1440px+`**:

### Desktop (`>= 640px`)
Single compact horizontal flex header aligned to `max-width: 680px` (`justify-content: space-between`):
- **Left:** `About` · `GitHub` · `LinkedIn` · `Resume` (`--font-sans`).
- **Right:** Compact seasonal capsule pill (`border-radius: 9999px; border: 1px solid var(--border);`, rendered in `--font-mono` with `Winter`, `Summer`, `Autumn`, `Spring` options). No monogram or visible effects toggle.

### Mobile (`< 640px`)
- **No hidden links, no hamburger drawer needed** because there are only 4 navigation links.
- Header wraps cleanly into two compact rows:
  1. **Row 1:** Horizontal wrapping list of the 4 text links (`About`, `GitHub`, `LinkedIn`, `Resume`) with `min-block-size: 2.5rem` tap targets.
  2. **Row 2:** Compact 4-season selector pill (`Winter`, `Summer`, `Autumn`, `Spring`).
- Eliminates horizontal overflow at `320px` while ensuring every link and theme control remains visible and reachable.

---

## 8. Seasonal Theme & Ambient Effects Architecture

### State & Persistence (`js/theme.js` + Inline Anti-FOUC Script)
- **Storage key:**
  - `portfolio-theme`: `'winter' | 'summer' | 'autumn' | 'spring'` (default: `'winter'`).
- **Anti-FOUC initialization:** A tiny synchronous `<script>` in `<head>` (before stylesheets paint) reads `localStorage.getItem('portfolio-theme')` inside `try/catch` (validating against the 4 allowed strings) and sets `document.documentElement.dataset.theme`.
- **Smooth transitions:** `body`, `.hero-name`, and themed borders/controls transition `background-color`, `color`, `border-color`, and `box-shadow` over `240ms ease` once `html.theme-ready` is set (disabled under `prefers-reduced-motion: reduce`).
- **Semantic selector markup:**
  - Season selector implemented as a `role="radiogroup"` (`aria-label="Seasonal theme"`) containing 4 `<button role="radio" aria-checked="true|false" data-theme-option="...">` controls supporting `ArrowLeft`/`ArrowUp`, `ArrowRight`/`ArrowDown` (wrapping), `Home`, `End`, and standard pointer/touch activation.
  - No visible effects toggle or `js/effects.js` script; seasonal effects activate automatically with the selected theme.

### Ambient Effects (`css/effects.css`)
- **Single shared overlay container:** `<div id="ambient-layer" class="ambient-layer" aria-hidden="true">` (`position: fixed; inset: 0; overflow: hidden; pointer-events: none; z-index: 0;` while `<header>`, `<main>`, and `<footer>` sit at `position: relative; z-index: 1;`).
- **Lightweight CSS-only animation architecture (no `<canvas>`, no `requestAnimationFrame`, no JS timers or cursor-trailing effect):**
  - Effects use 22 static `.ambient-particle` `<span>` elements plus `.ambient-glow` inside `#ambient-layer`, driven solely by CSS `@keyframes` gated by `html[data-theme="..."]` so switching themes immediately switches the active effect.
  - **Winter:** 22 sparse snowflakes (`4px–8px`, varied opacity `0.56–0.78` and `11s–21s` fall speeds) in icy blue/slate tones plus a soft cool radial top wash.
  - **Summer:** Warm radial sunlight glow in the upper-right with a secondary warm glow (`::after`) and slow, gentle breathing animations (`10s`/`14s`); particle elements are hidden.
  - **Autumn:** 16 falling leaves (`.ambient-particle:nth-of-type(n + 17)` hidden) with curved leaf shapes, multi-stage tumble rotation, and warm terracotta/ochre tones.
  - **Spring:** 16 drifting translucent petals (`.ambient-particle:nth-of-type(n + 17)` hidden) in soft blossom pink, muted rose, and sage green.
- **Performance, Safety & Testing Requirements:**
  - `pointer-events: none` on `#ambient-layer` and its children keeps links, text selection, and buttons unobstructed.
  - `@media (prefers-reduced-motion: reduce)` hides `#ambient-layer` (`display: none`) and suppresses all CSS keyframe animations so reduced-motion users receive no animated effects.
  - `@media (pointer: coarse)` hides `.ambient-particle` and disables `.ambient-glow` animations on coarse-pointer touch devices.

---

## 9. Interaction, Accessibility, SEO & Résumé Specifications

### Résumé Download Behaviour (Resolves Audit Finding)
- Preserve `./resume.pdf` at repository root.
- Primary Hero and Contact résumé links use:
  ```html
  <a href="./resume.pdf" download="Subhayu_Sengupta_Resume.pdf">Download Resume</a>
  ```
- Navigation `Resume` link uses the same `./resume.pdf` target (with `download="Subhayu_Sengupta_Resume.pdf"` or direct PDF link consistently documented; using `download="Subhayu_Sengupta_Resume.pdf"` across all résumé links satisfies the requirement that clicking résumé triggers a PDF download).

### External Link Hygiene
- All external links (`https://github.com/Rick7118`, `https://www.linkedin.com/in/subhayusg/`) open safely with `target="_blank" rel="noopener noreferrer"` and include a visually hidden or clear screen-reader context where appropriate (e.g., `(opens in a new tab)` or standard external arrow `↗` marked `aria-hidden="true"`).

### Accessibility & Keyboard Navigation
- **Skip link:** First focusable element in `<body>` (`<a class="skip-link" href="#main-content">Skip to content</a>`), visible on `:focus`.
- **Keyboard focus states:** Explicit `:focus-visible` rule (`outline: 2px solid var(--accent); outline-offset: 3px; border-radius: 3px;`) on all links and buttons—never `outline: none`.
- **Landmarks & headings:** `<header>`, `<nav aria-label="Primary">`, `<main id="main-content">`, `<section aria-labelledby="...">`, `<footer>`, with single `<h1>` and `<h2>` section headings.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables `scroll-behavior: smooth`, theme color transitions, and all ambient animations.

### SEO & Document Metadata
Update `<head>` in `index.html`:
- `<title>Subhayu Sengupta</title>` (or `Subhayu Sengupta — Backend, Systems & AI/ML`).
- `<meta name="description" content="Subhayu Sengupta — B.Tech CSE Business Systems student at VIT-AP University focused on backend and systems development, Python, C++17, and AI/ML integration." />`
- `<link rel="icon" type="image/svg+xml" href="./favicon.svg" />`
- Open Graph & Twitter metadata (`og:type="website"`, `og:title`, `og:description`, `twitter:card="summary"`).
- Note: Remove the broken scroll-spy `var(--cyan)` code completely since the minimal page does not require JS scroll-spy styling.

---

## 10. Implementation History & Sequence (Phases 3–9)

1. **Phase 3 — Base Website:** Static semantic structure (`index.html`, `css/base.css`, `favicon.svg`), three-font typography (`Newsreader`, `Inter`, `JetBrains Mono`), responsive navigation, accessibility, SEO metadata, and downloadable `./resume.pdf`.
2. **Phase 4 — Design Refinement & Responsive Testing:** Refined typographic weights, spacing, and responsive layout across `320px–1440px`.
3. **Phase 5 — Seasonal Theme Switching & Persistence:** Added `css/themes.css`, `js/theme.js`, inline anti-FOUC `<head>` script, and compact 4-season selector in `<nav>`.
4. **Phase 6 & 8 — Automatic CSS Seasonal Effects & Visual Refinement:** Implemented CSS-only seasonal effects in `css/effects.css` (22 snowflakes, Summer sunlight glow, 16 Autumn leaves, 16 Spring petals), removed the navbar monogram and effects toggle (`js/effects.js` deleted), and accented `"Subhayu"` in `#hero-heading` with `--accent`.
5. **Phase 7 & 9 — QA, Audit & Deployment Preparation:** Verified all 4 themes, automatic effects, persistence, reduced-motion and coarse-pointer suppression, 7 responsive breakpoints (`320px–1440px`), accessibility, metadata, and repository cleanliness.
