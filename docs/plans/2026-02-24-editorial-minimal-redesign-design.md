# Editorial Minimal Redesign

## Summary

Redesign the Löscher Tirol corporate site from its current orange-themed, feature-heavy single-page layout to a stripped-back, monochrome, editorial-inspired design. The goal is a clean, minimal site that relies on typography and whitespace rather than interactive gimmicks.

## Design Direction

**Vibe:** Clean & Minimal with editorial sophistication.
**Color:** Near-monochrome (black/white/neutral grays). No primary accent color.
**Typography:** Noto Serif Display for headings, Geist Sans for body.
**Features removed:** 3D silk hero, image carousel, font switcher.
**Features kept:** Dark/light mode toggle, language toggle (DE/EN), contact form.

## Color System

Replace the orange theme CSS variables with a monochrome palette in OKLch:

| Token | Light Mode | Dark Mode | Purpose |
|---|---|---|---|
| `--background` | `#FAFAFA` | `#0A0A0A` | Page background |
| `--foreground` | `#0A0A0A` | `#FAFAFA` | Primary text |
| `--muted` | `#F5F5F5` | `#171717` | Muted backgrounds |
| `--muted-foreground` | `#737373` | `#A3A3A3` | Secondary text |
| `--border` | `#E5E5E5` | `#262626` | Borders, rules |
| `--input` | `#E5E5E5` | `#262626` | Form input borders |
| `--ring` | `#A3A3A3` | `#737373` | Focus rings |
| `--primary` | `#0A0A0A` | `#FAFAFA` | Buttons, links |
| `--primary-foreground` | `#FAFAFA` | `#0A0A0A` | Text on primary |
| `--secondary` | `#F5F5F5` | `#262626` | Secondary surfaces |
| `--secondary-foreground` | `#0A0A0A` | `#FAFAFA` | Text on secondary |
| `--accent` | `#F5F5F5` | `#262626` | Accent surfaces |
| `--accent-foreground` | `#0A0A0A` | `#FAFAFA` | Text on accent |
| `--destructive` | `#DC2626` | `#DC2626` | Error states |
| `--card` | `#FFFFFF` | `#0A0A0A` | Card backgrounds |
| `--card-foreground` | `#0A0A0A` | `#FAFAFA` | Card text |

## Typography

- **Headings (h1-h4):** Noto Serif Display, weight 400-500
- **Body:** Geist Sans, weight 400
- **Nav/UI:** Geist Sans, uppercase, letterspaced (`tracking-widest` or `0.1em`)
- **Hero heading:** `clamp(3rem, 8vw, 6rem)`
- **Section headings:** `clamp(2rem, 4vw, 3.5rem)`
- **Body text:** `1rem` / `1.125rem` on desktop
- **Remove:** Font switcher component and all related logic

## Layout & Spacing

- **Container:** max-width `1200px`, centered, `px-6 md:px-12` padding
- **Section spacing:** `py-24 md:py-32`
- **Section separators:** Thin 1px horizontal rules (`border-border`)
- **Grid:** Single-column default, two-column only where content demands it

## Components

### Header

- Fixed top bar, transparent or background-colored
- Left: "LOSCHER" logo in Noto Serif Display, all-caps, letterspaced
- Right: Text nav links (uppercase, small, Geist Sans, letterspaced), dark mode icon, "DE / EN" text toggle
- Remove: Font selector, dropdown menus

### Hero Section

- Full viewport height, content vertically centered
- Large Noto Serif Display heading (e.g. "Heimtextilien seit 1960")
- One-line Geist Sans description below
- Ghost/outline CTA button: thin border, no fill, uppercase text, inverts on hover
- Remove: 3D WebGL scene, image carousel

### About / Timeline

- Year numbers in large serif type
- Descriptions in body text beside each year
- Alternating left/right layout on desktop, stacked on mobile
- No cards, no icons. Typography and whitespace only.
- Thin rules between entries

### Customers

- Monochrome partner logos (grayscale filter on SVGs)
- Simple grid, consistent sizing
- Optional: hover restores original color

### Contact

- Single-column, centered form
- Large input fields with thin bottom borders or full borders, no background fill
- Labels above inputs
- No map (address provided as text)
- Submit button: same ghost/outline style as hero CTA

### Footer

- Minimal: company name, address line, legal links
- Thin top border separator
- Single or two lines of text

## What Gets Removed

1. **3D silk hero** (`section-hero-scene.svelte`, GLSL shaders, Three.js/Threlte usage)
2. **Image carousel** (`section-hero-carousel.svelte`, Embla Carousel)
3. **Font switcher** (`header-font-select.svelte`, related state/logic)
4. **Interactive map** (MapLibre GL component)
5. **Orange theme** (`theme-orange.css` replaced with monochrome)

## What Gets Kept

1. Dark/light mode toggle (restyled)
2. Language toggle DE/EN (restyled as text)
3. Contact form (restyled)
4. Timeline content (restyled)
5. Customer logos (monochrome treatment)
6. All i18n translations
7. Static site generation (SvelteKit static adapter)

## Success Criteria

- Site loads fast (no Three.js, no carousel library overhead)
- Visually distinctive through typography and whitespace, not gimmicks
- Maintains full DE/EN language support
- Dark and light modes both look intentional and polished
- All existing content (about, customers, contact, legal) is preserved
