import { useEffect, useRef, useState } from "react";
import { getStickyProgress, remap, smoothstep } from "../utils/scrollMath";
import "../styles/hero.css";

const navigation = [
  { number: "01", label: "INTRODUCE", href: "#introduce" },
  { number: "02", label: "SKILLS", href: "#skills" },
  { number: "03", label: "WORKS", href: "#works" },
  { number: "04", label: "AWARDS", href: "#awards" },
  { number: "05", label: "CONTACT", href: "#contact" },
];

const socialLinks = [
  {
    name: "LINKEDIN",
    url: "https://www.linkedin.com/in/danielkiss-web-development/",
  },
  { name: "WORDPRESS", url: "https://profiles.wordpress.org/wpkoithemes/" },
  { name: "BEHANCE", url: "https://www.behance.net/wpkoi" },
];

const revealLine1 = ["MAKE", "IT", "WORK,"];
const revealLine2 = ["THEN", "MAKE", "IT", "WEIRD..."];

function Hero({ tagline = "WEIRD", lang = "HU", onToggleLang }) {
  const trackRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = null;

    const update = () => {
      rafId = null;
      setProgress(getStickyProgress(trackRef.current));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Phase 1 exit (smooth bidirectional interpolation over 0..0.44)
  const exitNav = smoothstep(0.0, 0.36, progress);
  const exitTitle = smoothstep(0.04, 0.42, progress);
  const exitPortrait = smoothstep(0.06, 0.46, progress);
  const exitFooter = smoothstep(0.0, 0.28, progress);

  // Phase 2 reveal (0.28..0.84)
  const underlineWipe = smoothstep(0.42, 0.68, progress) * 100;
  const subWipe = smoothstep(0.48, 0.74, progress) * 100;
  const arrowIn = smoothstep(0.54, 0.72, progress);
  const stat1In = smoothstep(0.58, 0.76, progress);
  const stat2In = smoothstep(0.64, 0.82, progress);
  const stat3In = smoothstep(0.70, 0.88, progress);

  const renderRevealWord = (word, index, totalOffset) => {
    const start = 0.26 + (index + totalOffset) * 0.045;
    const t = smoothstep(start, start + 0.18, progress);
    const tilt = ((index + totalOffset) % 2 === 0 ? -1 : 1) * (1 - t) * 7.5;
    const scale = 1.14 - t * 0.14;
    const y = (1 - t) * 26;

    return (
      <span
        key={`${word}-${index}`}
        className="hero-reveal-word"
        style={{
          opacity: t,
          transform: `translate3d(0, ${y}px, 0) rotate(${tilt}deg) scale(${scale})`,
        }}
      >
        {word}
      </span>
    );
  };

  return (
    <div ref={trackRef} className="hero-track" id="introduce">
      <div className="hero-sticky">
        <div className="hero-foreground">
          <header
            className="hero-header"
            style={{ pointerEvents: exitNav > 0.85 ? "none" : "auto" }}
          >
            <div
              className="hero-brand"
              style={{
                opacity: 1 - exitNav,
                transform: `translate3d(${exitNav * 180}px, ${exitNav * 28}px, 0) scale(${1 - exitNav * 0.24})`,
              }}
            >
              <div className="hero-kicker">CODE / MOTION / {tagline}</div>
              <p className="hero-index">INDEX - PORTFOLIO / 2026</p>
            </div>

            <div
              className="hero-header-navigation"
              style={{
                opacity: 1 - exitNav,
                transform: `translate3d(${exitNav * 110}px, ${exitNav * 80}px, 0) scale(${1 - exitNav * 0.18})`,
              }}
            >
              <nav
                className={`hero-nav ${menuOpen ? "hero-nav-open" : ""}`}
                aria-label="Main navigation"
              >
                {navigation.map((item, index) => (
                  <a
                    key={item.number}
                    href={item.href}
                    className={`hero-nav-link ${index === 0 ? "active" : ""}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="nav-number">{item.number}</span>
                    <span className="nav-label">{item.label}</span>
                  </a>
                ))}
              </nav>

              <button
                className="hero-language"
                type="button"
                onClick={onToggleLang}
                aria-label="Switch language"
              >
                {lang}
              </button>

              <button
                className={`hero-menu-button ${menuOpen ? "is-open" : ""}`}
                type="button"
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
              >
                <span />
                <span />
              </button>
            </div>
          </header>

          <div
            className="hero-stage-initial"
            style={{ pointerEvents: exitTitle > 0.85 ? "none" : "auto" }}
          >
            <main className="hero-main">
              <div
                className="hero-statement-row"
                style={{
                  opacity: 1 - exitFooter,
                  transform: `translate3d(0, ${-exitFooter * 24}px, 0)`,
                }}
              >
                <p className="hero-statement">↙ I MAKE THE WEB MISBEHAVE</p>
              </div>

              <div className="hero-title-area">
                <h1
                  className="hero-title"
                  style={{
                    opacity: 1 - exitTitle,
                    transform: `translate3d(${exitTitle * 220}px, ${-exitTitle * 240}px, 0) scale(${1 - exitTitle * 0.68})`,
                  }}
                >
                  <span className="hero-title-daniel">DANIEL</span>
                  <span className="hero-title-kiss">KISS</span>
                </h1>

                <div
                  className="hero-portrait"
                  style={{
                    opacity: 1 - exitPortrait,
                    transform: `translate3d(${-exitPortrait * 44}px, ${-exitPortrait * 32}px, 0) scale(${1 + exitPortrait * 0.55})`,
                  }}
                >
                  <img src="/assets/images/daniel.jpg" alt="Daniel Kiss" />
                </div>
              </div>
            </main>

            <footer
              className="hero-footer"
              style={{
                opacity: 1 - exitFooter,
                transform: `translate3d(0, ${exitFooter * 24}px, 0)`,
              }}
            >
              <a href="#skills" className="hero-scroll">
                ↓ KEEP DIGGING
              </a>

              <div className="hero-footer-line" aria-hidden="true">
                <svg viewBox="0 0 600 24" preserveAspectRatio="none">
                  <path
                    d="M4 13 C120 10, 290 15, 596 11"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M140 16 C260 14, 380 12, 480 14"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.55"
                  />
                </svg>
              </div>

              <div className="hero-socials">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    className="hero-social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.name} <span>↗</span>
                  </a>
                ))}
              </div>
            </footer>
          </div>
        </div>

        {/* Scroll-reveal sub-state inside #introduce */}
        <div
          className={`hero-stage-reveal ${progress > 0.35 ? "is-active" : ""}`}
          aria-hidden={progress < 0.25}
        >
          <h2 className="hero-reveal-title">
            <span className="hero-reveal-line cream">
              {revealLine1.map((word, idx) => renderRevealWord(word, idx, 0))}
            </span>
            <span className="hero-reveal-line red">
              {revealLine2.map((word, idx) =>
                renderRevealWord(word, idx, revealLine1.length),
              )}
            </span>
          </h2>

          <svg
            className="hero-reveal-underline"
            viewBox="0 0 600 24"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{
              opacity: remap(progress, 0.4, 0.52, 0, 1),
              clipPath: `inset(0 ${100 - underlineWipe}% 0 0)`,
            }}
          >
            <path
              d="M4 13 C150 10, 380 15, 596 11"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
              fill="none"
            />
          </svg>

          <p
            className="hero-reveal-sub"
            style={{
              opacity: remap(progress, 0.46, 0.6, 0, 1),
              clipPath: `inset(0 ${100 - subWipe}% 0 0)`,
            }}
          >
            THEMES ON WORDPRESS.ORG SINCE 2015 — THE SOURCE IS PUBLIC.
          </p>

          <div className="hero-reveal-stats">
            <span
              className="hero-reveal-arrow"
              aria-hidden="true"
              style={{
                opacity: arrowIn,
                transform: `translate3d(${(1 - arrowIn) * -18}px, 0, 0)`,
              }}
            >
              ↗
            </span>

            <div
              className="hero-reveal-stat"
              style={{
                opacity: stat1In,
                transform: `translate3d(0, ${(1 - stat1In) * 24}px, 0)`,
              }}
            >
              <span className="hero-reveal-stat-num">14+</span>
              <span className="hero-reveal-stat-label">
                YEARS
                <br />
                WEB
              </span>
            </div>

            <div
              className="hero-reveal-stat"
              style={{
                opacity: stat2In,
                transform: `translate3d(0, ${(1 - stat2In) * 24}px, 0)`,
              }}
            >
              <span className="hero-reveal-stat-num">500+</span>
              <span className="hero-reveal-stat-label">
                TEMPLATES
                <br />
                ELEMENTOR
              </span>
            </div>

            <div
              className="hero-reveal-stat"
              style={{
                opacity: stat3In,
                transform: `translate3d(0, ${(1 - stat3In) * 24}px, 0)`,
              }}
            >
              <span className="hero-reveal-stat-num">200+</span>
              <span className="hero-reveal-stat-label">
                THEMES
                <br />
                WORDPRESS
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
