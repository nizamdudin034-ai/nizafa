"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createSupabaseBrowser } from "@/lib/supabase";
import { getSavedLang, setSavedLang, t, type Lang } from "@/lib/i18n";

type IconName = "home" | "generate" | "research" | "optimize" | "plans" | "sun" | "moon" | "close";

function Icon({ name }: { name: IconName }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "home":
      return (
        <svg {...common}>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V21h14V9.5" />
          <path d="M9.5 21v-6h5v6" />
        </svg>
      );
    case "generate":
      return (
        <svg {...common}>
          <path d="M12 2.5 13.8 9l6.7 1.9-6.7 1.9L12 19.3l-1.8-6.5L3.5 10.9l6.7-1.9L12 2.5Z" />
          <path d="M18.5 15.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6Z" />
        </svg>
      );
    case "research":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="m16.5 16.5 4.5 4.5" />
        </svg>
      );
    case "optimize":
      return (
        <svg {...common}>
          <path d="M3 17l6-6 4 4 8-8" />
          <path d="M15 7h6v6" />
        </svg>
      );
    case "plans":
      return (
        <svg {...common}>
          <path d="M3 3h8l10 10-8 8L3 11V3Z" />
          <circle cx="7.5" cy="7.5" r="1.5" />
        </svg>
      );
    case "sun":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      );
    case "moon":
      return (
        <svg {...common}>
          <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z" />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <path d="M5 5l14 14M19 5 5 19" />
        </svg>
      );
  }
}

const LINKS: Array<{ href: string; key: string; icon: IconName }> = [
  { href: "/", key: "home", icon: "home" },
  { href: "/generate", key: "generate", icon: "generate" },
  { href: "/research", key: "research", icon: "research" },
  { href: "/optimize", key: "optimize", icon: "optimize" },
  { href: "/plans", key: "plans", icon: "plans" },
];

// Mobile bottom nav — same 5 primary destinations as the top nav.
const BOTTOM_LINKS = LINKS;

export default function Nav() {
  const pathname = usePathname();
  const router = useRouter();
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [lang, setLang] = useState<Lang>("en");
  const [email, setEmail] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [signInError, setSignInError] = useState<string | null>(null);
  // On the standalone chatbot site (nizafa-ai.netlify.app) there is no SEO
  // navigation at all — the site is only the chatbot.
  const [isAiHost, setIsAiHost] = useState(false);

  useEffect(() => {
    setIsAiHost(window.location.hostname === "nizafa-ai.netlify.app");
    setTheme(
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light"
    );
    setLang(getSavedLang());
    let cancelled = false;
    (async () => {
      try {
        const supabase = createSupabaseBrowser();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!cancelled) setEmail(user?.email ?? null);
      } catch {
        // Supabase not configured yet — nav still works.
      } finally {
        if (!cancelled) setReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("nizafa-theme", next);
  }

  function toggleLang() {
    const next: Lang = lang === "en" ? "ur" : "en";
    setLang(next);
    setSavedLang(next);
  }

  async function signIn() {
    setSignInError(null);
    try {
      const supabase = createSupabaseBrowser();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          // Sign-in only: basic profile scopes. No YouTube scope here —
          // channel connect is a separate, owner-only step (see /settings).
          scopes: "openid email profile",
        },
      });
      if (error) setSignInError(`Sign-in failed: ${error.message}`);
    } catch {
      setSignInError(
        "Sign-in is not configured yet. Ask the owner to enable Google sign-in in Supabase."
      );
    }
  }

  async function signOut() {
    try {
      const supabase = createSupabaseBrowser();
      await supabase.auth.signOut();
    } finally {
      setEmail(null);
      router.refresh();
    }
  }

  if (isAiHost) return null;

  return (
    <>
      <header className="topnav">
        <div className="topnav-inner">
          <Link href="/" className="brand">
            <span className="brand-mark" aria-hidden />
            <span>
              Nizafa
              <small>{t("tagline", lang)}</small>
            </span>
          </Link>
          <nav className="nav-links" aria-label="Main">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={pathname === l.href ? "active" : ""}
                aria-current={pathname === l.href ? "page" : undefined}
              >
                {t(l.key, lang)}
              </Link>
            ))}
          </nav>
          <div className="nav-right">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleLang}
              title="English / اردو"
            >
              {lang === "en" ? "اردو" : "EN"}
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} />
            </button>
            {ready && email ? (
              <>
                <span className="small muted" style={{ maxWidth: 140, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {email}
                </span>
                <button type="button" className="btn btn-ghost btn-sm" onClick={signOut}>
                  {t("signOut", lang)}
                </button>
              </>
            ) : (
              <button type="button" className="btn btn-primary btn-sm" onClick={signIn}>
                {t("signIn", lang)}
              </button>
            )}
          </div>
        </div>
        {signInError ? (
          <div
            role="alert"
            className="small"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 16px",
              color: "var(--stamp-red)",
            }}
          >
            <span style={{ flex: 1 }}>{signInError}</span>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setSignInError(null)}
              aria-label="Dismiss"
              style={{ flexShrink: 0 }}
            >
              <Icon name="close" />
            </button>
          </div>
        ) : null}
      </header>
      <nav className="bottomnav" aria-label="Main mobile">
        {BOTTOM_LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={pathname === l.href ? "active" : ""}
            aria-current={pathname === l.href ? "page" : undefined}
          >
            <span style={{ display: "block", lineHeight: 1.2 }}>
              <Icon name={l.icon} />
            </span>
            {t(l.key, lang)}
          </Link>
        ))}
      </nav>
    </>
  );
}
