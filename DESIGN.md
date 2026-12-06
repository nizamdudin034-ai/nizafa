# Design — Nizafa SEO (the receipt world)

<!-- impeccable:design-schema 1 -->

## World

The SEO pack is a shop receipt — itemized, stamped, paid for in rupees.
Easypaisa green carries the ground and the primary action; JazzCash orange
marks the paid line; receipt paper is the surface; ink sets all text;
stamp red stamps FREE/PRO. Rubber-stamp marks, a real QR code, perforated
edges, dashed rules, and mono numerals for every figure. One grotesk
(Archivo) for display and body, one mono (Courier Prime) for numbers and
receipt lines. The landing page is the receipt itself — no gradient hero,
no grid of six equal feature cards, no "AI-powered" fog. Seed reference:
seed:1cea8fab4f076534 (direction: The Easypaisa Shop, assigned direction 7).

## Tokens

Defined in `src/app/globals.css` `:root` (light) and `[data-theme="dark"]`.

| Token | Value (light) | Role |
| --- | --- | --- |
| `--green-500` | `#00A651` | Easypaisa green — primary action fill, brand mark, large shapes. Ink text on it (5.4:1); never white text, never body text. |
| `--green-600` | `#007A3D` | Borders, underlines, active states (5.4:1 on white). |
| `--green-700` | `#006B36` | Text-safe green — links, accents, dark button fill (6.6:1 on white). |
| `--green-900` | `#053B22` | Deepest green — hover, warm-cell text. |
| `--green-300` | `#6FE3A5` | Light green — warm cells, dark-mode accent text. |
| `--green-soft` | `#D9F2E4` | Green tint — active nav, active rows, badges. |
| `--orange` | `#F7941E` | JazzCash orange — the paid line, Pro highlight, large shapes only. |
| `--orange-ink` | `#8A4B00` | Text-safe orange (5.9:1 on white) — paid-line text, ≥1.5× outlier badge. |
| `--orange-soft` | `#FDEBD2` | Orange tint — notice background, gold-badge replacement. |
| `--paper` | `#FFFDF5` | Receipt paper — surfaces, cards. |
| `--paper-2` | `#F7F3E6` | Paper tint — secondary surfaces. |
| `--stamp-red` | `#C1272D` | Rubber stamps, ≥10× outlier badge, errors. |
| `--ink` | `#1A1A1A` | All text. |
| `--muted` | `#5A5648` | Secondary text (~7:1 on paper). |
| `--line` | `#E4DECB` | Borders, dashed rules. |
| `--bg` | `#F6F4EC` | Page background. |
| `--radius` | `14px` | Cards. `--radius-receipt: 6px` for the receipt. |
| `--shadow` | offset + soft blur | `0 1px 2px …, 0 8px 24px …` in green-black. |

Type scale: `--text-h1: clamp(30px, 5vw, 44px)`, `--text-h2: 26px`,
`--text-h3: 22px`, `--text-lg: 17px`, `--text-base: 16px`,
`--text-sm: 13.5px`, `--text-xs: 12.5px`. Headings use the scale;
`.mono` / `.tnum` set Courier Prime with tabular numerals.

Retired: the second blue accent (`#2563eb`, `#2f6fed`), rose `#e11d48`,
violet `#7c3aed` badges, and the rainbow `GRADIENTS` arrays in Learn and
Create (replaced by paper cards). Gold `#f5b301` survives only as
`--orange` fills — never as text (it was 1.85:1 on white). The thumbnail
studio's background presets (teal/gold swatches) are user-chosen thumbnail
colours, not UI — intentionally kept.

## Components

- **Buttons:** `.btn-primary` — green-500 fill, ink text; hover green-700,
  white text. `.btn-gold` — orange fill, ink text (name kept, colour is
  JazzCash orange). `.btn-ghost` — line border. All ≥44px tall where they
  are primary actions.
- **Inputs:** 1px line border, 10px radius, `:focus`/` :focus-visible`
  2px green-700 outline. Receipt form input is mono.
