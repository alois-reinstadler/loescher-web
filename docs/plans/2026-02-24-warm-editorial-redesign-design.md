# Warm Editorial Redesign

## Summary

Evolve the monochrome editorial design into a warm, textured look with a burgundy/terracotta accent color, hero images, the real company logo, alternating section backgrounds, and a richer footer. Keep the editorial bones (serif headings, generous whitespace) but add depth and visual interest.

## Color System (OKLch)

### Light Mode
| Token | Hex | OKLch | Purpose |
|---|---|---|---|
| `--background` | `#FFFBF5` | `oklch(0.99 0.01 80)` | Page background (warm cream) |
| `--foreground` | `#1A1412` | `oklch(0.18 0.02 55)` | Primary text (warm near-black) |
| `--primary` | `#8B4513` | `oklch(0.47 0.12 55)` | Buttons, links, accents (terracotta) |
| `--primary-foreground` | `#FFF8F0` | `oklch(0.98 0.01 80)` | Text on primary |
| `--secondary` | `#F5EDE4` | `oklch(0.95 0.015 70)` | Alternating section bg (cream) |
| `--secondary-foreground` | `#1A1412` | `oklch(0.18 0.02 55)` | Text on secondary |
| `--muted` | `#F5EDE4` | `oklch(0.95 0.015 70)` | Muted backgrounds |
| `--muted-foreground` | `#8C7B6B` | `oklch(0.58 0.04 60)` | Secondary text (warm gray-brown) |
| `--accent` | `#C4956A` | `oklch(0.70 0.10 65)` | Hover highlights (golden amber) |
| `--accent-foreground` | `#1A1412` | `oklch(0.18 0.02 55)` | Text on accent |
| `--border` | `#E8DDD0` | `oklch(0.90 0.02 70)` | Borders |
| `--input` | `#E8DDD0` | `oklch(0.90 0.02 70)` | Input borders |
| `--ring` | `#8B4513` | `oklch(0.47 0.12 55)` | Focus rings (matches primary) |
| `--card` | `#FFFFFF` | `oklch(1 0 0)` | Card backgrounds |
| `--card-foreground` | `#1A1412` | `oklch(0.18 0.02 55)` | Card text |

### Dark Mode
| Token | Hex | OKLch | Purpose |
|---|---|---|---|
| `--background` | `#1A1412` | `oklch(0.18 0.02 55)` | Page bg (warm dark brown) |
| `--foreground` | `#F5EDE4` | `oklch(0.95 0.015 70)` | Primary text (warm off-white) |
| `--primary` | `#C4956A` | `oklch(0.70 0.10 65)` | Accent (golden amber, lighter for contrast) |
| `--primary-foreground` | `#1A1412` | `oklch(0.18 0.02 55)` | Text on primary |
| `--secondary` | `#2A2220` | `oklch(0.24 0.015 55)` | Alt section bg (warm charcoal) |
| `--secondary-foreground` | `#F5EDE4` | `oklch(0.95 0.015 70)` | Text on secondary |
| `--muted` | `#2A2220` | `oklch(0.24 0.015 55)` | Muted bg |
| `--muted-foreground` | `#A89585` | `oklch(0.68 0.04 60)` | Secondary text |
| `--accent` | `#8B4513` | `oklch(0.47 0.12 55)` | Hover (terracotta) |
| `--accent-foreground` | `#F5EDE4` | `oklch(0.95 0.015 70)` | Text on accent |
| `--border` | `#3A302A` | `oklch(0.28 0.02 55)` | Borders |
| `--input` | `#3A302A` | `oklch(0.28 0.02 55)` | Input borders |
| `--ring` | `#C4956A` | `oklch(0.70 0.10 65)` | Focus rings |
| `--card` | `#2A2220` | `oklch(0.24 0.015 55)` | Card bg |
| `--card-foreground` | `#F5EDE4` | `oklch(0.95 0.015 70)` | Card text |

## Components

### Header
- Use `logo.png` (actual company logo) instead of text "LOSCHER"
- Nav links get terracotta hover color
- Keep dark mode toggle + language toggle + mobile hamburger

### Hero (Split Layout)
- Left side (~55-60%): Large serif heading, description, filled CTA button (terracotta bg)
- Right side (~40-45%): Hero image (`AdobeStock_584171631.jpeg`), full height of section
- Full viewport height, warm cream background
- CTA button: Filled primary color, not ghost/outline

### About / Timeline
- Background: secondary cream (`#F5EDE4` light / `#2A2220` dark)
- Year numbers in primary terracotta color
- Thin vertical accent line connecting timeline entries on left side

### Customers
- Background: primary terracotta/dark warm tone
- White/cream text and heading
- Logos at full color on this warm contrasting background

### Contact
- Background: back to main background color
- Form inside a card with bordered inputs
- Filled primary CTA button
- Keep address info and business hours below form

### Footer
- Dark warm brown background (`#1A1412` light mode / `#2A2220` dark mode)
- Warm cream text
- Contains: logo, nav links, company info, legal notice (merged in)
- Replaces separate legal section

## Layout Changes
- Alternating section backgrounds (cream/white) for visual rhythm
- Hero uses split layout instead of centered text
- Footer becomes richer multi-section component
- Border radius brought back to `0.5rem` for cards and buttons
