import React from "react";
import { Link } from "react-router-dom";
import { essays } from "../data/essays";

const Writing = () => {
  return (
    <section id="writing">
      <div className="container">
        <h2>Writing & Thoughts</h2>
        <div className="essay-feed">
          {essays.map((essay, index) => (
            <Link to={`/writing/${essay.slug}`} key={index} className="essay-item">
              <div className="essay-meta">
                <span className="mono">{essay.date}</span>
                <span className="mono">Read Essay →</span>
              </div>
              <h3>{essay.title}</h3>
              <p>{essay.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Writing;