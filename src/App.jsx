import React, { useState } from "react";
import "./App.css";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="navbar">
      <a href="#home" className="brand">Saprativ Chakma</a>
      <button className="hamburger" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
        &#9776;
      </button>
      <div className={`navbar-links${open ? " open" : ""}`} onClick={() => setOpen(false)}>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#resume" className="resume">Resume</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

function App() {
  return (
    <div>
      <Navbar />
      <Home />
      <About />
      <Contact />
    </div>
  );
}

export default App;
