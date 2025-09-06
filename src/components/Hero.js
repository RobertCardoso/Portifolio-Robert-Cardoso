import React from 'react';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="hero-greeting">Hi there 👋, I'm</p>
        <h1 className="hero-name">Robert Cardoso</h1>
        <h2 className="hero-title">Full Stack Developer</h2>
        <p className="hero-description">
          Building fast, scalable, and user-friendly web applications with{' '}
          <span style={{color: '#00d4ff'}}>React</span> and{' '}
          <span style={{color: '#00d4ff'}}>JavaScript</span>
        </p>
        <div className="hero-buttons">
          <button 
            className="btn btn-primary"
            onClick={() => scrollToSection('projects')}
          >
            View Projects
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => scrollToSection('contact')}
          >
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

