import React, { useState } from "react";
import "./Navbar.css";
import hilingoo from "../assets/hilingoo.png"; // Logo import

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Toggle mobile menu
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Close menu when a link is clicked
  const closeMenu = () => setIsMenuOpen(false);

  // Smooth scroll to section
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      closeMenu();
    }
  };

  return (
    <nav className="navbar">
      {/* === LEFT SIDE: LOGO === */}
      <div className="nav-left">
        <a href="#home" onClick={(e) => scrollToSection(e, "home")}>
          <img src={hilingoo} alt="Hilingo Logo" className="logo" />
        </a>
      </div>

      {/* === MOBILE-ONLY: Hamburger menu button === */}
      <button
        className="menu-toggle"
        aria-label="Toggle navigation menu"
        onClick={toggleMenu}
      >
        ☰
      </button>

      {/* === NAV LINKS & BUTTON === */}
      <div className={`nav-content-wrapper ${isMenuOpen ? "menu-open" : ""}`}>
        <ul className="nav-links">
          <li>
            <a href="#features" onClick={(e) => scrollToSection(e, "features")}>
              Features
            </a>
          </li>
          <li>
            <a
              href="#about-hilingo"
              onClick={(e) => scrollToSection(e, "about-hilingo")}
            >
              About Hilingo
            </a>
          </li>
          <li>
            <a href="#about-us" onClick={(e) => scrollToSection(e, "about-us")}>
              About Us
            </a>
          </li>
          <li>
            <a href="#contact" onClick={(e) => scrollToSection(e, "download")}>
              Contact Us
            </a>
          </li>
        </ul>

        <div className="nav-right">
          <a
            href="#download"
            onClick={(e) => scrollToSection(e, "contact")}
            className="download-btn"
          >
            DOWNLOAD
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
