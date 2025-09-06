import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Create mailto link with form data
    const mailtoLink = `mailto:robert.rcardoso@hotmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="section">
      <h2 className="section-title">Let's Work Together</h2>
      <p style={{textAlign: 'center', color: '#e0e0e0', marginBottom: '3rem', fontSize: '1.1rem'}}>
        I'm always interested in new opportunities and exciting projects. 
        Let's discuss how we can bring your ideas to life!
      </p>
      
      <div className="contact-content">
        <div className="contact-info">
          <h3 style={{fontSize: '1.8rem', marginBottom: '1.5rem', color: '#00d4ff'}}>
            Get In Touch
          </h3>
          
          <div className="contact-item">
            <span style={{fontSize: '1.5rem'}}>📧</span>
            <div>
              <div style={{fontWeight: 'bold', color: '#00d4ff'}}>Email</div>
              <a 
                href="mailto:robert.rcardoso@hotmail.com"
                style={{color: '#e0e0e0', textDecoration: 'none'}}
              >
                robert.rcardoso@hotmail.com
              </a>
            </div>
          </div>
          
          <div className="contact-item">
            <span style={{fontSize: '1.5rem'}}>📱</span>
            <div>
              <div style={{fontWeight: 'bold', color: '#00d4ff'}}>Phone</div>
              <a 
                href="tel:+15128037001"
                style={{color: '#e0e0e0', textDecoration: 'none'}}
              >
                +1 512 803-7001
              </a>
            </div>
          </div>
          
          <div className="contact-item">
            <span style={{fontSize: '1.5rem'}}>📍</span>
            <div>
              <div style={{fontWeight: 'bold', color: '#00d4ff'}}>Location</div>
              <span style={{color: '#e0e0e0'}}>Manor, TX</span>
            </div>
          </div>
          
          <div style={{
            background: 'rgba(0, 212, 255, 0.1)', 
            padding: '1.5rem', 
            borderRadius: '10px',
            border: '1px solid rgba(0, 212, 255, 0.3)',
            marginTop: '1rem'
          }}>
            <h4 style={{color: '#00d4ff', marginBottom: '0.5rem'}}>Currently Available</h4>
            <p style={{color: '#e0e0e0', margin: 0}}>
              I'm actively seeking new opportunities in full stack development. 
              Open to full-time positions, contract work, and exciting projects.
            </p>
          </div>
        </div>
        
        <div>
          <h3 style={{fontSize: '1.8rem', marginBottom: '1.5rem', color: '#00d4ff'}}>
            Send a Message
          </h3>
          
          <form onSubmit={handleSubmit} className="contact-form">
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
              <div className="form-group">
                <label className="form-label">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="Your name"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label">Subject *</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="What's this about?"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                className="form-textarea"
                placeholder="Tell me about your project or opportunity..."
              />
            </div>
            
            <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
              Send Message
            </button>
          </form>
          
          <p style={{textAlign: 'center', color: '#a0a0a0', marginTop: '1rem', fontSize: '0.9rem'}}>
            I'll get back to you within 24 hours!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;

