import React from "react";

const Footer = () => {
  return (
    <footer>
      <div class="container">
        <div class="footer-content">
          <div class="footer-about">
            <h3>Khabindra Tamang</h3>
            <p>
              A dedicated full-stack developer specializing in scalable backend
              systems and modern web apps using the MERN stack. Let’s turn
              powerful ideas into impactful digital solutions!
            </p>

            <div class="social-links">
              <a href="https://github.com/khabindra">
                <i class="fab fa-github"></i>
              </a>
              <a href="https://www.linkedin.com/in/khabindra-tamang-4094812a0/">
                <i class="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          <div class="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#skills">Skills</a>
              </li>
              <li>
                <a href="#projects">Projects</a>
              </li>
              <li>
                <a href="#resume">Resume</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>

        <div class="copyright">
          <p>&copy; 2023 Khabindra Tamang. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
