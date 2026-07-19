import React from "react";
import { useParams, Link } from "react-router-dom";
import { essays } from "../data/essays";

const EssayDetail = () => {
  const { slug } = useParams();
  const essay = essays.find((e) => e.slug === slug);

  if (!essay) {
    return (
      <section className="detail-page">
        <div className="container">
          <p>Essay not found.</p>
          <Link to="/" className="back-link">← Back to Home</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="detail-page">
      <div className="container">
        <Link to="/#writing" className="back-link">← Back to Writing</Link>
        
        <div className="detail-meta">
          <span className="mono">{essay.date}</span>
          <span className="mono">Essay</span>
        </div>
        
        <h1 className="detail-title">{essay.title}</h1>
        
        <div className="article-content">
          {essay.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EssayDetail;