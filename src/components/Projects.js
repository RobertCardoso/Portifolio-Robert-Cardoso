import React from 'react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Events Manager App',
      description: 'A full-stack event management application built with React, MySQL, and Node.js. Features responsive design, user authentication, CRUD operations, and dynamic filtering.',
      technologies: ['React', 'Node.js', 'MySQL', 'Styled-Components', 'REST API'],
      github: 'https://github.com/RobertCardoso',
      demo: '#',
      icon: '📅'
    },
    {
      id: 2,
      title: 'Calculator App',
      description: 'A responsive calculator application built with vanilla JavaScript, HTML, and CSS. Features basic arithmetic operations, error handling, and clean UI design.',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'Responsive Design'],
      github: 'https://github.com/RobertCardoso',
      demo: '#',
      icon: '🧮'
    },
    {
      id: 3,
      title: 'Pokédex App',
      description: 'A collaborative Pokédex application using a public Pokémon API. Built in a team setting with GitHub for version control and agile task management.',
      technologies: ['JavaScript', 'REST API', 'HTML5', 'CSS3', 'Git'],
      github: 'https://github.com/RobertCardoso',
      demo: '#',
      icon: '🎮'
    },
    {
      id: 4,
      title: 'Pig Latin Translator',
      description: 'A fun web application that translates text into Pig Latin. Built with JavaScript, HTML, and CSS with a focus on string manipulation and user interaction.',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'String Manipulation'],
      github: 'https://github.com/RobertCardoso',
      demo: '#',
      icon: '🐷'
    }
  ];

  return (
    <section id="projects" className="section">
      <h2 className="section-title">Featured Projects</h2>
      <p style={{textAlign: 'center', color: '#e0e0e0', marginBottom: '3rem', fontSize: '1.1rem'}}>
        Here are some of my recent projects that showcase my skills in full stack development, 
        frontend applications, and collaborative development.
      </p>
      
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-image">
              <span style={{fontSize: '4rem'}}>{project.icon}</span>
            </div>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              
              <div className="project-tech">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
              
              <div className="project-links">
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  Code
                </a>
                <a 
                  href={project.demo} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div style={{textAlign: 'center', marginTop: '3rem'}}>
        <a 
          href="https://github.com/RobertCardoso" 
          target="_blank" 
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          View All Projects on GitHub
        </a>
      </div>
    </section>
  );
};

export default Projects;

