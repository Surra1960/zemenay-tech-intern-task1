import { useEffect, useRef, useState } from "react";
import { getRevealProgress, smoothstep } from "../utils/scrollMath";
import "../styles/skills.css";

const skills = [
  {
    number: "01",
    title: "CREATIVE & MOTION",
    tags: ["GSAP", "THREE.JS", "WEBGL", "MOTION", "HTML", "CSS"],
    dir: -1,
  },
  {
    number: "02",
    title: "WORDPRESS DEVELOPMENT",
    tags: [
      "WORDPRESS",
      "THEMES",
      "PLUGINS",
      "ELEMENTOR",
      "GUTENBERG",
      "WOOCOMMERCE",
    ],
    dir: 1,
  },
  {
    number: "03",
    title: "WEB DEVELOPMENT",
    tags: [
      "PHP",
      "JAVASCRIPT",
      "NPM",
      "PERFORMANCE",
      "RESPONSIVE DESIGN",
      "ACCESSIBILITY",
    ],
    dir: -1,
  },
  {
    number: "04",
    title: "DESIGN & PRODUCT",
    funNote: "THIS IS THE FUN PART! →",
    tags: ["UI / UX", "WEB DESIGN", "MOTION", "PRODUCT DEVELOPMENT"],
    dir: 1,
  },
];

function Skills() {
  const itemRefs = useRef([]);
  const [reveals, setReveals] = useState([1, 1, 0, 0]);

  useEffect(() => {
    let rafId = null;

    const update = () => {
      rafId = null;
      const next = skills.map((_, idx) => {
        const el = itemRefs.current[idx];
        return getRevealProgress(el, 0.98, 0.56);
      });
      setReveals(next);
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

  return (
    <section
      id="skills"
      aria-label="Skills"
      className="section-shell skills-section"
    >
      {skills.map((skill, idx) => {
        const p = smoothstep(0, 1, reveals[idx] ?? 1);
        const tagP = smoothstep(0.22, 1, reveals[idx] ?? 1);
        const shiftX = (1 - p) * 34 * skill.dir;

        return (
          <article
            key={skill.number}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            className="skill-item"
            style={{
              opacity: 0.12 + 0.88 * p,
              transform: `translate3d(${shiftX}px, 0, 0)`,
            }}
          >
            {skill.funNote && (
              <span
                className="skill-fun-note"
                style={{
                  opacity: tagP,
                  transform: `translate3d(${(1 - tagP) * -14}px, 0, 0) rotate(-2deg)`,
                }}
              >
                {skill.funNote}
              </span>
            )}

            <div className="skill-header-row">
              <span className="skill-number">{skill.number}</span>
              <h3 className="skill-title">{skill.title}</h3>
            </div>

            <ul className="skill-tags" style={{ opacity: 0.9 * tagP }}>
              {skill.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </article>
        );
      })}
    </section>
  );
}

export default Skills;
