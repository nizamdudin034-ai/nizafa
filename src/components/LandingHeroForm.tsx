"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

/** Hero form on the landing receipt: paste a YouTube link or a topic.
 * A link goes to the real public analysis of that video; a topic goes
 * to Generate, which builds a pack for it. No sign-in needed to try. */
function extractVideoId(value: string): string | null {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\./, "");
  if (host === "youtu.be") {
    const id = url.pathname.slice(1).split("/")[0];
    return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
  }
  if (host === "youtube.com" || host.endsWith(".youtube.com")) {
    const v = url.searchParams.get("v");
    if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) return v;
    const parts = url.pathname.split("/").filter(Boolean);
    if ((parts[0] === "shorts" || parts[0] === "embed" || parts[0] === "live") && parts[1]) {
      return /^[A-Za-z0-9_-]{11}$/.test(parts[1]) ? parts[1] : null;
    }
  }
  return null;
}

export default function LandingHeroForm() {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const v = value.trim();
    if (v.length < 3) {
      setError("Paste a video link or type a topic (at least 3 characters).");
      return;
    }
    setError(null);
    const videoId = extractVideoId(v);
    if (videoId) router.push(`/optimize/${videoId}`);
    else router.push(`/generate?topic=${encodeURIComponent(v)}`);
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="receipt-form">
        <label className="visually-hidden" htmlFor="landing-link">
          Video link or topic
        </label>
        <input
          id="landing-link"
          className="input"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Paste a YouTube link or type a topic…"
          autoComplete="off"
        />
        <button type="submit" className="btn btn-primary">
          Get my free pack
        </button>
      </div>
      {error ? (
        <p className="error" role="alert" style={{ marginTop: 8 }}>
          {error}
        </p>
      ) : (
        <p className="receipt-form-note">
          Free — 3 packs a month. No sign-in needed to try.
        </p>
      )}
    </form>
  );
}
