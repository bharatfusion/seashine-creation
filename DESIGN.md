# Design Brief: Seashine Creation

## Tone
Luxury retail minimalism. Premium handmade resin art. Refined, aspirational, conversion-focused. Gallery aesthetic meets e-commerce.

## Differentiation
Teal primary (#1D9A96) used strategically on CTAs and hovers. Gold accents (#D4AF37) on borders and icons only. Product imagery as hero. Ample whitespace. Serif+sans-serif pairing signals craftsmanship.

## Palette (OKLCH)
| Role | Light | Dark |
|------|-------|------|
| Primary (Teal) | `0.55 0.15 190` | `0.68 0.12 190` |
| Accent (Gold) | `0.72 0.08 57` | `0.78 0.07 57` |
| Background | `0.98 0 0` | `0.12 0 0` |
| Foreground | `0.15 0 0` | `0.92 0 0` |
| Border | `0.92 0.01 210` | `0.25 0.01 210` |

## Typography
| Layer | Font | Scale | Weight |
|-------|------|-------|--------|
| Display | Playfair Display | 48–28px | 600–700 |
| Body | Inter | 16–14px | 400–500 |
| UI | Inter | 14–12px | 500–600 |

## Elevation & Depth
Cards use `shadow-subtle` (0 2px 8px rgba(0,0,0,0.08)). Hover cards lift to `shadow-elevated` (0 8px 20px rgba(0,0,0,0.12)). No shadows on flat text. Light borders on inputs.

## Structural Zones
| Zone | Style | Border |
|------|-------|--------|
| Header | Elevated, sticky, white bg, fine bottom border | `border-border/20` |
| Hero | Full bleed, teal CTA button, large imagery | None |
| Product Grid | Card layout, white cards, subtle shadow | None |
| Footer | Muted bg `bg-muted/30`, top border, legal links | `border-t border-border/20` |

## Spacing & Rhythm
Mobile: 1–1.5rem padding. Desktop: 2–3rem padding. Ample whitespace between sections (gap: 2–3rem). Product cards: 1rem internal padding.

## Component Patterns
Buttons: Teal primary (CTA), white secondary with border, gold accent. Inputs: white bg, light border. Cards: hover scale 1.02 + shadow-elevated. Text: balanced (text-wrap: balance).

## Motion
All interactive elements: `transition-smooth` (0.3s cubic-bezier(0.4, 0, 0.2, 1)). Hover: scale/shadow lift. No bounce or entrance animations.

## Constraints
Mobile-first. No dark mode decoration (minimal, functional). Brand colors only — no gradients. Max 2 fonts. Radius: 6px (`--radius: 0.375rem`).

## Signature Detail
Gold accent borders on premium product cards or category headers. Serif typography on hero heading + section titles. Teal hover states on all interactive elements. Clean product imagery crop (square or 3:4 ratio).
