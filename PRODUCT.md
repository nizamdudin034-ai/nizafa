# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Pakistani YouTube creators running small and mid-size channels. Their job: turn their own videos' real performance data into SEO packs — titles, tags, thumbnails, and trend ideas — that bring more views. The owner's own channels (The Y Lab, Nizam Afridi) are the first users and the proof case.

## Product Purpose

Nizafa SEO is a vidIQ-style YouTube SEO and growth tool that builds SEO packs from live public data via the official YouTube Data API. No copied scores: every number comes from real data. Success means a free user tries the tool, sees real value in their own numbers, and upgrades to Pro.

## Positioning

Real data, not copied scores — every score and suggestion is computed from the creator's own videos and live public data. Built for Pakistani creators: Urdu assistant and Urdu UI, and Easypaisa/JazzCash manual payment (no card needed). The Consistency Score (title↔description↔script↔thumbnail) and 4 free daily ideas are Nizafa-only features a neighboring tool cannot truthfully copy.

## Operating Context

Creators paste a YouTube link, channel, or video ID; Nizafa pulls real data and builds an SEO pack. Workflows: Optimize a video, Research (keywords / videos / Shorts / channels / thumbnails), Thumbnail Studio (score + 3 concepts), Generate, Competitors, Subscribers (Best Time to Post), Learn / Academy, Daily Ideas (4/day). The tool is used in English and Urdu.

## Capabilities and Constraints

- Stack: Next.js 14 + React 18 + TypeScript, Supabase (Auth + Postgres), Netlify hosting — all on free tiers ($0/month).
- Sign-in: Google only. The Y Lab is the connected channel (vidIQ, shujauddin7593@gmail.com).
- Plans: Free (3 SEO packs/month, 3 video analyses/month, 3 thumbnail analyses/month, 10 trend refreshes/day, basic keyword explorer); Pro Rs 1,500/month (unlimited packs/analyses/refreshes, full keyword explorer, full outlier research, AI title & thumbnail ideas, priority support); Team Rs 7,499/month.
- Payments: Easypaisa/JazzCash manual (send payment, share transaction ID, team verifies and activates) + Stripe.
- Voiceover was removed from Nizafa by user order (16 Nov 2026) — do not re-add.
- Thumbnail-image API chain: Replicate → OpenAI → Pollinations.
- Chatbot (nizafa-ai.netlify.app) is a SEPARATE product — never mixed with the SEO tool.
- Known open issues (not product facts): live site still shows Pro Rs 2,499 (deploy stuck since 26 Nov 2026); homepage served stale by service worker nizafa-shell-v1 (cache-first "/"); live-site rename to "Nizafa SEO" not yet pushed; channel-snapshots Supabase migration not yet run.

## Brand Commitments

- Name: Nizafa (SEO tool); tagline "YouTube SEO & Growth Tool".
- Visual identity: the receipt world — Easypaisa green, JazzCash orange, receipt paper, ink, stamp red (see DESIGN.md). The gold-crown "NIZAFA / LIVE STYLISH" logo belongs to the Nizafa fashion brand — do not assume it is the SEO tool's logo.
- Voice: plain, direct; Urdu for Pakistani users, English for channel-facing content.

## Evidence on Hand

- Live site https://nizafa.netlify.app; repo https://github.com/nizamdudin034-ai/nizafa.
- Real product copy and plan limits from the live /plans page (verified 5 Dec 2026).
- Audit report: seo-upgrade-audit-2026-12-05.md (health 11/20).
- No testimonials, case studies, or customer counts on hand — do not fabricate them.

## Product Principles

1. Real data only — never a copied or invented score.
2. Free first — a creator must see value in their own numbers before paying.
3. Built for Pakistani creators — Urdu, local payment, local prices (PKR).
4. One tool, one job per surface — each section does its own task cleanly.
5. Honest limits — empty states and loading states say what is actually happening.

## Accessibility & Inclusion

- Urdu UI and Urdu assistant for users who prefer Urdu.
