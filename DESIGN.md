# Design Brief

## Direction

Brightway Computer Education — A modern, approachable, and inspiring educational hub that blends professionalism with accessibility.

## Tone

Professional yet warm — deep indigo primary signals trustworthiness and expertise, while warm amber accents create approachability without sacrificing credibility.

## Differentiation

Subtle gradient text accents on headings paired with refined layered shadows create premium polish while maintaining institutional gravitas.

## Color Palette

| Token      | OKLCH          | Role                      |
| ---------- | -------------- | ------------------------- |
| background | 0.98 0 0       | Main surface (light mode) |
| foreground | 0.12 0 0       | Primary text              |
| primary    | 0.45 0.15 258  | Deep indigo — trust       |
| accent     | 0.62 0.22 55   | Warm amber — approachable |
| muted      | 0.93 0 0       | Neutral backgrounds       |
| card       | 0.995 0 0      | Elevated content          |

## Typography

- Display: Figtree — warm, friendly tech-forward headlines with gradient accents
- Body: DM Sans — clean, modern body text; excellent readability
- Scale: hero 3xl/4xl, h2 2xl, label sm, body base/lg

## Elevation & Depth

Three-layer shadow system (card: subtle 2px, elevated: 12px) creates clear surface hierarchy without heaviness. Light borders separate zones.

## Structural Zones

| Zone    | Background     | Border       | Notes                                     |
| ------- | -------------- | ------------ | ----------------------------------------- |
| Header  | card (white)   | border-b     | Fixed, clean nav with primary accent CTA  |
| Hero    | primary        | —            | Full-width gradient, white text, bold CTA |
| Content | background     | border-b     | Alternating card/muted for rhythm         |
| Sections | muted/30      | —            | Soft backgrounds, card depth for content  |
| Footer  | muted/20       | border-t     | Light neutral, left-aligned content       |

## Spacing & Rhythm

24px (6 unit) gaps between major sections, 16px card padding, 12px micro-spacing. Alternating backgrounds every section create visual rhythm.

## Component Patterns

- Buttons: primary/accent with 8px padding, rounded-md, shadow-card on hover, transition-smooth
- Cards: rounded-lg, bg-card, shadow-card, 16px padding, hover:shadow-elevated
- Badges: small uppercase text, accent background with primary text, rounded-full

## Motion

- Entrance: fade-in (0.4s) on section scroll, slide-up on cards (offset by 50ms)
- Hover: shadow elevation + 2px translateY, transition-smooth (0.3s)
- Decorative: gradient text static (no animation) to maintain professionalism

## Constraints

- No bouncy or playful animations — maintain institutional dignity
- Gradient text only on h1/h2 headings, never on buttons
- Maximum two accent colors per section to avoid visual chaos
- No full-page gradient backgrounds — use layered card depth instead

## Signature Detail

Gradient text on primary headings (indigo→amber→indigo) creates a subtle brand signature that says "modern" without being trendy.
