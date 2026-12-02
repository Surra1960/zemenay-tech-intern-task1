import { useEffect, useRef, useState } from "react";
import { getStickyProgress, lerp, smoothstep } from "../utils/scrollMath";
import "../styles/works.css";

const stripProjects = [
  { id: 5, name: "Prakata", image: "/assets/projects/project-05.webp" },
  { id: 6, name: "Tripti", image: "/assets/projects/project-06.webp" },
  { id: 7, name: "Sugupta", image: "/assets/projects/project-07.webp" },
  { id: 8, name: "Kripa", image: "/assets/projects/project-08.webp" },
  { id: 9, name: "Ekantika", image: "/assets/projects/project-09.webp" },
  { id: 10, name: "Gamana", image: "/assets/projects/project-10.webp" },
];

const showcaseSlides = [
  {
    number: "01",
    caption: "WPKOI.THEMES — 181 THEMES & PLUGINS",
    image: "/assets/projects/project-01.webp",
    video: "/assets/videos/showcase-01.mp4",
  },
  {
    number: "02",
    caption: "WEBGL EFFECTS. WITHOUT CODE. WPKOI.THEMES",
    image: "/assets/projects/project-02.webp",
    video: "/assets/videos/showcase-02.mp4",
  },
  {
    number: "03",
    caption: "THEMES BY CATEGORIES — 001 NEXUS / COLOR / 002 DARK",
    image: "/assets/projects/project-03.webp",
    video: "/assets/videos/showcase-01.mp4",
  },
  {
    number: "04",
    caption: "ARVA / ABHEDA / EKANTIKA / MOMENTUM / SATTVA",
    image: "/assets/projects/project-04.webp",
    video: "/assets/videos/showcase-02.mp4",
  },
  {
    number: "05",
    caption: "500+ TEMPLATES FOR ELEMENTOR & GUTENBERG",
    image: "/assets/projects/project-05.webp",
    video: "/assets/videos/showcase-01.mp4",
  },
];

const timeline = [
  {
    from: "2022",
    to: "NOW",
    company: "WWWOWS.COM",
    role: "WORDPRESS BLOCK THEME DEVELOPER",
  },
  {
    from: "2015",
    to: "2017",
    company: "WEBZAKT",
    role: "WORDPRESS THEME DEVELOPER",
  },
  {
    from: "2012",
    to: "2019",
    company: "FREELANCE WORKS",
    role: "WEB DEVELOPMENT & CLIENT PROJECTS",
  },
  {
    from: "2009",
    to: "2012",
    company: "FILMMAKER",
    role: "VIDEO EDITING",
  },
];

