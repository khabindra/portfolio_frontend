import React from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";

const Projects = () => {
  return (
    <section id="projects">
      <div className="container">
        <h2>Selected Work</h2>
        <div className="project-list">
          {projects.map((project, index) => (
            <article key={index} className="project-item">
              <div className="project-header">
                <h3>{project.title}</h3>
                <span className="mono">{project.meta}</span>
              </div>
              <div className="project-narrative">
                <p><strong>Problem:</strong> {project.problem}</p>
                <p><strong>Solution:</strong> {project.solution}</p>
              </div>
              <Link to={`/work/${project.slug}`} className="mono read-more-link">
                Read Case Study →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;