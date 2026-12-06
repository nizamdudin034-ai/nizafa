---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/layout.tsx","src/components/HomeShell.tsx"]
---

# Surface brief — Nizafa SEO landing page (/)

Mode: Persuade. The first surface of the Nizafa SEO redesign; the app shell and all 11 sections inherit this world's tokens and component language.

Audience: Pakistani YouTube creators, small and mid-size channels, on phones as much as desktops.
Job: paste a video link, see the channel's real numbers, get an SEO pack (titles, tags, thumbnail ideas, trends).
Action: paste a YouTube link in the hero form and get the free pack.
Proof: real numbers from the YouTube Data API (never copied scores); Consistency Score; 4 free daily ideas; Free 3 packs/month; Pro Rs 1,500/month; Easypaisa/JazzCash payment.
Constraints: Next.js 14 + Supabase + Netlify free tiers; Google sign-in only; Urdu + English; price Pro Rs 1,500 (already in plans.ts); service-worker fix already in code (v2); deploy + GitHub push need the user (morning steps, not tonight's build).
Must remain untouched: all routes, features, and content; only the look changes. No hype, no fake testimonials, no invented numbers.

## Direction contract

THESIS: The SEO pack is a shop receipt — itemized, stamped, paid for in rupees. The page refuses the SaaS default: no gradient hero, no grid of six equal feature cards, no "AI-powered" fog. The receipt is the proof: every line is a real number from your own channel.

OWN-WORLD: Easypaisa green (#00A651) carries the ground and the primary action; JazzCash orange (#F7941E) marks the paid line; receipt paper (#FFFDF5) is the surface; ink (#1A1A1A) sets all text; stamp red marks FREE/PRO. Rubber-stamp marks, QR codes, perforated edges, dashed rules, and mono numerals for every figure. One grotesk for display, one mono for numbers.

STORY: A first-time visitor understands in seconds — paste your link, see your real numbers, get a pack. Believes real data beats copied scores because the receipt itemizes them. Acts by pasting a link in the hero, then sees Free vs Pro as two lines on the same receipt.

FIRST VIEWPORT: A receipt unrolls from the top edge: masthead NIZAFA with "YouTube SEO & Growth Tool", the paste-link form as the receipt's first line with the primary action "Get my free pack", the channel score stamped FREE, and the Pro upgrade as the paid line below. No hero image; the receipt is the hero.

FORM: Assigned direction 7 of the grounded list — The Easypaisa Shop. seed:1cea8fab4f076534.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

Unresolved: Netlify deploy (user's Deploys page) and GitHub push (fresh PAT) — morning steps; the build tonight is local-only.
