# Bent Tail Studio — Web Design Style Guide

> **One source of truth for every web page.** Apply it by linking a single file
> (`design-system.css`) and using the tokens/classes below. Built for both of us
> to use without re-deciding colors, type, or spacing each time.

---

## 0. Start a new page (TL;DR)
1. Copy `design-system.css` next to your new HTML file.
2. In `<head>`:
   ```html
   <link rel="stylesheet" href="design-system.css">
   ```
3. Wrap content in `<div class="bt-container">…</div>`.
4. Use classes (`.bt-btn--primary`, `.bt-card`, `.bt-badge--sale`, …) and tokens
   (`var(--color-brand)`, `var(--space-5)`, …). Fonts load automatically.
5. Drop real photos into `.bt-image-slot` placeholders when ready.

No build step, no framework. Works on Porkbun Static Hosting as-is.

---

## 1. Color
Use **semantic** tokens (right column) in code, not raw hex. Raw hex only if you
must hardcode (avoid it).

| Purpose | Token | Hex |
|---|---|---|
| Primary / links / focus / active nav | `--color-brand` | `#5E81AC` |
| Brand hover | `--color-brand-hover` | `#4E6D93` |
| Brand press (click) | `--color-brand-press` | `#3F5A7A` |
| Brand tint (soft fills) | `--color-brand-soft` | `#E3EBF3` |
| Sale / accent highlight | `--color-accent` | `#D08770` |
| Text (body + dark surfaces) | `--color-ink` / `--color-text` | `#2E3440` |
| Muted text | `--color-text-muted` | `#4C566A` |
| Page background | `--color-canvas` | `#ECEFF4` |
| Cards / inputs | `--color-surface` | `#E5E9F0` |
| Sunken / image placeholders | `--color-surface-sunken` | `#D8DEE9` |
| Hairline borders | `--color-border` | `#D8DEE9` |
| Strong border | `--color-border-strong` | `#4C566A` |
| Success state | `--color-success` | `#A3BE8C` |
| Warning state | `--color-warning` | `#EBCB8B` |
| Danger / refund | `--color-danger` | `#BF616A` |
| Info / arctic accent | `--color-info` | `#88C0D0` |
| Text on brand buttons | `--color-text-on-brand` | `#FFFFFF` |

**Rules:** Brand blue is the only "active" color. Accent orange = sale/highlight only.
Status badges use success/warning/danger/info. **Never** use a colored border for
emphasis — use a neutral hairline (`--color-border`).

---

## 2. Typography
- **Display / headings:** Poppins (weights 600–800)
- **Body / UI:** Inter (400–600)
- **Prices, SKUs, order IDs:** Source Code Pro (mono)

| Token | Size | Use |
|---|---|---|
| `--text-display-xl` | 3.75rem | Page H1 |
| `--text-display-l` | 2.75rem | Section hero |
| `--text-display-m` | 1.75rem | H2 |
| `--text-display-s` | 1.375rem | H3 / card title |
| `--text-body-l` | 1.125rem | Lead paragraph |
| `--text-body-m` | 1rem | Default body |
| `--text-body-s` | 0.875rem | Secondary text |
| `--text-caption` | 0.75rem | Badges, labels |
| `--text-mono-m` / `--text-mono-s` | .9375 / .8125rem | Tabular numbers |

Line heights: `--leading-tight` (1.1, headings), `--leading-normal` (1.55, body).
**Rule:** anything numeric/tabular (price, SKU, order ID) gets class `.mono`.

---

## 3. Spacing
Always use spacing tokens — never hardcode px. Scale (4 → 128px):

`--space-1`4 · `--space-2`8 · `--space-3`12 · `--space-4`16 · `--space-5`24 ·
`--space-6`32 · `--space-7`48 · `--space-8`64 · `--space-9`96 · `--space-10`128

**Rules:** section vertical padding ≈ `--space-8` (64px); gap between grid items ≈
`--space-5` (24px); tight UI gaps ≈ `--space-3` (12px).

---

## 4. Radius / Shadow / Motion
- **Radius:** buttons & inputs = `--radius-m` (10px); cards = `--radius-l` (16px);
  badges/pills = `--radius-pill`; small chips = `--radius-s` (6px).
- **Shadow:** soft, low-elevation only — `--shadow-s` / `--shadow-m` / `--shadow-l`.
  **No hard or colored drop shadows.**
- **Motion:** `--ease-standard` (`cubic-bezier(.4,0,.2,1)`); durations
  `--duration-fast` 120ms / `--duration-normal` 200ms / `--duration-slow` 320ms.
  Hover states only (buttons darken ~8–10%); no page-transition animations.

---

## 5. Layout patterns (storefront)
- Content centered, max width `--container-max` (1200px) via `.bt-container`.
- **Sticky header:** logo (left) · nav links (Shop / New releases / About / Journal)
  · search + account + cart icons (right, cart shows item-count badge).
- **Product grid:** 4 columns (`.bt-grid`), responsive to 2 then 1 on small screens.
- **Footer:** dark (`--color-ink`) background, multi-column link grid + bottom bar
  with copyright + shipping note, separated by a top hairline.
- **Image slots:** use `.bt-image-slot` as a labeled placeholder; swap in real
  product/hero photography before launch (no placeholder imagery ships live).

---

## 6. Components (copy-paste classes)
```html
<!-- Buttons -->
<button class="bt-btn bt-btn--primary">Shop new releases</button>
<button class="bt-btn bt-btn--ghost">Our story</button>

<!-- Badges -->
<span class="bt-badge bt-badge--sale">Sale</span>
<span class="bt-badge bt-badge--new">New</span>

<!-- Card with image slot + price -->
<div class="bt-card">
  <div class="bt-image-slot">Drop product photo</div>
  <div style="padding:16px">
    <h3>Dice Tower</h3>
    <span class="mono">$24.00</span>
  </div>
</div>

<!-- Nav link -->
<a class="bt-nav-link is-active">New releases</a>
```

---

## 7. Do / Don't
**DO**
- Use semantic color tokens, not raw hex, in your CSS.
- Keep shadows soft and neutral; hairline borders in `--color-border`.
- Put every numeric value (price, SKU, order ID) in `.mono`.
- Use relative links between pages (`href="shop.html"`), never absolute file paths.

**DON'T**
- Use colored accent borders for emphasis.
- Use hard/colored drop shadows.
- Fall back to system fonts (Poppins/Inter/Source Code Pro are loaded).
- Ship placeholder imagery live — swap in real photography first.

---

## 8. Notes for the future
- This guide + `design-system.css` replace the three raw `design-tokens/*.css`
  files and the `.dc.html` prototyping exports (those were mockups, not deployable).
- When a new page is needed: copy `design-system.css` beside it, link it, build
  from the components above. No re-deciding required.
- If you add a backend later (accounts, real cart, DB), that lives outside static
  hosting — keep this guide for the front-end only.
