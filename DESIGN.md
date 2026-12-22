# DESIGN.md — Retreat Partners Bali (`retreatpartners.id`)

## 1. Aesthetic Direction & Brand DNA
- **Archetype:** Warm Tropical Editorial Luxury (Aman / Four Seasons Bali / Kinfolk architectural restraint).
- **Atmosphere:** Sun-warmed limestone and hand-woven linen contrasted against deep rainforest canopy (`#0d1f18` / `#132a21`), aged brass/champagne leaf (`#e8cfa0`), and subtle tactile 35mm film grain (`opacity: 0.032`).
- **Core UX Principle:** Every visual flourish serves calm confidence and operational clarity. Visitors immediately understand that **one Denpasar project manager** orchestrates villa, chefs (`myCHEF`), movement (`PersonalFitness.id`), and transport with itemised IDR budgets.
- **Anti-Slop Guardrails:**
  - Zero purple/pink SaaS gradients, zero neon glow outlines, zero pulsing biscuit pills above `<h1>`, zero CSS gradient text fills on keywords, zero grid-mesh overlays, zero invented testimonials or unverified metrics.
  - Above-the-fold `<h1>` and hero copy always render at `opacity: 1` immediately (LCP-safe); motion animates compositor `transform` and canvas shader depth only.

---

## 2. Typography System
Paired for high-contrast architectural authority, effortless long-form readability, and precision operational data:

| Role | Family | Weights & Style | Tracking & Line-Height | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Display / Editorial** | `'Newsreader'` (`var(--font-serif)`) + `'Cormorant Garamond'` fallback | `390–470` Roman & Italic | `-0.048em` (`h1`), `-0.038em` (`h2`), `1.01–1.06` leading | Hero headlines, section headers, italic emotional emphasis (`<em>`), team lead names |
| **UI & Body Sans** | `'Plus Jakarta Sans'` / `'DM Sans'` (`var(--font-sans)`) | `400, 500, 600, 650` | `-0.01em` body, `1.58–1.7` leading | Body copy, navigation, interactive cards, form controls, tactile buttons |
| **Technical / Mono** | `'JetBrains Mono'` (`var(--font-mono)`) | `450, 500` (`tabular-nums`) | `+0.14em` uppercase labels, `+0.04em` timestamps | WITA timestamps (`06:30`), stage indices (`01`–`06`), GPS coordinates (`08°40′S 115°14′E`), IDR figures |

*Loading Rule:* 100% self-hosted variable WOFF2 (`rp-serif-normal.woff2`, `rp-serif-italic.woff2`, `rp-sans.woff2`, and `rp-mono.woff2` — `Newsreader`, `DM Sans`, and `JetBrains Mono`) for zero-CLS instant first paint and zero external font-origin requests.

---

## 3. Color Palette & Surface Tokens (WCAG 2.2 AA Verified)

### Light Architectural Surfaces (Daylight Villa)
- `--surface-paper`: `#fcfaf5` — Primary warm limestone page canvas
- `--surface-linen`: `#f3efe4` — Secondary woven-linen section & card canvas
- `--surface-elevated`: `#ffffff` — Elevated interactive card & megamenu surface
- `--ink-primary`: `#12261e` — Primary deep botanical espresso ink (`15.1:1` on paper)
- `--ink-secondary`: `#42544b` — Body prose ink (`7.8:1` on paper)
- `--ink-gold-dark`: `#6a531d` — Accessible dark brass ink for light surfaces (`6.4:1` on paper; pale gold is never used as text on light backgrounds)
- `--accent-terracotta`: `#9e5538` — Warm Balinese clay accent for subtle highlights & map pins

### Dark Canopy Surfaces (Evening Pavilion)
- `--surface-canopy`: `#11261d` — Primary deep rainforest section background (`#people`, `#business`, `#contact`)
- `--surface-obsidian`: `#091510` — Deepest footer & hero vignette anchor
- `--surface-glass`: `rgba(12, 29, 22, 0.84)` — Frosted header & floating pill glass (`backdrop-filter: blur(20px) saturate(145%)`)
- `--ink-on-dark`: `#fbf9f3` — Crisp warm ivory headline ink on dark (`15.8:1`)
- `--ink-muted-on-dark`: `#d4dfd7` — Secondary body ink on dark (`11.2:1`)
- `--accent-champagne`: `#edd5a8` — Primary luminous champagne gold on dark surfaces
- `--accent-champagne-soft`: `rgba(237, 213, 168, 0.22)` — Hairline dividers & glow rings on dark surfaces

