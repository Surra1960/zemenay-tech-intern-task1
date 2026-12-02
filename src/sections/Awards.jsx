import { useEffect, useRef, useState } from "react";
import "../styles/awards.css";

const awards = [
  {
    id: 1,
    organization: "AWWWARDS",
    label: "AWWWARDS HONORABLE MENTION (DANIELKISS.HU)",
    project: "danielkiss.hu — Creative Development",
    title: "HONORABLE MENTION",
    date: "2026",
    url: "https://www.awwwards.com/",
    bg: "#D8BE3A",
    color: "#1D1D1D",
    accent: "#1D1D1D",
    type: "badge",
  },
  {
    id: 2,
    organization: "CSS DESIGN AWARDS",
    label: "CSSDA SPECIAL KUDOS (WPKOI)",
    project: "WPKoi WordPress Themes",
    title: "SPECIAL KUDOS",
    date: "23 JULY 2026",
    url: "https://www.cssdesignawards.com/sites/wpkoi-wordpress-themes/49813/",
    bg: "#DFDDD6",
    color: "#1D1D1D",
    accent: "#1D1D1D",
    type: "badge",
  },
  {
    id: 3,
    organization: "CSS DESIGN AWARDS",
    label: "CSSDA INNOVATION PUBLIC AWARD (WPKOI)",
    project: "WPKoi WordPress Themes",
    title: "INNOVATION",
    date: "23 JULY 2026",
    url: "https://www.cssdesignawards.com/sites/wpkoi-wordpress-themes/49813/",
    bg: "#C9C2B2",
    color: "#1D1D1D",
    accent: "#1D1D1D",
    type: "badge",
  },
  {
    id: 4,
    organization: "CSS DESIGN AWARDS",
    label: "CSSDA UI PUBLIC AWARD (WPKOI)",
    project: "WPKoi WordPress Themes",
    title: "BEST UI",
    date: "23 JULY 2026",
    url: "https://www.cssdesignawards.com/sites/wpkoi-wordpress-themes/49813/",
    bg: "#ECEAE4",
    color: "#1D1D1D",
    accent: "#1D1D1D",
    type: "badge",
  },
  {
    id: 5,
    organization: "CSS DESIGN AWARDS",
    label: "CSSDA UX PUBLIC AWARD (WPKOI)",
    project: "WPKoi WordPress Themes",
    title: "BEST UX",
    date: "23 JULY 2026",
    url: "https://www.cssdesignawards.com/sites/wpkoi-wordpress-themes/49813/",
    bg: "#D9D6CE",
    color: "#1D1D1D",
    accent: "#1D1D1D",
    type: "badge",
  },
  {
    id: 6,
    organization: "CSSWINNER",
    label: "CSSWINNER SOTD (DANIELKISS.HU)",
    project: "Daniel Kiss — Creative Development",
    title: "SITE OF THE DAY",
    date: "04 SEP 2026",
    url: "https://www.csswinner.com/details/daniel-kiss-creative-development/19398",
    bg: "#D9D6CE",
    color: "#1D1D1D",
    accent: "#CC2E28",
    type: "star",
  },
  {
    id: 7,
    organization: "CSSWINNER",
    label: "CSSWINNER STAR (TIRALECHAT.HU)",
    project: "Tira Le Chat",
    title: "CSSW STAR",
    date: "13 OCT 2026",
    url: "https://www.csswinner.com/details/tira-le-chat/19455",
    bg: "#ECEAE4",
    color: "#1D1D1D",
    accent: "#40A87A",
    type: "star",
  },
  {
    id: 8,
    organization: "DN — Design Nominees",
    label: "DESIGN NOMINEES SOTD (DANIELKISS.HU)",
    project: "Daniel Kiss / WPKoi WordPress Themes",
    title: "SITE OF THE DAY",
    date: "03 SEP 2026",
    url: "https://www.designnominees.com/sites/daniel-kiss-creative-web-development",
    bg: "#1D4AE8",
    color: "#FFFFFF",
    accent: "#FFFFFF",
    type: "badge",
  },
  {
    id: 9,
    organization: "DN — Design Nominees",
    label: "DESIGN NOMINEES TOTD (HRASVA)",
    project: "Hrasva Theme / WPKoi Collection",
    title: "THEME OF THE DAY",
    date: "2026",
    url: "https://www.designnominees.com/themes/hrasva-wpkoi-wordpress-theme",
    bg: "#1D2C5E",
    color: "#FFFFFF",
    accent: "#FFFFFF",
    type: "badge",
  },
  {
    id: 10,
    organization: "DN — Design Nominees",
    label: "DESIGN NOMINEES TOTD (LOVEBIRD)",
    project: "Lovebird Theme / WordPress Block Theme",
    title: "THEME OF THE DAY",
    date: "2026",
    url: "https://www.designnominees.com/themes/lovebird",
    bg: "#172042",
    color: "#9DB5FF",
    accent: "#9DB5FF",
    type: "badge",
  },
  {
    id: 11,
    organization: "CSS NECTAR",
    label: "CSS NECTAR SOTD (WPKOI)",
    project: "WPKoi Themes / Daniel Kiss",
    title: "SITE OF THE DAY",
    date: "2026",
    url: "https://cssnectar.com/css-gallery-inspiration/wpkoi-wordpress-themes/",
    bg: "#1D1D1D",
    color: "#EAE6DF",
    accent: "#FF2E17",
    type: "badge",
  },
];

