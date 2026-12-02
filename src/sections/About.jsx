import React, { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import "../styles/Navbar.css";
import "../styles/About.css";

const features = [
  {
    title: "OUR HERITAGE",
    description: "A trusted name in memorial craftsmanship.",
    icon: "laurel",
  },
  {
    title: "OUR CRAFTSMANSHIP",
    description: "Skilled artistry and quality materials built to last.",
    icon: "tools",
  },
  {
    title: "OUR PROMISE",
    description: "A meaningful tribute that stands the test of time.",
    icon: "infinity",
  },
];

function FeatureIcon({ name }) {
  if (name === "laurel") {
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path d="M12 32C4 25 5 14 12 7m16 25c8-7 7-18 0-25M12 31c4-3 6-7 6-12M28 31c-4-3-6-7-6-12" />
        <path d="M10 26 6 24m5-3-5-1m6-4-5-2m9 2-2-5m13 15 4-2m-5-3 5-1m-6-4 5-2m-9 2 2-5" />
      </svg>
    );
  }

  if (name === "tools") {
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path d="m9 30 14-14m-11 0-3-3 6-6 3 3m-6 6 5 5m14 9L17 16m11 0 3-3-6-6-3 3m6 6-5 5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 20c-4-5-7-8-11-6-5 2-4 10 1 12 4 2 7-1 10-6 4-5 7-8 11-6 5 2 4 10-1 12-4 2-7-1-10-6Z" />
    </svg>
  );
}

function FeatureDivider() {
  return (
    <svg className="about-feature-divider" viewBox="0 0 420 14" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 7c75-8 115 7 205 0s140-7 215 0" />
    </svg>
  );
}

function AboutDecorations() {
  return (
    <>
      <svg className="about-decorative-leaves" viewBox="0 0 220 190" aria-hidden="true">
        <path d="M220 8C170 34 134 76 101 145M192 26c-28-17-48-15-62 4 23 10 42 9 62-4Zm-31 22c-30-10-48-2-55 20 25 4 43-2 55-20Zm-30 27c-29-3-45 8-47 31 24-2 40-12 47-31Zm-29 34c-27 4-39 21-33 42 22-9 34-24 33-42Zm48-74c3-29 18-42 41-37-6 24-20 37-41 37Zm-30 35c8-29 26-38 47-29-10 22-26 33-47 29Zm-24 37c13-27 33-33 52-20-14 20-31 27-52 20Zm-20 35c18-23 39-25 55-8-17 16-36 20-55 8Z" />
      </svg>
      <svg className="about-landscape" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="stone-glow" x1="0" x2="0.9" y1="0" y2="1">
            <stop offset="0" stopColor="#a69746" stopOpacity=".17" />
            <stop offset=".48" stopColor="#48341d" stopOpacity=".46" />
            <stop offset="1" stopColor="#090b08" stopOpacity=".88" />
          </linearGradient>
        </defs>
        <path className="stone-shape" d="M0 117C175 77 284 92 430 141s281 67 448 13 319-123 562-87v193H0Z" />
        <path className="gold-line" d="M0 107C174 68 290 87 435 133s287 66 453 9 306-119 552-81" />
        <path className="gold-line" d="M0 147c208-34 343-8 487 37s278 43 426-7 331-82 527-47" />
      </svg>
    </>
  );
}

export function AboutSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`about-hero about-enter${isVisible ? " is-visible" : ""}`}
      id="about"
      aria-labelledby="about-title"
      ref={sectionRef}
    >
      <AboutDecorations />
      <div className="about-copy">
        <div className="about-eyebrow">ABOUT US</div>
        <h1 id="about-title">
          A Legacy of <em>Craftsmanship.</em>
        </h1>
        <p>
          At C &amp; M Monument Company, we create enduring memorials that honour lives,
          tell their stories, and provide a lasting place of remembrance for generations
          to come.
        </p>
      </div>
      <div className="about-values">
        {features.map((feature, index) => (
          <React.Fragment key={feature.title}>
            <article className="about-value">
              <span className="about-value-icon">
                <FeatureIcon name={feature.icon} />
              </span>
              <div>
                <h2>{feature.title}</h2>
                <p>{feature.description}</p>
              </div>
            </article>
            {index < features.length - 1 && <FeatureDivider />}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}

export default function About() {
  return (
    <main className="about-page">
      <Navbar activePage="about" />
      <AboutSection />
    </main>
  );
}
