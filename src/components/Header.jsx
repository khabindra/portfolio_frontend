import React from "react";

const Header = () => {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="/" className="logo">Khabindra Tamang</a>
        <nav className="nav-minimal">
          <a href="/#projects">Work</a>
          <a href="/#capabilities">Skills</a>
          <a href="/#background">Education</a>
          <a href="/#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;