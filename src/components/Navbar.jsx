
import { useState } from "react";
import { Menu, X } from "lucide-react";
import "../styles/navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

  return (
    <header className="navbar">
      <div className="container navbar-inner">

        {/* Brand Logo */}
        <a
          href="#home"
          className="logo"
          aria-label="Qrious Curators Home"
          onClick={closeMenu}
        >
          <img
            src="/logo.png"
            alt="Qrious Curators"
            className="logo-image"
          />

          <span className="logo-text">
            <span className="logo-name">Qrious</span>
            <span className="logo-subtitle">CURATORS</span>
          </span>
        </a>

        {/* Desktop and Mobile Navigation */}
        <nav
          id="main-navigation"
          className={`nav-links ${menuOpen ? "active" : ""}`}
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Contact Button */}
        <a
          href="#contact"
          className="nav-contact"
          onClick={closeMenu}
        >
          Let's Talk
          <span>↗</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;
