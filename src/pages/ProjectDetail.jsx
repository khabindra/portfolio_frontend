import React from "react";
import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projects";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="detail-page">
        <div className="container">
          <p>Project not found.</p>
          <Link to="/" className="back-link">← Back to Home</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="detail-page">
      <div className="container">
        <Link to="/#projects" className="back-link">← Back to Work</Link>
        
        <div className="detail-meta">
          <span className="mono">{project.meta}</span>
          <span className="mono">Case Study</span>
        </div>
        
        <h1 className="detail-title">{project.title}</h1>
        
        <div className="project-summary">
          <p><strong>Problem:</strong> {project.problem}</p>
          <p><strong>Solution:</strong> {project.solution}</p>
        </div>

        <div className="article-content">
          {project.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectDetail;