import React from "react";
import resumePDF from "../assets/resume_mine.pdf";

const Footer = () => {
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <h2 className="footer-cta">
          Let's build scalable systems together.
        </h2>
        
        <div className="footer-links">
          <a href="mailto:pujakhabi78@gmail.com">pujakhabi78@gmail.com</a>
          <a href="https://github.com/khabindra" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/khabindra-tamang-4094812a0/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a href={resumePDF} download>Download Resume (PDF) ↘</a>
        </div>

        <div className="copyright">
          <span className="mono">© {new Date().getFullYear()} Khabindra Tamang</span>
          <span className="mono">Built with React & Vite</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;