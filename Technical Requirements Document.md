# Bent Tail Studio — Technical Requirements Document (TRD)
## Phased Storefront: Etsy-Linked (Phase 1) → Direct Web Sales (Phase 2)

**Version:** 1.0 (Draft)
**Date:** 2026-07-26
| Owner | Bent Tail Studio (co-founders: Tim H. and spouse) |
**Status:** Draft for review — open technical decisions in Section 14

---

## 1. Document Control

| Field | Value |
|---|---|
| System name | Bent Tail Studio storefront |
| Document type | Technical Requirements Document |
| Hosting / DNS | Porkbun (domain + static hosting) |
| Source repo | `D:\AI Projects\Bent Tail Studio` |
| Related assets | `Bent Tail Studios Design Style Guide/`, `final web page/` |

---

## 2. System Overview & Architecture

The storefront is a **static HTML site** hosted on Porkbun, with commerce handled
by external systems depending on phase:

```
                 ┌─────────────────────────────────────────┐
                 │  benttailstudio.com  (Porkbun static)     │
                 │  HTML + CSS + vanilla JS                  │
                 │  catalog rendered from products.json      │
                 └───────────────┬───────────────┬──────────┘
                                 │               │
            PHASE 1              │               │  PHASE 2
                                 ▼               ▼
                    ┌────────────────┐   ┌──────────────────────┐
                    │  Etsy shop     │   │  Payment layer        │
                    │  (per-listing  │   │  (Stripe Checkout /   │
                    │   redirect)    │   │   Snipcart overlay)   │
                    └────────────────┘   └──────────────────────┘
```

- **Phase 1:** Site renders catalog; each product CTA is an `<a>` to that product's
  Etsy listing URL. No server, no cart state, no checkout. Etsy owns payments,
  cart, and fulfillment messaging.
- **Phase 2:** A client-side payment layer (hosted processor) is added. Cart state
  moves client-side (localStorage). Checkout redirects to/hosted by the processor.
  Etsy listing links remain as a secondary path.
- **Phase 3 (future):** Optional backend (DB + admin dashboard already designed)
  replaces the static data model with a served API.

**Constraint:** Porkbun static hosting has **no server runtime**. All logic is
client-side. Phase 2 payment must be a hosted/overlay model (no custom server).
Phase 3 would require either a separate backend host or a static-host-compatible
backend-as-a-service (e.g., a BaaS) — out of scope here.

---

## 2.1 Framework & Build Basis (provided assets)

Phase 1 is **built from the two provided folders** — they are the framework, not
reference-only. Both are treated as canonical inputs to the build:

| Folder | Role in build | Used as |
|---|---|---|
| `Bent Tail Studios Design Style Guide/` | **Design framework (source of truth)** | `design-system.css` + token files define **all** styling; logo PNGs (light/dark) are the brand marks; Etsy icon (500×500) + banner (1200×300) + Etsy style guide are the Etsy brand assets; the 11 `.dc.html` references are layout/intent specs to recreate (not copy). |
| `final web page/` | **Existing Phase 1 build basis** | The working static pages (index, shop, 4 PDPs, cart, about, contact) are the starting point to refactor — **not a rewrite**. Phase 1 extends/corrects these files in place. |

**Preservation rule:** The two provided folders are the **framework / source of
truth and must remain unaltered**. They are read during the build but never
edited. The working website is produced in a **new sub-folder** so the originals
stay intact as the canonical reference.

- **FR-F0 (build location):** All Phase 1 site files — HTML pages, `products.json`,
  a working copy of `design-system.css`, and product photos — live in a new
  sub-folder (proposed name: `site/`). The provided folders are not modified.
- **FR-F1:** Every built page links the build-folder's copy of `design-system.css`;
  no built page introduces its own divergent stylesheet or raw-hex values outside
  the token system.
