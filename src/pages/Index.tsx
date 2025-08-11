import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import NavigationDropdowns from '../components/NavigationDropdowns';
import Footer from '../components/Footer';
import '../App.css';

export default function IndexPage() {
  // Set document title
  useEffect(() => {
    document.title = 'Search Engine Optimization - SEO Company | Thrive';
  }, []);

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
        <section className="hero-section">
            <div className="container">
                <div className="hero-content">
                    <h1>Search Engine Optimization – SEO Company</h1>
                    <p className="subtitle">Invest in Your Future With an SEO Company That Gets Results</p>
                    <form className="proposal-form-hero">
                        <input type="text" placeholder="Enter Website Address" />
                        <button type="submit" className="btn btn-primary">GET MY FREE PROPOSAL</button>
                    </form>
                </div>
            </div>
        </section>

        <div className="breadcrumbs">
            <div className="container">
                <p><i className="fas fa-home"></i> Home / Digital Marketing Services / Search Engine Optimization – SEO Company</p>
            </div>
        </div>

        <section className="intro-section">
            <div className="container intro-container">
                <div className="intro-text">
                    <h2>An SEO Company That Gets It</h2>
                    <p>Let's face it. You know what you need but you just don't know how to get it. Our SEO specialists hear that over and over from SEO clients who contact Thrive Internet Marketing Agency.</p>
                    <p>You're likely here because of one or more of the following reasons:</p>
                    <ul>
                        <li>Your website isn't being found online.</li>
                        <li>Your website traffic has diminished recently and you don't know why.</li>
                        <li>Suddenly, your volume of incoming calls and leads has declined.</li>
                        <li>You're starting a new website and want to ramp up new business quickly.</li>
                    </ul>
                    <p>If any of these four pain points ring a bell, rest assured that you've come to the right SEO company. There's a reason our search engine optimization agency is currently serving hundreds of clients and providing professional SEO services to answer Google's ever-changing algorithm.</p>
                    <Link to="#" className="btn btn-primary btn-large">SCHEDULE A DEMO</Link>
                </div>
                <div className="intro-image">
                    <img src="https://i.imgur.com/E9qA23j.png" alt="SEO Marketing Illustration" className="main-seo-image" />
                </div>
            </div>
        </section>
      </main>
      
      <Footer />
      
      <Link to="/proposal" className="floating-proposal-link">
        <div className="floating-proposal">
            <span>Get your free proposal!</span>
            <img src="https://i.imgur.com/oQLwTAd.png" alt="Support person" />
        </div>
      </Link>
    </div>
  );
}