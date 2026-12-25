# DESIGN.md

Design system documentation for the personal portfolio of **Ahmad Raihan Arifianza**. Every token and rule reflects the actual implementation in `src/styles/global.css`, `index.html`, and `src/components/`.

## 1. Design Direction

- **Kind:** Personal developer portfolio
- **Style:** Warm-dark editorial with full Light Mode support
- **Audience:** Tech recruiters, hiring managers, and project collaborators
- **Character:** Deep warm green-black canvas, cream typography, muted gold accents, paired with `Instrument Serif` italics for editorial contrast.

## 2. Design Dials

- **ENERGY: 2 (Balanced)** — Confident editorial hero and signature footer without loud neon or clutter.
- **RHYTHM: 3 (Varied)** — Distinct section compositions: asymmetric Hero with orbit & marquee, sticky 2-column About timeline, single Education card, 2x2 Tech grid, featured + supporting Project showcase, vertical Journey timeline, centered Contact card, and 4-column Footer with oversized signature.
- **MOTION: 2 (Purposeful)** — Smooth wheel scroll (`Lenis`), `IntersectionObserver` scroll-reveal fades, progressive timeline fill, subtle hover transitions, and a lightweight canvas particle/aurora backdrop. Respects `prefers-reduced-motion: reduce`.

## 3. Color System

### Dark Mode (`:root`, `[data-theme='dark']`)
| Role | Token | Value |
|------|-------|-------|
| Background | `--bg` | `#111411` |
| Background glow | `--bg-glow` | `rgba(212, 163, 115, 0.08)` |
| Surface | `--surface` | `#171b16` |
| Surface raised | `--surface-raised` | `#1e231d` |
| Surface glass (navbar) | `--surface-glass` | `rgba(23, 27, 22, 0.88)` |
| Primary text | `--ink` | `#f2ede4` |
| Muted text | `--ink-muted` | `#a6a297` |
| Border | `--border` | `rgba(242, 237, 228, 0.11)` |
| Border strong | `--border-strong` | `rgba(242, 237, 228, 0.24)` |
| Accent (muted gold) | `--accent` | `#d4a373` |
| Accent hover | `--accent-hover` | `#e2b98f` |
| Accent soft | `--accent-soft` | `rgba(212, 163, 115, 0.14)` |
| Secondary warm tone | `--accent-terra` | `#c96d4b` |
| Status dot (active) | `--status-green` | `#34d399` |
| Primary button bg / ink | `--btn-primary-bg` / `--btn-primary-ink` | `#f2ede4` / `#111411` |
| Primary button hover | `--btn-primary-hover` | `#ffffff` |
| Orbit ring / inner ring | `--orbit-ring` / `--orbit-ring-inner` | `rgba(242, 237, 228, 0.1)` / `rgba(212, 163, 115, 0.2)` |

### Light Mode (`[data-theme='light']`)
| Role | Token | Value |
|------|-------|-------|
| Background | `--bg` | `#f6f3ec` |
| Background glow | `--bg-glow` | `rgba(154, 91, 44, 0.09)` |
| Surface | `--surface` | `#ffffff` |
| Surface raised | `--surface-raised` | `#ede8dc` |
| Surface glass (navbar) | `--surface-glass` | `rgba(255, 255, 255, 0.9)` |
| Primary text | `--ink` | `#171b16` |
| Muted text | `--ink-muted` | `#52574e` |
| Border | `--border` | `rgba(23, 27, 22, 0.12)` |
| Border strong | `--border-strong` | `rgba(23, 27, 22, 0.26)` |
| Accent (deep bronze) | `--accent` | `#8a4f23` |
| Accent hover | `--accent-hover` | `#7c461f` |
| Accent soft | `--accent-soft` | `rgba(154, 91, 44, 0.12)` |
| Secondary warm tone | `--accent-terra` | `#b55333` |
| Status dot (active) | `--status-green` | `#047857` |
| Primary button bg / ink | `--btn-primary-bg` / `--btn-primary-ink` | `#171b16` / `#f6f3ec` |
| Primary button hover | `--btn-primary-hover` | `#2c332a` |
| Orbit ring / inner ring | `--orbit-ring` / `--orbit-ring-inner` | `rgba(23, 27, 22, 0.11)` / `rgba(154, 91, 44, 0.26)` |

## 4. Typography

Loaded from Google Fonts in `index.html`:
- **Sans (`--font-sans`):** `'Plus Jakarta Sans', system-ui, -apple-system, sans-serif` — body copy, navigation, primary headlines.
- **Serif (`--font-serif`):** `'Instrument Serif', Georgia, serif` — italic accents inside editorial headlines, marquee items, and the footer signature.
- **Mono (`--font-mono`):** `'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace` — section indices, eyebrows, technical tags, metadata, and status labels.

