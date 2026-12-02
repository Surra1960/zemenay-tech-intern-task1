import { useState } from "react";
import "../styles/sidebar.css";

const navItems = [
  { number: "01", label: "INTRODUCE", href: "#introduce", id: "INTRODUCE" },
  { number: "02", label: "SKILLS", href: "#skills", id: "SKILLS" },
  { number: "03", label: "WORKS", href: "#works", id: "WORKS" },
  { number: "04", label: "AWARDS", href: "#awards", id: "AWARDS" },
  { number: "05", label: "CONTACT", href: "#contact", id: "CONTACT" },
];

function ProfileSidebar({
  visible,
  activeSection,
  tagline,
  lang,
  onToggleLang,
}) {
  const [copied, setCopied] = useState(false);
  const email = "info@danielkiss.hu";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const showShowcaseImage =
    activeSection === "WORKS" || activeSection === "AWARDS";

  return (
    <aside
      aria-label="Profile Sidebar"
      className={`profile-sidebar ${visible ? "is-visible" : ""}`}
    >
      <div>
        <h2 className="sidebar-name">
          DANIEL <span>KISS</span>
        </h2>
        <p className="sidebar-kicker">CODE / MOTION / {tagline}</p>

        <div className="sidebar-circles">
          <a
            href="https://www.linkedin.com/in/danielkiss-web-development/"
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-circle-link"
            aria-label="LinkedIn"
          >
            in
          </a>
          <a
            href="https://profiles.wordpress.org/wpkoithemes/"
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-circle-link"
            aria-label="WordPress"
          >
            W
          </a>
          <a
            href="https://www.behance.net/wpkoi"
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-circle-link"
            aria-label="Behance"
          >
            Bē
          </a>
          <a
            href="https://wpkoi.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-circle-link"
            aria-label="WPKoi"
          >
            ◉
          </a>
          <a
            href="https://www.pinterest.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-circle-link"
            aria-label="Pinterest"
          >
            P
          </a>
        </div>

        <p className="sidebar-bio">
          Frontend Developer | WordPress Developer
          <br />
          JavaScript, PHP, WebGL, GSAP, Three.js
        </p>

        <div className="sidebar-meta">
          <span>
            <span className="sidebar-meta-dot">●</span>
            BASED IN HUNGARY
          </span>
          <span>⊕ WORKING WORLDWIDE</span>
        </div>

        <nav className="sidebar-nav" aria-label="Sidebar navigation">
          {navItems.map((item) => (
            <a
              key={item.number}
              href={item.href}
              className={`sidebar-nav-link ${
                activeSection === item.id ? "active" : ""
              }`}
            >
              <span className="num">{item.number}</span>
              <span>{item.label}</span>
            </a>
          ))}
          <button
            type="button"
            className="sidebar-lang"
            onClick={onToggleLang}
            aria-label="Toggle language"
          >
            {lang}
          </button>
        </nav>
      </div>

      <div className="sidebar-preview-wrap">
        <div className="sidebar-preview-card">
          {!showShowcaseImage && (
            <span className="sidebar-preview-label">PORTRAIT / 01</span>
          )}
          <img
            src={
              showShowcaseImage
                ? "/assets/images/side-1.jpg"
                : "/assets/images/daniel.jpg"
            }
            alt={showShowcaseImage ? "WPKoi Themes Showcase" : "Daniel Kiss"}
          />
        </div>

        <button
          type="button"
          className="sidebar-email-btn"
          onClick={handleCopy}
        >
          <span>{copied ? `${email} — COPIED!` : email}</span>
          <span className="sidebar-email-icon" aria-hidden="true">
            ✉
          </span>
        </button>
      </div>
    </aside>
  );
}

export default ProfileSidebar;
