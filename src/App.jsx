import React from "react";
import About from "./sections/About.jsx";
import Home from "./sections/Home.jsx";

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const Page = path === "/about" ? About : Home;

  return <Page />;
}
