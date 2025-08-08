import React from "react";
import resumePDF from "../assets/resume_mine.pdf";
const Resume = () => {
  return (
    <section class="resume" id="resume">
      <div class="container">
        <div class="section-title">
          <h2>My Resume</h2>
        </div>
        <div class="resume-content">
          <p>
            I am a passionate full-stack web developer with a strong foundation
            in backend development, primarily working with the MERN stack
            (MongoDB, Express.js, React, Node.js). I'm also familiar with Python
            frameworks like Django and Django REST Framework, which helps me
            bridge frontend and backend efficiently.
          </p>
          <p>
            My resume highlights my academic background in Computer Science at
            Amrit Science Campus, hands-on experience through personal and
            academic projects like job portals and bookstore apps, and the
            technical skills I’ve acquired along the way.
          </p>
          <p>
            Download my resume to explore more about my skills, projects, and
            professional goals.
          </p>
          <a href={resumePDF} className="btn resume-btn" download>
            <i className="fas fa-download"></i> Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Resume;
