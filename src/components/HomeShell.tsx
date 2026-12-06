// Home shell — mobile-app style header for the Home dashboard only.
// Hamburger drawer + channel picker, in the style the user asked for
// (dark cards, big numbers, pill buttons). All labels and links are
// Nizafa's own. Daily Ideas shipped 16 Nov 2026 (user-approved, 4/day)
// and its drawer entry links to /ideas.
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export type ShellChannel = {
  id: number;
  title: string;
  avatarUrl: string | null;
};

type IconName =
  | "menu"
  | "close"
  | "chevron-down"
  | "home"
  | "optimize"
  | "assistant"
  | "research"
  | "plans"
  | "ideas"
  | "competitors"
  | "subscribers"
  | "learn"
  | "create"
  | "thumbnails"
  | "generate";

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
    case "menu":
      return (
        <svg {...common}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <path d="M5 5l14 14M19 5 5 19" />
        </svg>
      );
    case "chevron-down":
      return (
        <svg {...common}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case "home":
      return (
        <svg {...common}>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V21h14V9.5" />
          <path d="M9.5 21v-6h5v6" />
        </svg>
      );
    case "optimize":
      return (
        <svg {...common}>
          <path d="M3 17l6-6 4 4 8-8" />
          <path d="M15 7h6v6" />
        </svg>
      );
    case "assistant":
      return (
        <svg {...common}>
          <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.2-1.1L3 20l1.1-5.3A8.5 8.5 0 1 1 21 11.5Z" />
        </svg>
      );
    case "research":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="m16.5 16.5 4.5 4.5" />
        </svg>
      );
    case "plans":
      return (
        <svg {...common}>
          <path d="M3 3h8l10 10-8 8L3 11V3Z" />
          <circle cx="7.5" cy="7.5" r="1.5" />
        </svg>
      );
    case "ideas":
      return (
        <svg {...common}>
          <path d="M9 18h6M10 21h4" />
          <path d="M12 3a6 6 0 0 0-3.6 10.8c.8.7 1.3 1.4 1.3 2.2h4.6c0-.8.5-1.5 1.3-2.2A6 6 0 0 0 12 3Z" />
        </svg>
      );
    case "competitors":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
          <path d="M12 1v4M12 19v4M1 12h4M19 12h4" />
        </svg>
      );
    case "subscribers":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5" />
          <circle cx="17" cy="9" r="2.8" />
          <path d="M16.5 15.2c2.4.3 4.2 1.8 4.9 4.3" />
        </svg>
      );
    case "learn":
      return (
        <svg {...common}>
          <path d="M2 5.5C4 4 6.5 4 8.5 5.5 10.3 6.7 11 7 12 7s1.7-.3 3.5-1.5C17.5 4 20 4 22 5.5V19c-2-1.5-4.5-1.5-6.5 0-1.8 1.2-2.5 1.5-3.5 1.5s-1.7-.3-3.5-1.5C6.5 17.5 4 17.5 2 19V5.5Z" />
          <path d="M12 7v13.5" />
        </svg>
      );
    case "create":
      return (
        <svg {...common}>
          <path d="M17 3.5 20.5 7 8.5 19H5v-3.5L17 3.5Z" />
          <path d="m14.5 6 3.5 3.5" />
        </svg>
      );
    case "thumbnails":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="9" cy="10" r="1.8" />
          <path d="m4 18 5-5 3 3 3.5-3.5L20 17" />
        </svg>
      );
    case "generate":
      return (
        <svg {...common}>
          <path d="M12 2.5 13.8 9l6.7 1.9-6.7 1.9L12 19.3l-1.8-6.5L3.5 10.9l6.7-1.9L12 2.5Z" />
          <path d="M18.5 15.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6Z" />
        </svg>
      );
  }
}

const MAIN_LINKS: Array<{ href: string; label: string; icon: IconName; accent?: boolean }> = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/optimize", label: "Optimize", icon: "optimize" },
  { href: "/assistant", label: "Assistant", icon: "assistant" },
  { href: "/research", label: "Research", icon: "research" },
  { href: "/plans", label: "Plans", icon: "plans", accent: true },
];

