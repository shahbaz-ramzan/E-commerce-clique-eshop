# Dark → Light Theme Migration Plan

## Context

The site currently ships a dark theme. For this business (trust-driven
e-commerce account management, not a dev/SaaS product), a light theme reads
as more approachable and credible, and matches the original reference site.
This doc is the plan for that conversion — no code has been changed yet.

**Key finding:** the `dark` class on `<html>` in `src/app/layout.tsx` is
currently a no-op — there is no `.dark` CSS selector or Tailwind `dark:`
variant anywhere in the codebase. All theming flows through CSS custom
properties in `src/app/globals.css`. This is a CSS-variable + overlay-color
rework, not a structural rewrite.

## 1. Core color tokens (`src/app/globals.css`)

Flip the base palette while keeping the brand blue/coral identity:

- `--color-bg` → white/near-white
- `--color-bg-elevated`, `--color-surface`, `--color-surface-2` → light grays
- `--color-border`, `--color-border-strong` → dark-alpha instead of
  white-alpha (e.g. `rgba(0,0,0,.08)`)
- `--color-fg`, `--color-fg-muted`, `--color-fg-subtle` → dark text tones
  instead of near-white
- Keep `--color-primary` / `--color-primary-2` / `--color-primary-3` /
  `--color-accent` (blue/coral) but re-check contrast — some may need to
  darken slightly for AA contrast on white
- `--shadow-*` values need softening (currently tuned for glow-on-black)

## 2. Effect utility classes (`src/app/globals.css`)

Hardcoded for a dark canvas — need inverting, not just variable swaps:

- `.glass` / `.glass-strong` — currently white-tinted translucency
  (invisible on white); needs dark-tinted glass (e.g. `rgba(0,0,0,.04)`)
- `.grid-pattern` — grid lines are `rgba(255,255,255,.05)`, invisible on
  white; needs dark lines
- `.gradient-mesh` / `.bg-mesh` — color-based radial blooms, should still
  work but needs an opacity pass to avoid looking chalky on white
- `.noise` — texture-based, theme-agnostic, no change needed

## 3. The "white/X" overlay problem

Found **30 occurrences across 16 files** where `white/[0.02]`–`white/30` is
used as a subtle surface tint, assuming a dark page background. Two buckets:

### Real bugs to fix (~24 occurrences)

Card fills, badge backgrounds, button hovers, input fields, icon circles,
dropdown/menu hover states — all currently invisible-or-wrong on white, need
dark-alpha equivalents.

Affected files:
- `src/components/ui/badge.tsx`
- `src/components/ui/button.tsx`
- `src/components/ui/input.tsx`
- `src/components/layout/navbar.tsx`
- `src/components/sections/hero.tsx`
- `src/components/sections/features.tsx`
- `src/components/sections/contact.tsx`
- `src/components/sections/why-choose-us.tsx`
- `src/components/sections/testimonials.tsx`
- `src/components/sections/portfolio.tsx`
- `src/components/sections/about-differentiators.tsx`
- `src/components/sections/faq.tsx`
- `src/components/sections/team.tsx`

### Correctly staying white (~6 occurrences) — do not change

Text/overlays sitting on self-contained dark surfaces regardless of page
theme:
- `src/components/sections/cta-banner.tsx` — white text on the
  gradient-brand banner
- `src/components/sections/services-hero.tsx` — dark photo overlay + white
  heading text
- `src/components/sections/contact-hero.tsx` — dark photo overlay + white
  heading text

## 4. Recommended approach

Introduce semantic overlay tokens (`--overlay-subtle`, `--overlay-soft`,
`--overlay-strong`) in `globals.css` rather than hand-picking a black-alpha
value per file — one definition, then swap each `white/X` reference to the
matching token. Safer than ad hoc replacements and keeps it themeable if a
dark-mode toggle is ever wanted later.

## 5. Verification pass

- `npx tsc --noEmit` + `npm run build`
- Contrast spot-check on brand colors against white (buttons, badges, links)
- Visual pass on hero, cards, forms, footer — highest surface-area
  components
