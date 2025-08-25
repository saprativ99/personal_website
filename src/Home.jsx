import React, { useState, useEffect } from "react";
import "./App.css";
import profileImg from "./assets/bibhor.jpg";

const typewriterTexts = [
  "I am Saprativ Chakma",
  "I am enthusiastic about AI + Social Good.",
  "I am a current high school student.",
  "I am an avid soccer player."
];

function Typewriter() {
  const [textIdx, setTextIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    let timeout;
    if (typing) {
      if (displayed.length < typewriterTexts[textIdx].length) {
        timeout = setTimeout(() => {
          setDisplayed(typewriterTexts[textIdx].slice(0, displayed.length + 1));
        }, 60);
      } else {
        timeout = setTimeout(() => setTyping(false), 1200);
      }
    } else {
      timeout = setTimeout(() => {
        setDisplayed("");
        setTyping(true);
        setTextIdx((prev) => (prev + 1) % typewriterTexts.length);
      }, 600);
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, textIdx]);

  return (
    <h1 className="typewriter">
      {displayed}
      <span className="cursor">|</span>
    </h1>
  );
}

function Home() {
  return (
    <section id="home" className="section home-section">
      <div className="home-flex">
        <div className="home-image-wrapper">
          <img src={profileImg} alt="Profile" className="profile-img" />
        </div>
        <div className="home-content">
          <p className="greeting">Hi There,</p>
          <Typewriter />
        </div>
      </div>
    </section>
  );
}

export default Home;