const MORE_LINKS: Array<{ href: string; label: string; icon: IconName; soon?: boolean }> = [
  { href: "/ideas", label: "Daily Ideas", icon: "ideas" },
  { href: "/competitors", label: "Competitors", icon: "competitors" },
  { href: "/subscribers", label: "Subscribers", icon: "subscribers" },
  { href: "/learn", label: "Learn", icon: "learn" },
  { href: "/create", label: "Create", icon: "create" },
  { href: "/thumbnails", label: "Thumbnails", icon: "thumbnails" },
  { href: "/generate", label: "Generate", icon: "generate" },
];

type Plan = "free" | "pro" | "team";

export default function HomeShell({
  channels,
  selectedId,
  email,
}: {
  channels: ShellChannel[];
  selectedId: number | null;
  email: string | null;
}) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [plan, setPlan] = useState<Plan | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const selected = channels.find((c) => c.id === selectedId) ?? channels[0] ?? null;

  // Real plan from the settings API — never guess; no badge until known.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/settings");
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && (data.plan === "free" || data.plan === "pro" || data.plan === "team")) {
          setPlan(data.plan);
        }
      } catch {
        // Plan unknown — no badge shown.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Escape closes the drawer and returns focus to the menu button.
  useEffect(() => {
    if (!drawerOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <div className="home-topbar">
        <button
          type="button"
          ref={menuButtonRef}
          className="icon-btn home-menu-btn"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open menu"
        >
          <Icon name="menu" />
        </button>
        <div className="channel-picker">
          <button
            type="button"
            className="channel-picker-btn"
            onClick={() => setPickerOpen((v) => !v)}
            aria-expanded={pickerOpen}
          >
            {selected?.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={selected.avatarUrl} alt="" width={28} height={28} />
            ) : (
              <span className="channel-picker-fallback">
                {selected ? selected.title.charAt(0) : "N"}
              </span>
            )}
            <span className="channel-picker-name">
              {selected ? selected.title : "Connect a channel"}
            </span>
            <span aria-hidden>
              <Icon name="chevron-down" />
            </span>
          </button>
          {pickerOpen && channels.length > 1 ? (
            <div className="channel-picker-menu">
              {channels.map((c) => (
                <Link
                  key={c.id}
                  href={`/?channel=${c.id}`}
                  onClick={() => setPickerOpen(false)}
                  className={c.id === selected?.id ? "active" : ""}
                >
                  {c.title}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {drawerOpen ? (
        <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <aside
            className="drawer"
            onClick={(e) => e.stopPropagation()}
            aria-label="Menu"
          >
            <div className="drawer-head">
              <span className="brand">
                <span className="brand-mark" aria-hidden />
                <span>
                  Nizafa
                  <small>YouTube SEO &amp; Growth Tool</small>
                </span>
              </span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
              >
                <Icon name="close" />
              </button>
            </div>
            <nav className="drawer-nav">
              {MAIN_LINKS.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  onClick={() => setDrawerOpen(false)}
                  className={l.accent ? "drawer-link accent" : "drawer-link"}
                  aria-current={pathname === l.href ? "page" : undefined}
                >
                  <span className="drawer-icon" aria-hidden>
                    <Icon name={l.icon} />
                  </span>
                  {l.label}
                </Link>
              ))}
              <div className="drawer-section">More tools</div>
              {MORE_LINKS.map((l) =>
                l.soon ? (
                  <span key={l.label} className="drawer-link disabled" title="Coming soon">
                    <span className="drawer-icon" aria-hidden>
                      <Icon name={l.icon} />
                    </span>
                    {l.label}
                    <span className="badge" style={{ marginInlineStart: "auto" }}>Soon</span>
                  </span>
                ) : (
                  <Link
                    key={l.label}
                    href={l.href}
                    onClick={() => setDrawerOpen(false)}
                    className="drawer-link"
                    aria-current={pathname === l.href ? "page" : undefined}
                  >
                    <span className="drawer-icon" aria-hidden>
                      <Icon name={l.icon} />
                    </span>
                    {l.label}
                  </Link>
                )
              )}
            </nav>
            <div className="drawer-foot">
              {email ? (
                <>
                  <span className="drawer-email">{email}</span>
                  {plan ? (
                    <span className="badge badge-teal">
                      {plan.charAt(0).toUpperCase() + plan.slice(1)} plan
                    </span>
                  ) : null}
                </>
              ) : (
                <span className="muted small">Sign in to save your packs and channels.</span>
              )}
            </div>
          </aside>
        </div>
      ) : null}

      <Link href="/assistant" className="coach-pill">
        <span className="coach-dot" aria-hidden />
        Ask AI Coach
      </Link>
    </>
  );
}
