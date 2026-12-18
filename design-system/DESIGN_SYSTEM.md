# Design System (extracted)

**Source:** one desktop-width screenshot (1080×2017) of an Arabic, right-to-left "coming soon" landing page for an education marketplace. The URL in the request was an unfilled placeholder, so nothing beyond the screenshot was inspected. Brand name, logo, photography, and copy are intentionally **not** included.

**Confidence tags** used throughout: **[S]** pixel-sampled · **[M]** measured (assuming 1 image px = 1 CSS px; DPR unknown) · **[E]** estimated · **[?]** not observable.

## 1. Visual identity
Calm, trustworthy, academic. A white/warm-off-white canvas, a **teal** action color, **deep navy** for text and footer, and **gold** as a sparing secondary accent (icons, badge, one step number). Soft large radii, very soft shadows, generous vertical whitespace, centered single-column hero, then a 3-up card row. A faint geometric lattice pattern sits in the hero's bottom corner as quiet cultural ornament [M]. Layout is RTL; Arabic typography is bold and rounded for headings.

## 2. Color
| Role | Token | Hex | Src |
|---|---|---|---|
| Primary action / accent text | teal-500 | #1fa5a6 | S |
| Link | teal-link | #2c9e9e | S |
| Hero cool tint | teal-tint | #f7fbfc | S |
| Heading / secondary-button text | navy-800 | #1d354d | S |
| Footer background | navy-900 | #16395f | S |
| Gold icon | gold-500 | #cda545 | S |
| Badge text | gold-700 | #b48732 | S |
| Badge fill | gold-100 | #f6efdd | S |
| Badge border | gold-200 | #ecdcb5 | E |
| Page / header / tiles | white | #ffffff | S |
| Card & hero top | warm-50 | #faf9f5 | S |
| Divider | border | #eeefea | S |
| Header line | border-header | #f0ece9 | S |
| Body text | text | #505a5c | S |
| Card text | text-muted | #525961 | S |
| Footer text | footer-text | #acc1de | S |

Rules: teal is used for the primary button, the accent half of the H1, and links. Gold is **never** used as a fill for actions; it only decorates (icons, badge, step numeral). Navy is for headings and the footer. Contrast: white on #1fa5a6 is about 3:1 — acceptable for large 18px+ medium text only; do not use it for small text.

## 3. Typography
- Family: Arabic geometric/humanist sans. **[?]** exact face unidentifiable; IBM Plex Sans Arabic is the closest free match.
- H1 ≈ 48px bold, line pitch ≈ 70px, two lines: first navy, second teal [M].
- H2 ≈ 30px bold navy [M]. H3 (card title) ≈ 22px bold [M].
- Lead paragraph ≈ 20px, line pitch ≈ 35px, centered, max width ≈ 560px [M].
- Card body ≈ 17px, line-height ≈ 1.7 [M]. Button label ≈ 18px medium [M]. Small/links ≈ 16px [M].
- Numerals in step tiles are Arabic-Indic (١ ٢ ٣) — a content choice, not a style rule.

## 4. Spacing & layout
4px base. Observed: header 74px; page side margin 26px; button gap 18px; card gap 35px; section vertical padding ≈ 64–96px [M]. Hero is centered, single column; step section is a 3-column grid of equal cards (319px wide, ≈ 297px tall). Max container width **[?]** (screenshot is full-bleed).

## 5. Shape, border, elevation
Radii: pill 999 (badge) · 24 (hero image frame) · 22 (cards) · 16 (number tile) · 14 (buttons, PiP tile) [M]. Borders are 1px hairlines in warm greys. Shadows are very soft and low-opacity; exact values **[E]**. Hero image uses a ≈4px white inner frame plus soft shadow [M].

## 6. Iconography & imagery
Thin-stroke outline icons with rounded caps (bell, open book, graduation cap) at ≈ 20–24px, placed beside button labels. Photography is bright, warm, lifestyle-style with shallow depth of field; a small "LIVE" video tile overlaps the photo corner.

## 7. Components (observed)
Header (white, 74px, logo at inline-start, text link at inline-end) · pill badge with outline bell icon · hero (badge → two-tone H1 → lead → two buttons → "have an account?" link → framed image) · primary button (teal, white label, graduation-cap icon, soft teal glow) · secondary button (white, hairline border, gold book icon, navy label) · inline link (teal, medium) · media frame with PiP tile · step card (warm-50, numbered white tile, title, text) · footer (navy, multi-column: brand blurb, legal links, contact).

## 8. Not observable — do not treat as specified
Navigation menus/sidebars, forms and inputs, modals, dropdowns, tables, alerts/notifications, hover/focus/active/disabled states, animations, dark mode, and all tablet/mobile behavior. `components.css` includes a clearly separated **UNVERIFIED** block (inputs, alerts) built only from tokens, plus [E] responsive rules. Inspect the live site to confirm these.

## 9. Philosophy
Restraint: one action color, one decorative accent, one text navy; softness through radius and shadow rather than borders; whitespace carries hierarchy; ornament is minimal and low-opacity.
