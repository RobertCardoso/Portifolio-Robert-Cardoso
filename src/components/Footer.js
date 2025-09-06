import React from 'react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="section">
        <div style={{
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '2rem',
          alignItems: 'center',
          marginBottom: '2rem'
        }}>
          {/* Left - Logo and tagline */}
          <div>
            <div style={{fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem'}}>
              Robert<span style={{color: '#00d4ff'}}>.</span>
            </div>
            <p style={{color: '#a0a0a0', fontSize: '0.9rem'}}>
              Full Stack Developer passionate about creating amazing web experiences.
            </p>
          </div>

          {/* Center - Quick links */}
          <div style={{textAlign: 'center'}}>
            <h4 style={{color: '#00d4ff', marginBottom: '1rem'}}>Quick Links</h4>
            <div style={{display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap'}}>
              {['home', 'about', 'projects', 'contact'].map((link) => (
                <button
                  key={link}
                  onClick={() => {
                    const element = document.getElementById(link);
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#a0a0a0',
                    cursor: 'pointer',
                    textTransform: 'capitalize',
                    fontSize: '0.9rem'
                  }}
                  onMouseOver={(e) => e.target.style.color = '#00d4ff'}
                  onMouseOut={(e) => e.target.style.color = '#a0a0a0'}
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Right - Social links and back to top */}
          <div style={{textAlign: 'center'}}>
            <div className="social-links">
              <a
                href="https://github.com/RobertCardoso"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                title="GitHub"
              >
                🐙
              </a>
              <a
                href="mailto:robert.rcardoso@hotmail.com"
                className="social-link"
                title="Email"
              >
                📧
              </a>
              <button
                onClick={scrollToTop}
                className="social-link"
                style={{background: 'none', border: 'none', cursor: 'pointer'}}
                title="Back to top"
              >
                ⬆️
              </button>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <p style={{color: '#a0a0a0', fontSize: '0.9rem', margin: 0}}>
            © {currentYear} Robert Cardoso. Made with ❤️ and React.
          </p>
          <div style={{display: 'flex', gap: '1rem', fontSize: '0.8rem', color: '#666'}}>
            <span>Built with React</span>
            <span>•</span>
            <span>Vanilla CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

