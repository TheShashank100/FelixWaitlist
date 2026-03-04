"use client";

import { useState, useEffect, FormEvent } from "react";

// ── Design tokens ────────────────────────────────────────────────────────────
const CYAN        = "#4CC9FF";
const PURPLE      = "#8B5CFF";
const TEXT        = "#EAF0FF";
const MUTED       = "#AAB4D4";
const CARD_BG     = "#0B1220";
const CARD_BORDER = "rgba(255,255,255,0.06)";

// ── Social icons (inline SVG) ─────────────────────────────────────────────────
function IconX() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}
function IconInstagram() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}
function IconLinkedIn() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}
function IconReddit() {
  return (
    <svg width="16" height="16" viewBox="0 0 512 512" fill="currentColor" aria-hidden>
      <path d="M440.3 203.5c-15 0-28.2 6.2-38.1 16.2-37.9-26.1-89.2-42.3-145.3-43.5l24.6-116.4 80.8 17.2c0 .6-.2 1.2-.2 1.9 0 22.6 18.3 41 41 41 22.6 0 41-18.3 41-41s-18.3-41-41-41c-16.1 0-30 9.3-36.7 22.8l-89.2-19c-5-1.1-10 2.1-11 7.1L239 172.2c-58.7 1.5-112.3 17.8-151.8 44.3-9.9-10.1-23.4-16.3-38.5-16.3C21.8 200.2 0 222.1 0 248.9c0 19.3 11.3 35.9 27.5 44.5-.6 4.9-.9 9.8-.9 14.7 0 74.3 86.3 134.6 192.7 134.6 106.4 0 192.7-60.3 192.7-134.6 0-4.8-.3-9.6-.9-14.3 16.5-8.5 28-25.3 28-44.8 0-26.7-21.8-48.6-48.8-48.6zM129.4 338.7c-22.9 0-41.4-18.5-41.4-41.4 0-22.9 18.5-41.4 41.4-41.4 22.9 0 41.4 18.5 41.4 41.4 0 22.9-18.5 41.4-41.4 41.4zm218.9 97.5c-14.3 14.3-42.3 21.3-83.3 21.3h-.3-.3c-41 0-69-7-83.3-21.3-3.9-3.9-3.9-10.2 0-14.2 3.9-3.9 10.2-3.9 14.2 0 10.7 10.7 33.8 15.9 69.4 15.9h.3.3c35.6 0 58.7-5.2 69.4-15.9 3.9-3.9 10.2-3.9 14.2 0 3.8 3.9 3.8 10.2 0 14.2zm-2.3-97.5c-22.9 0-41.4-18.5-41.4-41.4 0-22.9 18.5-41.4 41.4-41.4 22.9 0 41.4 18.5 41.4 41.4 0 22.9-18.5 41.4-41.4 41.4z"/>
    </svg>
  );
}
function IconDiscord() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.01.022.023.042.041.055a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
    </svg>
  );
}

// ── Social links — update hrefs to your actual profiles ──────────────────────
const SOCIALS = [
  { Icon: IconX,         href: "https://x.com/shashank_peela",                    label: "X / Twitter" },
  { Icon: IconInstagram, href: "https://www.instagram.com/shashank.peela/",       label: "Instagram"   },
  { Icon: IconLinkedIn,  href: "https://www.linkedin.com/in/shashank-peela",      label: "LinkedIn"    },
  { Icon: IconReddit,    href: "https://www.reddit.com/user/ImaginaryVisit7267/", label: "Reddit"      },
  { Icon: IconDiscord,   href: "https://discord.gg/wNc7HNva",                     label: "Discord"     },
];

// ── Avatar photos ─────────────────────────────────────────────────────────────
// To use your own photos: save them to /public/ and replace the src values.
// Current srcs use pravatar.cc as placeholders — swap once you have real files.
const AVATARS = [
  { src: "/avatar-1.jpg", fallback: "https://i.pravatar.cc/64?img=47" },
  { src: "/avatar-2.jpg", fallback: "https://i.pravatar.cc/64?img=5"  },
  { src: "/avatar-3.jpg", fallback: "https://i.pravatar.cc/64?img=12" },
];

