import { useEffect, useState } from "react";

const navigation = [
  { number: "01", label: "INTRODUCE", href: "#introduce" },
  { number: "02", label: "SKILLS", href: "#skills" },
  { number: "03", label: "WORKS", href: "#works" },
  { number: "04", label: "AWARDS", href: "#awards" },
  { number: "05", label: "CONTACT", href: "#contact" },
];

const socialLinks = [
  {
    label: "LINKEDIN",
    href: "https://www.linkedin.com/in/danielkiss-web-development/",
  },
  {
    label: "WORDPRESS",
    href: "https://profiles.wordpress.org/wpkoithemes/",
  },
  {
    label: "BEHANCE",
    href: "https://www.behance.net/wpkoi",
  },
];

const changingWords = ["UNUSUAL", "WEIRD", "CHAOS"];

const firstLine = "MAKE IT WORK,";
const secondLine = "THEN MAKE IT WEIRD...";

const statistics = [
  {
    number: "14+",
    firstLabel: "YEARS",
    secondLabel: "WEB",
  },
  {
    number: "500+",
    firstLabel: "TEMPLATES",
    secondLabel: "ELEMENTOR",
  },
  {
    number: "200+",
    firstLabel: "THEMES",
    secondLabel: "WORDPRESS",
  },
];

function AnimatedText({ text, color = "light" }) {
  return (
    <span className={`hero-animated-text hero-text-${color}`}>
      {text.split("").map((character, index) => (
        <span key={`${character}-${index}`} className="hero-animated-letter">
          {character === " " ? "\u00A0" : character}
        </span>
      ))}
    </span>
  );
}

function Hero() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [language, setLanguage] = useState("HU");

  useEffect(() => {
    const section = document.getElementById("introduce");

    if (!section) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const scrollableDistance = section.offsetHeight - window.innerHeight;

      const progress = Math.min(1, Math.max(0, -rect.top / scrollableDistance));

      setScrollProgress(progress);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((current) => (current + 1) % changingWords.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const firstLayerStyle = {
    opacity: 1 - Math.min(1, scrollProgress * 2),
    visibility: scrollProgress < 0.5 ? "visible" : "hidden",
  };

  const secondLayerStyle = {
    opacity: Math.max(0, Math.min(1, (scrollProgress - 0.25) * 2)),
    visibility: scrollProgress > 0.25 ? "visible" : "hidden",
  };

  return (
    <section
      id="introduce"
      data-section-name="Introduce"
      className="hero-section"
    >
      <div className="hero-sticky">
        {/* FIRST HERO STATE */}
        <div className="hero-first-layer" style={firstLayerStyle}>
          <header className="hero-header">
            <div className="hero-brand">
              <div className="hero-brand-title">
                CODE / MOTION / {changingWords[wordIndex]}
              </div>

              <div className="hero-brand-subtitle">
                INDEX - PORTFOLIO / 2026
              </div>
            </div>

            <div className="hero-header-right">
              <nav className="hero-navigation">
                {navigation.map((item) => (
                  <a key={item.number} href={item.href}>
                    <span>{item.number}</span>
                    {item.label}
                  </a>
                ))}
              </nav>

              <button
                type="button"
                className="hero-language-button"
                onClick={() =>
                  setLanguage((current) => (current === "HU" ? "EN" : "HU"))
                }
              >
                {language}
              </button>
            </div>
          </header>

          <div className="hero-introduction">
            <div className="hero-intro-caption">
              <p>↙ I MAKE THE WEB MISBEHAVE</p>
            </div>

            <div className="hero-name-row">
              <h1 className="hero-name">
                <span>DANIEL</span>
                <span>KISS</span>
              </h1>

              <div className="hero-portrait">
                <img src="/assets/images/daniel.jpg" alt="Daniel Kiss" />
              </div>
            </div>

            <div className="hero-bottom-row">
              <a href="#skills" className="hero-keep-digging">
                ↓ KEEP DIGGING
              </a>

              <div className="hero-decoration">
                <svg viewBox="0 0 600 24" preserveAspectRatio="none">
                  <path
                    d="M4 17C145 11 380 7 596 11C490 15 210 18 18 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="hero-social-links">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* SECOND HERO STATE */}
        <div className="hero-second-layer" style={secondLayerStyle}>
          <div className="hero-second-content">
            <h2>
              <span>
                <AnimatedText text={firstLine} />
              </span>

              <span>
                <AnimatedText text={secondLine} color="accent" />
              </span>
            </h2>

            <div className="hero-second-decoration">
              <svg viewBox="0 0 600 22" preserveAspectRatio="none">
                <path
                  d="M3 15C160 10 410 7 597 10C480 14 195 17 14 19"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <p className="hero-second-description">
              THEMES ON WORDPRESS.ORG SINCE 2015 — THE SOURCE IS PUBLIC.
            </p>

            <div className="hero-statistics">
              <span className="hero-stat-arrow">↗</span>

              {statistics.map((statistic) => (
                <div className="hero-stat" key={statistic.number}>
                  <span>{statistic.number}</span>

                  <div>
                    <div>{statistic.firstLabel}</div>
                    <div>{statistic.secondLabel}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
