import { useEffect, useRef, useState } from "react";
import { getRevealProgress, lerp, smoothstep } from "../utils/scrollMath";
import "../styles/contact.css";

const email = "info@danielkiss.hu";

const projectCards = [
  { id: 1, name: "Kalpita", image: "/assets/projects/project-01.webp", ox: -140, oy: -110, rot: -12 },
  { id: 2, name: "Hrasva", image: "/assets/projects/project-02.webp", ox: -80, oy: -130, rot: 9 },
  { id: 3, name: "Madhura", image: "/assets/projects/project-03.webp", ox: 15, oy: -120, rot: -6 },
  { id: 4, name: "Pluta", image: "/assets/projects/project-04.webp", ox: 110, oy: -95, rot: 14 },
  { id: 5, name: "Prakata", image: "/assets/projects/project-05.webp", ox: 220, oy: -115, rot: -10 },
  { id: 6, name: "Tripti", image: "/assets/projects/project-06.webp", ox: -190, oy: 10, rot: 11 },
  { id: 7, name: "Sugupta", image: "/assets/projects/project-07.webp", ox: -95, oy: 25, rot: -14 },
  { id: 8, name: "Kripa", image: "/assets/projects/project-08.webp", ox: 20, oy: -20, rot: 8 },
  { id: 9, name: "Ekantika", image: "/assets/projects/project-09.webp", ox: 130, oy: 15, rot: -9 },
  { id: 10, name: "Gamana", image: "/assets/projects/project-10.webp", ox: 245, oy: -10, rot: 16 },
  { id: 11, name: "Kalpita II", image: "/assets/projects/project-01.webp", ox: -150, oy: 120, rot: -11 },
  { id: 12, name: "Hrasva II", image: "/assets/projects/project-02.webp", ox: -60, oy: 135, rot: 12 },
  { id: 13, name: "Madhura II", image: "/assets/projects/project-03.webp", ox: 35, oy: 115, rot: -8 },
  { id: 14, name: "Pluta II", image: "/assets/projects/project-04.webp", ox: 140, oy: 140, rot: 10 },
  { id: 15, name: "Prakata II", image: "/assets/projects/project-05.webp", ox: 210, oy: 105, rot: -13 },
];

function Contact() {
  const trackRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [assembly, setAssembly] = useState(0);
  const [dragMap, setDragMap] = useState({});
  const activeDragRef = useRef(null);
  const topZRef = useRef(10);

  useEffect(() => {
    let rafId = null;

    const update = () => {
      rafId = null;
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // 0 while track top is at viewport bottom, 1 once scrolled ~55% through sticky range
      const entryP = getRevealProgress(el, 0.95, 0.15);
      const stickyExtra = Math.max(0, -rect.top) / Math.max(1, (el.offsetHeight - vh) * 0.42);
      const combined = Math.min(1, entryP * 0.45 + stickyExtra * 0.55);
      setAssembly(combined);
    };

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(update);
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

  const handleCardPointerDown = (cardId, event) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    topZRef.current += 1;
    const existing = dragMap[cardId] || { x: 0, y: 0, rot: 0, z: 1 };
    activeDragRef.current = {
      id: cardId,
      startX: event.clientX,
      startY: event.clientY,
      origX: existing.x,
      origY: existing.y,
      z: topZRef.current,
    };
    setDragMap((prev) => ({
      ...prev,
      [cardId]: { ...existing, z: topZRef.current, dragging: true },
    }));
  };

  const handleCardPointerMove = (cardId, event) => {
    const drag = activeDragRef.current;
    if (!drag || drag.id !== cardId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    const tilt = Math.max(-10, Math.min(10, dx * 0.04));
    setDragMap((prev) => ({
      ...prev,
      [cardId]: {
        x: drag.origX + dx,
        y: drag.origY + dy,
        rot: tilt,
        z: drag.z,
        dragging: true,
      },
    }));
  };

  const handleCardPointerUp = (cardId) => {
    if (activeDragRef.current?.id === cardId) {
      activeDragRef.current = null;
      setDragMap((prev) => {
        const cur = prev[cardId];
        if (!cur) return prev;
        return { ...prev, [cardId]: { ...cur, dragging: false } };
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Unable to copy email:", error);
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const ctaReveal = smoothstep(0.32, 0.78, assembly);

  return (
    <section id="contact" aria-label="Contact" className="contact-section">
      <header className="contact-top-header">
        <h2 className="contact-heading boil-subtle">
          SO... WOULD YOU MAKE
          <span>SOMETHING WEIRD TOGETHER?</span>
        </h2>
      </header>

      <div ref={trackRef} className="contact-sticky-track">
        <div className="contact-sticky-stage">
          <div className="contact-grid">
            {projectCards.map((card, idx) => {
              const stagger = (idx % 5) * 0.04 + Math.floor(idx / 5) * 0.05;
              const t = smoothstep(stagger, Math.min(1, stagger + 0.65), assembly);
              const scatterX = lerp(card.ox, 0, t);
              const scatterY = lerp(card.oy, 0, t);
              const scatterRot = lerp(card.rot, 0, t);
              const scale = lerp(0.86, 1, t);
              const opacity = lerp(0.08, 0.88, t);

              const dragged = dragMap[card.id];
              const totalX = scatterX + (dragged?.x || 0);
              const totalY = scatterY + (dragged?.y || 0);
              const totalRot = scatterRot + (dragged?.rot || 0);

              return (
                <article
                  key={card.id}
                  className={`contact-card ${dragged?.dragging ? "is-dragging" : ""}`}
                  style={{
                    opacity,
                    zIndex: dragged?.z || 1,
                    transform: `translate3d(${totalX}px, ${totalY}px, 0) rotate(${totalRot}deg) scale(${scale})`,
                  }}
                  onPointerDown={(e) => handleCardPointerDown(card.id, e)}
                  onPointerMove={(e) => handleCardPointerMove(card.id, e)}
                  onPointerUp={() => handleCardPointerUp(card.id)}
                  onPointerCancel={() => handleCardPointerUp(card.id)}
                >
                  <img src={card.image} alt={card.name} />
                </article>
              );
            })}
          </div>

          <div
            className="contact-vignette"
            aria-hidden="true"
            style={{ opacity: smoothstep(0.15, 0.65, assembly) }}
          />

          <div
            className="contact-center-cta"
            style={{
              opacity: ctaReveal,
              transform: `translate3d(0, ${(1 - ctaReveal) * 28}px, 0) scale(${lerp(0.95, 1, ctaReveal)})`,
            }}
          >
            <h3 className="contact-bug-title">
              <span className="contact-bug-accent">
                BUG ME
                <svg
                  viewBox="0 0 180 8"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 5 C60 2, 120 6, 178 3"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>{" "}
              WITH YOUR IDEA
            </h3>

            <button
              type="button"
              className="contact-email-btn"
              onClick={handleCopyEmail}
            >
              {copied ? `${email} — COPIED!` : email}
            </button>

            <p className="contact-availability">
              AVAILABLE FOR SELECTED PROJECTS
            </p>
          </div>

          <div className="contact-bottom-bar">
            <p className="contact-drag-hint">DRAG ME ↗</p>

            <button
              type="button"
              className="contact-scroll-top"
              onClick={handleScrollToTop}
            >
              SCROLL TO TOP
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
