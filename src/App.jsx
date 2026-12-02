import { useEffect, useState } from "react";
import Preloader from "./components/Preloader";
import WebGLBackground from "./components/WebGLBackground";
import FrameOverlay from "./components/FrameOverlay";
import ProfileSidebar from "./components/ProfileSidebar";
import Hero from "./sections/Hero";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Awards from "./sections/Awards";
import Contact from "./sections/Contact";

const rotatingTaglines = ["WEIRD", "CHAOS", "UNUSUAL", "WEBGL"];

function App() {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [lang, setLang] = useState("HU");
  const [activeSection, setActiveSection] = useState("INTRODUCE");
  const [scrollPercent, setScrollPercent] = useState(1);
  const [sidebarVisible, setSidebarVisible] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % rotatingTaglines.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let rafId = null;

    const handleScroll = () => {
      rafId = null;
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.max(1, Math.min(100, Math.round((scrollY / docHeight) * 100)))
          : 1;
      setScrollPercent(pct);

      const skillsEl = document.getElementById("skills");
      const worksEl = document.getElementById("works");
      const awardsEl = document.getElementById("awards");
      const contactEl = document.getElementById("contact");

      const vh = window.innerHeight || 900;
      const getTop = (el) =>
        el ? el.getBoundingClientRect().top + window.scrollY : Infinity;

      const skillsTop = getTop(skillsEl);
      const worksTop = getTop(worksEl);
      const awardsTop = getTop(awardsEl);
      const contactTop = getTop(contactEl);

      // Show right sidebar during hero reveal / middle sections, hide when contact enters
      setSidebarVisible(
        scrollY > vh * 0.6 && scrollY < contactTop - vh * 0.35,
      );

      const probe = scrollY + vh * 0.35;
      if (probe >= contactTop) {
        setActiveSection("CONTACT");
      } else if (probe >= awardsTop) {
        setActiveSection("AWARDS");
      } else if (probe >= worksTop) {
        setActiveSection("WORKS");
      } else if (probe >= skillsTop) {
        setActiveSection("SKILLS");
      } else {
        setActiveSection("INTRODUCE");
      }
    };

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(handleScroll);
    };

    handleScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const toggleLang = () => {
    setLang((prev) => (prev === "HU" ? "EN" : "HU"));
  };

  return (
    <>
      <Preloader />
      <WebGLBackground />
      <FrameOverlay
        activeSection={activeSection}
        scrollPercent={scrollPercent}
      />
      <ProfileSidebar
        visible={sidebarVisible}
        activeSection={activeSection}
        tagline={rotatingTaglines[taglineIndex]}
        lang={lang}
        onToggleLang={toggleLang}
      />

      <Hero
        tagline={rotatingTaglines[taglineIndex]}
        lang={lang}
        onToggleLang={toggleLang}
      />

      <main className="main-sections">
        <Skills />
        <Experience />
        <Awards />
      </main>

      <Contact />
    </>
  );
}

export default App;