function Experience() {
  const track1Ref = useRef(null);
  const track2Ref = useRef(null);
  const strip1Ref = useRef(null);
  const strip1ViewportRef = useRef(null);
  const showcaseStripRef = useRef(null);
  const showcaseViewportRef = useRef(null);

  const [p1, setP1] = useState(0);
  const [p2, setP2] = useState(0);
  const [maxStrip1Scroll, setMaxStrip1Scroll] = useState(720);
  const [maxShowcaseScroll, setMaxShowcaseScroll] = useState(1200);

  useEffect(() => {
    let rafId = null;

    const updateBounds = () => {
      if (strip1Ref.current && strip1ViewportRef.current) {
        setMaxStrip1Scroll(
          Math.max(
            320,
            strip1Ref.current.scrollWidth - strip1ViewportRef.current.clientWidth + 120,
          ),
        );
      }
      if (showcaseStripRef.current && showcaseViewportRef.current) {
        setMaxShowcaseScroll(
          Math.max(
            400,
            showcaseStripRef.current.scrollWidth -
              showcaseViewportRef.current.clientWidth,
          ),
        );
      }
    };

    const updateScroll = () => {
      rafId = null;
      setP1(getStickyProgress(track1Ref.current));
      setP2(getStickyProgress(track2Ref.current));
    };

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(updateScroll);
    };

    const onResize = () => {
      updateBounds();
      onScroll();
    };

    updateBounds();
    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Track 1 sub-stage math:
  // 0.00 -> 0.45: "MADE SOME. BROKE SOME..." horizontal strip slides & scales out
  // 0.48 -> 1.00: "WPKOI / THIS ONE GOT SERIOUS." reveals
  const stripX = lerp(40, -maxStrip1Scroll, smoothstep(0.0, 0.46, p1));
  const stage1Fade = 1 - smoothstep(0.36, 0.52, p1);
  const stage1Scale = lerp(1, 0.94, smoothstep(0.32, 0.5, p1));
  const stage1Tilt = lerp(0, 2.2, smoothstep(0.32, 0.5, p1));

  const stage2Fade = smoothstep(0.46, 0.64, p1);
  const wpkoiLineWipe = smoothstep(0.52, 0.76, p1) * 100;
  const stage2Y = lerp(28, 0, smoothstep(0.46, 0.68, p1));

  // Track 2 showcase carousel math:
  const activeSlideIndex = Math.min(
    showcaseSlides.length - 1,
    Math.max(0, Math.round(p2 * (showcaseSlides.length - 1))),
  );
  const currentSlide = showcaseSlides[activeSlideIndex];
  const showcaseX = -p2 * maxShowcaseScroll;

  const scrollToSlide = (targetIndex) => {
    const el = track2Ref.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(showcaseSlides.length - 1, targetIndex));
    const vh = window.innerHeight || 900;
    const scrollable = Math.max(1, el.offsetHeight - vh);
    const trackTop = el.getBoundingClientRect().top + window.scrollY;
    const targetRatio = clamped / (showcaseSlides.length - 1);
    window.scrollTo({
      top: trackTop + scrollable * targetRatio,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="works"
      aria-label="Works and Experience"
      className="works-section"
    >
      {/* STICKY TRACK 1: MADE SOME. BROKE SOME... -> WPKOI */}
      <div ref={track1Ref} className="works-track-1">
        <div className="works-sticky-1">
          {/* Layer A */}
          <div
            className="works-layer"
            style={{
              opacity: stage1Fade,
              transform: `scale(${stage1Scale})`,
              pointerEvents: stage1Fade > 0.2 ? "auto" : "none",
            }}
          >
            <h2 className="works-heading boil-subtle">
              MADE SOME.{" "}
              <span className="works-heading-accent">
                BROKE SOME...
                <svg
                  viewBox="0 0 210 8"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 5 C65 2, 145 7, 208 3"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
            </h2>

            <div ref={strip1ViewportRef} className="works-strip-viewport">
              <div
                ref={strip1Ref}
                className="works-strip-track"
                style={{
                  transform: `translate3d(${stripX}px, 0, 0)`,
                }}
              >
                {stripProjects.map((project) => (
                  <div key={project.id} className="works-strip-card">
                    <img src={project.image} alt={project.name} />
                  </div>
                ))}
              </div>
            </div>

            <div
              className="works-downloads-row"
              style={{
                transform: `rotate(${stage1Tilt}deg)`,
              }}
            >
              <h3 className="works-downloads-heading">
                AND SOMEHOW,{" "}
                <span className="works-heading-accent">
                  1M+ DOWNLOADS
                  <svg
                    viewBox="0 0 210 8"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 5 C70 2, 140 6, 208 3"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </span>
              </h3>

              <p className="works-downloads-sub">
                DESIGNED. CODED. SHIPPED. BY ME.
              </p>

              <a
                href="https://wpkoi.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="works-wpkoi-mini"
              >
                WPKOI ↗
              </a>
            </div>
          </div>

          {/* Layer B: WPKOI Hero */}
          <div
            className="works-layer wpkoi-hero"
            style={{
              opacity: stage2Fade,
              transform: `translate3d(0, ${stage2Y}px, 0)`,
              pointerEvents: stage2Fade > 0.2 ? "auto" : "none",
            }}
          >
            <div className="wpkoi-title-row">
              <span className="wpkoi-arrow" aria-hidden="true">
                ↗
              </span>
              <h2 className="wpkoi-mega">
                WPKOI
                <svg
                  viewBox="0 0 360 18"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  style={{
                    clipPath: `inset(0 ${100 - wpkoiLineWipe}% 0 0)`,
                  }}
                >
                  <path
                    d="M4 11 C95 7, 250 13, 356 8"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </h2>
            </div>

            <div className="wpkoi-serious-row">
              <h3 className="wpkoi-serious-title">THIS ONE GOT SERIOUS.</h3>
              <p className="wpkoi-serious-sub">BUILT SOLO. USED WORLDWIDE.</p>
            </div>

            <div className="wpkoi-stats-row">
              <div className="wpkoi-stats-group">
                <div className="wpkoi-stat-item">
                  <span className="wpkoi-stat-label">FOUNDED</span>
                  <p className="wpkoi-stat-value">AUG 2018</p>
                </div>
                <div className="wpkoi-stat-item">
                  <span className="wpkoi-stat-label muted">CUSTOMERS</span>
                  <p className="wpkoi-stat-value">WORLDWIDE</p>
                </div>
                <div className="wpkoi-stat-item">
                  <span className="wpkoi-stat-label muted">BUILT FOR</span>
                  <p className="wpkoi-stat-value">WORDPRESS</p>
                </div>
              </div>

              <a href="#showcase" className="wpkoi-showcase-link">
                SHOWCASE ↓
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* STICKY TRACK 2: SCROLL-DRIVEN HORIZONTAL SHOWCASE CAROUSEL */}
      <div ref={track2Ref} id="showcase" className="works-track-2">
        <div className="works-sticky-2">
          <div className="showcase-header">
            <div>
              <p className="showcase-kicker">
                WPKOI / 2018 → <span>NOW</span>
              </p>
              <h3 className="showcase-title">
                IT TOOK <span>MY TIME.</span>
              </h3>
            </div>

            <a
              href="https://wpkoi.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="oval-cta"
            >
              ENTER WPKOI ↗
              <svg
                viewBox="0 0 240 64"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <ellipse
                  cx="120"
                  cy="32"
                  rx="114"
                  ry="26"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  transform="rotate(-1.5 120 32)"
                />
              </svg>
            </a>
          </div>

          <div className="showcase-carousel-shell">
            <div className="showcase-counter-col">
              <div className="showcase-counter">
                <span>{currentSlide.number}</span> / 05
              </div>

              <div className="showcase-scroll-hint">SCROLL →</div>
            </div>

            <div>
              <div ref={showcaseViewportRef} className="showcase-stage-viewport">
                <div
                  ref={showcaseStripRef}
                  className="showcase-cards-strip"
                  style={{
                    transform: `translate3d(${showcaseX}px, 0, 0)`,
                  }}
                >
                  {showcaseSlides.map((slide, idx) => (
                    <article
                      key={slide.number}
                      className={`showcase-slide-card ${
                        idx === activeSlideIndex ? "is-active" : ""
                      }`}
                      onClick={() => scrollToSlide(idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          scrollToSlide(idx);
                        }
                      }}
                      aria-label={`View slide ${slide.number}`}
                    >
                      <span className="showcase-card-badge">{slide.number}</span>
                      <img
                        src={slide.image}
                        alt={`WPKOI showcase ${slide.number}`}
                      />
                      <video
                        className="showcase-slide-video"
                        src={slide.video}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                      />
                    </article>
                  ))}
                </div>
              </div>

              <div className="showcase-controls">
                <button
                  type="button"
                  className="showcase-nav-btn"
                  onClick={() => scrollToSlide(activeSlideIndex - 1)}
                  aria-label="Previous slide"
                >
                  ← PREVIOUS
                </button>

                <span>{currentSlide.caption}</span>

                <button
                  type="button"
                  className="showcase-nav-btn"
                  onClick={() => scrollToSlide(activeSlideIndex + 1)}
                  aria-label="Next slide"
                >
                  NEXT →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CAREER HISTORY TIMELINE */}
      <div id="career-history" className="timeline-row">
        <div className="timeline-grid">
          {timeline.map((item) => (
            <article key={item.company}>
              <p className="timeline-item-period">
                {item.from} <span>→</span> {item.to}
              </p>
              <h3 className="timeline-item-company">{item.company}</h3>
              <p className="timeline-item-role">{item.role}</p>
            </article>
          ))}
        </div>

        <a
          href="https://www.linkedin.com/in/danielkiss-web-development/"
          target="_blank"
          rel="noopener noreferrer"
          className="oval-cta"
          aria-label="View full experience"
        >
          VIEW FULL EXPERIENCE ↗
          <svg
            viewBox="0 0 280 54"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <ellipse
              cx="140"
              cy="27"
              rx="134"
              ry="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              transform="rotate(-1 140 27)"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}

export default Experience;
