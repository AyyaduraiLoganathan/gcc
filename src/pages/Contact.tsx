import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import NavigationDropdowns from '../components/NavigationDropdowns';
import Footer from '../components/Footer';
import '../App.css';

export default function ContactPage() {
  // Set document title
  useEffect(() => {
    document.title = 'Contact Us - Thrive';
  }, []);

  // Form submission handler
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Your message has been sent! Our team will contact you shortly.');
  };

  return (
    <div className="thrive-seo-website">
      <header className="main-header">
        <div className="container">
            <Link to="/" className="logo">
                <img src="https://i.imgur.com/pY1hJ3s.png" alt="Thrive Logo" />
            </Link>
            <div className="main-nav">
                <NavigationDropdowns />
            </div>
            <div className="header-contact">
                <a href="tel:9790370373" className="phone-number">
                    <i className="fas fa-phone-alt"></i> 9790370373
                </a>
                <a href="#" className="search-icon">
                    <i className="fas fa-search"></i>
                </a>
            </div>
        </div>
      </header>

      <main>
        <section className="contact-hero-section">
          <div className="container">
            <h1>Contact Us</h1>
            <p>Get in touch with our SEO experts</p>
          </div>
        </section>

        <section className="contact-section">
          <div className="container contact-container">
            <div className="contact-info-card">
              <div className="contact-info-item">
                <i className="fas fa-phone-alt"></i>
                <h3>Phone</h3>
                <p>9790370373</p>
                <p>Mon-Fri, 9am-6pm IST</p>
              </div>
              
              <div className="contact-info-item">
                <i className="fas fa-envelope"></i>
                <h3>Email</h3>
                <p>info@thriveseo.com</p>
                <p>We'll respond within 24 hours</p>
              </div>
              
              <div className="contact-info-item">
                <i className="fas fa-map-marker-alt"></i>
                <h3>Location</h3>
                <p>Chennai</p>
                <p>Tamil Nadu, India</p>
              </div>
              
              <div className="contact-social">
                <h3>Connect With Us</h3>
                <div className="social-icons">
                  <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
                  <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
                  <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
                  <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                </div>
              </div>
            </div>
            
            <div className="contact-form-card">
              <h2>Send Us a Message</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" name="name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" required />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input type="text" id="subject" name="subject" required />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea id="message" name="message" rows={5} required></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-full-width">Send Message</button>
              </form>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}