### Borders, Hairlines & Shadows
- `--border-subtle`: `rgba(18, 38, 30, 0.11)` — Architectural 1px rule on light surfaces
- `--border-strong`: `rgba(18, 38, 30, 0.22)` — Active/hover border on light surfaces
- `--border-on-dark`: `rgba(237, 213, 168, 0.20)` — 1px champagne rule on dark surfaces
- `--shadow-card`: `0 18px 42px -12px rgba(10, 26, 19, 0.10), 0 2px 6px rgba(10, 26, 19, 0.04)`
- `--shadow-floating`: `0 28px 68px -12px rgba(4, 15, 10, 0.34)`
- `--grain-opacity`: `0.028` — Fixed tactile SVG turbulence grain overlay (`pointer-events: none`)

---

## 4. Spacing Rhythm, Radii & Grid
- **Container (`--max`)**: `1340px` max width with fluid architectural gutters `--gutter: clamp(20px, 6.2vw, 88px)`.
- **Section Rhythm (`--section-py`)**: `clamp(76px, 7.2vw, 124px)` vertical breathing room (`clamp(56px, 9vw, 76px)` on mobile).
- **Border Radii**:
  - `--radius-sm`: `10px` (inputs, compact pills, thumbnails)
  - `--radius-md`: `16px` (bento cards, specialist cards, accordions)
  - `--radius-lg`: `24px` (megamenu, flagship dark callouts, island map showcase)
  - `--radius-pill`: `999px` (CTAs, language switcher, scroll badge)

---

## 5. Motion, Smooth Scroll & Hero Engine Specification
- **Smooth Scroll (`Lenis` + `GSAP ScrollTrigger`)**:
  - Global `Lenis` instance (`lerp: 0.095`, `smoothWheel: true`, `syncTouch: false` so native iOS/Android touch momentum remains zero-latency) synchronized frame-by-frame with `gsap.ticker` and `ScrollTrigger.update`.
  - Anchor links (`a[href^="#"]`) glide smoothly via `lenis.scrollTo(target, { offset: -84, duration: 1.15 })`.
  - Full `prefers-reduced-motion: reduce` bypass: disables Lenis, WebGL shader loop, and ScrollTrigger scrub transforms immediately.
- **Hero Media Architecture (`.hero-stage`)**:
  - **Layer 0 (`<picture>`):** Art-directed high-priority AVIF (`scene-*.avif` / `portrait-*.avif`) for sub-second LCP.
  - **Layer 1 (`<canvas class="hero-webgl" data-hero-canvas>`):** Hardware-accelerated WebGL fragment shader (with 2D Canvas fallback) rendering warm Balinese golden-hour sun caustics, tropical water shimmer, and mouse-reactive light refraction at capped DPR (`Math.min(devicePixelRatio, 1.75)`), auto-pausing via `IntersectionObserver` when scrolled past the hero.
  - **Layer 2 (`[data-unicorn-embed]` / `[data-frame-sequence]`):** Clean zero-CLS mount wrapper ready for a Unicorn Studio embed ID or FFmpeg-extracted `.webp` frame sequence (`public/frames/frame_%04d.webp`) without touching layout or styles.
  - **Layer 3 (Foreground Depth & GSAP Scrub):** Mouse-reactive subtle 3D parallax (`-- pointer-x`, `--pointer-y`) on the hero copy, rotating Bali Atelier crest seal, and GSAP `ScrollTrigger` scrubbing camera scale, atmospheric vignette, and staggered typography drift as the user scrolls into `#highlights`.

---

## 6. Iconography & Custom Vector Standards
- **Unified Icon Style:** Hugeicons-grade **Stroke Rounded** (`viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`). No raw ASCII carets (`⌄` or `→` hacks where icons belong) and no mixed solid/sharp-corner icon packs.
- **Custom Vector Assets (`web/assets/`)**:
  - `assets/atelier-seal.svg` — Rotating Denpasar Bali Atelier compass & horizon crest badge (`08°40′S · 115°14′E`).
  - `assets/bali-regions-map.svg` — Custom architectural topographic vector map of Bali highlighting Retreat Partners' active operational zones (`Ubud`, `Canggu`, `Seminyak`, `Uluwatu`, `Sanur`, and `Denpasar HQ`).
  - `assets/botanical-divider.svg` — Fine champagne-gold horizon & palm-rib editorial divider ornament.
