# NovaSaaS Brand Guidelines v1.0

> Last updated: 2026-08-27
> Status: Active
> Source of truth for NovaSaaS visual identity, voice, and messaging.
> These tokens match the live implementation in `css/variables.css` and `index.html`.

## Quick Reference

| Element | Value |
|---------|-------|
| Primary Color (Deep Navy) | `#0F172A` |
| Accent Color (Electric Indigo) | `#5F63EA` |
| Highlight (Amber Gold) | `#F59E0B` |
| Success (Emerald) | `#10B981` |
| Primary Font | Inter |
| Voice | Confident, Clear, Approachable |

---

## Token Architecture

Following the `design-system` skill, NovaSaaS uses a **three-layer token system** (defined in `css/variables.css`) rather than flat values:

1. **Primitives** — raw values: `--slate-*` neutral scale, `--indigo-*` accent scale, `--amber-500`, `--emerald-600`, spacing, fluid type scale, radius, motion durations, shadows. Change these rarely.
2. **Semantic** — purpose aliases pointing at primitives (`--color-accent: var(--indigo-500)`, `--color-surface`, `--color-text-muted`, `--transition-base`, etc.). Theme switching happens here.
3. **Component** — per-component tokens (`--button-*`, `--card-*`) that reference the semantic layer.

```
:root { /* Primitive */ --indigo-500: #5F63EA; }
:root { /* Semantic  */ --color-accent: var(--indigo-500); }
:root { /* Component */ --button-primary-bg: var(--color-accent); }
```

Components (`components.css`) consume component tokens directly, so a single semantic reassignment re-themes the whole page.

---

## 1. Color Palette

All colors below are the **actual** tokens defined in `css/variables.css`. Colors were tuned for WCAG AA contrast (see Accessibility).

### Brand Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Primary / Deep Navy | `#0F172A` | rgb(15,23,42) | Headings, dark section backgrounds, footer |
| Accent / Electric Indigo | `#5F63EA` | rgb(95,99,234) | CTAs, highlights, nav underlines, logo mark |
| Accent Hover | `#4F46E5` | rgb(79,70,229) | Button hover states |
| Highlight / Amber | `#F59E0B` | rgb(245,158,11) | Badges, star ratings, "Most Popular" |
| Success / Emerald | `#10B981` | rgb(16,185,129) | Success states, positive indicators |

### Neutral Palette

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Background | `#F8FAFC` | rgb(248,250,252) | Page background |
| Surface | `#FFFFFF` | rgb(255,255,255) | Cards, nav background |
| Surface Alt | `#F1F5F9` | rgb(241,245,249) | Alternate card / input backgrounds |
| Text Primary | `#0F172A` | rgb(15,23,42) | Headings |
| Text Body | `#475569` | rgb(71,85,105) | Paragraph text |
| Text Muted | `#64748B` | rgb(100,116,139) | Captions, labels, placeholders |
| Text Inverse | `#F8FAFC` | rgb(248,250,252) | Text on dark backgrounds |
| Border | `#E2E8F0` | rgb(226,232,240) | Dividers, card borders |

### Semantic Colors

| State | Hex | Usage |
|-------|-----|-------|
| Success | `#10B981` | Confirmations, positive states |
| Warning / Highlight | `#F59E0B` | Cautions, badges |
| on-Accent | `#FFFFFF` | White text on accent buttons |

### Accessibility (verified numerically)

| Pair | Ratio | Standard |
|------|-------|----------|
| Text Primary `#0F172A` on white | 17.85:1 | AAA |
| Text Body `#475569` on white | 7.58:1 | AAA |
| Text Muted `#64748B` on white | 4.76:1 | AA |
| White on Accent `#5F63EA` | 4.71:1 | AA |
| White on Accent Hover `#4F46E5` | 6.29:1 | AA/AAA |

**Rule:** Never reduce muted/body text contrast below 4.5:1 against its background. The accent was deliberately set to `#5F63EA` (not the previous `#6366F1`) so white button labels meet 4.5:1.

---

## 2. Typography

### Font Stack

```css
--font-main: 'Inter', system-ui, -apple-system, sans-serif;
```

- **Headings:** Inter 700–900 (Black for hero H1)
- **Body:** Inter 400
- **Captions / labels:** Inter 400–500
- **CTAs / links:** Inter 500–600

Font weights in use: 400 (regular), 500 (medium), 600 (semibold), 700 (bold), 900 (black).

### Loading

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

### Type Scale (from `--text-*` tokens)

| Token | Desktop clamp → px | Mobile |
|-------|--------------------|--------|
| H1 (hero) | `--text-6xl` ≈ 60px | ~45px |
| H2 (section) | `--text-5xl` ≈ 48px | ~38px |
| H3 (card) | `--text-2xl` ≈ 24px | ≈ 24px |
| Body | `--text-base` ≈ 16px | 16px |
| Caption | `--text-sm` ≈ 14px | 14px |

Type uses a fluid clamp scale so headings scale smoothly between mobile and desktop (see `variables.css`).

### Letter Spacing

- Headings: `-0.02em` to `-0.03em` (tight, for impact)
- Body: normal (0)
- All-caps labels (badges, "Most Popular"): `0.05em–0.1em` (wider)

### Line Height