- **FR-F2:** All provided assets are utilized where applicable (logos per the
  style guide's light/dark usage rules; Etsy icon/banner on the Etsy shop). Source
  assets stay in the provided folders; the build folder references copies.
- **FR-F3:** The `.dc.html` references inform layout/copy where the current
  `final web page` files differ or are incomplete. Where a reference conflicts
  with a token, the style guide tokens win.

---

## 3. Tech Stack & Hosting

| Layer | Choice | Notes |
|---|---|---|
| Hosting / DNS | **Porkbun Static Hosting** | No build step; deploy via File Manager or FTP. Confirmed provider. |
| Markup | Static HTML5 | Existing files: `index.html`, `shop.html`, product pages, `cart.html`, `about.html`, `contact.html`. |
| Styling | `design-system.css` + CSS custom properties (Nord tokens) | Single linked stylesheet per page; no framework. |
| Scripting | Vanilla JS (ES6), no bundler | Category tabs + (later) cart logic. |
| Data | `products.json` (single source of catalog) | Phase 1 refactor target. |
| Fonts | Google Fonts (Poppins / Inter / Source Code Pro) | Preconnected in `<head>`. |
| Analytics | Lightweight (Plausible / Fathom / GA4) | Added Phase 1; snippet in `<head>`. |
| Payments (P2) | Stripe Checkout **or** Snipcart | Hosted; no card data on static site. |
| Imagery | Real product photos (raster), replace SVG stand-ins | Needed before launch. |

**No build pipeline, no Node, no framework** is a hard constraint carried from the
existing implementation and the design system's stated intent ("No build step, no
framework. Works on Porkbun Static Hosting as-is.").

---

## 4. Current System Inventory (technical)

| Path | Type | State | Action in plan |
|---|---|---|---|
| `final web page/index.html` | HTML | Complete; SVG hero + 4 product cards; footer Etsy = `href="#"` | Render from JSON; fix Etsy link; add per-item CTA. |
| `final web page/shop.html` | HTML | Complete; same 4 products; category tabs | Render from JSON. |
| `final web page/player-caddy.html` | HTML | PDP; "Add to cart" (dead); SVG art | Wire Etsy listing link; (P2) real cart. |
| `final web page/sleeve-caddy.html` | HTML | PDP | Same. |
| `final web page/modular-shelf-riser.html` | HTML | PDP | Same. |
| `final web page/convention-travel-case.html` | HTML | PDP | Same. |
| `final web page/cart.html` | HTML | Mock only ("checkout isn't wired up yet") | Phase 1: remove or redirect. Phase 2: rebuild functional. |
| `final web page/about.html`, `contact.html` | HTML | Complete | Unchanged. |
| `Bent Tail Studios Design Style Guide/` | Design system | Complete; logo PNGs, tokens, 11 `.dc.html` refs, Etsy icon/banner | Source of truth for UI + Etsy assets. |
| Product photography | — | **Missing** (SVG placeholders) | Must be produced pre-launch. |
| Etsy shop | Account | Account exists (Gmail); shop/listings absent | Create shop + 4 listings (Phase 1). |
| Business bank account | — | **Not open** | Gates Phase 2 only. |

---

## 5. Data Model

### 5.1 `products.json` (single source of truth)
Phase 1 refactor introduces one JSON file consumed by Home/Shop/PDP via `fetch`.
Schema:

```json
{
  "products": [
    {
      "slug": "player-caddy",
      "name": "Player Caddy",
      "price": 22.00,
      "currency": "USD",
      "category": "Play accessories",
      "badge": "New",                 // null | "New" | "Sale"
      "photo": "assets/products/player-caddy.jpg",
      "etsyUrl": "https://www.etsy.com/listing/XXXXXXXXX",
      "description": "One tray per seat: a dice well, ...",
      "buyDirect": false             // Phase 2: true when on-site checkout enabled
    }
  ]
}
```

- **FR-D1:** All catalog rendering (Home grid, Shop grid, PDP, related strip)
  reads from `products.json`. No product values hardcoded in HTML.
- **FR-D2:** Adding/reordering/removing a product = edit `products.json` only.
- **FR-D3:** `etsyUrl` is required and non-empty for every product in Phase 1.
- **FR-D4:** `buyDirect` defaults `false`; Phase 2 flips per-product when on-site
  checkout is enabled (allows staged rollout of direct sales).

### 5.2 Catalog seed (current)
Player Caddy $22 (Play accessories, New) · Sleeve Caddy $19 (Storage) ·
Modular Shelf Riser $16 (Storage) · Convention Travel Case $34 (Travel).
All "printed to order, ships in 3–5 business days."

---

## 6. Design System / UI Tokens (reference, do not bypass)

All UI must consume `design-system.css` tokens, not raw hex, per the style guide:
- Colors: `--color-brand #5E81AC`, `--color-accent #D08770` (sale only),
  `--color-ink #2E3440`, `--color-canvas #ECEFF4`, status success/warning/danger.
- Type: Poppins (display 600–800), Inter (body 400–600), Source Code Pro (prices/
  SKUs/IDs, class `.mono`).
- Radius: btn/input 10px, card 16px, badge pill. Soft shadows only; neutral hairline
  borders; no colored borders for emphasis.
- Responsive breakpoints already in CSS: 980 / 860 / 760 / 560px.

### 6.1 Design consistency mandate (cross-phase)
- **NFR-C1:** Design styles are **constant across every page** of the site, in all
  phases. The same `design-system.css` tokens, fonts, radius, shadow, and spacing
  scale apply to existing pages, refactored pages, and any new pages (checkout,
  etc.). No page may drift into its own styling.
- **NFR-C2:** Enforcement — a single shared stylesheet plus a shared
  `renderCatalog()` script; per-page `<style>` blocks are limited to layout already
  present and must not redefine tokens. A launch checklist verifies token usage
  (no raw hex in component CSS) on every page.

---

## 7. PHASE 1 — Etsy-Linked Storefront (technical)

### 7.1 Architecture
Static site; catalog from `products.json`; each product CTA = anchor to
`etsyUrl`. Etsy shop created manually from the existing account using the provided
icon (500×500) + banner (1200×300) + Etsy style guide.

### 7.2 Functional requirements
- **FR-1.1** Product card (Home/Shop) renders: photo, name, mono price, optional
  badge, and a primary **"Buy on Etsy"** anchor → `etsyUrl`.
- **FR-1.2** PDP renders description + a primary **"Buy on Etsy"** anchor →
  `etsyUrl`; secondary "Save" (visual only, like today).
- **FR-1.3** Category tabs (All / Play accessories / Storage / Travel) filter
  client-side from `products.json.category` (derived, not hardcoded).
- **FR-1.4** Footer "Find us → Etsy shop" anchors to the live Etsy shop homepage
  (replaces `href="#"`).
- **FR-1.5** `products.json` consumed via `fetch('products.json')` at page load;
  rendered into `#product-grid` (and PDP) by a shared `renderCatalog()` script.
- **FR-1.6** Etsy listings created 1:1 with catalog: matching title, price, photo,
  and "ships in 3–5 business days" policy.

### 7.3 Proposed change (decision — Section 14)
- **FR-1.7 (DECIDED):** Remove native cart in Phase 1 — `cart.html` is not part of
  the build; no "Add to cart" buttons exist. Only the "Buy on Etsy" CTA is shown.
  **Decision: remove (accepted).** Phase 2 reintroduces a real cart.

### 7.4 Non-functional
- **NFR-1.1** No placeholder SVG imagery ships live; swap for real product/hero photos.
- **NFR-1.2** Static deploy to Porkbun; no build step.
- **NFR-1.3** Responsive at existing breakpoints; sticky header; footer 4-col → 2-col.
- **NFR-1.4** Each product page keeps unique `<title>`/`<meta description>` (present today).

### 7.5 Tasks
1. Produce product + hero photography; export raster assets to `site/assets/products/`
   (overwrite the neutral placeholder SVG in `app.js` / `.bt-image-slot`). **BLOCKER** — not yet done.
1. Create Etsy shop from existing account; upload icon + banner; set policies.
   **BLOCKER** — not yet done; placeholders in `products.json` etsyShopUrl/etsyUrl
   must be replaced with real URLs once listings exist.
3. Create 4 Etsy listings; record each listing URL into `products.json.etsyUrl`.
4. Author `products.json`; add `renderCatalog()` JS (fetch + inject cards/PDP).
5. Copy the existing `final web page` files into the new `site/` build folder; refactor them there (in place within the build folder) to render from `products.json` + "Buy on Etsy" CTA — extend, don't rewrite the originals. **DONE** — `site/` built using the provided `design-system.css` + logo assets; catalog renders from `products.json` via `app.js`; verified 4 cards + per-item Etsy CTAs + footer shop link.
6. Fix footer Etsy link; handle Instagram link (placeholder or omit — out of scope).
7. Add analytics snippet (`<head>`).
8. Deploy the `site/` folder contents to the Porkbun root; verify every CTA opens correct listing (Section 13 AC) **and** that `design-system.css` tokens are applied consistently across all pages (no raw-hex drift).

### 7.6 Dependencies / gates
- Photography (blocks listings + launch).
- Etsy account access (exists).
- Porkbun hosting (exists).

### 7.7 Risks
- Listing photos late → slip. Mitigation: shoot before listing creation.
- Etsy shop approval delay → start shop creation in parallel with dev.
- Cart confusion → mitigated by FR-1.7.

---

## 8. PHASE 2 — Direct Web Sales (gated on bank account + licenses)

### 8.1 Hard gate
Phase 2 dev may be scaffolded, but **go-live requires**: business bank account open
(processor payouts), business licenses complete (WA LLC + endorsements), and a
provisioned payment-processor account. Even hosted processors need a business
account for settlement. Bank/license lead time is the critical path and may run in
parallel with Phase 1.

### 8.2 Payment integration approach (recommendation)
Keep the static site; add a **hosted payment layer** (no custom server):

| Option | Mechanism | Fit |
|---|---|---|
| **Stripe Checkout** | Redirect to Stripe-hosted checkout; return URL on success | Clean static fit; strong docs; webhooks for order record. |
| **Snipcart** | JS overlay cart + hosted checkout; injects cart UI | Least code; cart + tax + shipping built in. |

**Recommendation:** **Stripe Checkout** as primary; Snipcart acceptable if cart
UX is prioritized. Both satisfy "no card data on static site" (PCI scope minimized).
Defer custom backend (Phase 3).

### 8.3 Functional requirements
- **FR-2.1** Cart state held client-side (localStorage); qty stepper ± updates
  line + subtotal reactively (matches current `cart.html` mock behavior).
- **FR-2.2** PDP offers both: primary "Add to cart" (direct) + secondary
  "Buy on Etsy" (`etsyUrl`). Channel choice preserved per product.
- **FR-2.3** Checkout calls processor (Stripe session create via processor JS SDK,
  or Snipcart). Success → confirmation; order captured via processor webhook/email.
- **FR-2.4** `products.json.buyDirect` flipped `true` per product to enable direct
  buy; Etsy CTA stays for all.
- **FR-2.5** Order record: at minimum email confirmation + processor dashboard;
  full DB-backed orders deferred to Phase 3.

### 8.4 Non-functional
- **NFR-2.1** PCI: no raw card data touches Porkbun static files (hosted processor).
- **NFR-2.2** Design-system adherence on all new checkout/cart UI.
- **NFR-2.3** Webhook endpoint (if Stripe) must live off the static host (e.g.,
  serverless function / BaaS) — note as Phase 2 infra decision.

### 8.5 Tasks
1. Open business bank account; finalize licenses.
2. Provision processor (Stripe or Snipcart); configure webhook/return URLs.
3. Build cart (localStorage) + checkout integration into static site.
4. Keep "Buy on Etsy" secondary CTA.
5. Order confirmation + basic reporting; bookkeeping capture (per-channel gross).
6. Sandbox end-to-end purchase test before go-live.

---

## 9. PHASE 3 (Future) — Custom Backend (technical sketch)
Deferred. Implements the already-designed Seller Dashboard (Overview/Orders/
Products/Customers), real publish state, DB-backed orders, auth. Requires a
non-static host or BaaS. Triggered by Phase 2 limits (reporting/inventory/
accounts). Out of scope for build plan.

---

## 10. Cross-Cutting Technical Requirements
- **Catalog data model** (`products.json`) is canonical; drives all rendering.
- **Design system** consumed via tokens; real photography replaces SVG.
- **Analytics:** privacy-respecting, Phase 1 measures Etsy CTR; Phase 2 adds
  conversion. Single snippet in `<head>`.
- **SEO:** unique per-product title/meta; Etsy links use `rel="noopener"`; consider
  `rel="sponsored"` for affiliate-style external commerce links if advised.
- **Performance:** static assets only; minify CSS optional; images optimized
  (WebP) for the photo swap.

---

## 11. Non-Functional Requirements
- **Browser support:** last 2 versions of evergreen browsers; no IE.
- **Responsive:** breakpoints 980/860/760/560px (existing).
- **Accessibility:** semantic anchors/buttons; `aria-label` on icon links (present);
  focus-visible outline (present); alt text on product photos at launch.
- **Maintainability:** one stylesheet (`design-system.css`); shared `renderCatalog()`
  script; no per-page CSS duplication beyond current pattern.

---

## 12. Dependencies & Constraints
- **Porkbun static hosting** = no server runtime (constrains Phase 2 to hosted
  processors; Phase 3 to external backend/BaaS).
- **Bank account + licenses** = hard gate for Phase 2 go-live (not a code blocker
  for scaffolding).
- **Photography** = launch blocker for Phase 1.
- **Etsy account** = exists; shop creation is Phase 1 work.

---

## 13. Acceptance Criteria

### Phase 1
- AC-1.1 `products.json` exists; Home, Shop, and all PDPs render from it (no
  hardcoded product values in HTML).
- AC-1.2 Every product card + PDP "Buy on Etsy" anchor opens the correct,
  live Etsy listing URL (manual click-test, all 4).
- AC-1.3 Footer "Etsy shop" link resolves to the live shop (not `#`).
- AC-1.4 Etsy shop live with 4 listings matching titles/prices/photos.
- AC-1.5 No `href="#"` commerce links remain; no SVG placeholder imagery ships.
- AC-1.6 (if FR-1.7 accepted) `cart.html` removed/redirected; no dead cart UI.
- AC-1.7 Site deploys to Porkbun; analytics receiving events.

### Phase 2
- AC-2.1 End-to-end sandbox purchase completes; confirmation delivered.
- AC-2.2 PDP shows both "Add to cart" (direct) and "Buy on Etsy" (secondary).
- AC-2.3 Cart qty stepper updates subtotal; remove works.
- AC-2.4 No card data handled by static site (verified by processor-hosted flow).
- AC-2.5 Etsy links remain functional on all products.

---

## 14. Open Technical Decisions
1. **FR-1.7:** Remove native cart in Phase 1 (recommended) vs keep disabled UI?
2. **Phase 2 processor:** Stripe Checkout (recommended) vs Snipcart?
3. **Webhook infra (Stripe):** where does the order webhook endpoint live
   (serverless/BaaS)? Decide at Phase 2 gate.
4. **Instagram footer link:** keep placeholder `href="#"` or omit until socials phase?
5. **Catalog growth:** will categories exceed the current 3? Extend `products.json`
   category enum before Phase 2 if so.

---

## Appendix A — Build Location & File Tree (post-Phase 1)

The provided folders are **preserved unaltered** as the framework. The site is
built in a new sub-folder; its contents deploy to the Porkbun root.

```
site/                          <- NEW build folder (deploys to Porkbun root)
  index.html                   (renders from products.json)
  shop.html                    (renders from products.json)
  player-caddy.html            (PDP, etsyUrl CTA)
  sleeve-caddy.html
  modular-shelf-riser.html
  convention-travel-case.html
  about.html
  contact.html
  cart.html                    (Phase 1: removed/redirected; Phase 2: rebuilt)
  products.json                (NEW — single catalog source)
  design-system.css            (working copy of the style-guide original)
  assets/products/*.jpg        (NEW — real photography)
```

Provided (untouched, read-only framework):
- `Bent Tail Studios Design Style Guide/`  — design-system.css, tokens, logos, .dc.html refs, Etsy assets
- `final web page/`  — original working pages (copied into `site/`, not edited)

## Appendix B — Product Catalog Snapshot
| slug | name | price | category | badge |
|---|---|---|---|---|
| player-caddy | Player Caddy | 22.00 | Play accessories | New |
| sleeve-caddy | Sleeve Caddy | 19.00 | Storage | — |
| modular-shelf-riser | Modular Shelf Riser | 16.00 | Storage | — |
| convention-travel-case | Convention Travel Case | 34.00 | Travel | — |

*None photographed yet; all "printed to order, ships in 3–5 business days."*
