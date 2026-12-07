import { Link } from "react-router-dom";
import {
  Zap,
  Phone,
  Mail,
  MapPin
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-grid">

        <div className="footer-brand">

          <Link to="/" className="brand">
            <span className="brand-icon">
              <Zap fill="currentColor" />
            </span>
            <span>
              A FAGERIA ENTERPRISES
              <small>ENGINEERING SERVICES</small>
            </span>
          </Link>

          <p>
            Delivering reliable electrical engineering,
            installation and maintenance solutions
            for modern infrastructure.
          </p>

        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Our Services</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h3>Our Services</h3>
          <Link to="/services">Electrical Installation</Link>
          <Link to="/services">Maintenance</Link>
          <Link to="/services">Facility Management</Link>
          <Link to="/services">Safety Audits</Link>
        </div>

        <div>
          <h3>Get in Touch</h3>

          <p><Phone size={16} /> +91 XXXXX XXXXX</p>
          <p><Mail size={16} /> info@voltex.com</p>
          <p><MapPin size={16} /> India</p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} A FAGERIA ENTERPRISES
        All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;