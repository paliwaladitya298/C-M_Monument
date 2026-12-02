import React, { useEffect, useState } from "react";
import logo from "../assets/logo.png";

const links = [
  ["Home", "home", "#home"],
  ["About", "about", "#about"],
  ["Gallery", "gallery", "#gallery"],
  ["Services", "services", "/#services"],
  ["Contact", "contact", "/#contact"],
];

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export default function Navbar({ activePage = "home" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(activePage);

  useEffect(() => {
    if (activePage !== "home") return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting);
        if (visibleSection) setCurrentPage(visibleSection.target.id);
      },
      { threshold: 0.35 },
    );
    ["home", "about"].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [activePage]);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a className="navbar-brand" href="/" aria-label="C and M Monument Company home">
          <img className="navbar-logo" src={logo} alt="C &amp; M Monument Company" />
        </a>

        <button
          className="navbar-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-controls="main-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>

        <nav id="main-navigation" className={menuOpen ? "navbar-nav is-open" : "navbar-nav"} aria-label="Main navigation">
          {links.map(([label, target]) => {
            const href = target === "home" || target === "about"
              ? activePage === "about"
                ? target === "home" ? "/" : "#about"
                : `#${target}`
              : `/#${target}`;

            return (
            <a
              className={target === currentPage ? "navbar-link is-active" : "navbar-link"}
              href={href}
              key={target}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
            );
          })}
          <a className="navbar-quote" href="/#contact">
            Request a Quote <Arrow />
          </a>
        </nav>
      </div>
    </header>
  );
}
