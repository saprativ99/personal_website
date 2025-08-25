import React from "react";
import "./App.css";

function Experience({ title, role, date, bullets }) {
  return (
    <div style={{ marginBottom: '2.2rem' }}>
      <div className="exp-row">
        <div>
          <strong>{title}</strong> - <em>{role}</em>
        </div>
        <div className="exp-meta">{date}</div>
      </div>
      <ul className="exp-list">
        {bullets.map((item, idx) => (
          <li key={idx} dangerouslySetInnerHTML={{ __html: item }} />
        ))}
      </ul>
    </div>
  );
}

export default Experience;
