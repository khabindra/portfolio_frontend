import React from "react";

const About = () => {
  return (
    <section id="about">
      <div class="container">
        <div class="section-title">
          <h2>About Me</h2>
        </div>
        <div class="about-content">
          <div class="about-img">
            <img
              src="https://media.licdn.com/dms/image/v2/D5603AQEj08oQQez-og/profile-displayphoto-crop_800_800/B56ZgMtYQlHsAI-/0/1752559879719?e=1758153600&v=beta&t=4svoFbC5kUJQgtelo_jND7wEsp_7ByZ8-Yz7Syk5J_I"
              alt="khabindra tamang"
            />
          </div>
          <div class="about-text">
            <h3>MERN Stack Developer with a Passion for Backend Engineering</h3>
            <p>
              Hello! I'm Khabindra Tamang, a passionate and focused developer
              specializing in the MERN stack (MongoDB, Express.js, React,
              Node.js). While I work across the full stack, I feel most at home
              working on backend systems—building robust APIs, managing
              databases, and ensuring secure, scalable server-side logic.
            </p>
            <p>
              I'm currently pursuing a Bachelor's degree in Computer Science at
              Amrit Science Campus. Over time, I’ve become comfortable with
              Python frameworks like Django and Django REST Framework, further
              expanding my backend toolkit and deepening my understanding of web
              architecture.
            </p>
            <p>
              Outside of coding, I enjoy learning about DevOps tools such as
              Docker and Docker Compose, working on real-world simulation
              projects, and collaborating with tech communities. I'm always
              eager to explore new backend technologies and improve the way
              systems communicate and scale.
            </p>
            <a href="#contact" class="btn">
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
