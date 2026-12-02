import { useEffect, useState } from "react";
import "../styles/preloader.css";
const projectImages = [
  {
    src: "/assets/projects/project-01.webp",
    threshold: 6,
    dx: -24,
    dy: 12,
    rotate: -8,
  },
  {
    src: "/assets/projects/project-02.webp",
    threshold: 15,
    dx: -12,
    dy: -8,
    rotate: 6,
  },
  {
    src: "/assets/projects/project-03.webp",
    threshold: 24,
    dx: 8,
    dy: 10,
    rotate: -5,
  },
  {
    src: "/assets/projects/project-04.webp",
    threshold: 34,
    dx: 18,
    dy: -14,
    rotate: 8,
  },
  {
    src: "/assets/projects/project-05.webp",
    threshold: 44,
    dx: -18,
    dy: 20,
    rotate: -6,
  },
  {
    src: "/assets/projects/project-06.webp",
    threshold: 54,
    dx: 12,
    dy: -22,
    rotate: 5,
  },
  {
    src: "/assets/projects/project-07.webp",
    threshold: 64,
    dx: -8,
    dy: 14,
    rotate: -4,
  },
  {
    src: "/assets/projects/project-08.webp",
    threshold: 74,
    dx: 20,
    dy: -10,
    rotate: 7,
  },
  {
    src: "/assets/projects/project-09.webp",
    threshold: 84,
    dx: -14,
    dy: 8,
    rotate: -3,
  },
  {
    src: "/assets/projects/project-10.webp",
    threshold: 94,
    dx: 5,
    dy: -5,
    rotate: 3,
  },
];

function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("loading");

  useEffect(() => {
    let animationFrame;
    let startTime = null;
    let clearingTimer;
    let liftingTimer;
    let completeTimer;

    const duration = 2200;

    function animate(timestamp) {
      if (startTime === null) {
        startTime = timestamp;
      }

      const elapsed = timestamp - startTime;
      const progressRatio = Math.min(1, elapsed / duration);

      const easedProgress = Math.min(
        100,
        Math.round(100 * (1 - Math.pow(1 - progressRatio, 2.2))),
      );

      setProgress(easedProgress);

      if (progressRatio < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        clearingTimer = setTimeout(() => {
          setPhase("clearing");
        }, 260);

        liftingTimer = setTimeout(() => {
          setPhase("lifting");
        }, 460);

        completeTimer = setTimeout(() => {
          onComplete?.();
        }, 1220);
      }
    }

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
      clearTimeout(clearingTimer);
      clearTimeout(liftingTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`preloader preloader-${phase}`}
      aria-label="Loading website"
    >
      {/* Top-left branding */}
      <div className="preloader-brand">
        <span className="preloader-brand-square" />
        <span>DANIEL KISS</span>
      </div>

      {/* Project image stack */}
      <div className="preloader-projects">
        {projectImages.map((image, index) => {
          const visible = progress >= image.threshold;

          return (
            <img
              key={image.src}
              src={image.src}
              alt=""
              className="preloader-project-image"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible
                  ? `translate(${image.dx}px, ${image.dy}px) rotate(${image.rotate}deg)`
                  : "translate(0, 25px) scale(0.9)",
                zIndex: index + 1,
              }}
            />
          );
        })}
      </div>

      {/* Percentage counter */}
      <div className="preloader-counter">
        {String(progress).padStart(3, "0")}
      </div>

      {/* Bottom progress indicator */}
      <div className="preloader-progress">
        {Array.from({ length: 73 }, (_, index) => (
          <span key={index} className="preloader-tick" />
        ))}

        <span
          className="preloader-indicator"
          style={{ left: `${progress}%` }}
        />
      </div>
    </div>
  );
}

export default Preloader;
