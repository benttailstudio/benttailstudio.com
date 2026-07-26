# Handoff: Bent Tail — 3D-Printed Board Game Accessories Site

## Overview
Bent Tail sells 3D-printed board game accessories (dice towers, miniature cases, terrain, organizers) across three channels: its own website, an Etsy shop, and Instagram. This package covers the storefront, seller dashboard, and Etsy/social assets.

## About the Design Files
The files in `pages/` are **design references built in HTML** (a custom internal prototyping format — each is a self-contained mock, not production code). They show intended layout, styling, copy, and interaction — they are not meant to be copied directly into a codebase. The task is to **recreate these designs in the target codebase's existing environment** (React, Vue, whatever the project already uses) following its established patterns — or, if no frontend exists yet, to choose the most appropriate framework and implement fresh from this spec.

## Fidelity
**High-fidelity.** Colors, type, spacing, and copy are final/intentional. Recreate pixel-close using the codebase's own component/styling system, substituting the token values below.

## Design Tokens
Full token source is in `design-tokens/colors.css`, `typography.css`, `spacing.css` (Nord-based palette). Key values:

- **Ink (text/dark surfaces):** `#2E3440`
- **Snow (light surfaces/canvas):** `#ECEFF4`
- **Brand (primary, links, focus):** `#5E81AC`
- **Arctic accent (logo tail glyph, highlights):** `#88C0D0`
- **Sale/accent state:** `#D08770` (orange)
- **Success state:** `#A3BE8C` (green)
- **Warning state:** yellow Aurora tone
- **Danger/refund state:** red Aurora tone
- **Fonts:** Poppins (display/headings, 600–800), Inter (body/UI, 400–600), Source Code Pro (prices, SKUs, order IDs — anything tabular)
- **Radius scale:** 6 / 10 / 16 / 24px + pill (buttons/inputs = m, cards = l, badges = pill/s)
- **Shadows:** soft, low-elevation only — no hard/colored drop shadows
- **Borders:** 1px hairlines in a light neutral (nord4/5), never colored accent borders

## Screens / Views

### 1. Storefront Home (`Storefront Home.dc.html`)
- Sticky header: logo, nav (Shop / New releases / About / Journal), search + account + cart icons with item-count badge.
- **Hero:** full-bleed (breaks out of the page's 1280px max-width container), 600px tall, background photo with a bottom-anchored dark gradient scrim (`rgba(46,52,64,0.82)` → transparent), left-aligned white headline + subcopy + primary "Shop new releases" button and secondary ghost "Our story" button.
- **New releases section:** heading + "View all" ghost button, category filter tabs (All / Dice towers / Terrain / etc., derived dynamically from product data — not hardcoded), 4-column product grid (image, badge if any, name, mono-font price).
- **Footer:** dark (ink) background, 4-column grid — brand blurb, Shop links, Find us links (Etsy/Instagram), Studio links (About/Journal/Contact) — plus a bottom bar with copyright and shipping note, separated by a subtle top hairline.

### 2. Shop (`Shop.dc.html`)
Same header/footer shell as Home. Full catalog grid with the same category-tab filter pattern, 4 columns, badges for Sale/New.

### 3. Product Detail (`Product Detail.dc.html`)
Two-column layout: large product image left, right column has badge, title, mono price, description copy, primary "Add to cart" + ghost "♡ Save" buttons, and a fulfillment/returns note below a hairline divider.

### 4. Cart (`Cart.dc.html`)
Centered narrow column (760px). Each line item: thumbnail, name, **live qty stepper (−/+ buttons)** updating a per-line total, remove (×) icon-button. Subtotal recalculates reactively as qty changes or items are removed. Primary large "Checkout" button. Same 4-column footer as Home.

### 5. Seller Dashboard — Overview (`Seller Dashboard.dc.html`)
Fixed left sidebar (212px, ink background): logo, nav items (Overview/Orders/Products/Customers/Settings) with active-state highlight. Main content: top bar (title + notification bell + avatar), summary content below.

### 6. Dashboard Orders (`Dashboard Orders.dc.html`)
Same sidebar shell. Top: **5 stat cards** in a row (Total orders, Revenue, Pending, Refunded, New customers this week) — each a Card component with an uppercase caption label and a large mono-font value. Below: channel filter tabs (All/Website/Etsy) alongside a live search input (icon-prefixed) filtering by order ID or item name. Orders table: Order ID (mono) / Channel / Items / Total (mono) / Status badge (tone maps to success=green, brand=blue, danger=red, warning=yellow). Rows have a subtle hover background. Empty state message when search yields no matches.

### 7. Dashboard Products (`Dashboard Products.dc.html`)
Same sidebar shell. Product table with thumbnail, name, SKU (mono), stock badge (tone by threshold: 0=danger, <5=warning, else neutral), price (mono), live/draft Switch toggle. "Add product" primary/accent button top-right.

### 8. Instagram Post (`Instagram Post.dc.html`)
1080×1080 static social template: product photo, "New release" pill badge, product name + price overlay.

### 9. Etsy Shop Icon (`Etsy Shop Icon.dc.html`)
500×500, ink background, centered logo lockup (dark/white variant) — export as-is for Etsy's shop icon upload slot.

### 10. Etsy Shop Banner (`Etsy Shop Banner.dc.html`)
1200×300, ink background, left-aligned logo + tagline, right-side photo slot with a horizontal gradient fade into the ink background — export as-is for Etsy's banner upload slot.

### 11. Etsy Style Guide (`Etsy Style Guide.dc.html`)
Reference page only (not a real screen) — logo usage, palette swatches, type specimen, and links to the icon/banner assets.

## Interactions & Behavior
- **Category/channel tabs**: click to filter product or order lists client-side; "All" resets.
- **Cart qty stepper**: `−` decrements (floor of 1, does not go below), `+` increments; both update that line's total and the page subtotal immediately.
- **Cart remove**: × icon removes the line item and recalculates subtotal.
- **Dashboard Orders search**: live text filter (case-insensitive substring match) against order ID and item name, combined with the active channel tab (AND logic).
- **Dashboard Products live toggle**: Switch component per row (visual state only in the prototype — wire to a real publish/unpublish endpoint in production).
- No page transitions/animations beyond standard hover states (buttons darken ~8–10%, links shift brand blue → lighter blue).

## State Management
- Storefront Home / Shop: `activeCategory` (string, default `'All'`), derived filtered list.
- Cart: array of `{ name, unitPrice, qty, slotId }`; derived per-line and subtotal totals recompute from this array on every change.
- Dashboard Orders: `activeChannel` (string, default `'All'`) and `query` (string, default `''`); derived filtered list combines both.
- Dashboard Products: static list in this prototype; production should back the Switch with a real publish state per product.

## Assets
- `assets/bent-tail-logo.png` — wordmark, ink text + arctic-blue tail glyph, for light backgrounds. Traced from the client-supplied logo photo (not a redraw) — transparent PNG.
- `assets/bent-tail-logo-dark.png` — same mark, white text, for dark/ink backgrounds.
- Product/hero photos are placeholder drop-in slots in the prototype (a custom `<image-slot>` element) — replace with real photography assets in production; no stock or placeholder imagery ships in this package.
- Icons: Lucide (MIT-licensed, CDN) — substitute the codebase's existing icon set if one exists, otherwise Lucide is a reasonable default (search, user, shopping-bag, x, bell, layout-dashboard, package, shirt, users, settings).

## Files
See `pages/` for all 11 HTML design references, `assets/` for logo files, `design-tokens/` for the raw CSS token source (colors, typography, spacing).
