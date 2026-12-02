import { useEffect, useState } from "react";
import "../styles/frame.css";

const topTicks = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1200, 1300];
const leftOffsets = [100, 200, 300, 400, 500, 600];

function FrameOverlay({ activeSection = "INTRODUCE", scrollPercent = 1 }) {
  const [coords, setCoords] = useState({ x: 760, y: 361, px: 52, py: 40 });
  const [scrollBase, setScrollBase] = useState(0);

  useEffect(() => {
    const handleMouseMove = (event) => {
      const { clientX, clientY } = event;
      const vw = window.innerWidth || 1440;
      const vh = window.innerHeight || 900;
      const px = Math.max(2, Math.min(98, (clientX / vw) * 100));
      const py = Math.max(2, Math.min(98, (clientY / vh) * 100));

      document.documentElement.style.setProperty("--mouse-x", `${clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${clientY}px`);

      setCoords({
        x: Math.round(clientX),
        y: Math.round(clientY),
        px,
        py,
      });
    };

    const handleScroll = () => {
      setScrollBase(Math.round(window.scrollY));
    };

    handleScroll();
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const pad4 = (n) => String(n).padStart(4, "0");
  const pad3 = (n) => String(n).padStart(3, "0");

  return (
    <>
      <video
        className="noise-video-overlay"
        src="/assets/videos/noise.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="noise-overlay" aria-hidden="true" />

      <div className="tech-frame" aria-hidden="true">
        <span className="tech-corner tech-corner-tl">+</span>
        <span className="tech-corner tech-corner-tr">+</span>
        <span className="tech-corner tech-corner-bl">+</span>
        <span className="tech-corner tech-corner-br">+</span>

        <div className="tech-ruler-top">
          {topTicks.map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>

        <div className="tech-ruler-left">
          {leftOffsets.map((offset) => (
            <span key={offset}>{scrollBase + offset}</span>
          ))}
        </div>

        <span className="tech-pointer-x" style={{ left: `${coords.px}%` }}>
          ▲
        </span>
        <span className="tech-pointer-y" style={{ top: `${coords.py}%` }}>
          ▶
        </span>
      </div>

      <div className="tech-readout" aria-hidden="true">
        <span>
          X:{pad4(coords.x)} Y:{pad4(coords.y)} P:{pad3(scrollPercent)}% S:{activeSection}
        </span>
      </div>
    </>
  );
}

export default FrameOverlay;
