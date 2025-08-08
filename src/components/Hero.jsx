import React from "react";

const Hero = () => {
  return (
    <section class="hero" id="home">
      <div class="container">
        <div class="hero-content">
          <h1>
            Hi, I'm <span>Khabindra Tamang</span>
            <br />
            Full Stack Web Developer
          </h1>
          <p>
            I create beautiful, responsive websites that help businesses stand
            out in the digital world.
          </p>
          <div>
            <a href="#projects" class="btn">
              View My Work
            </a>
            <a href="#contact" class="btn btn-outline">
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
