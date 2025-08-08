import React from "react";

const Project = () => {
  return (
    <section id="projects">
      <div class="container">
        <div class="section-title">
          <h2>My Projects</h2>
        </div>
        <div class="projects-grid">
          <div class="project-card">
            <div class="project-img">
              <img
                src="https://img.freepik.com/free-vector/landing-page-web-template-job-hiring_101434-282.jpg?size=626&ext=jpg"
                alt="job portal application"
              />
            </div>
            <div class="project-content">
              <h3>Smart Job Portal</h3>
              <div class="project-tags">
                <span class="tag">MERN Stack</span>
                <span class="tag">REST API</span>
                <span class="tag">JWT Auth</span>
              </div>
              <p>
                A smart job portal system built using the MERN stack that
                matches job seekers with recruiters, allows resume submission,
                role-based dashboards, and secure login using JWT.
              </p>
              <a href="#" class="btn">
                View Project
              </a>
            </div>
          </div>

          <div class="project-card">
            <div class="project-img">
              <img
                src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                alt="Online Bookstore"
              />
            </div>
            <div class="project-content">
              <h3>Online Bookstore Web App</h3>
              <div class="project-tags">
                <span class="tag">React</span>
                <span class="tag">Node.js</span>
                <span class="tag">MongoDB</span>
              </div>
              <p>
                An e-commerce web app for browsing, searching, and purchasing
                books. Includes cart, checkout, and user/admin features with
                secure backend.
              </p>
              <a href="#" class="btn">
                View Project
              </a>
            </div>
          </div>

          <div class="project-card">
            <div class="project-img">
              <img
                src="https://user-images.githubusercontent.com/29139306/223408199-decaa65b-6213-462b-891f-2996d7f7590c.png"
                alt="blog platform"
              />
            </div>
            <div class="project-content">
              <h3>Blog Application</h3>
              <div class="project-tags">
                <span class="tag">React</span>
                <span class="tag">Express.js</span>
                <span class="tag">MongoDB</span>
              </div>
              <p>
                A full-featured blog platform with rich text editor, user
                authentication, post creation, comment system, and category
                filtering.
              </p>
              <a href="#" class="btn">
                View Project
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project;