- **Cards:** paper surface, 1px line border, 14px radius, offset+blur
  shadow. No card-in-card: sections use receipt lines (dashed rules)
  instead of nested cards.
- **Receipt:** `.receipt` — paper, perforated top/bottom edges (punched
  dots in `--bg`), `.receipt-rule` (1px dashed), `.receipt-rule-paid`
  (2px dashed orange), `.receipt-line` (mono number + item + `INCLUDED`
  tag), `.stamp` (mono, uppercase, rotated −6°, stamp red; `.stamp-pro`
  orange-ink), `.receipt-total`, `.receipt-foot`.
- **Nav:** 5 primary links only (Home, Generate, Research, Optimize,
  Plans). No cross-site link — the chatbot host check (`isAiHost`) only
  hides the nav on nizafa-ai.netlify.app. Active link gets
  `aria-current="page"` (top, bottom, and drawer). Icons are inline SVG
  (20px, stroke currentColor, 1.8). Sign-in errors render inline
  (role="alert"), never `alert()`.
- **Drawer (HomeShell):** plan badge shows the REAL plan from
  `/api/settings` and only once known — never a guessed "Free plan".
  Escape closes the drawer and returns focus to the menu button.
  Labels unified: "Assistant" (was "New Chat"), "Plans" (was "Upgrade").
- **Plans:** Pro card carries `.plan-pro` (2px orange border) and a
  "Most popular" stamp (`.plan-flag`). Prices render from `PLANS`
  (Free Rs 0, Pro Rs 1,500, Team Rs 7,499); the pay-form select labels
  are derived from `PLANS`, not hard-coded.
- **Motion:** one authored moment — the landing receipt unrolls
  (`clip-path`, 0.9s exponential ease-out) and the FREE stamp lands
  0.7s later. `prefers-reduced-motion` disables all animation.
- **Browser surfaces:** `::selection` green/ink; `:focus-visible`
  green-700 outline on every interactive element.

## Surfaces

- `/` — signed-out: the landing receipt (masthead, paste-link form,
  itemized included lines, FREE stamp, Pro paid line, real QR to
  nizafa.netlify.app, how-it-works, pack contents, real plans, honest
  limits). Signed-in: the existing dashboard, unchanged.
- `/plans`, `/research`, `/thumbnails`, `/optimize`, `/generate`,
  `/learn`, `/create`, `/ideas`, `/competitors`, `/subscribers`,
  `/assistant` — same shell and token system; Learn/Create cards are
  paper now; research outlier badges are stamp-red / green-700 /
  orange-ink by severity.

## Assets and provenance

- `public/qr-nizafa.png` — real QR code for https://nizafa.netlify.app,
  generated via api.qrserver.com (ink `#1a1a1a` on paper `#fffdf5`),
  240×240 PNG. Used on the landing receipt footer.
- Fonts: Archivo + Courier Prime via `next/font/google` (self-hosted at
  build). No other raster or font assets ship with this redesign.

## Accessibility

Body/muted text ≥4.5:1 (verified pairs: ink 16:1, muted ~7:1,
green-700 6.6:1, orange-ink 5.9:1, stamp-red ~5.5:1, green-500+ink
button 5.4:1). Touch targets ≥44px (icon buttons, bottom nav, add
buttons); checkboxes/radios ≥24px. `aria-current` on active nav/drawer
links. Escape closes the drawer with focus return. Reduced-motion
respected. No kicker/eyebrow labels above headings (craft-floor ban).

## Known limits (not design decisions)

- No visual (pixel) verification was possible in the build environment —
  no browser can render the dev server there. Desktop/mobile rendering
  still needs a live check in the morning.
- Emoji/glyph icons remain in Create/Learn content (✦ 👍 👎 ⚙ 🔥 🔍 🚀 ⌕)
  — P3, deliberately left for a later pass.
- 481 inline `style={{…}}` usages were not all tokenized; only the
  worst (gradient backgrounds, hard-coded plan prices) were removed.
- The chatbot UI (`src/app/ai/chat/chat-ui.module.css`) still references
  the old `--orange` token name via the alias — its colours now follow
  the receipt orange; its layout was not restyled.
