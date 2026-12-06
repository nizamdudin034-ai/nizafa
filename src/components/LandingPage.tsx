import Link from "next/link";
import { PLANS } from "@/lib/plans";
import LandingHeroForm from "@/components/LandingHeroForm";

// Landing page for signed-out visitors: the SEO pack as a shop receipt.
// Every fact here is real product copy or real plan data from PLANS.
// No testimonials, no customers, no invented numbers.

const INCLUDED = [
  {
    num: "01",
    title: "Consistency Score",
    body: "How well your title, description, script and thumbnail match — scored from your own pack.",
  },
  {
    num: "02",
    title: "Titles, tags & hashtags",
    body: "Three ranked titles and tags scored against your video and live trends — never copied.",
  },
  {
    num: "03",
    title: "Thumbnail ideas",
    body: "Three thumbnail concepts, scored in Thumbnail Studio.",
  },
  {
    num: "04",
    title: "4 free ideas every day",
    body: "Daily Ideas matched to your niche, from your real videos and real trends.",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Paste a link or a topic",
    body: "A YouTube link, a video ID, or just the topic you want to make.",
  },
  {
    num: "02",
    title: "Nizafa pulls the real data",
    body: "Live public data from the YouTube Data API — views, trends, keywords.",
  },
  {
    num: "03",
    title: "You get the SEO pack",
    body: "Titles, tags, description, outline and thumbnail ideas, in one place.",
  },
];

const PACK_LINES = [
  { num: "01", title: "Titles", body: "Three ranked options, each scored." },
  { num: "02", title: "Tags & hashtags", body: "Matched to your video and your topic." },
  { num: "03", title: "Description starter", body: "Written from your pack, ready to paste." },
  { num: "04", title: "Script outline", body: "Section by section, following the title." },
  { num: "05", title: "Thumbnail concepts", body: "Big text, layout and image idea for each." },
  { num: "06", title: "Consistency Score & best time to post", body: "Title match plus when your audience watches." },
];

export default function LandingPage() {
  return (
    <div className="landing">
      {/* The receipt is the hero. */}
      <section className="landing-hero" aria-label="Nizafa — free SEO pack">
        <div className="receipt receipt-hero-anim">
          <div className="receipt-head">
            <div className="receipt-word">NIZAFA</div>
            <div className="receipt-tagline">YouTube SEO &amp; Growth Tool</div>
          </div>
          <div className="receipt-meta">
            <span>RECEIPT № 0001</span>
            <span>FREE PLAN</span>
            <span>PAKISTAN · PKR</span>
          </div>
          <hr className="receipt-rule" />
          <LandingHeroForm />
          <hr className="receipt-rule" />
          <div className="receipt-lines">
            {INCLUDED.map((l) => (
              <div className="receipt-line" key={l.num}>
                <span className="receipt-num">{l.num}</span>
                <div className="receipt-item">
                  <strong>{l.title}</strong>
                  <span>{l.body}</span>
                </div>
                <span className="receipt-tag">INCLUDED</span>
              </div>
            ))}
          </div>
          <div className="stamp-row">
            <span className="stamp stamp-big stamp-pop">Free</span>
          </div>
          <hr className="receipt-rule-paid" />
          <div className="receipt-total">
            <div>
              <strong>PRO — Rs 1,500 / month</strong>
              <div className="small muted">
                Unlimited packs · Full keyword explorer · AI title &amp; thumbnail ideas
              </div>
            </div>
            <Link href="/plans" className="receipt-tag receipt-tag-paid">
              SEE PLANS →
            </Link>
          </div>
          <div className="receipt-foot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/qr-nizafa.png"
              alt="QR code — scan to open Nizafa"
              width={96}
              height={96}
              style={{ display: "block", margin: "0 auto 8px" }}
            />
            Scan to open Nizafa on your phone
            <br />
            No card needed · Pay with Easypaisa or JazzCash · Prices in PKR
          </div>
        </div>
      </section>

      {/* How it works — a sequence, so the numbers carry information. */}
      <section className="landing-section" aria-label="How it works">
        <h2>How it works</h2>
        <p>Three steps, in order. Nothing hidden, nothing copied.</p>
        <div className="receipt-lines" style={{ marginTop: 16 }}>
          {STEPS.map((s) => (
            <div className="receipt-line" key={s.num}>
              <span className="receipt-num">{s.num}</span>
              <div className="receipt-item">
                <strong>{s.title}</strong>
                <span>{s.body}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What's inside a pack. */}
      <section className="landing-section" aria-label="What's inside a pack">
        <h2>What&apos;s inside a pack</h2>
        <p>
          One pack, everything a video needs before you publish — built from
          your video&apos;s real data, not from a copied template.
        </p>
        <div className="receipt-lines" style={{ marginTop: 16 }}>
          {PACK_LINES.map((l) => (
            <div className="receipt-line" key={l.num}>
              <span className="receipt-num">{l.num}</span>
              <div className="receipt-item">
                <strong>{l.title}</strong>
                <span>{l.body}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Plans — real data from PLANS. */}
      <section className="landing-plans" aria-label="Plans">
        <h2>Plans</h2>
        <p className="muted">
          Start free. Upgrade when the packs start paying for themselves.
        </p>
        <div className="grid grid-3" style={{ marginTop: 16 }}>
          {PLANS.map((p) => (
            <article className={`card${p.id === "pro" ? " plan-pro" : ""}`} key={p.id}>
              {p.id === "pro" ? (
                <span className="stamp stamp-pro plan-flag">Most popular</span>
              ) : null}
              <h3 style={{ marginBottom: 4 }}>{p.name}</h3>
              <p className="plan-price" style={{ margin: "4px 0" }}>
                {p.pricePkr === 0 ? "Free" : `Rs ${p.pricePkr.toLocaleString()}`}
              </p>
              <p className="small muted">
                {p.pricePkr === 0 ? "Forever free" : `≈ $${p.priceUsd} / month`}
              </p>
              <p>{p.tagline}</p>
              <ul style={{ margin: "0 0 14px", paddingInlineStart: 18 }}>
                {p.features.slice(0, 3).map((f) => (
                  <li key={f} className="small" style={{ marginBottom: 4 }}>
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/plans" className="btn btn-primary">
                {p.id === "free" ? "Start free" : `See ${p.name}`}
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Honest limits. */}
      <section className="landing-section" aria-label="Honest limits">
        <h2>Real data, honestly shown</h2>
        <p>
          Every number comes from live public data and the YouTube Data API.
          No copied scores, no invented benchmarks. Free means free: 3 packs
          a month, no card required — and when a number is missing, Nizafa
          shows a dash instead of guessing.
        </p>
        <p style={{ marginTop: 16 }}>
          <Link href="/generate" className="btn btn-primary">
            Get my free pack →
          </Link>
        </p>
      </section>
    </div>
  );
}
