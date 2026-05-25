import './Contact.css';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Contact() {
  const titleRef  = useScrollReveal();
  const wrapRef   = useScrollReveal();
  return (
    <section id="contact">
      <div className="container">
        <h2 className="section-title reveal" ref={titleRef}>Get In Touch</h2>
        <p className="section-subtitle">
          Open to research collaborations, internships, and full-time roles in robotics and AI.
        </p>

        <div className="contact-wrapper reveal" ref={wrapRef}>
          <div className="contact-info">
            <p className="contact-text">
              Whether you&apos;re working on autonomous systems, embedded AI, or robotics research —
              I&apos;d love to connect. Drop me an email or find me on the platforms below.
            </p>

            <div className="contact-links">
              <a href="mailto:ghan2103@gmail.com" className="contact-link">
                <div className="contact-link-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="m22 7-10 7L2 7"/>
                  </svg>
                </div>
                <div>
                  <span className="contact-link-label">Email</span>
                  <span className="contact-link-value">ghan2103@gmail.com</span>
                </div>
              </a>

              <a href="https://github.com/GhanashyamaPrabhu" target="_blank" rel="noreferrer" className="contact-link">
                <div className="contact-link-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                    <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.483 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.529 2.341 1.088 2.91.832.091-.647.35-1.088.636-1.339-2.22-.253-4.555-1.112-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.338 4.695-4.566 4.942.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .268.18.579.688.481C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2z"/>
                  </svg>
                </div>
                <div>
                  <span className="contact-link-label">GitHub</span>
                  <span className="contact-link-value">GhanashyamaPrabhu</span>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/ghanashyama-prabhu-b42363180/" target="_blank" rel="noreferrer" className="contact-link">
                <div className="contact-link-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
                <div>
                  <span className="contact-link-label">LinkedIn</span>
                  <span className="contact-link-value">ghanashyama-prabhu</span>
                </div>
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={e => { e.preventDefault(); window.location.href = 'mailto:ghan2103@gmail.com'; }}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input id="name" type="text" placeholder="Your name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" placeholder="your@email.com" required />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input id="subject" type="text" placeholder="What's this about?" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" placeholder="Tell me about the opportunity or project..." required />
            </div>
            <button type="submit" className="btn btn-primary form-submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}