- Headings: 1.1–1.2
- Body: 1.6–1.7
- Small/captions: 1.4–1.5

---

## 3. Logo Usage

The NovaSaaS logo consists of an indigo rounded-square mark with a white "N" glyph plus the wordmark "NovaSaaS" in black weight.

### Variants

| Variant | Where Used |
|---------|-----------|
| Icon (mark) + Wordmark | Navbar (32px), footer |
| Icon only | Favicon (32px), small spaces |

The mark and wordmark are implemented as inline SVG in `index.html`; the mark uses `fill="var(--color-accent)"` so it inherits the theme accent.

### Clear Space & Minimum Size

- Clear space: at least the height of the mark on all sides.
- Minimum wordmark size: keep readable; do not render below ~24px mark width.
- Favicon: 32px.

### Don'ts

- Don't rotate, skew, or stretch the logo.
- Don't change the mark color outside the approved palette.
- Don't add shadows, outlines, or effects not specified.
- Don't place on low-contrast backgrounds (accent mark needs sufficient contrast).

---

## 4. Voice & Tone

### Brand Personality

| Trait | We Are | We Are Not |
|-------|--------|------------|
| **Confident** | Assured, clear about value | Arrogant, overselling |
| **Clear** | Direct, jargon-free | Vague, wordy |
| **Approachable** | Friendly, human | Aloof, robotic |
| **Helpful** | Solution-focused guidance | Patronizing |

### Tone by Context

| Context | Tone | Example |
|---------|------|---------|
| Hero / Marketing | Benefit-focused, confident | "The Intelligence Layer for Your Business." |
| Features | Practical, outcome-led | "Automate the boring stuff and focus on what matters." |
| Pricing | Transparent, reassuring | "No hidden fees. No complicated tiers." |
| FAQ | Helpful, reassuring | "You can upgrade, downgrade, or cancel at any time." |
| Success | Brief, celebratory | "You're all set." |

### Prohibited / Avoid Terms

| Avoid | Reason |
|-------|--------|
| Revolutionary | Overused, vague |
| Best-in-class | Unfounded claim |
| Seamless | Overused |
| Synergy | Corporate jargon |
| Leverage | Use "use" instead |
| Disruptive | Overused |

---

## 5. Imagery & Icons

- **Icons:** Outlined SVG (Lucide-style strokes), 20–24px base grid, 2px stroke. Used for features, social links, CTAs. Always inline SVG — no emoji as structural icons.
- **Logo mark:** Filled indigo square with white glyph (not an icon stroke).
- **Checkmarks (pricing):** Accent stroke `30.3%` opacity–style inline data-URI with rounded joins.
- **Ratings:** Amber (`#F59E0B`) star glyphs, decorative (aria-hidden) with accessible labels.
- **Illustrations/decor:** Soft radial gradients and a gentle hero blur blob using the accent glow.

---

## 6. Design Components

### Buttons

| Type | Background | Text | Border Radius | Notes |
|------|------------|------|---------------|-------|
| Primary | `--color-accent` (`#5F63EA`) | White | 9999px (pill) | Hover: `#4F46E5`, lift + glow |
| Outline / Secondary | Transparent | Accent | 9999px (pill) | Border 2px accent; hover fills accent |
| CTA (on dark) | White | `--color-primary` | 9999px (pill) | On dark CTA banner |

- Min height: 48px (`--space-3`/`--space-8` padding).
- Hover transitions: 150–300ms (`--transition-*`).

### Spacing Scale (`--space-*`)

| Token | Value | Usage |
|-------|-------|-------|
| 1 | 0.25rem (4px) | Tight |
| 2 | 0.5rem (8px) | Compact |
| 3 | 0.75rem (12px) | Element padding |
| 4 | 1rem (16px) | Standard gap |
| 6 | 1.5rem (24px) | Card padding/gaps |
| 8 | 2rem (32px) | Card padding |
| 10–12 | 2.5–3rem | Section gaps |
| 16–24 | 4–6rem | Section padding |

### Border Radius

| Element | Radius |
|---------|--------|
| Buttons / pills | 9999px |
| Cards | 16px (`--radius-lg`) |
| Icons / inputs | 6–12px |
| Pricing cards | 24px (`--radius-xl`) |

### Effects

- Shadows: layered, defined by `--shadow-sm → --shadow-xl` and `--shadow-accent`.
- Hover: translateY lift + elevated shadow for cards/buttons.
- Focus: visible 3px accent outline via `:focus-visible`.

---

## 7. Brand Consistency Checklist

- [ ] Use only the approved palette above.
- [ ] Preserve AA contrast (≥4.5:1) for body/muted text and white-on-accent buttons.
- [ ] Use Inter everywhere; respect the type scale.
- [ ] Use inline SVG icons at a consistent 20–24px stroke style.
- [ ] Use the accent color only for CTAs/highlights — not for large body text.
- [ ] Buttons: pill radius, min 48px height, hover lift + glow.
- [ ] Keep "NovaSaaS" capitalization consistent; never "Novasaas" or "NOVA SaaS".
- [ ] All CTAs say the action: "Get Started", "Start Free Trial", "Join Free", "Contact Sales".

---

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-08-27 | Initial guidelines, based on live project tokens |
