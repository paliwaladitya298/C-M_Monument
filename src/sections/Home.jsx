import React from "react";
import Navbar from "../components/Navbar.jsx";
import { AboutSection } from "./About.jsx";
import memorialComposition from "../assets/monuments/hero-memorials.png";
import "../styles/Navbar.css";
import "../styles/Home.css";

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="home-page">
      <Navbar activePage="home" />
      <section className="home-hero" id="home" aria-labelledby="home-title">
        <div className="home-hero-content">
          <div className="home-eyebrow">
            <span />
            <span>CUSTOM MEMORIALS</span>
            <b>·</b>
            <span>LASTING TRIBUTES</span>
            <b>·</b>
            <span>TIMELESS CRAFTSMANSHIP</span>
            <span />
          </div>
          <h1 id="home-title">Memories Carved <em>in Stone.</em></h1>
          <p className="home-supporting-copy">
            Thoughtfully designed monuments that honour lives and preserve their legacy.
          </p>
        </div>
        <img
          className="home-memorials"
          src={memorialComposition}
          alt="Three carved stone memorials surrounded by lilies and olive branches"
          fetchpriority="high"
        />
        <a className="home-cta" href="#gallery">
          <span>Explore our memorials</span>
          <Arrow />
        </a>
      </section>
      <AboutSection />
    </main>
  );
}
