import React from "react";

const Skills = () => {
  return (
    <section class="skills" id="skills">
      <div class="container">
        <div class="section-title">
          <h2>My Skills</h2>
        </div>
        <div class="skills-container">
          <div class="skill-card">
            <div class="skill-icon">
              <i class="fab fa-html5"></i>
            </div>
            <h3>HTML5 & CSS3</h3>
            <p>
              Semantic markup, responsive layouts, CSS animations, Flexbox,
              Grid, and preprocessors like SASS.
            </p>
          </div>

          <div class="skill-card">
            <div class="skill-icon">
              <i class="fab fa-js"></i>
            </div>
            <h3>JavaScript</h3>
            <p>
              Modern ES6+ JavaScript, DOM manipulation, AJAX, and popular
              libraries like jQuery.
            </p>
          </div>
          <div class="skill-card">
            <div class="skill-icon">
              <i class="fab fa-node-js"></i>
            </div>
            <h3>Node.js & Express</h3>
            <p>
              Backend development using Node.js and Express. Building RESTful
              APIs, handling authentication, and managing middleware.
            </p>
          </div>

          <div class="skill-card">
            <div class="skill-icon">
              <i class="fab fa-react"></i>
            </div>
            <h3>React.js</h3>
            <p>
              Building modern SPAs with React, handling state with hooks and
              Context API, and managing routing with React Router.
            </p>
          </div>

          <div class="skill-card">
            <div class="skill-icon">
              <i class="fas fa-database"></i>
            </div>
            <h3>MongoDB</h3>
            <p>
              Working with NoSQL databases, designing schemas, and integrating
              Mongoose for efficient data modeling and querying.
            </p>
          </div>

          <div class="skill-card">
            <div class="skill-icon">
              <i class="fab fa-python"></i>
            </div>
            <h3>Python & Django</h3>
            <p>
              Familiar with Django and Django REST Framework for backend API
              development, authentication, and database integration.
            </p>
          </div>

          <div class="skill-card">
            <div class="skill-icon">
              <i class="fas fa-code-branch"></i>
            </div>
            <h3>Version Control</h3>
            <p>
              Proficient with Git and GitHub for collaborative development and
              version control.
            </p>
          </div>

          <div class="skill-card">
            <div class="skill-icon">
              <i class="fab fa-docker"></i>
            </div>
            <h3>Docker & DevOps Basics</h3>
            <p>
              Experience with containerizing applications using Docker and
              working with Docker Compose for development environments.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
