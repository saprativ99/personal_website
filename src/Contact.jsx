import React from "react";
import "./App.css";
import { MdEmail } from "react-icons/md";
import { FaLinkedin, FaGithub } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2 className="section-header">Contact</h2>
      <div className="contact-links">
        <a href="mailto:saprativchakma9@gmail.com" className="contact-link" target="_blank" rel="noopener noreferrer">
          <MdEmail size={22} style={{ marginRight: 6 }} /> Email
        </a>
        <a href="https://www.linkedin.com/in/saprativchakma/" className="contact-link" target="_blank" rel="noopener noreferrer">
          <FaLinkedin size={22} style={{ marginRight: 6 }} /> LinkedIn
        </a>
        <a href="https://github.com/saprativ99/" className="contact-link" target="_blank" rel="noopener noreferrer">
          <FaGithub size={22} style={{ marginRight: 6 }} /> GitHub
        </a>
      </div>
    </section>
  );
}

export default Contact;
