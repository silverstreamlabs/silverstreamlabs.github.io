# Design — SilverStream Labs (`silverstreamlabs.github.io`)

A locked design system derived directly from the **SilverStream Labs** brushed-silver and midnight-navy emblem. Every page on this site reads from this system.

## Genre
`editorial` (dark midnight register)

## Macrostructure family
- Studio home (`/`): **Split Studio (H2 7/5 Diptych)** + **Tabular Spec Sheet (F3)** + **Ruled Prose Ledger**
- App overview (`/openshelf/`): **Split Studio** + **Tabular Spec Sheet (F3)**
- Legal documents (`/openshelf/privacy-policy/`, `/openshelf/terms-of-service/`): **Long Document (65ch)**

## Navigation & Footer
- Navigation: **N9 · Edge-Aligned Minimal** (non-sticky, logo mark + tracked wordmark left, plain text links + `EN / ไทย` switch right, single 1px hairline bottom rule)
- Footer: **Ft4 · Dense Typographic Colophon** (single 1px top rule, compact colophon credits & inline links)

## Theme (OKLCH — derived from `#0f1728` midnight navy + `#2898c2` stream cyan)
- `--color-paper`: `oklch(0.188 0.032 258)`
- `--color-paper-2`: `oklch(0.224 0.030 256)`
- `--color-ink`: `oklch(0.945 0.010 245)`
- `--color-ink-2`: `oklch(0.755 0.018 248)`
- `--color-rule`: `oklch(0.320 0.022 254)`
- `--color-rule-strong`: `oklch(0.455 0.024 250)`
- `--color-accent`: `oklch(0.755 0.118 220)`
- `--color-accent-hover`: `oklch(0.835 0.105 218)`
- `--color-accent-tint`: `oklch(0.250 0.042 232)`
- `--color-focus`: `oklch(0.790 0.125 220)`

## Typography (2+1 rule — roman headings only)
- Display: `"Fraunces"`, weight `500`, `font-style: normal`, tracking `-0.025em` (Thai fallback `"Noto Serif Thai"`)
- Body: `"Geist"`, weight `350` (dark-surface optical compensation) / `500` strong (Thai fallback `"Noto Sans Thai"`)
- Outlier / Data: `"JetBrains Mono"`, strictly for package IDs, Android permissions, dates, and URLs

## Non-negotiables
- Zero eyebrows / kickers above headings.
- Zero 3-column equal icon card grids or nested cards.
- Zero thick one-sided border stripes, gradient headlines, aurora blobs, or fake device/browser chrome.
- Accent color stays ≤ 5% of any viewport (underlines, active indicators, focus rings).
- Crisp `@media print` paper stylesheet for legal documents.
