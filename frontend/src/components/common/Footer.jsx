import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Mail, Phone, Award } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top-accent" />

      <div className="container footer-main">
        <div className="footer-about">
          <Link to="/" className="footer-brand">
            SENSIS<span>.</span>
          </Link>

          <p>
            We bridge gaps, build exciting brands, and foster meaningful
            connections across cultures with our diverse marketing approach.
          </p>

          <div className="footer-trust-badge">
            <Award size={15} />
            <span>Full-Fledged Advertising Agency • Est. 2020</span>
          </div>
        </div>

        <div className="footer-column">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/team">Our Team</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-column">
          <h4>Our Services</h4>
          <Link to="/services">Creative &amp; Designing</Link>
          <Link to="/services">Strategy &amp; Research</Link>
          <Link to="/services">Print &amp; Electronic Media</Link>
          <Link to="/services">Outdoor Media &amp; BTL</Link>
          <Link to="/services">Event Management</Link>
        </div>

        <div className="footer-column footer-contact">
          <h4>Get In Touch</h4>

          <p>
            <MapPin />
            <span>Head Office: Islamabad, Pakistan</span>
          </p>
          <p>
            <Mail />
            <span>info@sensismarketing.com</span>
          </p>
          <p>
            <Phone />
            <span>+92 (051) Official Contact</span>
          </p>

          <Link to="/contact" className="footer-contact-link">
            Start a Project <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} Sensis Marketing. All rights reserved.
        </p>
        <p>Creative Ideas. Meaningful Connections.</p>
      </div>
    </footer>
  );
};

export default Footer;