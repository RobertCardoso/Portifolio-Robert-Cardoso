import React, { useEffect, useState } from 'react';

const About = () => {
  const [skillsVisible, setSkillsVisible] = useState(false);

  const skills = [
    { name: 'JavaScript (ES6+)', level: 90 },
    { name: 'React', level: 85 },
    { name: 'HTML5 & CSS3', level: 95 },
    { name: 'Node.js', level: 75 },
    { name: 'Git & GitHub', level: 80 },
    { name: 'REST APIs', level: 70 }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setSkillsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      observer.observe(aboutSection);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section">
      <h2 className="section-title">About Me</h2>
      <div className="about-content">
        <div>
          <h3 style={{fontSize: '1.8rem', marginBottom: '1rem', color: '#00d4ff'}}>
            Full Stack Developer with a Unique Background
          </h3>
          <div className="about-text">
            <p style={{marginBottom: '1rem'}}>
              I'm a passionate full stack developer with a certificate in Full Stack Web Development 
              from Austin Coding Academy. My journey into tech comes with a unique background in 
              Trust & Safety operations at high-growth companies like ByteDance/TikTok and Meta.
            </p>
            <p style={{marginBottom: '1rem'}}>
              This experience has given me a deep understanding of user behavior, content moderation, 
              and the importance of building secure, user-friendly applications. I bring analytical 
              thinking, attention to detail, and a user-first mindset to every project.
            </p>
            <p>
              I specialize in React and JavaScript, focusing on creating fast, scalable, and 
              accessible web applications. I'm fluent in English and Portuguese, with intermediate 
              Spanish skills.
            </p>
          </div>
        </div>
        
        <div>
          <h3 style={{fontSize: '1.8rem', marginBottom: '1.5rem', color: '#00d4ff'}}>
            Technical Skills
          </h3>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-item">
                <div className="skill-name">{skill.name}</div>
                <div className="skill-bar">
                  <div 
                    className="skill-progress"
                    style={{
                      width: skillsVisible ? `${skill.level}%` : '0%'
                    }}
                  />
                </div>
                <div style={{textAlign: 'right', marginTop: '0.5rem', color: '#a0a0a0'}}>
                  {skill.level}%
                </div>
              </div>
            ))}
          </div>
          
          <div style={{marginTop: '2rem'}}>
            <h4 style={{color: '#00d4ff', marginBottom: '1rem'}}>Languages</h4>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem'}}>
              <span className="tech-tag">English (Fluent)</span>
              <span className="tech-tag">Portuguese (Native)</span>
              <span className="tech-tag">Spanish (Intermediate)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

