import React from "react";
import { timeline } from "../data/experience";

const Background = () => {
  return (
    <section id="background">
      <div className="container">
        <h2>Education & Experience</h2>
        <div className="timeline">
          {timeline.map((item, index) => (
            <article key={index} className="timeline-item">
              <span className="mono timeline-year">{item.year}</span>
              <div className="timeline-content">
                <h3>{item.role} <span className="muted-text">— {item.org}</span></h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Background;