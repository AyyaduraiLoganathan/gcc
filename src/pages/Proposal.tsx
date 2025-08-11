import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import NavigationDropdowns from '../components/NavigationDropdowns';
import Footer from '../components/Footer';
import '../App.css';

export default function ProposalPage() {
  // Set document title
  useEffect(() => {
    document.title = 'Free Proposal - Thrive';
  }, []);

  // Form submission handler
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Your proposal has been submitted successfully! Our team will contact you shortly.');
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
        <section className="proposal-page-section">
            <div className="container">
                <div className="proposal-form-container">
                    <h2>Get Your Free Proposal</h2>
                    <p>Fill out the form below and one of our specialists will get back to you shortly.</p>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="first-name">First Name</label>
                            <input type="text" id="first-name" name="first-name" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="last-name">Last Name</label>
                            <input type="text" id="last-name" name="last-name" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email ID</label>
                            <input type="email" id="email" name="email" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="contact-number">Contact Number</label>
                            <input type="tel" id="contact-number" name="contact-number" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="requirements">Requirements (in 100 words)</label>
                            <textarea id="requirements" name="requirements" rows={5} placeholder="Tell us about your project..."></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary btn-full-width">Submit Proposal</button>
                    </form>
                </div>
            </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}