### Hierarchy
- **Hero H1:** Large responsive display headline combining bold `Plus Jakarta Sans` with italic gold `Instrument Serif` phrases.
- **Section titles:** Bold sans-serif paired with italic gold serif emphasis word.
- **Body text:** Readable `Plus Jakarta Sans` in `--ink` or `--ink-muted`.
- **Labels & eyebrows:** Small uppercase `IBM Plex Mono` (`0.72rem`–`0.76rem`) with subtle letter-spacing.

## 5. Shape & Radius

Tokens: `--radius-sm: 8px`, `--radius-md: 16px`, `--radius-pill: 999px`.

- **Buttons & primary CTAs (`.btn`, `.pill-cta`):** Pill (`999px`) for clear primary action affordance.
- **Navbar (`.navbar-pill`):** Floating pill (`999px`) on desktop, adapting to `22px` rounded container when expanded on mobile (`<= 980px`).
- **Cards (`.project-card`, `.stack-card`, `.education-card`):** Structured rounded corners (`16px` via `--radius-md`, `20px` on Education card).
- **Status / indicator badges (`.showcase-badge`, `.gpa-pill`):** Pill (`999px`) when functioning strictly as standalone indicators.
- **Technical tags & topic chips (`.stack-badge`, `.tech-tag`, `.journey-topic`):** Editorial crisp corners (`8px` for `.stack-badge`, `6px` for `.tech-tag` and `.journey-topic`) to separate metadata tags from primary pill CTAs.
- **Social icon buttons & monogram mark:** Circular (`50%`).

## 6. Spacing & Layout

- **Max container width:** `--max-width: 1120px`, fluid side gutters via `min(100% - 1.5rem, var(--max-width))` on small viewports.
- **Vertical rhythm:** Fluid section padding using `clamp(...)`, separated by hairline borders (`1px solid var(--border)`).
- **Responsive breakpoints:**
  - `<= 1020px`: Adjusts Hero headline measure.
  - `<= 980px`: Collapses navbar links into a toggleable menu (Escape-closable); stacks Hero, About, Journey, Project grids, and Tech grids into 1 column; Footer becomes 2 columns; `.footer-link` expands to `min-height: 44px` tap target.
  - `<= 560px`: Tightens container gutters, orbit stage (`316px`), and hides duplicate navbar CV pill CTA (Hero retains CTA).

## 7. Motion & Effects

- **Smooth scroll:** `Lenis` (`lerp: 0.09`, `smoothWheel: true`, `syncTouch: false`, anchor offset `-88`), disabled automatically when `prefers-reduced-motion: reduce`.
- **Background effects:** `InteractiveBackground` (`src/components/InteractiveBackground.jsx` + `src/utils/particleEngine.js`) renders an adaptive HTML Canvas particle network (gold & cream particles, gentle mouse repel, click ripple, light scroll parallax, pauses when tab is hidden) layered with blurred emerald aurora radial gradients.
- **Glassmorphism (capped to 2 elements):** `backdrop-filter: blur(...)` is restricted strictly to `.navbar-pill` (`14px`) and `.showcase-badge` (`6px`).
- **Ambient glow (capped to 2 focal zones):** Active only on `InteractiveBackground` aurora and `.contact-orb` inside the Contact editorial card.
- **Hover & reveal:** Subtle border color shifts, small vertical lifts (`translateY(-1px)` on buttons), gentle image scale inside project showcases, and `IntersectionObserver` fade-up reveals.

## 8. Component Principles

- **Navbar:** Single floating pill with stacked `AR / AZ` monogram, 7 verified anchor links, theme toggle, and `Download CV` CTA.
- **Hero:** Two-column editorial layout pairing the display H1, single status line, intro, and CTAs with an 8-node concentric orbit centered on the `AR / AZ` emblem, followed by a horizontal marquee.
- **Project Showcase:** One featured project (`01 Berithung`) above a 2-column supporting grid (`02 MobilitiQ`, `03 Custom MPV`, `04 RENTALIA`). Odd trailing card (`04 RENTALIA`) spans full width horizontally on desktop to prevent dead grid space, stacking cleanly on mobile.
- **Contact Section:** Centered editorial card (`max-width: 1100px`) with subtle `.contact-orb` ambient glow, inline social circle buttons (`LinkedIn`, `Instagram`, `Email`), and the primary `GitHub` CTA inside the card.
