import React from "react";
import { skills } from "../data/skills";

const Capabilities = () => {
  return (
    <section id="capabilities">
      <div className="container">
        <h2>Technical Capabilities</h2>
        <div className="capabilities-grid">
          {Object.entries(skills).map(([category, items], index) => (
            <div key={index} className="capability-row">
              <span className="mono capability-category">{category}</span>
              <div className="capability-items">
                {items.map((item, i) => (
                  <span key={i} className="capability-item">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;