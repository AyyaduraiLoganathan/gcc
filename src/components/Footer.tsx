export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-column">
            <h3>Thrive</h3>
            <p>Professional SEO services that drive results.</p>
            <div className="footer-contact">
              <p><i className="fas fa-phone"></i> 9790370373</p>
              <p><i className="fas fa-map-marker-alt"></i> Chennai</p>
              <p><i className="fas fa-envelope"></i> info@thriveseo.com</p>
            </div>
            <div className="social-icons">
              <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
              <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
          <div className="footer-column">
            <h3>Services</h3>
            <ul>
              <li><a href="#">SEO Services</a></li>
              <li><a href="#">PPC Management</a></li>
              <li><a href="#">Web Design</a></li>
              <li><a href="#">Social Media</a></li>
              <li><a href="#">Content Marketing</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Resources</h3>
            <ul>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Case Studies</a></li>
              <li><a href="#">SEO Tools</a></li>
              <li><a href="#">Webinars</a></li>
              <li><a href="#">Guides</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>About Us</h3>
            <ul>
              <li><a href="#">Our Team</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Testimonials</a></li>
              <li><a href="#">Awards</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Thrive SEO. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}