export default function WaitlistPage() {
  const [email,      setEmail]      = useState("");
  const [emailError, setEmailError] = useState("");
  const [submitted,  setSubmitted]  = useState(false);
  const [loading,    setLoading]    = useState(false);
  const [toast,      setToast]      = useState(false);
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [fullDemo,   setFullDemo]   = useState(false);
  const [desktopMockupError, setDesktopMockupError] = useState(false);
  const [mobileMockupError,  setMobileMockupError]  = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Enter a valid email.");
      return;
    }
    setEmailError("");
    setLoading(true);
    try {
      const formData = new FormData(e.currentTarget);
      const res = await fetch("https://api.staticforms.xyz/submit", { method: "POST", body: formData });
      const data = await res.json();
      if (!data.success) throw new Error(data.message ?? "Submission failed");
      setSubmitted(true);
      setToast(true);
      setTimeout(() => setToast(false), 4000);
    } catch {
      setEmailError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="felix-bg"
      style={{ color: TEXT, fontFamily: "Inter,-apple-system,system-ui,sans-serif", minHeight: "100vh", overflowX: "hidden" }}
    >
      {/* ── Ambient blobs ─────────────────────────────────────────────────── */}
      <div aria-hidden style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        <div style={{
          position: "absolute", top: "5%", left: "15%",
          width: 900, height: 900,
          background: "radial-gradient(circle,rgba(76,201,255,0.05) 0%,transparent 70%)",
          borderRadius: "50%", filter: "blur(100px)",
          animation: "blobDrift 22s ease-in-out infinite alternate",
        }} />
        <div style={{
          position: "absolute", bottom: "10%", right: "5%",
          width: 600, height: 600,
          background: "radial-gradient(circle,rgba(139,92,255,0.05) 0%,transparent 70%)",
          borderRadius: "50%", filter: "blur(100px)",
          animation: "blobDrift 28s ease-in-out infinite alternate-reverse",
        }} />
      </div>

      {/* ── Toast ─────────────────────────────────────────────────────────── */}
      {toast && (
        <div role="status" className="felix-toast" style={{
          position: "fixed", top: 24, right: 24, zIndex: 300,
          padding: "12px 20px", background: CARD_BG,
          border: `1px solid rgba(76,201,255,0.35)`,
          borderRadius: 12, color: CYAN,
          fontSize: 14, fontWeight: 600,
          boxShadow: "0 0 28px rgba(76,201,255,0.15)",
          animation: "slideIn 0.3s ease",
        }}>
          You are on the list.
        </div>
      )}

      {/* ── Nav ───────────────────────────────────────────────────────────── */}
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        transition: "background 0.25s, border-color 0.25s",
        background: scrolled ? "rgba(7,10,16,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? `1px solid ${CARD_BORDER}` : "1px solid transparent",
      }}>
        <div style={{
          maxWidth: 1280, margin: "0 auto", padding: "0 28px",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          height: 60,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img
              src="/logo.png"
              alt="Felix logo"
              style={{ width: 28, height: 28, borderRadius: "50%", objectFit: "cover" }}
            />
            <span style={{ fontWeight: 700, fontSize: 15, letterSpacing: "0.22em", color: TEXT }}>FELIX</span>
          </div>
          <div className="felix-nav-desktop">
            {SOCIALS.map(({ Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                aria-label={label} className="felix-social-icon">
                <Icon />
              </a>
            ))}
            <span style={{ width: 1, height: 16, background: "rgba(255,255,255,0.1)", display: "inline-block" }} />
            <a href="#demo"    className="felix-nav-link" style={{ fontSize: 13 }}>Demo</a>
            <a href="#privacy" className="felix-nav-link" style={{ fontSize: 13 }}>Privacy</a>
          </div>

          {/* Hamburger — mobile only */}
          <button
            className="felix-hamburger"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span style={{ transform: menuOpen ? "rotate(45deg) translate(4px, 4px)" : "none" }} />
            <span style={{ opacity: menuOpen ? 0 : 1 }} />
            <span style={{ transform: menuOpen ? "rotate(-45deg) translate(4px, -4px)" : "none" }} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`felix-mobile-menu${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen}>
        <a href="#demo"    className="felix-nav-link" style={{ fontSize: 15 }} onClick={() => setMenuOpen(false)}>Demo</a>
        <a href="#privacy" className="felix-nav-link" style={{ fontSize: 15 }} onClick={() => setMenuOpen(false)}>Privacy</a>
        <div style={{ display: "flex", gap: 18, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          {SOCIALS.map(({ Icon, href, label }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              aria-label={label} className="felix-social-icon">
              <Icon />
            </a>
          ))}
        </div>
      </div>

      <main style={{ position: "relative", zIndex: 1 }}>

        {/* ══════════════════════════════════════════════════════════════════
            Hero — split layout: copy LEFT · mockups RIGHT
        ══════════════════════════════════════════════════════════════════ */}
        <section className="felix-hero-split">

          {/* ── LEFT: copy + form ─────────────────────────────────────────── */}
          <div className="felix-split-right">

            <h1 className="felix-hero-h1">
              Your AI Sidekick.
            </h1>

            <p className="felix-hero-sub">
              <strong style={{ color: TEXT, fontWeight: 600 }}>Less planning. More doing.</strong>
            </p>
            <p className="felix-hero-sub2">
              Felix removes the setup so you can focus on real work.
            </p>

            {/* Email form — separate input + button (matches reference) */}
            <form onSubmit={handleSubmit} className="felix-form-row">
              <input type="hidden" name="accessKey" value="sf_n768730dm11h4l0ha517e915" />
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setEmailError(""); }}
                placeholder="Enter your email"
                className="felix-email-field"
                style={{ borderColor: emailError ? "rgba(255,80,80,0.4)" : undefined }}
              />
              <button
                type="submit"
                disabled={loading || submitted}
                className="felix-hero-submit"
                style={{
                  background: submitted
                    ? "rgba(76,201,255,0.2)"
                    : `linear-gradient(135deg,${CYAN},${PURPLE})`,
                  opacity: loading ? 0.6 : 1,
                }}
              >
                {loading ? "Joining…" : submitted ? "You're in ✓" : "Join Waitlist →"}
              </button>
            </form>
            {emailError && (
              <p style={{ fontSize: 12, color: "rgba(255,100,100,0.9)", marginBottom: 12, marginTop: -8 }}>
                {emailError}
              </p>
            )}

            {/* Badge — below form, matching reference */}
            <div className="felix-badge" style={{ marginBottom: 16 }}>
              <span className="felix-badge-dot" />
              Coming soon
            </div>

            {/* Social proof — real avatar photos */}
            <div className="felix-social-proof">
              <div className="felix-avatars">
                {AVATARS.map(({ src, fallback }, i) => (
                  <div
                    key={i}
                    className="felix-avatar"
                    style={{ zIndex: AVATARS.length - i }}
                  >
                    <img
                      src={src}
                      alt=""
                      onError={(e) => {
                        const img = e.currentTarget as HTMLImageElement;
                        if (img.src !== fallback) img.src = fallback;
                        else img.style.display = "none";
                      }}
                      style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%", display: "block" }}
                    />
                  </div>
                ))}
              </div>
              <span style={{ fontSize: 13, color: MUTED }}>
                Join others on the early list
              </span>
            </div>

            {/* Social icons */}
            <div className="felix-hero-socials">
              {SOCIALS.map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  aria-label={label} className="felix-social-icon">
                  <Icon />
                </a>
              ))}
            </div>

          </div>

          {/* ── RIGHT: product mockups ────────────────────────────────────── */}
          <div className="felix-split-left">
            <div className="felix-mockup-scene-inner">

              {/* Desktop mockup fills the scene */}
              <div className="felix-mockup-desktop">
                <img
                  src="/webappmockup.png"
                  alt="Felix web app"
                  className="felix-mockup-img"
                  onError={() => setDesktopMockupError(true)}
                />
                {desktopMockupError && (
                  <div className="felix-mockup-ph" aria-hidden>
                    <div className="felix-mockup-ph-bar"><span /><span /><span /></div>
                    <div className="felix-mockup-ph-body">
                      <div className="felix-mockup-ph-sidebar" />
                      <div className="felix-mockup-ph-main">
                        <div className="felix-mockup-ph-row" style={{ width: "45%" }} />
                        <div className="felix-mockup-ph-row" style={{ width: "70%", opacity: 0.4 }} />
                        <div style={{ height: 10 }} />
                        <div className="felix-mockup-ph-chart" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Phone mockup — overlaid bottom-right of desktop */}
              <div className="felix-mockup-phone">
                <img
                  src="/mobileappmockup.png"
                  alt="Felix mobile app"
                  className="felix-mockup-img"
                  onError={() => setMobileMockupError(true)}
                />
                {mobileMockupError && (
                  <div className="felix-mockup-ph felix-mockup-ph--phone" aria-hidden>
                    <div className="felix-mockup-ph-notch" />
                    <div className="felix-mockup-ph-row" style={{ width: "60%", margin: "14px auto 8px" }} />
                    <div className="felix-mockup-ph-row" style={{ width: "78%", margin: "0 auto 6px", opacity: 0.4 }} />
                    <div className="felix-mockup-ph-row" style={{ width: "48%", margin: "0 auto", opacity: 0.22 }} />
                  </div>
                )}
              </div>

            </div>
          </div>

        </section>

        {/* ── Demo ──────────────────────────────────────────────────────────── */}
        <section id="demo" className="felix-section" style={{ paddingTop: 16 }}>
          <p style={{ fontSize: 15, letterSpacing: "0.18em", textTransform: "uppercase", color: CYAN, marginBottom: 12, textAlign: "center" }}>
            Preview
          </p>
          <h2 style={{ fontSize: "clamp(2rem,3vw,2.8rem)", fontWeight: 700, textAlign: "center", marginBottom: 8, color: TEXT }}>
            {fullDemo ? "Full Walkthrough." : "Watch Felix."}
          </h2>
          <p style={{ fontSize: 15, color: MUTED, textAlign: "center", marginBottom: 24 }}>
            {fullDemo ? "Everything Felix can do — in depth." : "30 seconds. One workflow."}
          </p>

          <div style={fullDemo ? {
            borderRadius: 16, background: CARD_BG,
            border: `1px solid ${CARD_BORDER}`,
            padding: 10, maxWidth: 860, margin: "0 auto",
            boxShadow: "0 0 60px rgba(76,201,255,0.06)",
          } : {
            maxWidth: 860, margin: "0 auto",
            borderRadius: 28,
            overflow: "hidden",
          }}>
            <video
              key={fullDemo ? "full" : "short"}
              controls={fullDemo}
              autoPlay={!fullDemo}
              loop={!fullDemo}
              muted={!fullDemo}
              playsInline
              src={fullDemo ? "/FelixDemo.mp4" : "/FelixDemoV3.mp4"}
              style={fullDemo
                ? { width: "100%", borderRadius: 10, aspectRatio: "16/9", background: "#070A10", display: "block" }
                : { width: "100%", borderRadius: 0, display: "block" }}
            />
          </div>

          {/* Toggle button */}
          <div style={{ textAlign: "center", marginTop: 20 }}>
            <button
              onClick={() => setFullDemo(d => !d)}
              style={{
                background: "transparent",
                border: `1px solid rgba(76,201,255,0.25)`,
                borderRadius: 999,
                padding: "9px 22px",
                fontSize: 15,
                color: CYAN,
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "background 0.2s, border-color 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(76,201,255,0.07)")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >
              {fullDemo ? "← Back to quick demo" : "Want more detail? Watch the full walkthrough →"}
            </button>
          </div>

          {/* Info chips */}
          <div className="felix-demo-chips">
            {[
              { icon: "⚡", text: fullDemo ? "Full walkthrough" : "30-sec overview" },
              { icon: "🔒", text: "No content read — ever" },
              { icon: "🍎", text: "Mac app · Coming soon" },
            ].map(({ icon, text }) => (
              <div key={text} className="felix-demo-chip">
                <span>{icon}</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── How it works ──────────────────────────────────────────────────── */}
        <section className="felix-section" style={{ textAlign: "center" }}>
          <p style={{ fontSize: 15, letterSpacing: "0.18em", textTransform: "uppercase", color: PURPLE, marginBottom: 10 }}>
            How it works
          </p>
          <h2 style={{ fontSize: "clamp(2rem,3vw,2.8rem)", fontWeight: 700, color: TEXT, marginBottom: 40 }}>
            Three steps. Zero friction.
          </h2>
          <div className="felix-steps">
            {[
              { n: "01", title: "Collect",    body: "Felix watches tabs, apps, and calendar — nothing else.", accent: CYAN   },
              { n: "02", title: "Understand", body: "It spots your patterns: focus blocks, drain points, habits.",  accent: PURPLE },
              { n: "03", title: "Act",         body: "One suggestion at a time. What to do next, and when.",      accent: CYAN   },
            ].map((s) => (
              <div key={s.n} className="felix-step">
                <span className="felix-step-num" style={{ color: s.accent }}>{s.n}</span>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: TEXT, margin: "10px 0 6px" }}>{s.title}</h3>
                <p style={{ fontSize: 15, color: MUTED, margin: 0, lineHeight: 1.6 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Privacy ───────────────────────────────────────────────────────── */}
        <section id="privacy" className="felix-section" style={{ paddingTop: 20, paddingBottom: 0, textAlign: "center" }}>
          <p style={{ fontSize: 15, fontWeight: 600, color: TEXT, letterSpacing: "0.14em", textTransform: "uppercase", margin: "0 0 6px" }}>
            Privacy
          </p>
          <p style={{ fontSize: 15, color: MUTED, margin: 0 }}>
            Tracks tab titles + URLs, not page content.
          </p>
        </section>

        {/* ── Footer ────────────────────────────────────────────────────────── */}
        <footer className="felix-footer felix-section" style={{
          paddingTop: 20, paddingBottom: 40,
          borderTop: "1px solid rgba(255,255,255,0.05)", marginTop: 20,
        }}>
          <span style={{ fontSize: 15, color: MUTED }}>© 2026 Felix</span>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            {SOCIALS.map(({ Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                aria-label={label} className="felix-social-icon">
                <Icon />
              </a>
            ))}
            <span style={{ width: 1, height: 14, background: "rgba(255,255,255,0.1)" }} />
            <a href="#privacy" className="felix-nav-link" style={{ fontSize: 13 }}>Privacy</a>
            <a href="mailto:hello@felix.ai" className="felix-nav-link" style={{ fontSize: 13 }}>Contact</a>
          </div>
        </footer>

      </main>
    </div>
  );
}