// 17 slots spaced evenly around 360° (~21.18° apart) for continuous seamless arc rotation
const arcSlots = [...awards, ...awards.slice(0, 6)];
const STEP_DEG = 360 / arcSlots.length;

function wrapAngle(deg) {
  let a = ((deg + 180) % 360 + 360) % 360 - 180;
  return a;
}

function Awards() {
  const [hoveredId, setHoveredId] = useState(8);
  const [spinDeg, setSpinDeg] = useState(147);
  const isPausedRef = useRef(false);

  useEffect(() => {
    let rafId;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!isPausedRef.current) {
        setSpinDeg((prev) => (prev + dt * 14) % 360);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section
      id="awards"
      aria-label="Awards"
      className="section-shell awards-section"
    >
      <header className="awards-header">
        <h2 className="awards-heading">
          I WANTED TO KNOW{" "}
          <span className="awards-heading-accent">
            HOW FAR...
            <svg viewBox="0 0 180 8" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M2 5 C60 2, 120 7, 178 3"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </span>
        </h2>

        <div className="awards-worth-row">
          <span className="awards-worth">→ WORTH THE TRY</span>
        </div>

        <h3 className="awards-sub">SELECTED RECOGNITIONS</h3>
      </header>

      <ul className="awards-list">
        {awards.map((award) => (
          <li key={award.id}>
            <a
              href={award.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`awards-list-link ${
                hoveredId === award.id ? "is-active" : ""
              }`}
              onMouseEnter={() => setHoveredId(award.id)}
            >
              {award.label}
            </a>
          </li>
        ))}
      </ul>

      <div
        className="awards-arc-viewport"
        onMouseEnter={() => {
          isPausedRef.current = true;
        }}
        onMouseLeave={() => {
          isPausedRef.current = false;
        }}
      >
        {arcSlots.map((card, index) => {
          const angle = wrapAngle(index * STEP_DEG - spinDeg);
          const absAngle = Math.abs(angle);

          if (absAngle > 95) {
            return null;
          }

          const rad = (angle * Math.PI) / 180;
          const x = Math.sin(rad) * 560;
          const y = (1 - Math.cos(rad)) * 390;
          const scale = 1.0 - Math.min(1, absAngle / 85) * 0.08;
          const zIndex = Math.max(1, Math.round(50 - absAngle * 0.45));
          const opacity =
            absAngle > 45 ? Math.max(0, 1 - (absAngle - 45) / 42) : 1;

          return (
            <a
              key={`${card.id}-${index}`}
              href={card.url}
              target="_blank"
              rel="noopener noreferrer"
              className="award-arc-card"
              style={{
                backgroundColor: card.bg,
                color: card.color,
                zIndex,
                opacity,
                transform: `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg) scale(${scale})`,
              }}
              onMouseEnter={() => setHoveredId(card.id)}
            >
              <div className="award-card-top">
                <span>{card.organization}</span>
              </div>

              <div className="award-card-center">
                {card.type === "star" ? (
                  <div
                    className="award-card-star"
                    style={{
                      backgroundColor: card.accent,
                      color: "#FFFFFF",
                    }}
                  >
                    {card.title}
                  </div>
                ) : (
                  <div
                    className="award-card-badge"
                    style={{ color: card.accent }}
                  >
                    {card.title}
                  </div>
                )}
              </div>

              <div className="award-card-bottom">
                <strong>{card.date}</strong>
                <span>{card.project}</span>
              </div>
            </a>
          );
        })}
      </div>

      <div className="awards-footer-mark" aria-hidden="true">
        <span>AWARDS ↗</span>
      </div>
    </section>
  );
}

export default Awards;
