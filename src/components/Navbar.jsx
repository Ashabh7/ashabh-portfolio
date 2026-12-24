import { useEffect, useState } from "react";

import "./Navbar.css";
import PillNav from "./animations/PillNav";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Certifications", href: "#certifications" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    let ticking = false;

    const updateActiveSection = () => {
      const activationPoint = window.innerHeight * 0.35;

      let currentSection = "#home";

      navItems.forEach(({ href }) => {
        const section = document.querySelector(href);

        if (!section) return;

        const rect = section.getBoundingClientRect();

        if (rect.top <= activationPoint) {
          currentSection = href;
        }
      });

      setActiveHref((current) =>
        current === currentSection ? current : currentSection
      );

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveSection);
        ticking = true;
      }
    };

    updateActiveSection();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <header className="topbar">
      <PillNav
        logo={null}
        logoAlt="ASHABH"
        items={navItems}
        activeHref={activeHref}
        itemStyle="pill"
        hoverEffect="fill"
        indicator="dot"
        layout="split"
        surface="glass"
        size="md"
        bounce={0.3}
        stretch={0.5}
        collapse="auto"
        intro
      />
    </header>
  );
}

export default Navbar;
