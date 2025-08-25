import React from "react";
import "./App.css";

function AwardsComp({ awards }) {
  return (
    <ul className="awards-list">
      {awards.map((award, idx) => {
        const dashIdx = award.indexOf(' - ');
        if (dashIdx !== -1) {
          const name = award.slice(0, dashIdx);
          const rest = award.slice(dashIdx);
          return (
            <li key={idx}><strong>{name}</strong>{rest}</li>
          );
        } else {
          return <li key={idx}>{award}</li>;
        }
      })}
    </ul>
  );
}

export default AwardsComp;
