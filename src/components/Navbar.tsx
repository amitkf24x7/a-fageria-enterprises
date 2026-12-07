import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Zap,
  Menu,
  X,
  ArrowUpRight
} from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <header className="navbar">
      <div className="nav-container">

        <Link to="/" className="brand">
          <span className="brand-icon">
            <Zap size={24} fill="currentColor" />
          </span>

          <span>
            A FAGERIA ENTERPRISES
            <small>ENGINEERING SERVICES</small>
          </span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive ? "nav-link selected" : "nav-link"
              }
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/contact"
            className="nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            Get a Quote
            <ArrowUpRight size={17} />
          </Link>

          <Link
            to="/admin"
            className="mobile-admin-link"
            onClick={() => setMenuOpen(false)}
          >
            Admin Dashboard
          </Link>
        </nav>

      </div>
    </header>
  );
};

export default Navbar;